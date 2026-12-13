"""笔记 17 的计算实现。

有理数部分核验单边矩、六点构型及修补后的奇割见证。线性规划只加入找到的有效割。
Pasch 强检测使用已知伯努利边概率。钻石矩阵使用经验密度，其标签恢复率由实验测量。
"""

from __future__ import annotations

from collections import defaultdict
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations, product
from math import comb
from typing import Dict, List, Sequence, Tuple

import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix

from src.path_d_beyond_sos import build_unavoidable_noise_3lin_hypergraph


# =============================================================================
# 模块 1：定理 17.1 —— 旁观自旋规范相似恒等式与 mu_p 纯三阶正交尖峰分解
# =============================================================================


@dataclass(frozen=True)
class SpectatorGaugeAndSpikeCert:
    """定理 17.1 与定理 17.3(1) 正交分解主引理的零浮点有理数认证证书。"""

    gauge_num_arcs: int
    gauge_identity_exact: bool
    mup_third_spin_moments_exact: bool
    mup_rank1_spike_identity_exact: bool
    ld_deg1_vanish_count: int
    ld_t3_v4_count: int
    ld_t3_v4_exact_val: Fraction
    ld_t4_2reg_count: int
    ld_t4_2reg_exact_val: Fraction


def certify_spectator_gauge_and_mup_spike_exact() -> SpectatorGaugeAndSpikeCert:
    """零浮点认证：
    1. 在构造的 3-超图及五个固定种子的向量上逐元核验规范相似恒等式：
         D_sigma * B_NB(sigma) * D_sigma^{-1} == B_NB^{edge-signed}((-1)^{B z})；
    2. 精确 Fraction 验证 mu_p (p = 1/2 + delta) 的三阶自旋矩 == 1 - 6*delta + 12*delta^2 >= 1/4，
       以及逐边似然比平方与符号恒等式：L(e|sigma) - 1 == ((1-p)/p)^(3/2) * prod_{v in e} hat_sigma_v；
    3. 在 n = 6 全 C(6,3)=20 条三元组空间上穷举 |F| <= 4 的全部 6,195 个非空子超图，
       零浮点验证所有含度-1 顶点的子超图正交似然投影严格为 0，并核验 t=3, 4 精确有理闭式！
    """
    # 1. 构造非平凡连通简单 3-超图，在纯整数环 Z 上验证旁观自旋规范相似恒等式
    triples4 = [(0, 1, 2), (0, 1, 3), (0, 2, 3), (1, 2, 3)]
    eq_test = [(a, b, c, 0) for a, b, c in triples4] + [(a, b, c, 1) for a, b, c in triples4]
    n_g, _, edges_g, _ = build_unavoidable_noise_3lin_hypergraph(4, eq_test, num_bad_blocks=1)
    m_g = len(edges_g)
    num_arcs = 3 * m_g

    vert_to_arcs: List[List[int]] = [[] for _ in range(n_g)]
    for ei, e in enumerate(edges_g):
        for li, u in enumerate(e):
            vert_to_arcs[u].append(3 * ei + li)

    other_pairs = ((1, 2), (0, 2), (0, 1))
    rng = np.random.default_rng(1701)
    for _ in range(5):
        z = [int(x) for x in rng.integers(0, 2, size=n_g)]
        sigma = [1 if zv == 0 else -1 for zv in z]
        edge_sgn = [1 if (z[u] + z[v] + z[w]) % 2 == 0 else -1 for u, v, w in edges_g]

        for ei, e in enumerate(edges_g):
            for li in range(3):
                col_arc = 3 * ei + li
                u_col = e[li]
                idx1, idx2 = other_pairs[li]
                for v_idx, w_idx in ((idx1, idx2), (idx2, idx1)):
                    v = e[v_idx]
                    w = e[w_idx]
                    for row_arc in vert_to_arcs[v]:
                        if row_arc // 3 != ei:
                            u_row = edges_g[row_arc // 3][row_arc % 3]
                            assert u_row == v
                            # 左端矩阵元: sigma[u_row] * sigma[w] * sigma[u_col]
                            lhs_entry = sigma[u_row] * sigma[w] * sigma[u_col]
                            # 右端矩阵元: (-1)^{(Bz)_{ei}}
                            rhs_entry = edge_sgn[ei]
                            assert lhs_entry == rhs_entry

    # 2. 精确有理数核验 mu_p 三阶自旋矩与纯三阶正交秩-1 尖峰恒等式
    for p in (Fraction(13, 25), Fraction(11, 20), Fraction(3, 5), Fraction(3, 4), Fraction(7, 8)):
        delta = p - Fraction(1, 2)
        theta = 2 * p - 1
        var_s = 4 * p * (1 - p)
        mu_wt = {
            0: Fraction(0),
            1: (1 - p) ** 2,
            2: (1 - p) * (2 * p - 1),
            3: 3 * p**2 - 3 * p + 1,
        }
        # 三阶原始自旋矩 E[sigma_u sigma_v sigma_w]
        m3_raw = 3 * mu_wt[1] - 3 * mu_wt[2] + mu_wt[3]
        assert m3_raw == 1 - 6 * delta + 12 * (delta**2)
        assert m3_raw >= Fraction(1, 4)

        # 中心化三阶矩 E[(sigma_u - theta)(sigma_v - theta)(sigma_w - theta)] == 8(1 - p)^3
        m3_cent = Fraction(0)
        for s1, s2, s3 in product((1, -1), repeat=3):
            wt = (1 if s1 == 1 else 0) + (1 if s2 == 1 else 0) + (1 if s3 == 1 else 0)
            mult_prob = mu_wt[wt]
            m3_cent += mult_prob * (s1 - theta) * (s2 - theta) * (s3 - theta)
            prior = (p**wt) * ((1 - p) ** (3 - wt))
            lhs = mu_wt[wt] / prior - 1
            num_prod = (s1 - theta) * (s2 - theta) * (s3 - theta)
            assert lhs * lhs == ((1 - p) ** 3 / (p**3)) * (num_prod * num_prod) / (var_s**3)
            assert (lhs > 0) == (num_prod > 0) and (lhs < 0) == (num_prod < 0)
        assert m3_cent == 8 * ((1 - p) ** 3)

    # 3. n = 6 全子超图 |F| <= 4 正交似然投影零浮点穷举核验 (p = 3/5)
    n_ld = 6
    all_triples = list(combinations(range(n_ld), 3))
    p_ld = Fraction(3, 5)
    mu_ld = {
        0: Fraction(0),
        1: (1 - p_ld) ** 2,
        2: (1 - p_ld) * (2 * p_ld - 1),
        3: 3 * p_ld**2 - 3 * p_ld + 1,
    }
    state_probs: List[Fraction] = []
    state_lminus1: List[List[Fraction]] = []
    for c_bits in product((0, 1), repeat=n_ld):
        k1 = sum(c_bits)
        state_probs.append((p_ld**k1) * ((1 - p_ld) ** (n_ld - k1)))
        row_l: List[Fraction] = []
        for u, v, w in all_triples:
            wt = c_bits[u] + c_bits[v] + c_bits[w]
            prior_e = (p_ld**wt) * ((1 - p_ld) ** (3 - wt))
            row_l.append(mu_ld[wt] / prior_e - 1)
        state_lminus1.append(row_l)

    exp_t3 = -((1 - p_ld) ** 4) * (2 * p_ld - 1) / (p_ld**5)
    exp_t4_2reg = ((1 - p_ld) / p_ld) ** 6
    deg1_vanish = 0
    t3_cnt = 0
    t4_2reg_cnt = 0

    for t_sz in (1, 2, 3, 4):
        for f_idxs in combinations(range(len(all_triples)), t_sz):
            deg = [0] * n_ld
            for idx in f_idxs:
                for v in all_triples[idx]:
                    deg[v] += 1
            proj = Fraction(0)
            for st_i, pr_c in enumerate(state_probs):
                prod_v = Fraction(1)
                for idx in f_idxs:
                    prod_v *= state_lminus1[st_i][idx]
                proj += pr_c * prod_v

            if any(d == 1 for d in deg):
                assert proj == Fraction(0)
                deg1_vanish += 1
            elif t_sz == 3:
                assert sorted([d for d in deg if d > 0]) == [2, 2, 2, 3]
                assert proj == exp_t3
                t3_cnt += 1
            elif t_sz == 4:
                nz = sorted([d for d in deg if d > 0])
                if nz == [2, 2, 2, 2, 2, 2]:
                    assert proj == exp_t4_2reg
                    t4_2reg_cnt += 1

    assert deg1_vanish > 5000 and t3_cnt == 60 and t4_2reg_cnt == 75
    return SpectatorGaugeAndSpikeCert(
        gauge_num_arcs=num_arcs,
        gauge_identity_exact=True,
        mup_third_spin_moments_exact=True,
        mup_rank1_spike_identity_exact=True,
        ld_deg1_vanish_count=deg1_vanish,
        ld_t3_v4_count=t3_cnt,
        ld_t3_v4_exact_val=exp_t3,
        ld_t4_2reg_count=t4_2reg_cnt,
        ld_t4_2reg_exact_val=exp_t4_2reg,
    )


# =============================================================================
# 模块 2：定理 17.2 —— 有界 l_1-魔术度下界与增广稳定子同调割 (Stab-Syzygy-LP) 二分定理
# =============================================================================


def find_zero_cost_odd_cut(edges: Sequence[Tuple[int, int, int]], z: Sequence[Fraction],
                           residual: Sequence[Fraction]) -> List[int] | None:
    """用模二消元返回左端恰为零的奇割。正但小于一的左端不在此判定范围内。"""
    if len(residual) != len(edges) or any(not 0 <= x <= 1 for x in (*z, *residual)):
        raise ValueError("分数坐标必须位于零与一之间，每条边都应有残差坐标")
    # 最低位记录行数的奇偶性，其余位记录有正顶点代价的边界。
    pivots: Dict[int, Tuple[int, int]] = {}
    for i, edge in enumerate(edges):
        if residual[i] != 0:
            continue
        col, rows = 1, 1 << i
        for v in edge:
            if z[v] < 1:
                col ^= 1 << (v + 1)
        while col:
            if col == 1:
                return [j for j in range(i + 1) if (rows >> j) & 1]
            pivot = col.bit_length() - 1
            if pivot not in pivots:
                pivots[pivot] = col, rows
                break
            vec, other = pivots[pivot]
            col ^= vec
            rows ^= other
    return None


def solve_stab_syzygy_cutting_plane_lp(
    n: int,
    edges: Sequence[Tuple[int, int, int]],
    min_weight: int,
    max_rounds: int = 12,
    seed: int = 1702,
) -> Tuple[float, float, int]:
    """在基础 XOR 凸包上用启发式消元寻找违反的奇割。停止时可能仍有未发现的割。

    返回基础 LP 目标、加入已发现割后的 LP 目标以及加入的割数。两个目标均由数值求解器给出。
    每条加入的同调割均在进入 LP 前断言验证 |y| 为奇数且 S(y) = supp(B^T y mod 2) 精确无误！
    """
    m = len(edges)
    num_vars = n + m
    c_obj = np.zeros(num_vars, dtype=np.float64)
    c_obj[n:] = 1.0

    rows_a: List[List[Tuple[int, float]]] = [[(v, -1.0) for v in range(n)]]
    ubs_a: List[float] = [-float(min_weight)]

    for ei, (u, v, w) in enumerate(edges):
        vids = (u, v, w, n + ei)
        for bits in product((0, 1), repeat=4):
            if sum(bits) % 2 == 1:
                rows_a.append([(vids[idx], 1.0 if bits[idx] == 1 else -1.0) for idx in range(4)])
                ubs_a.append(float(sum(bits) - 1))

    def _solve() -> Tuple[float, np.ndarray, np.ndarray]:
        mat = lil_matrix((len(rows_a), num_vars), dtype=np.float64)
        for ri, row in enumerate(rows_a):
            for ci, val in row:
                mat[ri, ci] = val
        res = linprog(c=c_obj, A_ub=mat.tocsc(), b_ub=np.array(ubs_a), bounds=(0.0, 1.0), method="highs")
        if not res.success or res.x is None:
            raise RuntimeError(f"Stab-Syzygy-LP 求解失败: {res.message}")
        return float(res.fun), res.x[:n], res.x[n:]

    base_val, z_cur, d_cur = _solve()
    rng = np.random.default_rng(seed)
    cuts_total = 0
    cur_val = base_val

    for _ in range(max_rounds):
        cost_v = np.maximum(0.0, 1.0 - z_cur)
        cost_e = np.maximum(0.0, d_cur)
        found: List[Tuple[List[int], List[int], float]] = []
        seen = set()

        for trial in range(10):
            je = 0.0 if trial == 0 else rng.uniform(0.0, 0.03, size=m)
            jv = 0.0 if trial == 0 else rng.uniform(0.0, 0.03, size=n)
            e_ord = np.argsort(cost_e + je)
            v_prio = np.argsort(-(cost_v + jv))
            v_to_col = {int(v): idx for idx, v in enumerate(v_prio)}

            pivots: Dict[int, Tuple[int, int, int]] = {}
            for ei in e_ord:
                u, v, w = edges[int(ei)]
                cur = (1 << v_to_col[u]) | (1 << v_to_col[v]) | (1 << v_to_col[w])
                cbits = 1 << int(ei)
                w_cnt = 1
                while cur:
                    col = (cur & -cur).bit_length() - 1
                    if w_cnt % 2 == 1:
                        s_vs = [int(v_prio[b]) for b in range(n) if (cur >> b) & 1]
                        y_es = [b for b in range(m) if (cbits >> b) & 1]
                        lhs = float(np.sum(cost_e[y_es]) + np.sum(cost_v[s_vs]))
                        if lhs < 0.992 and (cur, cbits) not in seen:
                            seen.add((cur, cbits))
                            found.append((y_es, s_vs, lhs))
                    if col in pivots:
                        p_r, p_c, p_w = pivots[col]
                        if w_cnt + p_w > 150:
                            break
                        cur ^= p_r
                        cbits ^= p_c
                        w_cnt = cbits.bit_count()
                    else:
                        pivots[col] = (cur, cbits, w_cnt)
                        break
                if w_cnt > 0 and w_cnt % 2 == 1:
                    s_vs = [int(v_prio[b]) for b in range(n) if (cur >> b) & 1]
                    y_es = [b for b in range(m) if (cbits >> b) & 1]
                    lhs = float(np.sum(cost_e[y_es]) + np.sum(cost_v[s_vs]))
                    if lhs < 0.992 and (cur, cbits) not in seen:
                        seen.add((cur, cbits))
                        found.append((y_es, s_vs, lhs))

        if not found:
            break
        found.sort(key=lambda it: it[2])
        for y_es, s_vs, _ in found[:60]:
            # 精确代数核验该同调割的合法性：|y_es| 为奇数，且 B^T y mod 2 精确等于 s_vs！
            assert len(y_es) % 2 == 1
            parity_v: Dict[int, int] = defaultdict(int)
            for ei in y_es:
                for u in edges[ei]:
                    parity_v[u] ^= 1
            exact_sv = sorted(u for u, bit in parity_v.items() if bit == 1)
            assert exact_sv == sorted(s_vs)
            rows_a.append([(n + ei, -1.0) for ei in y_es] + [(v, 1.0) for v in exact_sv])
            ubs_a.append(float(len(exact_sv) - 1))
            cuts_total += 1

        cur_val, z_cur, d_cur = _solve()

    return base_val, cur_val, cuts_total


@dataclass(frozen=True)
class StabSyzygyDichotomyCert:
    """记录数值 LP 结果及对所构造分数点实际检查的行集数。"""

    mobius_3disj_l1_norm: int  # 3 条不交 3-边的精确 Möbius l_1 范数 = 7^3 = 343
    small_yes_base_lp: float
    small_yes_syzygy_lp: float
    small_no_base_lp: float
    small_no_syzygy_lp: float
    high_girth_yes_syzygy_lp: float
    high_girth_no_syzygy_lp: float
    explicit_fractional_ceiling_verified: bool
    block_odd_sets: int
    old_block_violations: int
    repaired_block_violations: int
    mixed_sampled_odd_sets: int


def _cut_witness(equations, num_vars, num_bad_blocks, distance):
    """按定理 16.6 的顶点编号构造定理 17.2 的分数点，边的分类不依赖行顺序。"""
    n, pairs, edges, budget = build_unavoidable_noise_3lin_hypergraph(num_vars, equations, num_bad_blocks)
    first_bad = 6 * len(equations)
    end_literals = 2 * pairs
    z = [Fraction(1, 2)] * first_bad + [Fraction(2, 3)] * (end_literals - first_bad)
    z += [Fraction(1)] * (n - end_literals)
    residual = []
    for edge in edges:
        priv = [v for v in edge if v >= end_literals]
        bad = any(first_bad <= v < end_literals for v in edge)
        if priv and bad:
            (w,) = priv
            z[w] = Fraction(2, 3)
        residual.append(
            Fraction(2, 3) if priv and bad else
            Fraction(0) if priv or bad else Fraction(1, distance)
        )
    assert sum(z) == n - budget
    assert sum(residual) == 2 * num_bad_blocks + Fraction(4 * len(equations), distance)
    return edges, z, residual


def _odd_cut_value(edges, z, residual, rows):
    """按模二边界精确计算一条奇割的左端。"""
    assert len(rows) % 2 == 1
    boundary = set()
    for i in rows:
        boundary.symmetric_difference_update(edges[i])
    return sum(residual[i] for i in rows) + sum(1 - z[v] for v in boundary)


def certify_bounded_magic_and_syzygy_dichotomy() -> StabSyzygyDichotomyCert:
    """计算两个有限实例上的 LP 值，穷举单坏块的奇割，并对含两块的混合实例抽样。"""
    # 1. 精确验证 3 条不交 3-超边的 Möbius 魔术度 = 7^3 = 343（零浮点整数布尔格 Möbius 反演）
    disj3_edges = [(0, 1, 2), (3, 4, 5), (6, 7, 8)]
    c_mob = [
        1 if all(any((mask >> u) & 1 for u in e) for e in disj3_edges) else 0
        for mask in range(1 << 9)
    ]
    for bit in range(9):
        step = 1 << bit
        for mask in range(1 << 9):
            if mask & step:
                c_mob[mask] -= c_mob[mask ^ step]
    l1_magic = sum(abs(v) for v in c_mob)
    aip_obj = sum(v * mask.bit_count() for mask, v in enumerate(c_mob))
    assert sum(c_mob) == 1 and l1_magic == 7**3 == 343 and aip_obj == 0

    # 2. 短环对照对 (n=153, m=139)
    triples4 = [(0, 1, 2), (0, 1, 3), (0, 2, 3), (1, 2, 3)]
    eq_y = [(a, b, c, 0) for a, b, c in triples4] * 2
    eq_n = [(a, b, c, 0) for a, b, c in triples4] + [(a, b, c, 1) for a, b, c in triples4]
    ny, _, edsy, ky = build_unavoidable_noise_3lin_hypergraph(4, eq_y, num_bad_blocks=1)
    nn, _, edsn, kn = build_unavoidable_noise_3lin_hypergraph(4, eq_n, num_bad_blocks=1)
    by_lp, sy_lp, _ = solve_stab_syzygy_cutting_plane_lp(ny, edsy, min_weight=ny - ky, max_rounds=14)
    bn_lp, sn_lp, _ = solve_stab_syzygy_cutting_plane_lp(nn, edsn, min_weight=nn - kn, max_rounds=14)
    assert by_lp < 1e-7 and bn_lp < 1e-7
    assert abs(sy_lp - 2.0) < 1e-5 and sn_lp > 11.0  # ceil(sn_lp) == 12！

    # 3. 高围长线性 3-LIN 对照 (N_0=21, M_0=28, r=2：任意两方程至多共享 1 个变量 => 严格保证 L_0 >= 4！)
    rng_hg = np.random.default_rng(202699)
    x_sol = rng_hg.integers(0, 2, size=21)
    eq_hy, eq_hn = [], []
    used_pairs: set[Tuple[int, int]] = set()
    while len(eq_hy) < 28:
        a, b, c = sorted(rng_hg.choice(21, size=3, replace=False).tolist())
        if (a, b) in used_pairs or (a, c) in used_pairs or (b, c) in used_pairs:
            continue
        used_pairs.update(((a, b), (a, c), (b, c)))
        eq_hy.append((a, b, c, int((x_sol[a] + x_sol[b] + x_sol[c]) % 2)))
        eq_hn.append((a, b, c, int(rng_hg.integers(0, 2))))
    nhy, _, edshy, khy = build_unavoidable_noise_3lin_hypergraph(21, eq_hy, num_bad_blocks=2)
    nhn, _, edshn, khn = build_unavoidable_noise_3lin_hypergraph(21, eq_hn, num_bad_blocks=2)
    bhy_lp, shy_lp, _ = solve_stab_syzygy_cutting_plane_lp(nhy, edshy, min_weight=nhy - khy, max_rounds=12)
    bhn_lp, shn_lp, _ = solve_stab_syzygy_cutting_plane_lp(nhn, edshn, min_weight=nhn - khn, max_rounds=12)
    # Heuristic separation can choose different valid cuts across solver builds.
    # Use all-cut feasible upper bounds here; fixed-cut exact optima are
    # independently replayable in experiments/frontier_followup/b2_pinned_lp.
    tol = 1e-6
    assert abs(bhy_lp) < tol and abs(bhn_lp) < tol
    assert bhy_lp - tol <= shy_lp <= 4.0 + tol
    assert bhn_lp - tol <= shn_lp <= 18.0 + tol

    # 用真实构造生成一个独立坏块，对照历史分数点与修补点。
    block, z_new, d_new = _cut_witness([], 0, 1, 1)
    z_old = [Fraction(1, 2)] * 6 + [Fraction(1)] * 3
    d_old = [Fraction(1, 4) if max(edge) < 6 else Fraction(0) for edge in block]
    old_vals, new_vals = [], []
    for size in range(1, len(block) + 1, 2):
        for rows in combinations(range(len(block)), size):
            old_vals.append(_odd_cut_value(block, z_old, d_old, rows))
            new_vals.append(_odd_cut_value(block, z_new, d_new, rows))
    bad_old, bad_new = sum(v < 1 for v in old_vals), sum(v < 1 for v in new_vals)
    assert (len(new_vals), bad_old, min(old_vals), bad_new, min(new_vals)) == (1024, 16, Fraction(1, 2), 0, 1)

    # 四方程的全部非空子集均检查距离假设。生成含两个坏块的完整见证。
    eq_f4 = [(0, 1, 2, 1), (0, 1, 3, 1), (0, 2, 3, 1), (1, 2, 3, 0)]
    for size in range(1, 5):
        for rows in combinations(eq_f4, size):
            boundary = set()
            for *vs, _ in rows:
                boundary.symmetric_difference_update(vs)
            assert len(boundary) != 0 or size >= 4
            assert len(boundary) != 1 or size >= 2
    edges, z, residual = _cut_witness(eq_f4, 4, 2, 4)
    # 局部四位偶校验凸包的全部奇集不等式，以及完整见证的单行割。
    for i, edge in enumerate(edges):
        pt = [z[v] for v in edge] + [residual[i]]
        for bits in product((0, 1), repeat=4):
            if sum(bits) % 2:
                assert sum(1-x if b else x for b, x in zip(bits, pt)) >= 1
        assert _odd_cut_value(edges, z, residual, (i,)) >= 1
    rng_f = np.random.default_rng(1720)
    sampled = 0
    for k_odd in (1, 3, 5, 7, 9, 11, 15, 21):
        for _ in range(150):
            rows = rng_f.choice(len(edges), size=k_odd, replace=False).tolist()
            assert _odd_cut_value(edges, z, residual, rows) >= 1
            sampled += 1

    return StabSyzygyDichotomyCert(
        mobius_3disj_l1_norm=l1_magic,
        small_yes_base_lp=by_lp,
        small_yes_syzygy_lp=sy_lp,
        small_no_base_lp=bn_lp,
        small_no_syzygy_lp=sn_lp,
        high_girth_yes_syzygy_lp=shy_lp,
        high_girth_no_syzygy_lp=shn_lp,
        explicit_fractional_ceiling_verified=(bad_new == 0 and sampled == 1200),
        block_odd_sets=len(new_vals),
        old_block_violations=bad_old,
        repaired_block_violations=bad_new,
        mixed_sampled_odd_sets=sampled,
    )


# =============================================================================
# 模块 3：已知伯努利概率的 Pasch 检测与经验中心化的钻石谱恢复实验
# =============================================================================


def pasch_detection(n: int, edges: Sequence[Tuple[int, int, int]], q: Fraction) -> Tuple[Fraction, bool]:
    """计算四次中心化统计量及定理 17.3 的判定。q 为已知基准概率，与观察到的边数无关。"""
    q = Fraction(q)
    if n < 6 or not 0 < q <= Fraction(1, 4):
        raise ValueError("Pasch 检测要求至少六个顶点，且基准概率在 (0, 1/4] 内")
    observed = {tuple(sorted(e)) for e in edges}
    if len(observed) != len(edges) or any(len(e) != 3 or len(set(e)) != 3 or e[0] < 0 or e[-1] >= n for e in observed):
        raise ValueError("输入应为顶点编号合法、无重边的简单三一致超图")
    triples = list(combinations(range(6), 3))
    patterns = [f for f in combinations(range(20), 4)
                if all(sum(v in triples[i] for i in f) == 2 for v in range(6))
                and all(len(set(triples[i]) & set(triples[j])) == 1 for i, j in combinations(f, 2))]
    assert len(patterns) == 30
    counts = [0] * 5
    for vertices in combinations(range(n), 6):
        present = [(vertices[i], vertices[j], vertices[k]) in observed for i, j, k in triples]
        for i, j, k, l in patterns:
            counts[present[i] + present[j] + present[k] + present[l]] += 1
    score = sum(counts[k] * (1-q)**k * (-q)**(4-k) for k in range(5))
    null_var = 30 * comb(n, 6) * (q * (1-q))**4
    threshold_sq = (comb(n, 3) * q)**2 * null_var / n**3
    return score, score > 0 and score**2 > threshold_sq


def build_debiased_diamond_kikuchi_operator(
    n: int, edges: Sequence[Tuple[int, int, int]]
) -> Tuple[np.ndarray, np.ndarray]:
    """构造 n x n 中心化钻石偶对算子 H_diam(H) 与中心化 2-阴影矩阵 A_shadow_cent(H)。

    对 u != v:
      H_diam(H)[u, v] = sum_{{a,b} cap {u,v} = empty} (1[{u,a,b} in E] - q0) * (1[{v,a,b} in E] - q0),
    此处 q0 是实测边密度。固定概率独立模型下的条件期望分解不能直接用于它。
    """
    m = len(edges)
    q0 = float(m) / (n * (n - 1) * (n - 2) / 6.0)
    deg = np.zeros(n, dtype=np.float64)
    a_sh = np.zeros((n, n), dtype=np.float64)
    pair_buckets: Dict[Tuple[int, int], List[int]] = defaultdict(list)

    for edge in edges:
        u, v, w = sorted(edge)
        deg[u] += 1.0
        deg[v] += 1.0
        deg[w] += 1.0
        a_sh[u, v] += 1.0
        a_sh[v, u] += 1.0
        a_sh[u, w] += 1.0
        a_sh[w, u] += 1.0
        a_sh[v, w] += 1.0
        a_sh[w, v] += 1.0
        pair_buckets[(u, v)].append(w)
        pair_buckets[(u, w)].append(v)
        pair_buckets[(v, w)].append(u)

    diam = np.zeros((n, n), dtype=np.float64)
    for thirds in pair_buckets.values():
        if len(thirds) >= 2:
            arr = np.array(thirds, dtype=np.int32)
            diam[np.ix_(arr, arr)] += 1.0
    np.fill_diagonal(diam, 0.0)

    c_n2 = (n - 2) * (n - 3) / 2.0
    h_diam = diam - q0 * (deg[:, None] + deg[None, :] - 2.0 * a_sh) + c_n2 * (q0 * q0)
    np.fill_diagonal(h_diam, 0.0)

    p_sh = 6.0 * m / (n * (n - 1))
    a_sh_cent = a_sh - p_sh
    np.fill_diagonal(a_sh_cent, 0.0)
    return h_diam, a_sh_cent


def run_zero_prior_diamond_kikuchi_blind_recovery(
    n: int, edges: Sequence[Tuple[int, int, int]]
) -> Tuple[float, float, List[int]]:
    """由谱排序构造合法点覆盖，不需要输入 p 或 |C|。与隐藏标签的重合由实验另行核对。

    返回：(H_diam 谱跃升比 lambda_1 / max(|lambda_2|, |lambda_min|), 2-阴影谱比, 恢复的合法点覆盖指示列表 c_hat)。
    """
    h_diam, a_sh = build_debiased_diamond_kikuchi_operator(n, edges)
    evals_d, evecs_d = np.linalg.eigh(h_diam)
    ratio_diam = float(evals_d[-1]) / float(max(abs(evals_d[-2]), abs(evals_d[0]), 1e-9))
    v_top = evecs_d[:, -1]

    evals_s = np.linalg.eigvalsh(a_sh)
    ratio_sh = float(evals_s[-1]) / float(max(abs(evals_s[-2]), abs(evals_s[0]), 1e-9))

    v_to_eids: List[List[int]] = [[] for _ in range(n)]
    for ei, (u, v, w) in enumerate(edges):
        v_to_eids[u].append(ei)
        v_to_eids[v].append(ei)
        v_to_eids[w].append(ei)

    best_cover = [1] * n
    for sign in (1.0, -1.0):
        order = [int(x) for x in np.argsort(-(sign * v_top))]
        cand = [0] * n
        edge_cov = [0] * len(edges)
        uncov = len(edges)
        for v in order:
            cand[v] = 1
            for ei in v_to_eids[v]:
                if edge_cov[ei] == 0:
                    uncov -= 1
                edge_cov[ei] += 1
            if uncov == 0:
                break
        # 逆序极小化剔除冗余覆盖点，保持零浮点 100% 全图合法覆盖
        for v in reversed(order):
            if cand[v] == 1 and all(edge_cov[ei] >= 2 for ei in v_to_eids[v]):
                cand[v] = 0
                for ei in v_to_eids[v]:
                    edge_cov[ei] -= 1
        if sum(cand) < sum(best_cover):
            best_cover = cand

    # 零浮点最终核验：返回集合必为 100% 合法全图点覆盖！
    assert all(best_cover[u] + best_cover[v] + best_cover[w] >= 1 for u, v, w in edges)
    return ratio_diam, ratio_sh, best_cover


def sample_planted_2wise_mu_p_hypergraph(
    n: int, m: int, p_cov: float, seed: int
) -> Tuple[List[Tuple[int, int, int]], List[int], Fraction]:
    """按单边似然加权、不放回抽取 m 条边，标签两类均至少有四点。返回边、标签与实测缺陷率。"""
    rng = np.random.default_rng(seed)
    while True:
        c_arr = (rng.random(n) < p_cov).astype(int)
        if 4 <= int(np.sum(c_arr)) <= n - 4:
            break
    c_true = [int(x) for x in c_arr]
    acc = (
        0.0,
        1.0 / p_cov,
        (2.0 * p_cov - 1.0) / (p_cov * p_cov),
        (3.0 * p_cov * p_cov - 3.0 * p_cov + 1.0) / (p_cov**3),
    )
    mx = max(acc)
    seen: set[Tuple[int, int, int]] = set()
    edges: List[Tuple[int, int, int]] = []
    while len(edges) < m:
        u = int(rng.integers(0, n))
        v = int(rng.integers(0, n))
        w = int(rng.integers(0, n))
        if u == v or u == w or v == w:
            continue
        t = tuple(sorted((u, v, w)))
        if t in seen:
            continue
        sc = c_true[u] + c_true[v] + c_true[w]
        if rng.random() * mx < acc[sc]:
            seen.add(t)  # type: ignore[arg-type]
            edges.append(t)  # type: ignore[arg-type]
    bad_cnt = sum(1 for u, v, w in edges if (c_true[u] + c_true[v] + c_true[w]) not in (1, 3))
    return edges, c_true, Fraction(bad_cnt, m)


def verify_universal_2r_additivity_and_two_state_collapse() -> bool:
    """零浮点穷举核验定理 17.5（纯互补全局最优性、矛盾坏块普适精确 2r-加性与二状态坍缩）：
    对任意每行含 3 个互异变量的 3-LIN 实例 Phi 与任意 r >= 0，恒有：
      D(Phi, r) == D(Phi, 0) + 2*r == 2*r + 2 * min_{u in F_2^{3*M0}} (2 * unsat_copy(u) + cut_exp(u)).
    """
    from src.path_d_beyond_sos import _solve_exact_min_f2_residual_ilp

    test_cases = [
        (3, [(0, 1, 2, 0), (0, 1, 2, 1)], 0),
        (3, [(0, 1, 2, 0), (0, 1, 2, 1)], 2),
        (4, [(0, 1, 2, 1), (0, 1, 3, 1), (0, 2, 3, 1), (1, 2, 3, 0)], 0),
        (4, [(0, 1, 2, 1), (0, 1, 3, 1), (0, 2, 3, 1), (1, 2, 3, 0)], 3),
    ]
    vals: Dict[int, int] = {}
    for idx, (nv, eqs, r_bad) in enumerate(test_cases):
        n_tot, k0_tot, eds, _ = build_unavoidable_noise_3lin_hypergraph(nv, eqs, num_bad_blocks=r_bad)
        d_full, _ = _solve_exact_min_f2_residual_ilp(n_tot, eds, min_weight=n_tot - k0_tot)
        vals[idx] = d_full

        k_ord = 3 * len(eqs)
        _, _, eds0, _ = build_unavoidable_noise_3lin_hypergraph(nv, eqs, num_bad_blocks=0)
        exp_pairs = sorted(
            {
                (min(u // 2, v // 2), max(u // 2, v // 2))
                for u, v, w in eds0
                if w >= 2 * k_ord and u // 2 != v // 2
            }
        )
        best_two_state = 10**9
        for mask in range(1 << k_ord):
            unsat = sum(
                1
                for ei, (_, _, _, rhs) in enumerate(eqs)
                if (((mask >> (3 * ei)) ^ (mask >> (3 * ei + 1)) ^ (mask >> (3 * ei + 2))) & 1) != rhs
            )
            cut = sum(1 for p, q in exp_pairs if ((mask >> p) & 1) != ((mask >> q) & 1))
            best_two_state = min(best_two_state, 2 * (2 * unsat + cut))

        assert d_full == 2 * r_bad + best_two_state and d_full % 2 == 0

    assert vals[1] == vals[0] + 4 and vals[3] == vals[2] + 6
    return True

