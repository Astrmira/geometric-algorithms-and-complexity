r"""高维全局非局部工具引擎：全局最短奇圈 + F_2/F_3 奇偶近偶覆盖割 + 全局谱下界。

全部针对“局部树状、高围长、极低度、全局整数平局”的终极 Boss 设计，
所有割平面均直接作用于完整原始覆盖空间（无需列支配假设），
并最终全部经 52 比特纯整数定点数拉格朗日弱对偶严格认证（100% 保证 <= OPT）！

三大核心非局部武器：
1. 全局最短奇圈精确分离器（Global Weighted Odd-Cycle Dijkstra）：
   - 针对覆盖矩阵中全部 2-元核心行 R_e = {u, v, e}，构造二分双层图 V x {0, 1}，
     边权 w(e) = (x_u + x_v)/2 + x_e - 1/2 >= 0；
   - 任意 (u, 0) -> (u, 1) 长度 < 1/2 的最短路即对应全图最违背的任意长度奇圈（5、7、9、…），
     直接生成 100% 合法纯整数全局割：sum_{v in C} x_v + sum_{e in C} x_e >= (|C| + 1) / 2。

2. 全局 F_2 奇偶 / 近偶覆盖割分离器（Global F_2-Parity / Near-Even-Cover Cut）：
   - 对当前紧/近紧覆盖行 E_near 的去自覆盖核心关联矩阵 B（模 2）执行位运算高斯消元；
   - 附加奇大小约束 1^T z = 1 (mod 2)，系统求解：
     * q = 0（纯奇大小 Even Cover）：B z = 0；
     * q = 1（单点奇边界）：B z = e_u（满足 x_u < 1）；
     * q = 2（双点奇边界）：B z = e_u + e_w（满足 x_u + x_w < 1）；
     * q = 3（三点奇边界）：B z = e_u + e_w + e_y（满足 x_u + x_w + x_y < 1）；
   - 并通过偶大小零空间基向量做贪心降松弛与多样性展开，输出纯整数 Chvatal-Gomory 全局割：
       sum_u ceil(d_C(u) / 2) * x_u >= ceil(|C| / 2).

3. 全局 F_3 模 3 奇偶割分离器（Global F_3-Parity Cut，专攻 3-与 4-一致高围长超图！）：
   - 在有限域 F_3 上对核心关联矩阵 B 执行精确高斯消元，搜寻 |C| != 0 (mod 3)
     且模 3 边界稀疏（0 点或 1~2 点非零余数）的全局超边组合 C，生成 100% 合法割：
       sum_u ceil(d_C(u) / 3) * x_u >= ceil(|C| / 3).

4. 谱下界参考器（Hoffman 特征值界，针对 k=2 正则/近正则图提供独立全局谱参照）。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
import heapq
import random
from typing import Sequence

import numpy as np

from src.exact_nav import LocalCoverInstance
from src.relaxations import _certify_general_lp_lower_bound, _solve_ineqs_with_highs


@dataclass(frozen=True)
class NonLocalCutResult:
    """全局非局部割平面求解与纯有理数严格认证结果。"""

    strategy_name: str
    rounds_run: int
    cuts_odd_cycle: int
    cuts_f2_parity: int
    cuts_f3_parity: int
    lp_val_float: float
    cert_lower_bound: Fraction       # 100% 纯有理数严格下界证书（<= OPT）
    x_solution: tuple[float, ...]
    max_cut_len: int                 # 抓出的最长非局部全局结构边数 |C|（用于验证跨越围长！）
    sample_cut_lengths: tuple[int, ...]


def _make_cg_mod_r_cut(
    selected_rows: Sequence[int],
    cover_rows: Sequence[tuple[int, ...]],
    modulus: int,
) -> tuple[list[tuple[int, int]], int]:
    """根据选定的原始行集合 selected_rows（记 |C| = len），精确构造模 r 的 Chvatal-Gomory 纯整数割：
        sum_u ceil(d_C(u) / r) * x_u >= ceil(|C| / r).

    由于直接基于完整原始覆盖行 R_t 累加再除以 r 向上取整，
    该不等式对任意 0/1 可行整数解 100% 无条件严格成立（零假设、零浮点误差）！
    """
    L = len(selected_rows)
    counts: dict[int, int] = {}
    for ti in selected_rows:
        for u in cover_rows[ti]:
            counts[u] = counts.get(u, 0) + 1
    terms = [
        (u, (cnt + modulus - 1) // modulus)
        for u, cnt in sorted(counts.items())
    ]
    rhs = (L + modulus - 1) // modulus
    return terms, rhs


def _cut_violation(
    terms: Sequence[tuple[int, int]],
    rhs: int,
    x_sol: np.ndarray,
) -> float:
    """计算当前分数解 x_sol 对割平面 sum(coef * x) >= rhs 的违背量（> 0 表示严格违背）。"""
    lhs = sum(cf * float(x_sol[u]) for u, cf in terms)
    return float(rhs) - lhs


def separate_global_odd_cycles(
    inst: LocalCoverInstance,
    non_self_rows: Sequence[tuple[int, ...]],
    x_sol: np.ndarray,
    tol: float = 1e-4,
    max_cuts: int = 30,
) -> list[tuple[list[tuple[int, int]], int, int]]:
    """重炮 ①：基于二分双层图 Dijkstra 的全局最短奇圈精确分离器。

    返回列表元素为 (terms, rhs, cycle_len)。
    """
    # 收集所有核心长度为 2 的行（对应图的边 e = (u, v)，原始行 R_ti 包含 {u, v, ti}）
    edges_2: list[tuple[int, int, int, float]] = []
    nodes_set: set[int] = set()
    for ti, core in enumerate(non_self_rows):
        if len(core) != 2:
            continue
        u, v = core[0], core[1]
        # 边权 w = (x_u + x_v)/2 + x_ti - 1/2 >= 0
        w = 0.5 * (float(x_sol[u]) + float(x_sol[v])) + float(x_sol[ti]) - 0.5
        if w < 0.0:
            w = 0.0
        if w < 0.5:  # 单边权重已 >= 0.5 不可能构成总权 < 0.5 的违背奇圈
            edges_2.append((u, v, ti, w))
            nodes_set.add(u)
            nodes_set.add(v)

    if not edges_2:
        return []

    adj: dict[int, list[tuple[int, int, float]]] = {u: [] for u in nodes_set}
    for u, v, ti, w in edges_2:
        adj[u].append((v, ti, w))
        adj[v].append((u, ti, w))

    found_cycles: dict[frozenset[int], tuple[float, list[tuple[int, int]], int, int]] = {}
    nodes_sorted = sorted(nodes_set)

    for src in nodes_sorted:
        # 二分双层图状态：(node, parity in {0, 1})
        dist: dict[tuple[int, int], float] = {(src, 0): 0.0}
        parent: dict[tuple[int, int], tuple[tuple[int, int], int]] = {}
        pq: list[tuple[float, int, int]] = [(0.0, src, 0)]

        while pq:
            d, u, par = heapq.heappop(pq)
            if d >= 0.5 - tol:
                break
            if d > dist.get((u, par), 1e9) + 1e-12:
                continue
            if u == src and par == 1:
                # 还原奇闭路上的边索引（若为非简单奇闭路，仍提取内部真简单奇圈或直接用整条奇闭路边集）
                walk_rows: list[int] = []
                cur_state = (src, 1)
                while cur_state != (src, 0):
                    prev_state, row_ti = parent[cur_state]
                    walk_rows.append(row_ti)
                    cur_state = prev_state
                # 抵消重复走过的偶数次边，保留真正出现奇数次的边集合（长度必仍为奇数！）
                parity_edges: set[int] = set()
                for row_ti in walk_rows:
                    if row_ti in parity_edges:
                        parity_edges.remove(row_ti)
                    else:
                        parity_edges.add(row_ti)
                if len(parity_edges) >= 3 and len(parity_edges) % 2 == 1:
                    key = frozenset(parity_edges)
                    if key not in found_cycles:
                        terms, rhs = _make_cg_mod_r_cut(sorted(key), inst.cover_rows, modulus=2)
                        viol = _cut_violation(terms, rhs, x_sol)
                        if viol > tol:
                            found_cycles[key] = (viol, terms, rhs, len(key))
                break

            npar = 1 - par
            for nxt, row_ti, w in adj[u]:
                nd = d + w
                if nd < 0.5 - tol and nd < dist.get((nxt, npar), 1e9) - 1e-12:
                    dist[(nxt, npar)] = nd
                    parent[(nxt, npar)] = ((u, par), row_ti)
                    heapq.heappush(pq, (nd, nxt, npar))

    ranked = sorted(found_cycles.values(), key=lambda item: (-item[0], item[3]))
    return [(terms, rhs, clen) for _, terms, rhs, clen in ranked[:max_cuts]]


def _f2_rref_solve_system(
    num_vars: int,
    row_masks: Sequence[int],
) -> tuple[list[tuple[int, int, int]], list[int]]:
    """对 F_2 矩阵 A（每行用一个 Python 任意精度 int bitmask 表示，共 num_vars 列）做精确 RREF，
    同时追踪行变换组合掩码 trans_mask，使得对任意新右端项 b 都能 O(num_rows) 瞬时求解 A z = b！

    返回：
    - rref_rows: 列表元素为 (pivot_col, reduced_row_mask, transform_mask)，
      其中 pivot_col == -1 表示零行（用于快速检验右端项 b 是否相容！）；
    - null_basis: 零空间全部基向量（每个基向量为长度为 num_vars 的 int bitmask）。
    """
    # 每行记录 (row_mask, transform_mask)，初始第 i 行 transform_mask = 1 << i
    rows = [[mask, 1 << i] for i, mask in enumerate(row_masks)]
    n_rows = len(rows)
    pivots: list[tuple[int, int]] = []  # (row_idx, pivot_col)
    r = 0

    for col in range(num_vars):
        if r >= n_rows:
            break
        bit = 1 << col
        piv = -1
        for i in range(r, n_rows):
            if rows[i][0] & bit:
                piv = i
                break
        if piv == -1:
            continue
        rows[r], rows[piv] = rows[piv], rows[r]
        # 用主元行消去其余所有行（上下同时消，直达 RREF！）
        piv_mask, piv_trans = rows[r]
        for i in range(n_rows):
            if i != r and (rows[i][0] & bit):
                rows[i][0] ^= piv_mask
                rows[i][1] ^= piv_trans
        pivots.append((r, col))
        r += 1

    rref_out: list[tuple[int, int, int]] = []
    piv_row_map = {ri: col for ri, col in pivots}
    piv_cols = {col for _, col in pivots}
    for i, (rmask, tmask) in enumerate(rows):
        rref_out.append((piv_row_map.get(i, -1), rmask, tmask))

    # 提取全部零空间基向量
    null_basis: list[int] = []
    for free_col in range(num_vars):
        if free_col in piv_cols:
            continue
        vec = 1 << free_col
        free_bit = 1 << free_col
        for ri, pcol in pivots:
            if rows[ri][0] & free_bit:
                vec |= 1 << pcol
        null_basis.append(vec)

    return rref_out, null_basis


def _f2_solve_for_rhs(
    rref_rows: Sequence[tuple[int, int, int]],
    rhs_mask: int,
) -> int | None:
    """利用预计算好的 RREF 行变换掩码，瞬时求线性方程组 A z = rhs_mask (mod 2) 的特解 z_mask。"""
    z_mask = 0
    for pcol, _, tmask in rref_rows:
        # 计算 (tmask 和 rhs_mask 的按位与) 的奇偶性
        val = (tmask & rhs_mask).bit_count() & 1
        if pcol == -1:
            if val != 0:
                return None  # 出现 0 = 1，无解！
        elif val:
            z_mask |= 1 << pcol
    return z_mask


def _reduce_f2_solution_with_nullspace(
    z_mask: int,
    even_null_basis: Sequence[int],
    edge_slacks: Sequence[float],
    max_passes: int = 2,
) -> int:
    """利用偶大小零空间基向量对特解 z_mask 做贪心降松弛与短支撑约简（严格保持奇偶边界与奇大小不变！）。"""
    cur = z_mask

    def score(mask: int) -> tuple[float, int]:
        s_sum = 0.0
        tmp = mask
        while tmp:
            lsb = tmp & -tmp
            idx = lsb.bit_length() - 1
            s_sum += edge_slacks[idx]
            tmp ^= lsb
        return (s_sum, mask.bit_count())

    cur_sc = score(cur)
    for _ in range(max_passes):
        improved = False
        for nv in even_null_basis:
            cand = cur ^ nv
            if cand == 0:
                continue
            sc = score(cand)
            if sc[0] < cur_sc[0] - 1e-9 or (abs(sc[0] - cur_sc[0]) <= 1e-9 and sc[1] < cur_sc[1]):
                cur = cand
                cur_sc = sc
                improved = True
        if not improved:
            break
    return cur


def separate_global_f2_parity_cuts(
    inst: LocalCoverInstance,
    non_self_rows: Sequence[tuple[int, ...]],
    x_sol: np.ndarray,
    slack_tol: float = 0.15,
    max_q: int = 3,
    tol: float = 1e-4,
    max_cuts: int = 45,
    seed: int = 42,
) -> list[tuple[list[tuple[int, int]], int, int]]:
    """重炮 ②：基于位运算 F_2 高斯消元的全局奇偶 / 近偶覆盖割分离器（跨任意围长、任意 k-超图！）。

    同时分两层阈值（纯紧边 slack <= 1e-5 与近紧边 slack <= slack_tol）跑 F_2 消元，
    系统搜索 q = 0（纯奇偶覆盖）, q = 1（单点奇边界）, q = 2（双点奇边界）, q = 3（三点奇边界），
    并借助偶大小零空间基向量批量展开多样化违背割平面！
    """
    rng = random.Random(seed)
    found: dict[frozenset[int], tuple[float, list[tuple[int, int]], int, int]] = {}

    # 筛选活跃核心顶点（出现于至少 1 条核心行且具有代表性）
    # 逐层尝试：先仅用严格紧边（s_e == 0，最快且最干净），若不够再放宽至近紧边
    thresholds = (1e-5, slack_tol) if slack_tol > 1e-5 else (1e-5,)

    for cur_tol in thresholds:
        sel_rows: list[int] = []
        edge_slacks: list[float] = []
        vert_set: set[int] = set()

        for ti, core in enumerate(non_self_rows):
            if len(core) < 2:
                continue
            row_sum = sum(float(x_sol[u]) for u in inst.cover_rows[ti])
            s_e = max(0.0, row_sum - 1.0)
            if s_e <= cur_tol:
                sel_rows.append(ti)
                edge_slacks.append(s_e)
                for u in core:
                    vert_set.add(u)

        n_e = len(sel_rows)
        if n_e < 3:
            continue

        # 按当前分数 x_u 从小到大排好顶点（低分顶点最容易满足 sum_{v in O(C)} x_v < 1！）
        verts = sorted(vert_set, key=lambda u: (float(x_sol[u]), u))
        v_to_idx = {u: idx for idx, u in enumerate(verts)}
        n_v = len(verts)

        # 构造 F_2 增广矩阵行掩码：前 n_v 行对应顶点，最后 1 行（索引 n_v）全 1 强制 |C| 为奇数！
        row_masks = [0] * (n_v + 1)
        for col_idx, ti in enumerate(sel_rows):
            bit = 1 << col_idx
            for u in non_self_rows[ti]:
                row_masks[v_to_idx[u]] |= bit
            row_masks[n_v] |= bit  # 奇大小行

        rref_rows, null_basis = _f2_rref_solve_system(n_e, row_masks)
        # 因为第 n_v 行全是 1，null_basis 中的每个向量天然满足：
        # 1) B z = 0 (mod 2)（纯偶边界）；2) 1^T z = 0 (mod 2)（偶大小！）
        # 这意味着任意特解异或上任意 null_basis 组合，仍然保持完全相同的奇边界与奇大小！！

        odd_bit = 1 << n_v

        def try_rhs(rhs_mask: int, diversify: int = 3) -> None:
            z0 = _f2_solve_for_rhs(rref_rows, rhs_mask)
            if z0 is None or z0 == 0:
                return
            z_best = _reduce_f2_solution_with_nullspace(z0, null_basis, edge_slacks, max_passes=2)
            cand_masks = [z_best]
            # 利用零空间生成若干线性独立的变体割，一次性向 LP 注入多根全局钢筋！
            if null_basis and diversify > 0:
                for _ in range(diversify):
                    k_xor = rng.randint(1, min(3, len(null_basis)))
                    z_alt = z_best
                    for nv in rng.sample(null_basis, k_xor):
                        z_alt ^= nv
                    if z_alt != 0:
                        cand_masks.append(z_alt)

            for mask in cand_masks:
                chosen: list[int] = []
                tmp = mask
                while tmp:
                    lsb = tmp & -tmp
                    chosen.append(sel_rows[lsb.bit_length() - 1])
                    tmp ^= lsb
                if len(chosen) % 2 == 0 or len(chosen) < 3:
                    continue
                key = frozenset(chosen)
                if key in found:
                    continue
                terms, rhs = _make_cg_mod_r_cut(chosen, inst.cover_rows, modulus=2)
                viol = _cut_violation(terms, rhs, x_sol)
                if viol > tol:
                    found[key] = (viol, terms, rhs, len(chosen))

        # 1. q = 0：奇大小纯偶覆盖（B z = 0, |C| 奇）
        try_rhs(odd_bit, diversify=10)

        # 2. q = 1：单点奇边界（x_u < 1 - tol）
        low_v = [idx for idx, u in enumerate(verts) if float(x_sol[u]) < 1.0 - tol]
        for idx in low_v:
            try_rhs(odd_bit | (1 << idx), diversify=3)

        # 3. q = 2：双点奇边界（x_u + x_w < 1 - tol）
        if max_q >= 2 and len(found) < max_cuts * 2:
            cap_v2 = min(len(low_v), 48)
            for a_i in range(cap_v2):
                ia = low_v[a_i]
                xa = float(x_sol[verts[ia]])
                for b_i in range(a_i + 1, cap_v2):
                    ib = low_v[b_i]
                    if xa + float(x_sol[verts[ib]]) >= 1.0 - tol:
                        break
                    try_rhs(odd_bit | (1 << ia) | (1 << ib), diversify=1)
                    if len(found) >= max_cuts * 3:
                        break
                if len(found) >= max_cuts * 3:
                    break

        # 4. q = 3：三点奇边界（专门针对 k=4, 5 的欠定稀疏高围长超图！x_a + x_b + x_c < 1 - tol）
        if max_q >= 3 and len(found) < max_cuts:
            low_v3 = [idx for idx in low_v if float(x_sol[verts[idx]]) < 0.5]
            cap_v3 = min(len(low_v3), 26)
            for a_i in range(cap_v3):
                ia = low_v3[a_i]
                xa = float(x_sol[verts[ia]])
                for b_i in range(a_i + 1, cap_v3):
                    ib = low_v3[b_i]
                    xab = xa + float(x_sol[verts[ib]])
                    if xab >= 1.0 - tol:
                        break
                    for c_i in range(b_i + 1, cap_v3):
                        ic = low_v3[c_i]
                        if xab + float(x_sol[verts[ic]]) >= 1.0 - tol:
                            break
                        try_rhs(odd_bit | (1 << ia) | (1 << ib) | (1 << ic), diversify=0)
                        if len(found) >= max_cuts * 2:
                            break
                    if len(found) >= max_cuts * 2:
                        break
                if len(found) >= max_cuts * 2:
                    break

        if len(found) >= max_cuts:
            break

    ranked = sorted(found.values(), key=lambda item: (-item[0], item[3]))
    return [(terms, rhs, clen) for _, terms, rhs, clen in ranked[:max_cuts]]


def _f3_rref_and_solve(
    mat_mod3: list[list[int]],
) -> tuple[list[int], list[list[int]], list[list[int]], list[list[int]]]:
    """在有限域 F_3 = {0, 1, 2} 上执行精确 RREF 高斯消元并记录行变换矩阵 T。

    返回 (pivot_cols_per_row, rref_A, T_matrix, null_basis)。
    注：F_3 中 1 的逆元是 1，2 的逆元是 2，消元极简且 100% 精确！
    """
    n_rows = len(mat_mod3)
    n_cols = len(mat_mod3[0])
    A = [row[:] for row in mat_mod3]
    T = [[1 if i == j else 0 for j in range(n_rows)] for i in range(n_rows)]
    piv_per_row = [-1] * n_rows
    piv_cols: set[int] = set()
    r = 0

    for col in range(n_cols):
        if r >= n_rows:
            break
        piv = -1
        for i in range(r, n_rows):
            if A[i][col] != 0:
                piv = i
                break
        if piv == -1:
            continue
        A[r], A[piv] = A[piv], A[r]
        T[r], T[piv] = T[piv], T[r]
        # 若主元为 2，整行乘以 2 (mod 3) 化为 1
        if A[r][col] == 2:
            A[r] = [(2 * x) % 3 for x in A[r]]
            T[r] = [(2 * x) % 3 for x in T[r]]
        # 消去其余各行
        for i in range(n_rows):
            if i != r and A[i][col] != 0:
                factor = A[i][col]
                A[i] = [(A[i][j] - factor * A[r][j]) % 3 for j in range(n_cols)]
                T[i] = [(T[i][j] - factor * T[r][j]) % 3 for j in range(n_rows)]
        piv_per_row[r] = col
        piv_cols.add(col)
        r += 1

    # 构造 F_3 零空间基
    null_basis: list[list[int]] = []
    for free_col in range(n_cols):
        if free_col in piv_cols:
            continue
        vec = [0] * n_cols
        vec[free_col] = 1
        for ri in range(n_rows):
            pc = piv_per_row[ri]
            if pc != -1 and A[ri][free_col] != 0:
                vec[pc] = (-A[ri][free_col]) % 3
        null_basis.append(vec)

    return piv_per_row, A, T, null_basis


def _f3_solve_rhs(
    n_cols: int,
    piv_per_row: Sequence[int],
    T_matrix: Sequence[Sequence[int]],
    rhs_sparse: Sequence[tuple[int, int]],
) -> list[int] | None:
    """利用预计算的 F_3 变换矩阵 T 瞬时求解 A z = b (mod 3)。"""
    z = [0] * n_cols
    for ri, pcol in enumerate(piv_per_row):
        t_row = T_matrix[ri]
        val = sum(t_row[idx] * cf for idx, cf in rhs_sparse) % 3
        if pcol == -1:
            if val != 0:
                return None
        else:
            z[pcol] = val
    return z


def separate_global_f3_parity_cuts(
    inst: LocalCoverInstance,
    non_self_rows: Sequence[tuple[int, ...]],
    x_sol: np.ndarray,
    slack_tol: float = 0.08,
    tol: float = 1e-4,
    max_cuts: int = 30,
    seed: int = 101,
) -> list[tuple[list[tuple[int, int]], int, int]]:
    """重炮 ③：有限域 F_3 模 3 全局高斯消元割分离器（专为 3-与 4-一致高围长超图打造！）。

    思路：允许每条紧/近紧超边取重数 z_e in {0, 1, 2}，令总重数 L = sum z_e = 1 或 2 (mod 3)，
    同时令 B z (mod 3) 仅有 0~1 个非零余数顶点！
    由 sum_e z_e * (sum_{u in R_e} x_u) >= L 除以 3 向上取整得 100% 严格的纯整数割：
        sum_u ceil(d_z(u) / 3) * x_u >= ceil(L / 3) !
    """
    rng = random.Random(seed)
    sel_rows: list[int] = []
    vert_set: set[int] = set()
    for ti, core in enumerate(non_self_rows):
        if len(core) < 2:
            continue
        s_e = max(0.0, sum(float(x_sol[u]) for u in inst.cover_rows[ti]) - 1.0)
        if s_e <= slack_tol:
            sel_rows.append(ti)
            for u in core:
                vert_set.add(u)

    n_e = len(sel_rows)
    if n_e < 3 or n_e > 160:
        return []

    verts = sorted(vert_set, key=lambda u: (float(x_sol[u]), u))
    v_to_idx = {u: idx for idx, u in enumerate(verts)}
    n_v = len(verts)

    # 构造 F_3 增广矩阵（前 n_v 行为顶点，最后 1 行全 1 控制 sum z_e mod 3）
    mat = [[0] * n_e for _ in range(n_v + 1)]
    for col_idx, ti in enumerate(sel_rows):
        for u in non_self_rows[ti]:
            mat[v_to_idx[u]][col_idx] = 1
        mat[n_v][col_idx] = 1

    piv_per_row, _, T_mat, null_basis = _f3_rref_and_solve(mat)
    found: dict[tuple[tuple[int, int], ...], tuple[float, list[tuple[int, int]], int, int]] = {}

    def eval_z_vec(z_vec: Sequence[int]) -> None:
        L = sum(z_vec)
        if L <= 0 or L % 3 == 0:
            return
        counts: dict[int, int] = {}
        for col_idx, mult in enumerate(z_vec):
            if mult == 0:
                continue
            ti = sel_rows[col_idx]
            for u in inst.cover_rows[ti]:
                counts[u] = counts.get(u, 0) + mult
        terms = [(u, (cnt + 2) // 3) for u, cnt in sorted(counts.items())]
        rhs = (L + 2) // 3
        viol = _cut_violation(terms, rhs, x_sol)
        if viol > tol:
            key = tuple(terms)
            prev = found.get(key)
            if prev is None or viol > prev[0]:
                found[key] = (viol, terms, rhs, L)

    def try_rhs_f3(rhs_sparse: list[tuple[int, int]], diversify: int = 3) -> None:
        z0 = _f3_solve_rhs(n_e, piv_per_row, T_mat, rhs_sparse)
        if z0 is None:
            return
        eval_z_vec(z0)
        if null_basis and diversify > 0:
            for _ in range(diversify):
                nv = rng.choice(null_basis)
                alpha = rng.choice((1, 2))
                z_alt = [(z0[j] + alpha * nv[j]) % 3 for j in range(n_e)]
                eval_z_vec(z_alt)

    # 1. 纯模 3 零边界：sum z_e = 1 (mod 3)（违背量最高达 2/3！）与 = 2 (mod 3)
    try_rhs_f3([(n_v, 1)], diversify=8)
    try_rhs_f3([(n_v, 2)], diversify=5)

    # 2. 单点余数边界（sum z_e = 1 mod 3，余数 2 损耗仅 x_u/3，余数 1 损耗 2*x_u/3！）
    for idx, u in enumerate(verts[: min(n_v, 50)]):
        if float(x_sol[u]) < 0.9:
            try_rhs_f3([(n_v, 1), (idx, 2)], diversify=2)
            try_rhs_f3([(n_v, 1), (idx, 1)], diversify=1)

    ranked = sorted(found.values(), key=lambda item: (-item[0], item[3]))
    return [(terms, rhs, clen) for _, terms, rhs, clen in ranked[:max_cuts]]


def compute_graph_hoffman_lower_bound(num_vertices: int, edges: Sequence[tuple[int, int]]) -> float:
    """计算正则/近正则图（k=2）的经典全局谱 Hoffman 最小点覆盖下界参考值。

    对 d-正则图，独立集上界 alpha(G) <= -n * lambda_min / (d - lambda_min)，
    故最小点覆盖下界 tau(G) >= n * d / (d - lambda_min)（严格适用于正则图）。
    """
    A = np.zeros((num_vertices, num_vertices), dtype=np.float64)
    for u, v in edges:
        A[u, v] = 1.0
        A[v, u] = 1.0
    eigs = np.linalg.eigvalsh(A)
    lam_min = float(eigs[0])
    lam_max = float(eigs[-1])
    if lam_max - lam_min < 1e-12:
        return 0.0
    alpha_bound = (-num_vertices * lam_min) / (lam_max - lam_min)
    return float(num_vertices) - alpha_bound


def solve_with_nonlocal_cuts(
    inst: LocalCoverInstance,
    strategy: str = "ODD+F2+F3",
    max_rounds: int = 12,
    max_cuts_per_round: int = 35,
    slack_tol: float = 0.15,
) -> NonLocalCutResult:
    """运行多轮全局非局部割平面（支持 ODD / F2 / F3 任意组合），
    最终以 52 比特纯整数定点数拉格朗日弱对偶给出 100% 数学严格下界证书！
    """
    m = inst.num_candidates
    non_self_rows = [
        tuple(c for c in row if c != ti) for ti, row in enumerate(inst.cover_rows)
    ]

    ineqs: list[tuple[list[tuple[int, int]], int]] = [
        ([(c, 1) for c in row], 1) for row in inst.cover_rows
    ]
    seen_cuts: set[tuple[tuple[int, int], ...]] = set()

    use_odd = "ODD" in strategy
    use_f2 = "F2" in strategy
    use_f3 = "F3" in strategy

    cuts_odd = 0
    cuts_f2 = 0
    cuts_f3 = 0
    all_lengths: list[int] = []
    rounds_run = 0

    for r_idx in range(1, max_rounds + 1):
        rounds_run = r_idx
        x_sol, _, _ = _solve_ineqs_with_highs(m, m, ineqs)

        round_pool: list[tuple[float, str, list[tuple[int, int]], int, int]] = []

        if use_odd:
            for terms, rhs, clen in separate_global_odd_cycles(inst, non_self_rows, x_sol, max_cuts=max_cuts_per_round):
                viol = _cut_violation(terms, rhs, x_sol)
                round_pool.append((viol, "ODD", terms, rhs, clen))

        if use_f2:
            for terms, rhs, clen in separate_global_f2_parity_cuts(
                inst,
                non_self_rows,
                x_sol,
                slack_tol=slack_tol,
                max_q=3,
                max_cuts=max_cuts_per_round,
                seed=42 + r_idx * 17,
            ):
                viol = _cut_violation(terms, rhs, x_sol)
                round_pool.append((viol, "F2", terms, rhs, clen))

        if use_f3:
            for terms, rhs, clen in separate_global_f3_parity_cuts(
                inst,
                non_self_rows,
                x_sol,
                slack_tol=min(slack_tol, 0.08),
                max_cuts=max_cuts_per_round // 2 + 5,
                seed=101 + r_idx * 23,
            ):
                viol = _cut_violation(terms, rhs, x_sol)
                round_pool.append((viol, "F3", terms, rhs, clen))

        round_pool.sort(key=lambda item: (-item[0], item[4]))
        added = 0
        for viol, tag, terms, rhs, clen in round_pool:
            if viol <= 1e-4:
                continue
            key = tuple(terms)
            if key in seen_cuts:
                continue
            seen_cuts.add(key)
            ineqs.append((terms, rhs))
            all_lengths.append(clen)
            if tag == "ODD":
                cuts_odd += 1
            elif tag == "F2":
                cuts_f2 += 1
            else:
                cuts_f3 += 1
            added += 1
            if added >= max_cuts_per_round:
                break

        if added == 0:
            break

    # 最终求解并用 52 比特纯整数定点数弱对偶严格认证！
    x_sol, u_dual, fun_val = _solve_ineqs_with_highs(m, m, ineqs)
    cert_lb = _certify_general_lp_lower_bound(m, m, ineqs, u_dual, scale_bits=52)

    max_len = max(all_lengths, default=0)
    top_lens = tuple(sorted(set(all_lengths), reverse=True)[:6])

    return NonLocalCutResult(
        strategy_name=strategy,
        rounds_run=rounds_run,
        cuts_odd_cycle=cuts_odd,
        cuts_f2_parity=cuts_f2,
        cuts_f3_parity=cuts_f3,
        lp_val_float=fun_val,
        cert_lower_bound=cert_lb,
        x_solution=tuple(float(v) for v in x_sol),
        max_cut_len=max_len,
        sample_cut_lengths=top_lens,
    )
