"""LP/ILP 求解与纯有理数严格证书核验引擎（Certifying Solver）。

设计原则（非精确求解 + 精确证书核验）：
- 利用 SciPy 内置 HiGHS 求解器高速求得单起点覆盖问题的 LP 原始解、对偶解与 ILP 整数解；
- 绝不直接采信求解器的浮点目标值；
- 将对偶向量转成 Python 任意精度有理数（Fraction），并精确缩放使其严格满足
      A^T y <= 1, y >= 0,
  从而获得数学上 100% 严谨、零浮点误差的 LP 下界证书；
- 同理将原始解转为严格满足 A x >= 1, x >= 0 的有理数上界证书；
- 将 ILP 整数解用精确平方欧氏距离重新核验全目标覆盖。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from typing import Sequence

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp
from scipy.sparse import csc_matrix

from src.exact_nav import LocalCoverInstance, verify_local_neighborhood


@dataclass(frozen=True)
class LocalCertResult:
    """单起点自诱导半空间覆盖的精确认证结果。"""

    source: int
    lp_lower_cert: Fraction          # 100% 严格核验的精确有理对偶下界（<= LP* <= OPT）
    lp_upper_cert: Fraction          # 100% 严格核验的精确有理原始上界（>= LP*）
    lp_exact: bool                   # 当 lp_lower_cert == lp_upper_cert 时，LP 最优值精确锁定
    ilp_opt: int                     # 经精确整数距离核验的可行整数解大小
    ilp_proven_optimal: bool         # ILP 求解器是否报告已证最优（状态 0）
    selected_neighbors: tuple[int, ...]  # 选中的出邻居原始点索引
    dual_certificate: tuple[Fraction, ...]  # 严格对偶证书向量 y（对应 instance.targets）
    primal_certificate: tuple[Fraction, ...]  # 严格原始分数解向量 x（对应 instance.candidates）

    @property
    def integrality_gap_lower(self) -> Fraction:
        """精确整数间隙下界（当 LP 已精确锁定时即严格等于 OPT / LP*）。"""
        return Fraction(self.ilp_opt, 1) / self.lp_upper_cert

    @property
    def integrality_gap_upper(self) -> Fraction:
        """精确整数间隙上界（严格不小于 OPT / LP*）。"""
        return Fraction(self.ilp_opt, 1) / self.lp_lower_cert


def _build_sparse_cover_matrix(inst: LocalCoverInstance) -> csc_matrix:
    """构造稀疏 0/1 覆盖矩阵 A，行对应待覆盖目标，列对应候选邻居。"""
    rows: list[int] = []
    cols: list[int] = []
    for ti, cands in enumerate(inst.cover_rows):
        for ci in cands:
            rows.append(ti)
            cols.append(ci)
    data = np.ones(len(rows), dtype=np.float64)
    return csc_matrix(
        (data, (rows, cols)),
        shape=(inst.num_targets, inst.num_candidates),
    )


def certify_dual_vector(
    inst: LocalCoverInstance,
    y_float: Sequence[float],
    max_denominator: int = 10**7,
) -> tuple[Fraction, tuple[Fraction, ...]]:
    """将浮点对偶解转化为 100% 严格的精确有理数对偶证书。

    精确检验并保证：
    1. 每个分量 y[t] >= 0；
    2. 对每个候选列 c，sum_{t in col(c)} y[t] <= 1。
    由 LP 弱对偶定理，sum_t y[t] 必然严格 <= LP* <= OPT。
    """
    q_list: list[Fraction] = []
    for val in y_float:
        if val <= 0.0:
            q_list.append(Fraction(0))
        else:
            q_list.append(Fraction.from_float(float(val)).limit_denominator(max_denominator))

    # 精确计算每一列的对偶约束和，若超过 1 则统一按最大值缩放以绝对保真
    max_col_sum = Fraction(0)
    for col_targets in inst.cover_cols:
        col_sum = sum((q_list[ti] for ti in col_targets), Fraction(0))
        if col_sum > max_col_sum:
            max_col_sum = col_sum

    if max_col_sum > 1:
        y_cert = tuple(q / max_col_sum for q in q_list)
    else:
        y_cert = tuple(q_list)

    # 二次独立断言核验，杜绝任何逻辑漏洞
    for ci, col_targets in enumerate(inst.cover_cols):
        lhs = sum((y_cert[ti] for ti in col_targets), Fraction(0))
        if lhs > 1:
            raise AssertionError(f"对偶证书核验失败：候选列 {ci} 约束和 {lhs} > 1")
    for ti, yv in enumerate(y_cert):
        if yv < 0:
            raise AssertionError(f"对偶证书核验失败：目标 {ti} 对偶值 {yv} < 0")

    lb = sum(y_cert, Fraction(0))
    return lb, y_cert


def certify_primal_vector(
    inst: LocalCoverInstance,
    x_float: Sequence[float],
    max_denominator: int = 10**7,
) -> tuple[Fraction, tuple[Fraction, ...]]:
    """将浮点原始解转化为 100% 严格的精确有理数可行分数解。

    精确检验并保证：
    1. 每个分量 x[c] >= 0；
    2. 对每个待覆盖目标行 t，sum_{c in row(t)} x[c] >= 1。
    由此 sum_c x[c] 必然严格 >= LP*。
    """
    p_list: list[Fraction] = []
    for val in x_float:
        if val <= 0.0:
            p_list.append(Fraction(0))
        else:
            p_list.append(Fraction.from_float(float(val)).limit_denominator(max_denominator))

    min_row_sum: Fraction | None = None
    for row_cands in inst.cover_rows:
        row_sum = sum((p_list[ci] for ci in row_cands), Fraction(0))
        if min_row_sum is None or row_sum < min_row_sum:
            min_row_sum = row_sum

    if min_row_sum is None or min_row_sum == 0:
        # 极端兜底：每个目标选自身（必可行）
        x_cert = tuple(Fraction(1) for _ in range(inst.num_candidates))
    elif min_row_sum < 1:
        x_cert = tuple(p / min_row_sum for p in p_list)
    else:
        x_cert = tuple(p_list)

    # 二次独立断言核验
    for ti, row_cands in enumerate(inst.cover_rows):
        lhs = sum((x_cert[ci] for ci in row_cands), Fraction(0))
        if lhs < 1:
            raise AssertionError(f"原始 LP 证书核验失败：目标行 {ti} 覆盖和 {lhs} < 1")

    ub = sum(x_cert, Fraction(0))
    return ub, x_cert


def solve_and_certify_local(
    dist2: Sequence[Sequence[int]],
    inst: LocalCoverInstance,
    solve_ilp: bool = True,
) -> LocalCertResult:
    """求解单起点覆盖实例的 LP 与 ILP，并全部执行纯有理数/大整数精确核验。"""
    A = _build_sparse_cover_matrix(inst)
    n_t = inst.num_targets
    n_c = inst.num_candidates

    # 1. 求解原始 LP：min 1^T x s.t. (-A) x <= -1, x >= 0
    c_vec = np.ones(n_c, dtype=np.float64)
    res_primal = linprog(
        c=c_vec,
        A_ub=-A,
        b_ub=-np.ones(n_t, dtype=np.float64),
        bounds=(0.0, None),
        method="highs",
    )
    if not res_primal.success:
        raise RuntimeError(f"起点 {inst.source} 的原始 LP 求解失败：{res_primal.message}")

    # 2. 显式求解对偶 LP：max 1^T y s.t. A^T y <= 1, y >= 0（等价于 min -1^T y）
    res_dual = linprog(
        c=-np.ones(n_t, dtype=np.float64),
        A_ub=A.T.tocsc(),
        b_ub=np.ones(n_c, dtype=np.float64),
        bounds=(0.0, None),
        method="highs",
    )
    if not res_dual.success:
        raise RuntimeError(f"起点 {inst.source} 的对偶 LP 求解失败：{res_dual.message}")

    # 3. 纯有理数严格核验上下界证书
    lp_lb, y_cert = certify_dual_vector(inst, res_dual.x)
    lp_ub, x_cert = certify_primal_vector(inst, res_primal.x)
    if lp_lb > lp_ub:
        raise AssertionError(f"不可能事件：严格下界 {lp_lb} > 严格上界 {lp_ub}")

    # 4. 求解 0/1 整数规划并通过精确大整数距离核验
    if solve_ilp:
        integrality = np.ones(n_c, dtype=np.int8)
        constraints = LinearConstraint(A, lb=np.ones(n_t, dtype=np.float64), ub=np.inf)
        res_ilp = milp(
            c=c_vec,
            integrality=integrality,
            bounds=Bounds(0.0, 1.0),
            constraints=constraints,
        )
        if not res_ilp.success:
            raise RuntimeError(f"起点 {inst.source} 的 ILP 求解失败：{res_ilp.message}")
        selected = tuple(
            inst.candidates[ci]
            for ci, val in enumerate(res_ilp.x)
            if val > 0.5
        )
        ok, uncovered = verify_local_neighborhood(dist2, inst.source, selected)
        if not ok:
            raise AssertionError(
                f"起点 {inst.source} 的 ILP 解未通过精确整数覆盖校验！漏覆盖目标：{uncovered[:5]}"
            )
        ilp_opt = len(selected)
        ilp_proven = res_ilp.status == 0
    else:
        selected = inst.candidates
        ilp_opt = len(selected)
        ilp_proven = False

    return LocalCertResult(
        source=inst.source,
        lp_lower_cert=lp_lb,
        lp_upper_cert=lp_ub,
        lp_exact=(lp_lb == lp_ub),
        ilp_opt=ilp_opt,
        ilp_proven_optimal=ilp_proven,
        selected_neighbors=selected,
        dual_certificate=y_cert,
        primal_certificate=x_cert,
    )


def exact_2packing_lower_bound(inst: LocalCoverInstance) -> int:
    """用 ILP 精确求解单起点的最大两两不兼容目标数（2-packing / 独立集下界）。

    定义：挑尽量多的目标集合 T'，使得任意候选邻居至多覆盖 T' 中的 1 个目标。
    用于与精确 LP 分数下界做直接对比，凸显 LP 相比组合 2-packing 的优势。
    """
    A = _build_sparse_cover_matrix(inst)
    n_t = inst.num_targets
    n_c = inst.num_candidates
    # max 1^T z s.t. A^T z <= 1, z in {0, 1}
    res = milp(
        c=-np.ones(n_t, dtype=np.float64),
        integrality=np.ones(n_t, dtype=np.int8),
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(A.T.tocsc(), lb=-np.inf, ub=np.ones(n_c, dtype=np.float64)),
    )
    if not res.success:
        raise RuntimeError(f"2-packing ILP 求解失败：{res.message}")
    picked = [ti for ti, val in enumerate(res.x) if val > 0.5]
    # 精确检验两两不兼容
    picked_set = set(picked)
    for ci, col_targets in enumerate(inst.cover_cols):
        if len(col_targets & picked_set) > 1:
            raise AssertionError(f"2-packing 校验失败：候选 {ci} 同时覆盖了多个所选目标")
    return len(picked)
