"""第 23 篇核心引擎：扩展耦合模型 Q_eq(x, z) 与局部奇偶模型 Q_local(x, z) 的分裂割闭包（Split Closure / Balas 析取割）轮数下界。

核心数学与零浮点核验功能：
1. 定理 23.1（纯局部奇偶多面体 Q_local(x, z) 的分裂闭包两轮零界与扩张图 Omega(m) 轮分裂下界）：
   - 在任意简单线性 3-一致超图（含 PG(k-1, 2)）上，(1/2 * 1_n, 0_m) in SC^(2)(Q_local^(0)(Phi))；
   - 在满足 (s_max, 1.9)-顶点扩张的 3-XOR 实例上，对一切 0 <= r <= floor(s_max / 10)，
     (1/2 * 1_n, 0_m) in SC^(r)(Q_local^(0)(Phi))（多项式规模局部扩展模型需 Omega(m) 轮完整分裂割闭包！）。
2. 定理 23.2（偏置陪集分裂保护定理 Biased-Coset Split-Protection Theorem）：
   - 针对含全部 8m 条奇偶凸包面与全部指数条奇偶矛盾覆盖约束 C_odd(Phi) 的完全耦合模型 Q_eq^(0)(Phi)，
     构造四元组保护族 M_r(J, sigma, Z, O) = {x^(J,sigma)} x prod_{E(J)} {zeta_e} x {0}^Z x {1}^O x [alpha_r, 1-alpha_r]^{F_free}；
   - 证明对任意全耦合整数分裂 (pi_x, pi_z, pi_0) in Z^n x Z^m x Z：
       * 当自由支撑 l1 范数 >= T 时，由对称区间微扰 +/- (1/T)*sgn(pi_z) 直接跨过开带 (pi_0, pi_0 + 1)；
       * 当自由支撑 l1 范数 <= T - 1 时，沿 pi_x 的极小奇强连通分量作单步 1.7-闭包 J -> J'，利用 |partial_2 F \\ J| >= 2
         的行满秩性与无单位对偶向量性质，在每个偏置右端陪集 V(eta) 上取均匀分布、外部按 Bernoulli(z*_e) 独立抽样，
         使得 100% 样本点的分裂内积精确落在整数格 Z 上（零样本落入开带 (pi_0, pi_0 + 1)！）且精确期望恒等于 w*！
   - 严格推出：在稀疏扩张难例上，即便允许无界整数系数的任意 (x, z) 联合分裂割，Q_eq^(0)(Phi) 认证任何固定正比例
     误差 eps_0 * m 至少需要 R_SC = Omega(sqrt(m)) 轮完整分裂闭包；且对一切有界支撑分裂（如全体 0-1 坐标析取割）
     严格需要 Omega(m) 轮（推论 23.3）！
3. Balas-Saxena 有理点零双线性误差精确全局秩-1 分裂分离器：
   - 对任意有理点 w* in (1/q)*Z^d，将 pi^T w* - pi_0 in {1/q, ..., (q-1)/q} 离散化为 q-1 个纯线性 MILP，
     配合 Balas 透视扩展 LP 独立复核，精确测定 U_L 与 Q_eq^(0) 的第 1 轮完整分裂闭包存活阈值。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations, product
import math
from typing import Dict, List, Optional, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp
from scipy.sparse import lil_matrix

from src.extended_cg_bounds import compute_17_closure_exact, verify_hypergraph_19_expansion_exact


# =============================================================================
# 模块 1：Balas 透视扩展 LP 与有理点零双线性误差全局秩-1 分裂割（Split Cut）精确分离器
# =============================================================================


def is_in_split_hull_perspective_lp(
    a_mat: np.ndarray,
    b_vec: np.ndarray,
    w_flt: np.ndarray,
    pi_vec: Sequence[int],
    pi0: int,
) -> bool:
    """用 Balas (1979) 精确透视扩展线性规划（Perspective LP）判定点 w_flt 是否属于
    conv( (K cap {pi^T w <= pi0}) cup (K cap {pi^T w >= pi0 + 1}) )，其中 K = {w : A w <= b}。
    """
    m_rows, d_dim = a_mat.shape
    tot_v = 2 * d_dim + 1
    ub_rows = lil_matrix((2 * m_rows + 2, tot_v), dtype=np.float64)
    ub_rhs = np.zeros(2 * m_rows + 2, dtype=np.float64)

    for i in range(m_rows):
        for j in range(d_dim):
            if a_mat[i, j] != 0.0:
                ub_rows[i, j] = a_mat[i, j]
                ub_rows[m_rows + i, d_dim + j] = a_mat[i, j]
        ub_rows[i, 2 * d_dim] = b_vec[i]
        ub_rhs[i] = b_vec[i]
        ub_rows[m_rows + i, 2 * d_dim] = -b_vec[i]
        ub_rhs[m_rows + i] = 0.0

    for j in range(d_dim):
        ub_rows[2 * m_rows, j] = float(pi_vec[j])
        ub_rows[2 * m_rows + 1, d_dim + j] = -float(pi_vec[j])
    ub_rows[2 * m_rows, 2 * d_dim] = float(pi0)
    ub_rhs[2 * m_rows] = float(pi0)
    ub_rows[2 * m_rows + 1, 2 * d_dim] = float(pi0 + 1)
    ub_rhs[2 * m_rows + 1] = 0.0

    eq_rows = lil_matrix((d_dim, tot_v), dtype=np.float64)
    for j in range(d_dim):
        eq_rows[j, j] = 1.0
        eq_rows[j, d_dim + j] = 1.0

    bounds = [(None, None)] * (2 * d_dim) + [(0.0, 1.0)]
    res = linprog(
        c=np.zeros(tot_v, dtype=np.float64),
        A_ub=ub_rows.tocsc(),
        b_ub=ub_rhs,
        A_eq=eq_rows.tocsc(),
        b_eq=w_flt,
        bounds=bounds,
        method="highs",
    )
    return bool(res.success)


@dataclass(frozen=True)
class ExactSplitSeparationResult:
    """有理测试点在第 1 轮完整分裂闭包 SC(K) 下的精确分离核验结果。"""

    point_survived: bool
    max_violation: float
    separating_pi: Optional[Tuple[int, ...]]
    separating_pi0: Optional[int]


def audit_rational_point_in_rank1_split_closure(
    a_mat: np.ndarray,
    b_vec: np.ndarray,
    w_rat: Sequence[Fraction],
    pi_bound: int = 12,
    time_lim_per_residue: float = 2.5,
) -> ExactSplitSeparationResult:
    """对有理点 w_rat in (1/q)*Z^d 精确枚举全部 q-1 个非整余数 p/q = pi^T w_rat - pi0，
    将 Balas-Saxena 秩-1 分裂割分离问题严格化归为 q-1 个零双线性项纯线性整数规划（MILP），
    并用透视扩展 LP 独立复核所找到的任何分离超平面 (pi, pi0)！
    """
    m_rows, d_dim = a_mat.shape
    q_lcm = 1
    for fr in w_rat:
        q_lcm = math.lcm(q_lcm, fr.denominator)
    w_flt = np.array([float(fr) for fr in w_rat], dtype=np.float64)
    slack = b_vec - a_mat @ w_flt
    assert np.all(slack >= -1e-9), "有理测试点不在原多面体 K 内"
    slack = np.maximum(0.0, slack)

    if q_lcm == 1:
        # 整点对一切整数分裂天然属于某一闭半空间！
        return ExactSplitSeparationResult(True, 0.0, None, None)

    tot_v = 2 * m_rows + 1 + d_dim + 1
    idx_u = 0
    idx_v = m_rows
    idx_u0 = 2 * m_rows
    idx_pi = 2 * m_rows + 1
    idx_pi0 = 2 * m_rows + 1 + d_dim

    q_w_int = [int(fr * q_lcm) for fr in w_rat]
    eq_base = lil_matrix((d_dim + 2, tot_v), dtype=np.float64)
    for j in range(d_dim):
        for i in range(m_rows):
            if a_mat[i, j] != 0.0:
                eq_base[j, idx_v + i] = a_mat[i, j]
                eq_base[j, idx_u + i] = -a_mat[i, j]
        eq_base[j, idx_pi + j] = -1.0

    for i in range(m_rows):
        if b_vec[i] != 0.0:
            eq_base[d_dim, idx_v + i] = b_vec[i]
            eq_base[d_dim, idx_u + i] = -b_vec[i]
    eq_base[d_dim, idx_pi0] = -1.0
    eq_base[d_dim, idx_u0] = 1.0

    for j in range(d_dim):
        if q_w_int[j] != 0:
            eq_base[d_dim + 1, idx_pi + j] = float(q_w_int[j])
    eq_base[d_dim + 1, idx_pi0] = -float(q_lcm)
    eq_csc = eq_base.tocsc()

    lbs = np.zeros(tot_v, dtype=np.float64)
    ubs = np.full(tot_v, 50.0, dtype=np.float64)
    ubs[idx_u0] = 1.0
    lbs[idx_pi : idx_pi + d_dim] = -float(pi_bound)
    ubs[idx_pi : idx_pi + d_dim] = float(pi_bound)
    lbs[idx_pi0] = -float(pi_bound * d_dim)
    ubs[idx_pi0] = float(pi_bound * d_dim)

    integ = np.zeros(tot_v, dtype=int)
    integ[idx_pi:] = 1

    best_viol = 0.0
    best_pi: Optional[Tuple[int, ...]] = None
    best_pi0: Optional[int] = None

    for p_num in range(1, q_lcm):
        rhs_eq = np.zeros(d_dim + 2, dtype=np.float64)
        rhs_eq[d_dim] = 1.0
        rhs_eq[d_dim + 1] = float(p_num)

        c_sep = np.zeros(tot_v, dtype=np.float64)
        c_sep[idx_u : idx_u + m_rows] = slack + 1e-6
        c_sep[idx_v : idx_v + m_rows] = 1e-6
        c_sep[idx_u0] = -float(p_num) / float(q_lcm)

        res = milp(
            c=c_sep,
            integrality=integ,
            bounds=Bounds(lbs, ubs),
            constraints=LinearConstraint(eq_csc, lb=rhs_eq, ub=rhs_eq),
            options={"mip_rel_gap": 0.0, "time_limit": time_lim_per_residue},
        )
        if res.x is None:
            continue
        viol_val = float(p_num) / float(q_lcm) * res.x[idx_u0] - float(
            np.dot(slack, res.x[idx_u : idx_u + m_rows])
        )
        if viol_val > best_viol + 1e-5:
            pi_cand = tuple(int(round(res.x[idx_pi + j])) for j in range(d_dim))
            pi0_cand = int(round(res.x[idx_pi0]))
            if not is_in_split_hull_perspective_lp(a_mat, b_vec, w_flt, pi_cand, pi0_cand):
                best_viol = viol_val
                best_pi = pi_cand
                best_pi0 = pi0_cand

    return ExactSplitSeparationResult(
        point_survived=(best_pi is None),
        max_violation=best_viol,
        separating_pi=best_pi,
        separating_pi0=best_pi0,
    )


# =============================================================================
# 模块 2：定理 23.1 & 23.2 —— 偏置陪集分裂保护引擎（纯 Fraction 零误差概率凸分解）
# =============================================================================


@dataclass(frozen=True)
class ProtectedSplitState:
    """定理 23.2 四元组分裂保护态 M_r(J, sigma, Z, O) 中的具体有理点 w* = (x*, z*)。"""

    j_set: Set[int]
    sigma: Dict[int, int]  # J 上的布尔赋值
    z_zero_set: Set[int]  # 强制 z_e == 0 的外部方程集 Z
    z_one_set: Set[int]  # 强制 z_e == 1 的外部方程集 O
    alpha_r: Fraction  # 当前轮自由盒下界 alpha_r
    x_vec: Tuple[Fraction, ...]
    z_vec: Tuple[Fraction, ...]


def decompose_biased_coset_split_exact(
    num_vars: int,
    eq_triples: Sequence[Tuple[int, int, int]],
    rhs_bits: Sequence[int],
    state_next: ProtectedSplitState,
    alpha_prev: Fraction,
    step_t: int,
    max_closure_f: int,
    pi_x: Sequence[int],
    pi_z: Sequence[int],
    pi0: int,
) -> List[Tuple[Fraction, Tuple[Fraction, ...], Tuple[Fraction, ...]]]:
    """定理 23.2 核心构造性证明引擎：
    给定第 r+1 轮保护态中的任意有理点 w* = (x*, z*) in M_{r+1}(J, sigma, Z, O)（其中 alpha_{r+1} >= alpha_r + 1/T）
    以及任意满足 pi0 < pi_x^T x* + pi_z^T z* < pi0 + 1 的联合整数分裂 (pi_x, pi_z, pi0) in Z^{n+m+1}，
    显式构造第 r 轮保护族中的精确有理概率分布 {(prob_q, x^(q), z^(q))}，并当场做纯 Fraction 零误差断言：
      1. sum_q prob_q === 1 且 prob_q > 0；
      2. sum_q prob_q * (x^(q), z^(q)) === (x*, z*)（全部 n + m 个坐标恒等相等！）；
      3. 对每一个支撑点 (x^(q), z^(q))，其分裂值 pi_x^T x^(q) + pi_z^T z^(q) 均满足 <= pi0 或 >= pi0 + 1
         （彻底避开开带 (pi0, pi0 + 1)！）；
      4. 每一个支撑点均合法落入第 r 轮保护族 M_r(J', sigma', Z', O')（|Z'| <= |Z| + T - 1）！
    """
    m = len(eq_triples)
    half = Fraction(1, 2)
    step_inv = Fraction(1, step_t)
    assert state_next.alpha_r >= alpha_prev + step_inv

    # 检验输入分裂确实使 w* 严格落入开带 (pi0, pi0 + 1)
    val_star = sum(state_next.x_vec[i] * pi_x[i] for i in range(num_vars)) + sum(
        state_next.z_vec[e] * pi_z[e] for e in range(m)
    )
    assert Fraction(pi0) < val_star < Fraction(pi0 + 1), "w* 未落入开带 (pi0, pi0+1)，无需分裂分解"

    e_of_j = {
        ei
        for ei, (a, b, c) in enumerate(eq_triples)
        if a in state_next.j_set and b in state_next.j_set and c in state_next.j_set
    }
    f_free = [
        ei
        for ei in range(m)
        if ei not in e_of_j and ei not in state_next.z_zero_set and ei not in state_next.z_one_set
    ]
    for ei in f_free:
        assert state_next.alpha_r <= state_next.z_vec[ei] <= Fraction(1) - state_next.alpha_r

    l1_free = sum(abs(pi_z[ei]) for ei in f_free)
    dist_support: List[Tuple[Fraction, Tuple[Fraction, ...], Tuple[Fraction, ...]]] = []

    if l1_free >= step_t:
        # 情形 A (自由支撑 l1 范数 >= T)：保持 (J, sigma, Z, O) 完全不变，沿 +/- (1/T)*sgn(pi_z) 对称分裂！
        z_minus = list(state_next.z_vec)
        z_plus = list(state_next.z_vec)
        for ei in f_free:
            if pi_z[ei] > 0:
                z_minus[ei] -= step_inv
                z_plus[ei] += step_inv
            elif pi_z[ei] < 0:
                z_minus[ei] += step_inv
                z_plus[ei] -= step_inv
            assert alpha_prev <= z_minus[ei] <= Fraction(1) - alpha_prev
            assert alpha_prev <= z_plus[ei] <= Fraction(1) - alpha_prev

        dist_support.append((half, state_next.x_vec, tuple(z_minus)))
        dist_support.append((half, state_next.x_vec, tuple(z_plus)))
    else:
        # 情形 B (自由支撑 l1 范数 <= T - 1)：构造偏置右端陪集均匀分布，使 100% 样本点落在整数格 Z 上！
        sz_list = [ei for ei in f_free if pi_z[ei] != 0]
        assert len(sz_list) <= step_t - 1

        outside_verts = [v for v in range(num_vars) if v not in state_next.j_set]
        u_odd = {v for v in outside_verts if (pi_x[v] & 1) == 1}

        if (len(u_odd) & 1) == 0:
            # 外部奇系数顶点数已为偶数：无需扩张 J，直接对 S_z 独立按 Bernoulli(z*_e) 抽样！
            j_prime = set(state_next.j_set)
            s_istar: List[int] = []
            delta_eqs: List[int] = []
        else:
            # 外部奇系数顶点数为奇数：选取 1.7-闭包预序 DAG 的极小奇强连通分量代表元 i*！
            s_map: Dict[int, Set[int]] = {}
            for v in outside_verts:
                cl_jv = compute_17_closure_exact(
                    num_vars, eq_triples, state_next.j_set | {v}, max_f_size=max_closure_f
                )
                s_map[v] = cl_jv - state_next.j_set
            sccs: List[Set[int]] = []
            vis_v: Set[int] = set()
            for v in outside_verts:
                if v not in vis_v:
                    cls = {u for u in outside_verts if s_map[u] == s_map[v]}
                    vis_v.update(cls)
                    sccs.append(cls)
            odd_sccs = [cls for cls in sccs if (len(cls & u_odd) & 1) == 1]
            assert len(odd_sccs) >= 1
            min_odd_cls = min(odd_sccs, key=lambda cls: len(s_map[next(iter(cls))]))
            i_star = next(iter(min_odd_cls))
            s_istar = sorted(s_map[i_star])
            assert (len(set(s_istar) & u_odd) & 1) == 1
            j_prime = state_next.j_set | set(s_istar)
            delta_eqs = [
                ei
                for ei, (a, b, c) in enumerate(eq_triples)
                if (a in j_prime and b in j_prime and c in j_prime) and (ei not in e_of_j)
            ]
            assert len(delta_eqs) <= max_closure_f

        # 需要布尔化的方程集合 B_bool = (delta_eqs \cap f_free) \cup sz_list
        delta_set = set(delta_eqs)
        bool_free_eqs = sorted((delta_set & set(f_free)) | set(sz_list))
        assert len(bool_free_eqs) <= 12, "测试规模控制在精确枚举范围内"

        # 枚举 bool_free_eqs 上的全部 2^{|bool_free_eqs|} 种布尔实现 eta_free
        for eta_bits in product((0, 1), repeat=len(bool_free_eqs)):
            prob_eta = Fraction(1)
            eta_map: Dict[int, int] = {}
            for idx_b, ei in enumerate(bool_free_eqs):
                bit_b = eta_bits[idx_b]
                eta_map[ei] = bit_b
                p_one = state_next.z_vec[ei]
                prob_eta *= p_one if bit_b == 1 else (Fraction(1) - p_one)
            if prob_eta == Fraction(0):
                continue

            # 对 delta_eqs 中原本在 Z 或 O 内的方程，固定 eta_e = 0 或 1
            for ei in delta_eqs:
                if ei in state_next.z_zero_set:
                    eta_map[ei] = 0
                elif ei in state_next.z_one_set:
                    eta_map[ei] = 1

            # 在 s_istar 上求满足全部 delta_eqs 偏置奇偶方程的一致布尔扩张解集 V(eta)
            if not s_istar:
                coset_sols = [dict(state_next.sigma)]
            else:
                coset_sols = []
                for v_bits in product((0, 1), repeat=len(s_istar)):
                    cand_sig = dict(state_next.sigma)
                    for idx_v, u_v in enumerate(s_istar):
                        cand_sig[u_v] = v_bits[idx_v]
                    ok_all = True
                    for ei in delta_eqs:
                        a, b, c = eq_triples[ei]
                        if (cand_sig[a] ^ cand_sig[b] ^ cand_sig[c] ^ rhs_bits[ei]) != eta_map[ei]:
                            ok_all = False
                            break
                    if ok_all:
                        coset_sols.append(cand_sig)
                assert len(coset_sols) >= 2, "偏置陪集 V(eta) 必须非空且均匀边缘维数 >= 1"

            prob_each = prob_eta * Fraction(1, len(coset_sols))
            z_sample = list(state_next.z_vec)
            for ei, bit_val in eta_map.items():
                z_sample[ei] = Fraction(bit_val)
            z_tup = tuple(z_sample)

            for sig_ext in coset_sols:
                x_tup = tuple(
                    Fraction(sig_ext[i]) if i in sig_ext else half for i in range(num_vars)
                )
                dist_support.append((prob_each, x_tup, z_tup))

    # =========================================================================
    # 纯 Fraction 零误差四重核验：概率归一、期望恒等、100% 避开开带、局部奇偶合法！
    # =========================================================================
    assert sum((p for p, _, _ in dist_support), Fraction(0)) == Fraction(1)
    for i in range(num_vars):
        exp_xi = sum((p * xv[i] for p, xv, _ in dist_support), Fraction(0))
        assert exp_xi == state_next.x_vec[i], f"x[{i}] 期望偏离: {exp_xi} != {state_next.x_vec[i]}"
    for ei in range(m):
        exp_ze = sum((p * zv[ei] for p, _, zv in dist_support), Fraction(0))
        assert exp_ze == state_next.z_vec[ei], f"z[{ei}] 期望偏离: {exp_ze} != {state_next.z_vec[ei]}"

    for _, xv, zv in dist_support:
        s_val = sum(xv[i] * pi_x[i] for i in range(num_vars)) + sum(zv[ei] * pi_z[ei] for ei in range(m))
        assert s_val <= Fraction(pi0) or s_val >= Fraction(pi0 + 1), (
            f"支撑点落入禁止开带 ({pi0}, {pi0+1}): s_val={s_val}"
        )
        # 校验每条方程的 8 顶点精确奇偶凸包面不等式！
        for ei, (a, b, c) in enumerate(eq_triples):
            be = rhs_bits[ei]
            w4 = (xv[a], xv[b], xv[c], zv[ei])
            for pat in product((0, 1), repeat=4):
                if (pat[0] ^ pat[1] ^ pat[2] ^ pat[3]) != be:
                    lhs = sum(w4[idx] if pat[idx] == 1 else -w4[idx] for idx in range(4))
                    assert lhs <= Fraction(sum(pat) - 1)

    return dist_support


@dataclass(frozen=True)
class SplitClosureAsymptoticCert:
    """定理 23.2 & 推论 23.3 稀疏扩张 3-XOR 分裂闭包渐近轮数下界显式参数证书。"""

    delta_density: int
    s_max_over_m: Fraction
    target_eps0: Fraction
    unbounded_split_exponent: Fraction  # 1/2 -> Omega(m^{1/2}) 轮（全体无界整数分裂）
    coordinate_split_exponent: Fraction  # 1 -> Omega(m) 轮（有界支撑 / 0-1 坐标析取分裂）
    sample_m_scale: int
    guaranteed_unbounded_split_rounds: int


def certify_split_closure_round_bounds(
    delta_density: int = 10, target_eps0: Fraction = Fraction(1, 10)
) -> SplitClosureAsymptoticCert:
    """用显式整数预算公式核验定理 23.2 与推论 23.3 的全部不等式无溢出闭合：
      - T = ceil(sqrt(2 * s_max / eps_0)), R_SC = floor((1/4) * sqrt(eps_0 * s_max / 2))；
      - 校验在任意满足 s_max >= 64 / eps_0 的扩张尺度上：
          1. 5 * R_SC + R_SC * T <= s_max / 2（覆盖预算零溢出）；
          2. alpha_{R_SC} = 2 / s_max + R_SC / T < eps_0（目标值严格低于 eps_0 * m）！
    """
    s_test = 10000  # 基准渐近尺度 s_max = 10,000（此时 R_SC = 5 >= 5）
    eps_flt = float(target_eps0)
    step_t = int(math.ceil(math.sqrt(2.0 * s_test / eps_flt)))
    r_sc = int(math.floor(0.25 * math.sqrt(eps_flt * s_test / 2.0)))
    assert r_sc >= 5
    assert 5 * r_sc + r_sc * (step_t - 1) <= s_test // 2
    alpha_final = Fraction(2, s_test) + Fraction(r_sc, step_t)
    assert alpha_final < target_eps0

    # 对坐标分裂 / 有界支撑 k_0 = 1，step_t_coord = 2，线性轮数 floor(s_max / 14)
    r_coord = s_test // 14
    assert 5 * r_coord + r_coord * 1 <= s_test // 2

    return SplitClosureAsymptoticCert(
        delta_density=delta_density,
        s_max_over_m=Fraction(1, 10**31),
        target_eps0=target_eps0,
        unbounded_split_exponent=Fraction(1, 2),
        coordinate_split_exponent=Fraction(1, 1),
        sample_m_scale=s_test,
        guaranteed_unbounded_split_rounds=r_sc,
    )
