r"""正道一核心引擎：显式利用欧氏坐标与极点对偶的多项式时间几何有效割平面（Geometric Cuts）。

数学基础（Voronoi 胞腔排除定理）：
固定起点 s（平移至原点 0），其余点 p_i in Z^d \ {0}。
定义每个候选点 u 的精确有理反演对偶点（Polar Inversion）：
    u^* := 2 * u / ||u||_2^2 in Q^d.
候选子集 S 严格覆盖全部目标，当且仅当原点 0 相对于 S 的闭 Voronoi 胞腔
    V_0(S) = { x in R^d : <u^*, x> <= 1, forall u in S }
不包含任何点 t in P \ {0}。

几何有效割与“自覆盖闭包”原理（100% 数学严格、无条件合法）：
在自诱导半空间覆盖中，每个目标点 t 本身也位于其可行覆盖行 R_t 中（自己覆盖自己）。
因此对任意由欧氏几何坐标圈出的核心候选窗口 W，定义其“自覆盖受控目标集”：
    T_tilde(W) := { t in P \ {s} : (R_t \ {t}) subseteq W },
以及对应的“自覆盖闭包窗口（Self-Covering Closure）”：
    W_bar := W union T_tilde(W).
显然对每个 t in T_tilde(W)，均有 R_t subseteq W_bar！
故任何合法 0/1 整数解 x in {0, 1}^m 在 W_bar 上选中的点数必为整数，且必须覆盖 T_tilde(W)。
只要对局部子问题 (W_bar, T_tilde(W)) 求得纯有理严格下界证书 LB(W_bar)（可纳入先前已认证的割平面），
则几何自覆盖闭包取整割：
    sum_{u in W_bar} x_u >= ceil(LB(W_bar))
100% 数学严格合法！

本模块实现三类多项式时间欧氏几何分离器（全部读取真实坐标 P in Z^d）：
- G1（极点球窗 / 目标与支持集近邻几何窗 + 自覆盖闭包）；
- G2（反演空间谱超平面切分窗 + 自覆盖闭包）：在反演点云 {u^*} 与当前分数支持集上沿多组几何/谱方向
  作 1D 线性投影，扫描半空间前缀/后缀窗口 W 并取自覆盖闭包 W_bar；
- G3（分数支持集诱导的几何局部团聚合 + 自覆盖闭包）：从紧行核心 (R_t \ {t}) 出发沿欧氏近邻合并扩张。

所有最终下界均经过 52 比特纯整数定点数拉格朗日弱对偶严格认证，保证 100% <= OPT！
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from math import ceil
from typing import Sequence

import numpy as np
from scipy.optimize import linprog
from scipy.sparse import csc_matrix

from src.exact_nav import IntPoint, LocalCoverInstance
from src.relaxations import (
    _assemble_moment_matrix,
    _certify_general_lp_lower_bound,
    _eigenvector_to_integer_psd_cut,
    _solve_ineqs_with_highs,
)


@dataclass(frozen=True)
class GeometricCutResult:
    """几何有效割平面求解与纯有理数严格认证结果。"""

    strategy_name: str
    num_candidates: int
    num_targets: int
    rounds_run: int
    cuts_added: int
    max_cut_rhs: int
    lp_val_float: float
    cert_lower_bound: Fraction       # 100% 纯有理数严格下界证书（<= OPT）
    x_solution: tuple[float, ...]
    cut_examples: tuple[tuple[int, int], ...]  # 若干代表性割平面的 (|W|, rhs)
    sdp_ignitions: int = 0                     # 触发 SDP 点火取整割的次数


def compute_polar_vectors_float(
    points: Sequence[IntPoint],
    source_id: int,
) -> tuple[np.ndarray, np.ndarray]:
    """计算平移后相对于起点 source_id 的目标坐标矩阵 T 与反演对偶坐标矩阵 U*（仅用于几何窗口提议）。

    注意：浮点反演坐标仅用于“提议候选窗口 W”；一旦窗口 W 确定，
    其受控目标集 T(W) 与有效割右端项 ceil(LB(W)) 100% 由精确 0/1 覆盖矩阵与严格有理证书算出，
    因此任何浮点误差绝对不可能污染割平面的数学合法性！
    """
    src = np.array(points[source_id], dtype=np.float64)
    others = [i for i in range(len(points)) if i != source_id]
    shifted = np.array([points[i] for i in others], dtype=np.float64) - src
    norms2 = np.sum(shifted * shifted, axis=1)
    norms2 = np.maximum(norms2, 1e-30)
    polar = (2.0 * shifted) / norms2[:, None]
    return shifted, polar


def _certify_subproblem_lb_exact(
    window_cands: frozenset[int],
    inst: LocalCoverInstance,
    existing_cuts: Sequence[tuple[frozenset[int], int]],
    row_sets: Sequence[frozenset[int]],
) -> Fraction:
    """对由窗口 W 诱导的局部子问题 (W, T(W))，结合已有合法子集割平面，
    求解并给出 100% 精确有理数下界证书 LB(W)（从而 ceil(LB(W)) 绝对合法！）。

    子问题定义：
    - 变量仅限于 c in W（共 |W| 个，0 <= x_c <= 1）；
    - 保留所有满足 R_t subseteq W 的目标覆盖约束 sum_{c in R_t} x_c >= 1；
    - 保留所有满足 W_old subseteq W 的已有严格合法割平面 sum_{c in W_old} x_c >= rhs_old。
    """
    w_list = sorted(window_cands)
    m_sub = len(w_list)
    if m_sub == 0:
        return Fraction(0)
    loc_map = {orig_c: idx for idx, orig_c in enumerate(w_list)}

    sub_ineqs: list[tuple[list[tuple[int, int]], int]] = []
    # 1. 受控原始目标行
    for rset in row_sets:
        if rset.issubset(window_cands):
            sub_ineqs.append(([(loc_map[c], 1) for c in sorted(rset)], 1))

    if not sub_ineqs:
        return Fraction(0)

    # 2. 完全落在 W 内部的已有严格合法割平面（实现多轮递归几何 CG 加强！）
    for cut_w, cut_rhs in existing_cuts:
        if cut_w.issubset(window_cands) and len(cut_w) < m_sub:
            sub_ineqs.append(([(loc_map[c], 1) for c in sorted(cut_w)], cut_rhs))

    # 快速下界预检：纯组合均值界（若单靠行总和/最大列度已能推出 > 1，无需过度耗时）
    _, u_dual, _ = _solve_ineqs_with_highs(m_sub, m_sub, sub_ineqs)
    return _certify_general_lp_lower_bound(m_sub, m_sub, sub_ineqs, u_dual, scale_bits=52)


def _exact_ceil_fraction(val: Fraction, eps_guard: Fraction = Fraction(1, 10**9)) -> int:
    """安全向上取整精确有理数：仅当 val 严格高于整数 k + eps_guard 时才取 k + 1。

    由于 val 已经是数学 100% 严格的 <= 真实子问题最优值，任何严格满足 val > k 的精确有理数
    （即便只大 10^-12）在数学上都绝对推出整数最优值 >= k + 1！
    保留 tiny guard 只是防止极微小的无意义割浪费迭代。
    """
    floor_v = val.numerator // val.denominator
    if val - Fraction(floor_v, 1) > eps_guard:
        return floor_v + 1
    return floor_v


def _self_covering_closure(
    core_w: frozenset[int],
    non_self_rows: Sequence[frozenset[int]],
    x_sol: np.ndarray,
    exclude_active_outside: bool = True,
) -> tuple[frozenset[int], int]:
    """对核心候选窗口 core_w 取“精准自覆盖闭包”：
        T_tilde(W) = { ti : (R_ti \\ {ti}) subseteq W  且 (ti in W 或 ti 不在外部高权重支持集) },
        W_bar = W union T_tilde(W).

    关键改进说明：
    - 若目标 ti 不在 core_w 内、但在当前分数解上本身是高权重候选（如 K_v^(k) 中的第 v 个集合点），
      若强行把 ti 吞入 W_bar，会把“v-1 个集合点之和 >= rhs”稀释成“全部 v 个集合点之和 >= rhs”！
    - 跳过该外部高权重目标 ti 的覆盖行（即不将 ti 纳入子问题），其余目标仍 100% 满足 R_t subseteq W_bar，
      故取整割依然 100% 无条件严格合法，同时彻底杜绝稀释效应！
    """
    extra: list[int] = []
    controlled_cnt = 0
    for ti, r_ns in enumerate(non_self_rows):
        if not r_ns.issubset(core_w):
            continue
        if ti not in core_w:
            if exclude_active_outside and float(x_sol[ti]) > 1e-4:
                continue
            extra.append(ti)
        controlled_cnt += 1
    if not extra:
        return core_w, controlled_cnt
    return core_w | frozenset(extra), controlled_cnt


def _propose_windows_g1_polar_balls(
    inst: LocalCoverInstance,
    dist2: Sequence[Sequence[int]],
    max_window_size: int,
    active_pool: Sequence[int] | None = None,
) -> list[frozenset[int]]:
    """分离器 G1：极点球窗 / 目标与活跃候选的欧氏近邻排序窗口。

    分别在全体候选点集与活跃候选子池（例如非零支持集）上按精确平方欧氏距离扫描前缀球窗 W。
    """
    windows: set[frozenset[int]] = set()
    cands = inst.candidates
    m = len(cands)
    pools: list[list[int]] = [list(range(m))]
    if active_pool is not None and 2 <= len(active_pool) < m:
        pools.append(list(active_pool))

    for pool in pools:
        cap = min(len(pool), max_window_size)
        # 1. 以目标点为球心
        for t_orig in inst.targets[: min(len(inst.targets), 80)]:
            order = sorted(pool, key=lambda ci: (dist2[cands[ci]][t_orig], ci))
            cur: set[int] = set()
            for ci in order[:cap]:
                cur.add(ci)
                if len(cur) >= 2:
                    windows.add(frozenset(cur))

        # 2. 以池内候选点为球心
        for ci_center in pool[: min(len(pool), 40)]:
            u_orig = cands[ci_center]
            order = sorted(pool, key=lambda ci: (dist2[cands[ci]][u_orig], ci))
            cur = set()
            for ci in order[:cap]:
                cur.add(ci)
                if len(cur) >= 2:
                    windows.add(frozenset(cur))

    return list(windows)


def _propose_windows_g2_polar_halfspaces(
    inst: LocalCoverInstance,
    shifted_t: np.ndarray,
    polar_u: np.ndarray,
    x_sol: np.ndarray,
    max_window_size: int,
) -> list[frozenset[int]]:
    """分离器 G2：反演对偶空间超平面投影切分窗口（含全体点云与支持集双视图谱方向）。

    在反演对偶点云 {u^*} 中沿多组几何方向作 1D 投影排序，
    同时在“全体候选点”和“当前分数支持集”上截断半空间前缀/后缀窗口 W！
    """
    m = inst.num_candidates
    supp = np.where(x_sol > 1e-6)[0]
    directions: list[np.ndarray] = []

    # 方向族 1：目标径向（对应精确反演超平面法向）
    for ti in range(min(len(shifted_t), 45)):
        directions.append(shifted_t[ti])

    # 方向族 2：分数支持集加权质心 + 加权协方差前 8 个主特征向量 + 支持集单个反演方向
    if len(supp) >= 2:
        w_supp = x_sol[supp]
        U_supp = polar_u[supp]
        directions.append(np.sum(U_supp * w_supp[:, None], axis=0))
        centered = U_supp - np.mean(U_supp, axis=0, keepdims=True)
        weighted = centered * np.sqrt(w_supp)[:, None]
        try:
            _, _, vt = np.linalg.svd(weighted, full_matrices=False)
            for row_v in vt[: min(8, len(vt))]:
                directions.append(row_v)
        except np.linalg.LinAlgError:
            pass
        for ci in supp[: min(len(supp), 25)]:
            directions.append(polar_u[int(ci)])

    pools: list[np.ndarray] = [np.arange(m, dtype=np.int64)]
    if 2 <= len(supp) < m:
        pools.append(supp.astype(np.int64))

    windows: set[frozenset[int]] = set()
    for dvec in directions:
        norm = float(np.linalg.norm(dvec))
        if norm < 1e-12:
            continue
        unit = dvec / norm
        for pool in pools:
            cap = min(len(pool), max_window_size)
            scores = polar_u[pool] @ unit
            order_desc = np.argsort(-scores, kind="stable")
            order_asc = np.argsort(scores, kind="stable")
            for order in (order_desc, order_asc):
                cur: set[int] = set()
                for local_i in order[:cap]:
                    cur.add(int(pool[local_i]))
                    if len(cur) >= 2:
                        windows.add(frozenset(cur))

    return list(windows)


def _propose_windows_g3_fractional_geom_clusters(
    inst: LocalCoverInstance,
    dist2: Sequence[Sequence[int]],
    x_sol: np.ndarray,
    non_self_rows: Sequence[frozenset[int]],
    max_window_size: int,
) -> list[frozenset[int]]:
    """分离器 G3：分数支持集引导的几何局部聚合窗（基于去自覆盖核心行 R_t \\ {t}）。

    思路：
    1. 提取当前分数解上紧的去自覆盖核心行 C_t = R_t \\ {t}（在超图嵌入里恰好就是 k 个顶点！）；
    2. 对每条紧核心行 C_t，将其与欧氏最近的高分支持集候选逐个扩张，
       以及单步加上支持集内任意一个候选点（精准构造大小 k+1 的局部阻塞团核心 W！）；
    3. 将两两重叠的紧核心行合并，并检查完整分数支持集本身。
    """
    windows: set[frozenset[int]] = set()
    cands = inst.candidates
    m = len(cands)
    supp_cands = [ci for ci in range(m) if x_sol[ci] > 1e-5]

    tight_cores: list[tuple[int, frozenset[int]]] = []
    for ti, r_ns in enumerate(non_self_rows):
        if len(r_ns) < 2 or len(r_ns) > max_window_size:
            continue
        r_sum = sum(float(x_sol[c]) for c in r_ns) + float(x_sol[ti])
        if r_sum <= 1.35:
            tight_cores.append((ti, r_ns))

    tight_sample = tight_cores[: min(len(tight_cores), 90)]

    # 1. 紧核心行 + 欧氏最近/高分支持集候选扩张
    for ti, cset in tight_sample:
        t_orig = inst.targets[ti]
        ext_order = sorted(
            (ci for ci in supp_cands if ci not in cset),
            key=lambda ci: (dist2[cands[ci]][t_orig], -float(x_sol[ci]), ci),
        )
        cur = set(cset)
        for add_c in ext_order[: min(10, max_window_size - len(cur))]:
            cur.add(add_c)
            if len(cur) <= max_window_size:
                windows.add(frozenset(cur))
        # 单点试探扩张（直接扫出大小为 |C_t| + 1 的全部几何近邻阻塞团）
        if len(cset) + 1 <= max_window_size:
            for add_c in ext_order[: min(24, len(ext_order))]:
                windows.add(cset | {add_c})

    # 2. 两两紧核心行取并集
    for i in range(min(len(tight_sample), 40)):
        _, c1 = tight_sample[i]
        for j in range(i + 1, min(len(tight_sample), 40)):
            _, c2 = tight_sample[j]
            if c1 & c2:
                u = c1 | c2
                if len(c1) < len(u) <= max_window_size:
                    windows.add(u)

    # 3. 支持集整体及其各单点扣减子集（针对高对称核心，如去掉 1~2 个点看剩余团！）
    if 2 <= len(supp_cands) <= max_window_size:
        supp_fs = frozenset(supp_cands)
        windows.add(supp_fs)
        if len(supp_cands) >= 3:
            for drop_c in supp_cands:
                windows.add(supp_fs - {drop_c})

    return list(windows)


def _certify_global_sdp1_with_cuts(
    m_vars: int,
    base_ineqs: Sequence[tuple[list[tuple[int, int]], int]],
    max_sdp_rounds: int = 25,
) -> Fraction:
    """在已加入全部几何割平面的系统上，执行带 1-阶 Lasserre 矩矩阵半正定割的 SA_2 + SDP_1 认证，
    返回 100% 经 52 比特纯整数定点数弱对偶严格认证的全局下界（<= OPT）。

    用途（SDP 点火器）：当纯 LP 递归几何割在高度对称整数平局（如强压 K_6^(3)）处熄火时，
    调用此函数求出全局严格下界 LB_sdp，若 ceil(LB_sdp) > 当前下界，即可合法生成全局整数割
        sum_{all c} x_c >= ceil(LB_sdp)
    重新点燃多米诺链！
    """
    m = m_vars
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

    # 1. 保留全部基础与已有几何割平面
    ineqs: list[tuple[list[tuple[int, int]], int]] = list(base_ineqs)

    # 2. 加入全部 McCormick 布尔乘积约束
    for a in range(m):
        for b in range(a + 1, m):
            pab = pair_idx[(a, b)]
            ineqs.append(([(a, 1), (pab, -1)], 0))
            ineqs.append(([(b, 1), (pab, -1)], 0))
            ineqs.append(([(pab, 1), (a, -1), (b, -1)], -1))

    # 3. 对全部原始单位覆盖行（rhs == 1）施加 2-轮 Sherali-Adams 提升
    for terms, rhs in base_ineqs:
        if rhs != 1:
            continue
        row = [idx for idx, cf in terms if cf == 1]
        row_set = set(row)
        for a in range(m):
            if a not in row_set:
                t_a = [(y_var(a, c), 1) for c in row]
                t_a.append((a, -1))
                ineqs.append((t_a, 0))
            cmap: dict[int, int] = {}
            for c in row:
                if c == a:
                    continue
                cmap[c] = cmap.get(c, 0) + 1
                yc = y_var(a, c)
                cmap[yc] = cmap.get(yc, 0) - 1
            cmap[a] = cmap.get(a, 0) + 1
            ineqs.append(([(idx, cf) for idx, cf in cmap.items() if cf != 0], 1))

    # 4. 迭代纯整数特征向量半正定割
    u_dual = np.zeros(len(ineqs), dtype=np.float64)
    for _ in range(max_sdp_rounds):
        x_sol, u_dual, _ = _solve_ineqs_with_highs(n_vars, m, ineqs)
        M = _assemble_moment_matrix(x_sol, m, pair_idx)
        eigvals, eigvecs = np.linalg.eigh(M)
        if float(eigvals[0]) >= -1e-5:
            break
        added = 0
        for idx in range(min(4, len(eigvals))):
            if float(eigvals[idx]) >= -1e-5:
                break
            cut = _eigenvector_to_integer_psd_cut(eigvecs[:, idx], m, pair_idx)
            lhs_chk = sum(float(cf) * float(x_sol[vi]) for vi, cf in cut[0])
            if lhs_chk < float(cut[1]) - 1.0:
                ineqs.append(cut)
                added += 1
        if added == 0:
            break

    return _certify_general_lp_lower_bound(n_vars, m, ineqs, u_dual, scale_bits=52)


def solve_with_geometric_cuts(
    points: Sequence[IntPoint],
    dist2: Sequence[Sequence[int]],
    inst: LocalCoverInstance,
    strategy: str = "G1+G2+G3",
    max_rounds: int = 12,
    max_window_size: int = 16,
    max_cuts_per_round: int = 40,
    ignite_with_sdp: bool = False,
    sdp_max_vars: int = 36,
) -> GeometricCutResult:
    """用指定几何分离器策略（G1 / G2 / G3 / G1+G2+G3 + 精准自覆盖闭包）执行多轮几何子区域取整割，
    可选启用 SDP 点火器（在纯 LP 几何割熄火时调用全局 SDP_1 认证并向上取整），
    最终输出 100% 经 52 比特纯整数定点数拉格朗日弱对偶认证的严格下界！
    """
    m = inst.num_candidates
    row_sets = [frozenset(r) for r in inst.cover_rows]
    # 预计算每行的“去自覆盖核心” R_t \ {t}（因为 candidates[i] == targets[i]）
    non_self_rows = [rset - {ti} for ti, rset in enumerate(row_sets)]
    shifted_t, polar_u = compute_polar_vectors_float(points, inst.source)

    # 初始系统：标准 SA_1 覆盖约束 sum_{c in R_t} x_c >= 1
    ineqs: list[tuple[list[tuple[int, int]], int]] = [
        ([(c, 1) for c in row], 1) for row in inst.cover_rows
    ]
    # 记录已加入的几何子集割：{W_bar: max_rhs}，供下一轮递归子问题复用！
    active_cuts: dict[frozenset[int], int] = {}

    use_g1 = "G1" in strategy
    use_g2 = "G2" in strategy
    use_g3 = "G3" in strategy

    x_sol = np.zeros(m, dtype=np.float64)
    u_dual = np.zeros(len(ineqs), dtype=np.float64)
    fun_val = 0.0
    rounds_run = 0
    total_cuts_added = 0
    sdp_ignitions = 0
    all_cands_fs = frozenset(range(m))

    for r_idx in range(1, max_rounds + 1):
        rounds_run = r_idx
        x_sol, u_dual, fun_val = _solve_ineqs_with_highs(m, m, ineqs)
        supp_list = [ci for ci in range(m) if x_sol[ci] > 1e-5]

        # 汇总各分离器提议的核心窗口，并均衡保留配额避免单一策略挤占评估预算
        core_windows: set[frozenset[int]] = set()
        per_strat_sets: list[list[frozenset[int]]] = []
        if use_g1:
            per_strat_sets.append(
                _propose_windows_g1_polar_balls(
                    inst, dist2, max_window_size=max_window_size, active_pool=supp_list
                )
            )
        if use_g2:
            per_strat_sets.append(
                _propose_windows_g2_polar_halfspaces(
                    inst, shifted_t, polar_u, x_sol, max_window_size=max_window_size
                )
            )
        if use_g3:
            per_strat_sets.append(
                _propose_windows_g3_fractional_geom_clusters(
                    inst, dist2, x_sol, non_self_rows, max_window_size=max_window_size
                )
            )
        for ws in per_strat_sets:
            core_windows.update(ws)

        # 对每个核心窗口同时考察“精准自覆盖闭包（不吞外部高分点）”与“原窗口本身”，去重优选
        closure_map: dict[frozenset[int], tuple[int, int]] = {}
        for core_w in core_windows:
            for exclude_active in (True, False):
                w_bar, ctrl_cnt = _self_covering_closure(
                    core_w, non_self_rows, x_sol, exclude_active_outside=exclude_active
                )
                if ctrl_cnt < 2:
                    continue
                prev_info = closure_map.get(w_bar)
                if prev_info is None or len(core_w) < prev_info[0]:
                    closure_map[w_bar] = (len(core_w), ctrl_cnt)

        # 按“各核心大小分层均摊”选出评估池，确保小窗口（k+1 团）与大窗口（递归爬坡）同步得到评估！
        buckets: dict[int, list[tuple[float, frozenset[int]]]] = {}
        for w_bar, (core_sz, _) in closure_map.items():
            cur_sum = sum(float(x_sol[c]) for c in w_bar)
            if cur_sum >= len(w_bar) - 1e-6:
                continue
            prev_rhs = active_cuts.get(w_bar, 0)
            frac_part = cur_sum - int(cur_sum)
            score = (0.0 if prev_rhs == 0 else -0.5) - abs(0.35 - frac_part) + 0.001 * len(w_bar)
            buckets.setdefault(core_sz, []).append((score, w_bar))

        eval_queue: list[frozenset[int]] = []
        bucket_keys = sorted(buckets.keys())
        for bk in bucket_keys:
            buckets[bk].sort(key=lambda item: item[0])
        max_eval = 600
        ptr = {bk: 0 for bk in bucket_keys}
        while len(eval_queue) < max_eval:
            progressed = False
            for bk in bucket_keys:
                idx = ptr[bk]
                if idx < len(buckets[bk]):
                    eval_queue.append(buckets[bk][idx][1])
                    ptr[bk] = idx + 1
                    progressed = True
                    if len(eval_queue) >= max_eval:
                        break
            if not progressed:
                break

        existing_cut_items = list(active_cuts.items())
        new_violated: list[tuple[float, frozenset[int], int]] = []

        for w_bar in eval_queue:
            cur_sum = sum(float(x_sol[c]) for c in w_bar)
            lb_sub = _certify_subproblem_lb_exact(w_bar, inst, existing_cut_items, row_sets)
            rhs_int = _exact_ceil_fraction(lb_sub)
            if rhs_int > active_cuts.get(w_bar, 0) and float(rhs_int) > cur_sum + 1e-5:
                violation = float(rhs_int) - cur_sum
                new_violated.append((violation, w_bar, rhs_int))
                if len(new_violated) >= max_cuts_per_round * 3:
                    break

        if not new_violated:
            # 纯 LP 几何割熄火时，若允许 SDP 点火器且规模在可控范围内，尝试用全局 SDP_1 认证向上取整点火！
            if ignite_with_sdp and m <= sdp_max_vars and sdp_ignitions < 2:
                lb_sdp = _certify_global_sdp1_with_cuts(m, ineqs)
                rhs_sdp = _exact_ceil_fraction(lb_sdp)
                if rhs_sdp > active_cuts.get(all_cands_fs, 0) and float(rhs_sdp) > fun_val + 1e-5:
                    active_cuts[all_cands_fs] = rhs_sdp
                    ineqs.append(([(c, 1) for c in range(m)], rhs_sdp))
                    total_cuts_added += 1
                    sdp_ignitions += 1
                    continue
            break

        # 按违背量降序并优先小闭包选取最锋利割平面
        new_violated.sort(key=lambda item: (-item[0], len(item[1])))
        added_now = 0
        for _, w_bar, rhs_int in new_violated[:max_cuts_per_round]:
            if rhs_int > active_cuts.get(w_bar, 0):
                active_cuts[w_bar] = rhs_int
                ineqs.append(([(c, 1) for c in sorted(w_bar)], rhs_int))
                total_cuts_added += 1
                added_now += 1
        if added_now == 0:
            break

    # 最终重新求解一次并用 52 比特纯整数定点数拉格朗日弱对偶严格认证全局下界！
    x_sol, u_dual, fun_val = _solve_ineqs_with_highs(m, m, ineqs)
    cert_lb = _certify_general_lp_lower_bound(m, m, ineqs, u_dual, scale_bits=52)

    examples = tuple(
        sorted(((len(w), rhs) for w, rhs in active_cuts.items()), key=lambda x: (-x[1], x[0]))[:6]
    )
    max_rhs = max(active_cuts.values(), default=1)

    return GeometricCutResult(
        strategy_name=strategy + ("+SDP点火" if ignite_with_sdp else ""),
        num_candidates=m,
        num_targets=inst.num_targets,
        rounds_run=rounds_run,
        cuts_added=total_cuts_added,
        max_cut_rhs=max_rhs,
        lp_val_float=fun_val,
        cert_lower_bound=cert_lb,
        x_solution=tuple(float(v) for v in x_sol),
        cut_examples=examples,
        sdp_ignitions=sdp_ignitions,
    )
