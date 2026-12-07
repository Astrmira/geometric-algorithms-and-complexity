"""斩杀线 B 核心引擎：高阶凸松弛层次（SA_2 与 SDP_1 / 1-阶 Lasserre）及纯有理数证书核验。

实现层次：
1. SA_1：标准集合覆盖 LP（由 src.lp_cert 提供）；
2. SA_2：完整 2-轮 Sherali-Adams LP 松弛（引入全部成对变量 y_{ab} = x_a x_b）；
   - 包含全部单条覆盖约束乘以 x_a 与 (1 - x_a) 所得的线性化不等式，
     以及全部 McCormick 布尔乘积约束；
   - 通过显式有理数对偶检验，给出 100% 数学严谨的 SA_2 下界证书！
3. SDP_1（SA_2 + 1-阶 Lasserre 矩矩阵半正定约束 M_1(x, Y) >= 0）：
   - 矩矩阵 M_1 = [[1, x^T], [x, Y]]，其中对角元 Y_{aa} = x_a，非对角元 Y_{ab} = y_{ab}；
   - 采用“迭代最小特征向量有理割平面法（Rational Eigenvector Cutting Planes）”：
     每轮求出当前解的最小特征值 lambda_min 与对应特征向量 v，将 v 有理化后加入
     合法半正定线性不等式 v^T M_1(x, Y) v >= 0；
   - 因为每条割平面均为精确有理系数的线性约束，在收敛到 lambda_min >= -tol 后，
     仍可通过纯 Fraction 弱对偶严格核验得到 100% 零浮点误差的有效下界证书！

性能优化说明：
- 对候选列做精确“支配列约简（Exact Column Dominance）”选项：
  若候选 c1 覆盖的目标集合是 c2 的严格子集（或相等且索引更大），
  则存在不选 c1 的最优整数解与最优 SA_1/SA_2/SDP_1 解（注意：单点覆盖所有列成本均为 1！），
  约简后问题规模从 n 骤降至核心候选数（如仅剩超图顶点数 v），可让 SA_2 与 SDP_1 毫秒级跑通！
  为保证绝对严谨，同时提供不做约简的开关以便交叉互验。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from typing import Sequence

import numpy as np
from scipy.optimize import linprog
from scipy.sparse import csc_matrix

from src.exact_nav import LocalCoverInstance


@dataclass(frozen=True)
class ReducedCover:
    """经过精确无损约简后的单起点覆盖子问题。"""

    kept_candidates: tuple[int, ...]      # 保留的原始候选位置索引
    kept_targets: tuple[int, ...]         # 保留的原始目标位置索引
    cover_rows: tuple[tuple[int, ...], ...]  # 行索引 0..num_t-1 -> 保留候选索引 0..num_c-1
    cover_cols: tuple[frozenset[int], ...]   # 列索引 0..num_c-1 -> 保留目标索引集合


def exact_dominance_reduce(inst: LocalCoverInstance) -> ReducedCover:
    """无损的精确行列支配约简（不改变 OPT、SA_1、SA_2、SDP_1 的精确最优值）。

    规则（因为所有候选列单位成本均为 1）：
    1. 行支配（目标冗余）：若目标行 t1 的可行候选集 R(t1) 是 R(t2) 的子集，则覆盖 t1 自动覆盖 t2，可删 t2。
    2. 列支配（候选冗余）：若候选列 c1 的覆盖目标集 C(c1) 是 C(c2) 的子集，则任何方案中把 c1 的权重转移到 c2
       不增加目标值且只增不减所有覆盖率，可删 c1。
    循环执行直至不动点。
    """
    active_rows = list(range(inst.num_targets))
    active_cols = list(range(inst.num_candidates))

    row_sets = {ti: set(inst.cover_rows[ti]) for ti in active_rows}
    col_sets = {ci: set(inst.cover_cols[ci]) for ci in active_cols}

    changed = True
    while changed:
        changed = False

        # 1. 删除被支配的行（若 R(t1) <= R(t2)，删除 t2）
        rows_sorted = sorted(active_rows, key=lambda t: (len(row_sets[t]), t))
        kept_r: list[int] = []
        for t in rows_sorted:
            rt = row_sets[t]
            if any(row_sets[prev].issubset(rt) for prev in kept_r):
                changed = True
            else:
                kept_r.append(t)
        if len(kept_r) != len(active_rows):
            active_rows = kept_r
            active_row_set = set(active_rows)
            for c in active_cols:
                col_sets[c] &= active_row_set

        # 2. 删除被支配的列（若 C(c1) <= C(c2)，删除 c1）
        cols_sorted = sorted(active_cols, key=lambda c: (-len(col_sets[c]), c))
        kept_c: list[int] = []
        for c in cols_sorted:
            cc = col_sets[c]
            if not cc:
                changed = True
                continue
            if any(cc.issubset(col_sets[prev]) for prev in kept_c):
                changed = True
            else:
                kept_c.append(c)
        if len(kept_c) != len(active_cols):
            active_cols = kept_c
            active_col_set = set(active_cols)
            for t in active_rows:
                row_sets[t] &= active_col_set

    active_rows.sort()
    active_cols.sort()
    col_map = {orig_c: idx for idx, orig_c in enumerate(active_cols)}
    row_map = {orig_t: idx for idx, orig_t in enumerate(active_rows)}

    new_rows = tuple(tuple(sorted(col_map[c] for c in row_sets[t])) for t in active_rows)
    new_cols = tuple(frozenset(row_map[t] for t in col_sets[c]) for c in active_cols)

    return ReducedCover(
        kept_candidates=tuple(active_cols),
        kept_targets=tuple(active_rows),
        cover_rows=new_rows,
        cover_cols=new_cols,
    )


def _no_reduce(inst: LocalCoverInstance) -> ReducedCover:
    """不做任何约简的直通封装，供严谨对照检验使用。"""
    return ReducedCover(
        kept_candidates=tuple(range(inst.num_candidates)),
        kept_targets=tuple(range(inst.num_targets)),
        cover_rows=inst.cover_rows,
        cover_cols=inst.cover_cols,
    )


@dataclass(frozen=True)
class HierarchyCertResult:
    """高阶凸松弛（SA_2 或 SDP_1）的精确认证结果。"""

    method: str
    num_vars_x: int
    num_targets_reduced: int
    num_constraints: int
    lp_val_float: float          # HiGHS 求解器浮点值（仅作参考）
    cert_lower_bound: Fraction   # 100% 纯有理数严格认证的下界（<= 真实松弛最优值 <= OPT）
    x_solution: tuple[float, ...]
    min_eigenvalue: float | None = None  # 仅 SDP_1 有值：最终矩矩阵 M_1 的最小特征值
    sdp_cuts_added: int = 0              # 仅 SDP_1 有值：加入的有理特征向量割平面数量


def _build_sa2_linear_system(
    rc: ReducedCover,
) -> tuple[
    int,
    dict[tuple[int, int], int],
    list[tuple[list[tuple[int, int]], int]],
]:
    """构造完整 2-轮 Sherali-Adams 的纯整数不等式列表（零分母膨胀！）。

    变量布局（共 m + m*(m-1)/2 个变量，均在 [0, 1] 内）：
    - 索引 0 .. m-1：单变量 x_a
    - 索引 m .. N-1：成对变量 y_{a,b}（a < b），表示 x_a * x_b

    每条不等式以 ([(var_idx, coef_int), ...], rhs_int) 表示：
        sum(coef_int * var) >= rhs_int
    """
    m = len(rc.kept_candidates)
    pair_idx: dict[tuple[int, int], int] = {}
    cur = m
    for a in range(m):
        for b in range(a + 1, m):
            pair_idx[(a, b)] = cur
            cur += 1
    n_vars = cur

    def y_var(a: int, b: int) -> int:
        if a == b:
            return a
        return pair_idx[(a, b)] if a < b else pair_idx[(b, a)]

    ineqs: list[tuple[list[tuple[int, int]], int]] = []

    # 1. 原始覆盖约束：sum_{c in R_t} x_c >= 1
    for row in rc.cover_rows:
        ineqs.append(([(c, 1) for c in row], 1))

    # 2. McCormick 布尔乘积约束（对全部 a < b）：
    #    x_a - y_{ab} >= 0
    #    x_b - y_{ab} >= 0
    #    y_{ab} - x_a - x_b >= -1
    for a in range(m):
        for b in range(a + 1, m):
            pab = pair_idx[(a, b)]
            ineqs.append(([(a, 1), (pab, -1)], 0))
            ineqs.append(([(b, 1), (pab, -1)], 0))
            ineqs.append(([(pab, 1), (a, -1), (b, -1)], -1))

    # 3. 2-轮 Sherali-Adams 提升约束：对每条覆盖行 R_t 与每个候选 a
    for row in rc.cover_rows:
        row_set = set(row)
        for a in range(m):
            # 3a. 乘以 x_a：sum_{c in R_t} y_{a, c} - x_a >= 0
            if a not in row_set:
                terms = [(y_var(a, c), 1) for c in row]
                terms.append((a, -1))
                ineqs.append((terms, 0))

            # 3b. 乘以 (1 - x_a)：sum_{c in R_t \ {a}} (x_c - y_{a, c}) + x_a >= 1
            coef_map: dict[int, int] = {}
            for c in row:
                if c == a:
                    continue
                coef_map[c] = coef_map.get(c, 0) + 1
                yc = y_var(a, c)
                coef_map[yc] = coef_map.get(yc, 0) - 1
            coef_map[a] = coef_map.get(a, 0) + 1
            terms_b = [(idx, cf) for idx, cf in coef_map.items() if cf != 0]
            ineqs.append((terms_b, 1))

    return n_vars, pair_idx, ineqs


def _certify_general_lp_lower_bound(
    n_vars: int,
    m_obj: int,
    ineqs: Sequence[tuple[list[tuple[int, int]], int]],
    dual_u_float: Sequence[float],
    scale_bits: int = 52,
) -> Fraction:
    """基于纯整数定点数的 100% 严格拉格朗日/弱对偶下界证书（零分母膨胀、极速）。

    数学原理：
    将非负对偶乘子量化为精确有理数 u_i = U_i / S（其中 S = 2^{scale_bits}，U_i >= 0 为整数）。
    由于每条不等式 a_i^T x >= b_i 的系数与右端项均为精确整数，令
        R_j = (S if j < m_obj else 0) - sum_i U_i * a_{ij},
    则对任意满足 A x >= b 且 0 <= x <= 1 的可行解 x，恒有：
        c^T x >= (sum_i U_i * b_i + sum_j min(0, R_j)) / S.
    全程仅做纯 Python int 运算，最后除一次 S 转为精确 Fraction，100% 数学严谨！
    """
    S = 1 << scale_bits
    ut_b_int = 0
    at_u_int = [0] * n_vars

    for val, (terms, rhs) in zip(dual_u_float, ineqs):
        if val <= 0.0:
            continue
        ui = int(round(float(val) * S))
        if ui <= 0:
            continue
        ut_b_int += ui * rhs
        for var_idx, coef in terms:
            at_u_int[var_idx] += ui * coef

    penalty_int = 0
    for j in range(n_vars):
        cj_scaled = S if j < m_obj else 0
        rj_scaled = cj_scaled - at_u_int[j]
        if rj_scaled < 0:
            penalty_int += rj_scaled

    return Fraction(ut_b_int + penalty_int, S)


def _solve_ineqs_with_highs(
    n_vars: int,
    m_obj: int,
    ineqs: Sequence[tuple[list[tuple[int, int]], int]],
) -> tuple[np.ndarray, np.ndarray, float]:
    """用 SciPy HiGHS 求解 min sum_{a < m_obj} x_a s.t. A x >= b, 0 <= x <= 1，
    并返回 (原始解 x, 对应不等式的非负对偶乘子 u >= 0, 浮点目标值)。
    """
    rows: list[int] = []
    cols: list[int] = []
    vals: list[float] = []
    b_ub = np.empty(len(ineqs), dtype=np.float64)

    # linprog 使用 A_ub x <= b_ub，故将 A x >= b 写为 (-A) x <= (-b)
    # 若某条整数割平面系数幅值很大，按行内最大绝对值仅对送入 HiGHS 的浮点矩阵做正标量归一，
    # 保证求解器数值稳定，同时记录行缩放因子以精准还原对偶乘子！
    row_scales = np.ones(len(ineqs), dtype=np.float64)
    for ri, (terms, rhs) in enumerate(ineqs):
        max_abs = max((abs(cf) for _, cf in terms), default=1)
        if abs(rhs) > max_abs:
            max_abs = abs(rhs)
        scale = float(max_abs) if max_abs > 1024 else 1.0
        row_scales[ri] = scale
        b_ub[ri] = -float(rhs) / scale
        for var_idx, coef in terms:
            rows.append(ri)
            cols.append(var_idx)
            vals.append(-float(coef) / scale)

    A_ub = csc_matrix((vals, (rows, cols)), shape=(len(ineqs), n_vars))
    c_vec = np.zeros(n_vars, dtype=np.float64)
    c_vec[:m_obj] = 1.0

    res = linprog(
        c=c_vec,
        A_ub=A_ub,
        b_ub=b_ub,
        bounds=(0.0, 1.0),
        method="highs",
    )
    if not res.success:
        raise RuntimeError(f"HiGHS 求解高阶松弛失败：{res.message}")

    # HiGHS 对 (A / scale) x >= (b / scale) 返回的对偶需除以 scale 还原回原整数不等式 A x >= b
    if res.ineqlin is not None and res.ineqlin.marginals is not None:
        u_dual = np.maximum(0.0, -res.ineqlin.marginals) / row_scales
    else:
        u_dual = np.zeros(len(ineqs), dtype=np.float64)

    return res.x, u_dual, float(res.fun)


def solve_and_certify_sa2(
    inst: LocalCoverInstance,
    use_dominance_reduction: bool = True,
) -> HierarchyCertResult:
    """求解并纯有理数严格认证单起点覆盖的 2-轮 Sherali-Adams (SA_2) 松弛下界。"""
    rc = exact_dominance_reduce(inst) if use_dominance_reduction else _no_reduce(inst)
    m = len(rc.kept_candidates)
    n_vars, _, ineqs = _build_sa2_linear_system(rc)

    x_sol, u_dual, fun_val = _solve_ineqs_with_highs(n_vars, m, ineqs)
    cert_lb = _certify_general_lp_lower_bound(n_vars, m, ineqs, u_dual)

    return HierarchyCertResult(
        method="SA_2",
        num_vars_x=m,
        num_targets_reduced=len(rc.kept_targets),
        num_constraints=len(ineqs),
        lp_val_float=fun_val,
        cert_lower_bound=cert_lb,
        x_solution=tuple(float(v) for v in x_sol[:m]),
    )


def _assemble_moment_matrix(
    x_sol: np.ndarray,
    m: int,
    pair_idx: dict[tuple[int, int], int],
) -> np.ndarray:
    """组装 1-阶 Lasserre 矩矩阵 M_1(x, Y)（维度 (m+1) x (m+1)）。"""
    M = np.zeros((m + 1, m + 1), dtype=np.float64)
    M[0, 0] = 1.0
    for a in range(m):
        xa = float(x_sol[a])
        M[0, a + 1] = xa
        M[a + 1, 0] = xa
        M[a + 1, a + 1] = xa
    for (a, b), idx in pair_idx.items():
        yab = float(x_sol[idx])
        M[a + 1, b + 1] = yab
        M[b + 1, a + 1] = yab
    return M


def _eigenvector_to_integer_psd_cut(
    eigvec: np.ndarray,
    m: int,
    pair_idx: dict[tuple[int, int], int],
    quant_scale: int = 1024,
) -> tuple[list[tuple[int, int]], int]:
    """将特征向量 v 量化为纯整数向量 z in Z^{m+1}，构造 100% 合法的纯整数半正定割平面：
        z^T M_1(x, Y) z >= 0.

    由于不等式齐次，直接用纯整数向量 z 展开后，全部系数与右端项均为纯整数 int，
    既保证对任意 0/1 整数解（以及任意 M_1 >= 0 矩阵）100% 合法，又彻底杜绝分母膨胀！
    """
    z = [int(round(float(v) * quant_scale)) for v in eigvec]
    z0 = z[0]
    terms: list[tuple[int, int]] = []
    for a in range(m):
        za = z[a + 1]
        coef_a = 2 * z0 * za + za * za
        if coef_a != 0:
            terms.append((a, coef_a))
    for (a, b), idx in pair_idx.items():
        coef_ab = 2 * z[a + 1] * z[b + 1]
        if coef_ab != 0:
            terms.append((idx, coef_ab))
    rhs = -(z0 * z0)
    return terms, rhs


def solve_and_certify_sdp1(
    inst: LocalCoverInstance,
    use_dominance_reduction: bool = True,
    eig_tol: float = 1e-5,
    max_rounds: int = 40,
    max_cuts_per_round: int = 4,
) -> HierarchyCertResult:
    """求解并纯有理数严格认证 SA_2 + M_1(x, Y) >= 0（1-阶 Lasserre / 加强 LS_+ SDP）。

    通过迭代添加纯整数特征向量割平面逼近半正定锥，
    最终输出的下界 cert_lower_bound 经过纯整数定点数拉格朗日弱对偶认证，
    数学上 100% 严格 <= SDP_1* <= OPT！
    """
    rc = exact_dominance_reduce(inst) if use_dominance_reduction else _no_reduce(inst)
    m = len(rc.kept_candidates)
    n_vars, pair_idx, ineqs = _build_sa2_linear_system(rc)

    cuts_added = 0
    min_eig = 0.0
    x_sol = np.zeros(n_vars, dtype=np.float64)
    u_dual = np.zeros(len(ineqs), dtype=np.float64)
    fun_val = 0.0

    for _ in range(max_rounds):
        x_sol, u_dual, fun_val = _solve_ineqs_with_highs(n_vars, m, ineqs)
        M = _assemble_moment_matrix(x_sol, m, pair_idx)
        eigvals, eigvecs = np.linalg.eigh(M)
        min_eig = float(eigvals[0])
        if min_eig >= -eig_tol:
            break

        # 将所有显著为负的特征方向批量转为纯整数半正定割平面加入系统
        added_this_round = 0
        for idx in range(len(eigvals)):
            if eigvals[idx] >= -eig_tol or added_this_round >= max_cuts_per_round:
                break
            vec = eigvecs[:, idx]
            cut = _eigenvector_to_integer_psd_cut(vec, m, pair_idx)
            # 确认整数量化后在当前解上仍被显著违背，避免无效割
            lhs_check = sum(float(cf) * float(x_sol[vi]) for vi, cf in cut[0])
            if lhs_check < float(cut[1]) - 1.0:
                ineqs.append(cut)
                cuts_added += 1
                added_this_round += 1
        if added_this_round == 0:
            break

    # 最终用纯整数定点数拉格朗日弱对偶认证严格下界
    cert_lb = _certify_general_lp_lower_bound(n_vars, m, ineqs, u_dual)

    return HierarchyCertResult(
        method="SDP_1(SA_2+M1>=0)",
        num_vars_x=m,
        num_targets_reduced=len(rc.kept_targets),
        num_constraints=len(ineqs),
        lp_val_float=fun_val,
        cert_lower_bound=cert_lb,
        x_solution=tuple(float(v) for v in x_sol[:m]),
        min_eigenvalue=min_eig,
        sdp_cuts_added=cuts_added,
    )
