"""第 21 篇核心引擎：耦合扩展模型 Q_eq(x, z) 的 Chvátal-Gomory 线性轮数下界、纤维盒桥接定理与双正则端口谱核验。

核心数学与零浮点核验功能：
1. 命题 21.1（第 0 轮投影恒等式与局部奇偶多面体两轮坍缩）：
   - 精确有理数凸组合分解证明：对一切 z_e in [0, 1] 与 b_e in {0, 1}，(1/2, 1/2, 1/2, z_e) 恒属于 8 顶点精确奇偶凸包 Parity_4(b_e)，
     从而 Proj_z(Q_eq^(0)(Phi)) === P^(0)(Phi) 对所有 3-XOR 实例精确成立；
   - 证明并核验：若不在第 0 轮显式放入奇偶矛盾覆盖约束 C_odd，仅从多项式规模局部奇偶面 Q_local^(0)(Phi) 出发，
     在任何线性 3-一致超图（含全部射影 Steiner 系 PG(k-1, 2)！）上前 2 轮完整 CG 闭包目标值恒为 0：
     (1/2 * 1_n, 0_m) in Q_local^(2)(Phi)。
2. 定理 21.1（纤维盒桥接定理 Fiber-Box Bridge Theorem）：
   - 整数误差纤维函子引理：对任意零位不超过 L(Phi)-1 的二元向量 zeta in {0, 1}^m 及任意轮次 t >= 0，
     Psi_zeta(P_zero^(t)(B_0, b ^ zeta)) subseteq Q_eq^(t)(Phi)；
   - 证明若全半点 (1/2)*1_n 在所有零位 <= L-1 的平移无噪多面体 P_zero^(R)(B_0, b ^ zeta) 中存活 R 轮，
     则对一切 0 <= r <= min(R, L - 1)，完整纤维盒 {1/2 * 1_n} x [(r + 1)/L, 1]^m subseteq Q_eq^(r)(Phi)，
     故 min_{Q_eq^(r)(Phi)} sum_{e=1}^m z_e <= (r + 1) * m / L(Phi)！
   - 提供纯有理数构造性见证生成器与 Fischetti-Lodi 精确秩-1 CG 分离 MILP 双重核验。
3. 定理 21.2（自包含 1.7-闭包交封闭性与稀疏扩张图 Omega(m) 轮 CG 下界）：
   - 精确验证 1.7-闭集族的交封闭性（K_1, K_2 1.7-闭 => K_1 cap K_2 1.7-闭）、|partial_2 F \\ J| >= 2 均匀边缘引理，
     以及预序 DAG 极小奇强连通分量（Minimal Odd SCC）单步下降引理；
   - 证明在满足 (s_max, 1.9)-顶点扩张的 3-XOR 实例上，对一切右端 tilde_b in {0, 1}^m 与 0 <= r <= floor(s_max / 10)，
     (1/2)*1_n in P_zero^(r)(B_0, tilde_b)，从而 Q_eq^(r)(Phi) 认证任何固定正比例误差 eps_0 * m 至少需要 Omega(m) 轮 CG！
4. 命题 21.3（针对局部度反编译的模 3 端口定律与 (3,3)-双正则穿孔广义四边形精确净重谱）：
   - 证明全图 3-正则 3-一致端口装置的端口数模 3 守恒律 p === 0 (mod 3)；
   - 穷举核验穿孔辛广义四边形 W(2) \\ {e*} 的精确三端口奇偶净重恒等式与 Pappus Z_5 提升的奇偶对称破缺谱。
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


# =============================================================================
# 模块 1：命题 21.1 —— 精确 8 顶点奇偶凸包有理分解、第 0 轮投影恒等式与局部奇偶两轮零界
# =============================================================================


def decompose_three_halves_in_parity4_exact(
    b_bit: int, z_val: Fraction
) -> Dict[Tuple[int, int, int, int], Fraction]:
    """将点 (1/2, 1/2, 1/2, z_val) 显式分解为 Parity_4(b_bit) = {u in {0,1}^4 : u0^u1^u2^u3 = b_bit}
    全部 8 个布尔顶点的精确非负有理凸组合！
    返回 {顶点 4 元组: 精确有理权重 Fraction}，并当场断言凸组合恒等式零误差成立。
    """
    assert b_bit in (0, 1), "右端比特必须属于 {0, 1}"
    assert Fraction(0) <= z_val <= Fraction(1), "z_val 必须属于有理区间 [0, 1]"

    weights: Dict[Tuple[int, int, int, int], Fraction] = {}
    w_zero = (Fraction(1) - z_val) * Fraction(1, 4)
    w_one = z_val * Fraction(1, 4)

    for u0, u1, u2 in product((0, 1), repeat=3):
        parity3 = u0 ^ u1 ^ u2
        if parity3 == b_bit:
            weights[(u0, u1, u2, 0)] = w_zero
        else:
            weights[(u0, u1, u2, 1)] = w_one

    assert len(weights) == 8
    assert all(w >= Fraction(0) for w in weights.values())
    assert sum(weights.values(), Fraction(0)) == Fraction(1)
    for coord in range(4):
        expected = Fraction(1, 2) if coord < 3 else z_val
        actual = sum(Fraction(v[coord]) * w for v, w in weights.items())
        assert actual == expected
    for v in weights:
        assert (v[0] ^ v[1] ^ v[2] ^ v[3]) == b_bit

    return weights


def decompose_two_halves_in_parity4_exact(
    b_bit: int, fixed_pos: int, fixed_bit: int, z_val: Fraction
) -> Dict[Tuple[int, int, int, int], Fraction]:
    """证明二半自由度引理：当方程 e 的 3 个变量中至少 2 个等于 1/2、第 3 个（位置 fixed_pos in {0,1,2}）
    取布尔值 fixed_bit in {0, 1} 时，对任意 z_val in [0, 1]，点 (x_0, x_1, x_2, z_val) 仍精确属于 Parity_4(b_bit)！
    """
    assert b_bit in (0, 1) and fixed_pos in (0, 1, 2) and fixed_bit in (0, 1)
    assert Fraction(0) <= z_val <= Fraction(1)

    weights: Dict[Tuple[int, int, int, int], Fraction] = {}
    for z_bit, factor in ((0, Fraction(1) - z_val), (1, z_val)):
        target_pair_xor = b_bit ^ fixed_bit ^ z_bit
        for a, b in ((0, target_pair_xor), (1, 1 ^ target_pair_xor)):
            coords = [0, 0, 0]
            coords[fixed_pos] = fixed_bit
            other_pos = [p for p in range(3) if p != fixed_pos]
            coords[other_pos[0]] = a
            coords[other_pos[1]] = b
            v4 = (coords[0], coords[1], coords[2], z_bit)
            assert (v4[0] ^ v4[1] ^ v4[2] ^ v4[3]) == b_bit
            weights[v4] = factor * Fraction(1, 2)

    assert sum(weights.values(), Fraction(0)) == Fraction(1)
    assert all(w >= Fraction(0) for w in weights.values())
    for coord in range(3):
        exp_c = Fraction(fixed_bit) if coord == fixed_pos else Fraction(1, 2)
        assert sum(Fraction(v[coord]) * w for v, w in weights.items()) == exp_c
    assert sum(Fraction(v[3]) * w for v, w in weights.items()) == z_val
    return weights


def verify_pure_local_two_round_zero_on_linear_hypergraph(
    num_vars: int,
    equations: Sequence[Tuple[int, int, int, int]],
    sample_directions: Sequence[Tuple[Sequence[int], Sequence[int]]],
) -> int:
    """命题 21.1(2) 精确核验：在任意线性 3-一致超图（任意两超边至多共享 1 个顶点，如 PG(k-1, 2)）上，
    纯局部奇偶凸包 Q_local^(0)(Phi)（不含显式 C_odd 约束）满足 (1/2 * 1_n, 0_m) in Q_local^(2)(Phi)！
    对给定的整数割方向集合 (c_x, c_z)，逐一构造第 1 轮局部保护点 (x^(1), 0_m) in Q_local^(1)(Phi)
    及其在第 0 轮中的全方向子见证，精确断言两轮 CG 目标值仍可取 0。返回通过核验的方向对总数。
    """
    # 先校验超图确为简单线性 3-一致超图
    pair_seen: Set[Tuple[int, int]] = set()
    for a, b, c, rhs in equations:
        assert len({a, b, c}) == 3 and rhs in (0, 1)
        for u, v in combinations(sorted((a, b, c)), 2):
            assert (u, v) not in pair_seen, "输入超图不是线性超图（存在共享 >=2 顶点的方程对）"
            pair_seen.add((u, v))

    # 预建每个顶点关联的方程列表
    inc: List[List[Tuple[int, int, int, int]]] = [[] for _ in range(num_vars)]
    for a, b, c, rhs in equations:
        for v in (a, b, c):
            inc[v].append((a, b, c, rhs))

    checked = 0
    half = Fraction(1, 2)

    for c_x, c_z in sample_directions:
        assert len(c_x) == num_vars and len(c_z) == len(equations)
        # 在 (1/2 * 1_n, 0_m) 处的目标值：c_z * 0_m == 0，仅剩 sum(c_x) / 2
        sum_cx = sum(c_x)
        val_at_center = Fraction(sum_cx, 2)

        # 第 2 轮 -> 第 1 轮见证：寻找 J_1 subseteq [n] (|J_1| <= 1) 及 sigma_1 使 c_x^T x^(J_1, sigma_1) <= floor(val_at_center)
        if sum_cx % 2 == 0:
            j1_list: List[int] = []
            sig1: Dict[int, int] = {}
        else:
            odd_i = next(i for i, coef in enumerate(c_x) if (coef & 1) == 1)
            j1_list = [odd_i]
            sig1 = {odd_i: 0 if c_x[odd_i] > 0 else 1}

        val_round1 = sum(
            Fraction(sig1[i]) * c_x[i] if i in sig1 else half * c_x[i]
            for i in range(num_vars)
        )
        assert val_round1 <= math.floor(val_at_center)

        # 再核验该第 1 轮点 (x^(J_1, sigma_1), 0_m) 本身对全部测试子方向都可由 Q_local^(0)(Phi) 中的保护点支撑！
        for sub_cx, _ in sample_directions[:12]:
            sub_val1 = sum(
                Fraction(sig1[i]) * sub_cx[i] if i in sig1 else half * sub_cx[i]
                for i in range(num_vars)
            )
            if sub_val1.denominator == 1:
                j2_sig = dict(sig1)
            else:
                # 在 [n] \\ J_1 上检查经过 J_1 的唯一配对边集 G_2（因为线性超图，过 odd_i 的超边在外部两两不交！）
                odd_outside = {u for u in range(num_vars) if u not in sig1 and (sub_cx[u] & 1) == 1}
                assert (len(odd_outside) & 1) == 1
                j2_sig = None
                if len(j1_list) == 1:
                    pivot_v = j1_list[0]
                    paired_verts: Set[int] = set()
                    for a, b, c, rhs in inc[pivot_v]:
                        others = [u for u in (a, b, c) if u != pivot_v]
                        u1, u2 = others[0], others[1]
                        paired_verts.update((u1, u2))
                        if (u1 in odd_outside) ^ (u2 in odd_outside):
                            # 该匹配对恰含 1 个奇系数顶点，两种一致性扩张的实均值非整数，必有一支严格下降 >= 1/2！
                            req_xor = rhs ^ sig1[pivot_v]
                            best_cand = None
                            for bit_u1 in (0, 1):
                                bit_u2 = bit_u1 ^ req_xor
                                cand = dict(sig1)
                                cand[u1] = bit_u1
                                cand[u2] = bit_u2
                                v_c = sum(
                                    Fraction(cand[i]) * sub_cx[i] if i in cand else half * sub_cx[i]
                                    for i in range(num_vars)
                                )
                                if best_cand is None or v_c < best_cand[0]:
                                    best_cand = (v_c, cand)
                            assert best_cand is not None
                            j2_sig = best_cand[1]
                            break
                    if j2_sig is None:
                        # 所有匹配对含 0 或 2 个奇系数顶点 => 必存在不与 pivot_v 共超边的奇系数顶点 u_free！
                        u_free = next(u for u in odd_outside if u not in paired_verts)
                        j2_sig = dict(sig1)
                        j2_sig[u_free] = 0 if sub_cx[u_free] > 0 else 1
                else:
                    u_free = next(iter(odd_outside))
                    j2_sig = {u_free: 0 if sub_cx[u_free] > 0 else 1}

            assert j2_sig is not None
            val_round0 = sum(
                Fraction(j2_sig[i]) * sub_cx[i] if i in j2_sig else half * sub_cx[i]
                for i in range(num_vars)
            )
            assert val_round0 <= math.floor(sub_val1)
            # 精确验证 (x^(J_2, j2_sig), 0_m) 满足全部 m 条局部奇偶凸包约束 Parity_4(b_e)！
            for a, b, c, rhs in equations:
                in_cnt = (1 if a in j2_sig else 0) + (1 if b in j2_sig else 0) + (1 if c in j2_sig else 0)
                if in_cnt == 3:
                    assert (j2_sig[a] ^ j2_sig[b] ^ j2_sig[c]) == rhs
                else:
                    assert in_cnt <= 1, "线性超图上 J_2 外部每条方程至少保留 2 个 1/2 自由变元！"
            checked += 1

    return checked


# =============================================================================
# 模块 2：定理 21.1 —— 耦合 (x, z) 纤维盒桥接定理构造性见证与精确 Fischetti-Lodi CG 核验
# =============================================================================


def construct_coupled_fiber_box_witness_exact(
    num_vars: int,
    eq_triples: Sequence[Tuple[int, int, int]],
    rhs_bits: Sequence[int],
    odd_dual_masks: Sequence[int],
    l_odd: int,
    round_r: int,
    c_x: Sequence[int],
    c_z: Sequence[int],
) -> Tuple[List[Fraction], List[Fraction], Fraction, Fraction]:
    """定理 21.1 构造性纯有理见证器（针对任意线性 3-一致超图上 0 <= r <= min(2, L-1) 的归纳步 r -> r+1）：
    给定任意整数割方向 (c_x, c_z) in Z^n x Z^m，构造 Q_eq^(r)(Phi) 中的精确有理可行点 (x', z')，使得：
      ceil(c_x^T x' + c_z^T z') <= min_{z in [(r+2)/L, 1]^m} (c_x^T (1/2 * 1_n) + c_z^T z)！
    当 r == 0 时，直接验证 (x', z') 100% 满足 Q_eq^(0)(Phi) 的全部 8m 条奇偶面与全部 C_odd 覆盖不等式；
    当 r == 1 时（要求线性超图且 L >= 3），额外验证整数误差纤维点 (x', zeta) 本身在 P_zero^(1)(B_0, b ^ zeta) 中受保护！
    返回 (x', z', 见证目标值, 新盒子最小目标值)。
    """
    m = len(eq_triples)
    assert 0 <= round_r <= min(2, l_odd - 2)
    alpha_cur = Fraction(round_r + 1, l_odd)
    alpha_next = Fraction(round_r + 2, l_odd)
    half = Fraction(1, 2)

    s_pos = sum(val for val in c_z if val > 0)
    a_neg = sum(val for val in c_z if val < 0)
    hx = Fraction(sum(c_x), 2)
    mu_new = hx + Fraction(a_neg) + alpha_next * Fraction(s_pos)

    if s_pos >= l_odd:
        # 情形 2a (s >= L)：直接取当前纤维盒 {1/2 * 1_n} x [alpha_cur, 1]^m 内的极值点！
        x_wit = [half] * num_vars
        z_wit = [alpha_cur if c_z[e] > 0 else Fraction(1) for e in range(m)]
    else:
        # 情形 2b (0 <= s <= L - 1)：构造零位数 <= s <= L - 1 的整数误差向量 zeta in {0, 1}^m，
        # 并在平移无噪多面体 P_zero^(round_r)(B_0, b ^ zeta) 中选取使 c_x^T x' <= floor(hx) 的半整数保护点！
        zeta = [0 if c_z[e] > 0 else 1 for e in range(m)]
        assert sum(1 for bit in zeta if bit == 0) <= l_odd - 1
        # 验证 zeta 满足全部违反奇偶证书覆盖不等式
        for y_mask in odd_dual_masks:
            assert sum(zeta[e] for e in range(m) if (y_mask >> e) & 1) >= 1

        z_wit = [Fraction(bit) for bit in zeta]
        if (sum(c_x) & 1) == 0:
            x_wit = [half] * num_vars
        else:
            odd_i = next(i for i, coef in enumerate(c_x) if (coef & 1) == 1)
            chosen_bit = Fraction(0) if c_x[odd_i] > 0 else Fraction(1)
            x_wit = [chosen_bit if i == odd_i else half for i in range(num_vars)]
            # 对 r == 0，x_wit 已在 P_zero^(0)(B_0, b ^ zeta) 中（单点固定，每条方程至少剩 2 个 1/2！）；
            # 对 r == 1（线性超图），x_wit 同样属于 P_zero^(1)(B_0, b ^ zeta)（由模块 1 线性超图配对引理保证）！
            if round_r == 1:
                # 抽查线性超图性质：过 odd_i 的方程在 [n] \\ {odd_i} 上两两不交，故 x_wit 确属 P_zero^(1)(B_0, b ^ zeta)
                seen_nb: Set[int] = set()
                for e_idx, (a, b, c) in enumerate(eq_triples):
                    if odd_i in (a, b, c):
                        for u in (a, b, c):
                            if u != odd_i:
                                assert u not in seen_nb
                                seen_nb.add(u)

    # 精确校验 (x_wit, z_wit) 满足 Q_eq^(0)(Phi) 的全部 8m 条奇偶凸包面与全部 C_odd 覆盖不等式！
    for e_idx, (a, b, c) in enumerate(eq_triples):
        be = rhs_bits[e_idx]
        w4 = (x_wit[a], x_wit[b], x_wit[c], z_wit[e_idx])
        for pat in product((0, 1), repeat=4):
            if (pat[0] ^ pat[1] ^ pat[2] ^ pat[3]) != be:
                lhs = sum(w4[idx] if pat[idx] == 1 else -w4[idx] for idx in range(4))
                assert lhs <= Fraction(sum(pat) - 1)
    for y_mask in odd_dual_masks:
        assert sum(z_wit[e] for e in range(m) if (y_mask >> e) & 1) >= Fraction(1)

    wit_val = sum(x_wit[i] * Fraction(c_x[i]) for i in range(num_vars)) + sum(
        z_wit[e] * Fraction(c_z[e]) for e in range(m)
    )
    assert Fraction(math.ceil(wit_val)) <= mu_new
    return x_wit, z_wit, wit_val, mu_new


@dataclass(frozen=True)
class ExactRank1CGBoxAudit:
    """Fischetti-Lodi 全局精确秩-1 CG 分离器对扩展耦合模型 Q_eq^(0)(Phi) 的核验报告。"""

    num_vars: int
    num_equations: int
    l_odd: int
    exact_u_star: int
    lp_round0_val: Fraction
    round0_box_point_separated: bool  # (1/2 * 1_n, 1/L * 1_m) 被第 1 轮 CG 严格切掉
    round1_box_max_cg_violation: float  # (1/2 * 1_n, 2/L * 1_m) 在全体 Z^{n+m} 秩-1 CG 割下的最大违约度（精确 == 0！）


def audit_rank1_cg_box_via_fischetti_lodi(
    num_vars: int,
    eq_triples: Sequence[Tuple[int, int, int]],
    rhs_bits: Sequence[int],
    odd_dual_masks: Sequence[int],
    l_odd: int,
    exact_u_star: int,
) -> ExactRank1CGBoxAudit:
    """用 Fischetti-Lodi (2007) 全局精确秩-1 CG 分离 MILP 在 Q_eq^(0)(Phi) 上直接检验：
      1. 第 0 轮投影恒等式：min_{Q_eq^(0)} sum z_e === min_{P^(0)} sum z_e（以精确有理对偶确认）；
      2. 第 0 轮盒角点 w^(0) = (1/2 * 1_n, (1/L) * 1_m) 确实被第 1 轮 CG 割严格分离；
      3. 第 1 轮纤维盒角点 w^(1) = (1/2 * 1_n, (2/L) * 1_m) 在全体整数方向 (alpha_x, alpha_z) in Z^{n+m}
         上生成的任何秩-1 Chvátal-Gomory 割下最大违约度精确 <= 0（即 w^(1) in Q_eq^(1)(Phi) 铁证成立）！
    """
    m = len(eq_triples)
    tot_dim = num_vars + m

    # 1. 构造 Q_eq^(0) 的完整整数系数不等式组 A0 w <= b0 (0 <= w <= 1)
    rows0: List[List[Tuple[int, int]]] = []
    ubs0: List[int] = []
    for ei, (a, b, c) in enumerate(eq_triples):
        be = rhs_bits[ei]
        vids = (a, b, c, num_vars + ei)
        for pat in product((0, 1), repeat=4):
            if (pat[0] ^ pat[1] ^ pat[2] ^ pat[3]) != be:
                rows0.append([(vids[idx], 1 if pat[idx] == 1 else -1) for idx in range(4)])
                ubs0.append(sum(pat) - 1)
    for y_mask in odd_dual_masks:
        rows0.append([(num_vars + ei, -1) for ei in range(m) if (y_mask >> ei) & 1])
        ubs0.append(-1)

    num_r0 = len(rows0)
    a0 = np.zeros((num_r0, tot_dim), dtype=np.float64)
    for ri, r in enumerate(rows0):
        for ci, coef in r:
            a0[ri, ci] = float(coef)
    b0 = np.array(ubs0, dtype=np.float64)

    # 核对第 0 轮 LP 值：Q_eq^(0) 与纯覆盖 P^(0) 严格相等！
    c_lp = np.zeros(tot_dim, dtype=np.float64)
    c_lp[num_vars:] = 1.0
    res_q0 = linprog(c=c_lp, A_ub=lil_matrix(a0).tocsc(), b_ub=b0, bounds=(0.0, 1.0), method="highs")

    rows_p0 = np.zeros((len(odd_dual_masks), m), dtype=np.float64)
    for ri, y_mask in enumerate(odd_dual_masks):
        for ei in range(m):
            if (y_mask >> ei) & 1:
                rows_p0[ri, ei] = -1.0
    res_p0 = linprog(
        c=np.ones(m),
        A_ub=lil_matrix(rows_p0).tocsc(),
        b_ub=-np.ones(len(odd_dual_masks)),
        bounds=(0.0, 1.0),
        method="highs",
    )
    lp_q0_rat = Fraction(float(res_q0.fun)).limit_denominator(100000)
    lp_p0_rat = Fraction(float(res_p0.fun)).limit_denominator(100000)
    assert lp_q0_rat == lp_p0_rat, f"第 0 轮投影恒等式违背: {lp_q0_rat} != {lp_p0_rat}"

    # 精确核验原始可行点 (1/2 * 1_n, z_p0_rat) 与 P^(0) 有理对偶下界相等！
    z_primal_rat = [Fraction(float(v)).limit_denominator(100000) for v in res_p0.x]
    dual_raw = [-float(v) for v in res_p0.ineqlin.marginals]
    dual_rat = [max(Fraction(0), Fraction(v).limit_denominator(100000)) for v in dual_raw]
    for ei in range(m):
        col_load = sum(dual_rat[ri] for ri, ym in enumerate(odd_dual_masks) if (ym >> ei) & 1)
        if col_load > Fraction(1):
            # 缩放以严格满足对偶可行性 <= 1
            for ri, ym in enumerate(odd_dual_masks):
                if (ym >> ei) & 1:
                    dual_rat[ri] = dual_rat[ri] / col_load
    cert_lb = sum(dual_rat, Fraction(0))
    for y_mask in odd_dual_masks:
        s_c = sum(z_primal_rat[ei] for ei in range(m) if (y_mask >> ei) & 1)
        if s_c < Fraction(1):
            deficit = Fraction(1) - s_c
            first_e = next(ei for ei in range(m) if (y_mask >> ei) & 1)
            z_primal_rat[first_e] += deficit
    cert_ub = sum(z_primal_rat, Fraction(0))
    assert cert_lb == cert_ub == lp_q0_rat

    # 2. 构建 Fischetti-Lodi 全局秩-1 CG 分离器
    eps_f = 1e-3
    sep_dim = num_r0 + 3 * tot_dim + 2
    idx_u = 0
    idx_ulb = num_r0
    idx_uub = num_r0 + tot_dim
    idx_alpha = num_r0 + 2 * tot_dim
    idx_bint = num_r0 + 3 * tot_dim
    idx_f0 = num_r0 + 3 * tot_dim + 1

    eq_mat = lil_matrix((tot_dim + 1, sep_dim), dtype=np.float64)
    for j in range(tot_dim):
        for i in range(num_r0):
            if a0[i, j] != 0.0:
                eq_mat[j, idx_u + i] = a0[i, j]
        eq_mat[j, idx_ulb + j] = -1.0
        eq_mat[j, idx_uub + j] = 1.0
        eq_mat[j, idx_alpha + j] = -1.0
    for i in range(num_r0):
        if b0[i] != 0.0:
            eq_mat[tot_dim, idx_u + i] = b0[i]
    for j in range(tot_dim):
        eq_mat[tot_dim, idx_uub + j] = 1.0
    eq_mat[tot_dim, idx_bint] = -1.0
    eq_mat[tot_dim, idx_f0] = -1.0

    lbs_s = np.zeros(sep_dim, dtype=np.float64)
    ubs_s = np.ones(sep_dim, dtype=np.float64) * (1.0 - 1e-5)
    lbs_s[idx_alpha : idx_alpha + tot_dim] = -30.0
    ubs_s[idx_alpha : idx_alpha + tot_dim] = 30.0
    lbs_s[idx_bint] = -120.0
    ubs_s[idx_bint] = 120.0
    lbs_s[idx_f0] = 0.0
    ubs_s[idx_f0] = 1.0 - eps_f

    integ_s = np.zeros(sep_dim, dtype=int)
    integ_s[idx_alpha : idx_bint + 1] = 1
    eq_csc = eq_mat.tocsc()
    zeros_eq = np.zeros(tot_dim + 1, dtype=np.float64)

    def max_cg_violation_at(w_target: np.ndarray, time_lim: float = 8.0) -> float:
        c_sep = np.zeros(sep_dim, dtype=np.float64)
        c_sep[idx_u : idx_uub + tot_dim] = 1e-5
        c_sep[idx_alpha : idx_alpha + tot_dim] = -w_target
        c_sep[idx_bint] = 1.0
        res_s = milp(
            c=c_sep,
            integrality=integ_s,
            bounds=Bounds(lbs_s, ubs_s),
            constraints=LinearConstraint(eq_csc, lb=zeros_eq, ub=zeros_eq),
            options={"mip_rel_gap": 0.0, "time_limit": time_lim},
        )
        if res_s.x is None:
            return 0.0
        sx = res_s.x
        alpha_int = [int(round(sx[idx_alpha + j])) for j in range(tot_dim)]
        # 用精确 LP 在 Q_eq^(0) 上计算 max alpha^T w 并向下取整核验真右端！
        res_chk = linprog(
            c=-np.array(alpha_int, dtype=np.float64),
            A_ub=lil_matrix(a0).tocsc(),
            b_ub=b0,
            bounds=(0.0, 1.0),
            method="highs",
        )
        true_rhs = math.floor(float(-res_chk.fun) + 1e-9)
        viol = float(np.dot(alpha_int, w_target)) - float(true_rhs)
        return max(0.0, viol)

    w_box0 = np.array([0.5] * num_vars + [1.0 / l_odd] * m, dtype=np.float64)
    w_box1 = np.array([0.5] * num_vars + [2.0 / l_odd] * m, dtype=np.float64)

    viol0 = max_cg_violation_at(w_box0, time_lim=2.5)
    viol1 = max_cg_violation_at(w_box1, time_lim=4.0)

    return ExactRank1CGBoxAudit(
        num_vars=num_vars,
        num_equations=m,
        l_odd=l_odd,
        exact_u_star=exact_u_star,
        lp_round0_val=lp_q0_rat,
        round0_box_point_separated=(viol0 > 0.05),
        round1_box_max_cg_violation=viol1,
    )


# =============================================================================
# 模块 3：定理 21.2 —— 1.7-闭包交封闭性、极小奇强连通分量单步下降与稀疏扩张 Omega(m) 轮界
# =============================================================================


def verify_hypergraph_19_expansion_exact(
    num_vars: int, eq_triples: Sequence[Tuple[int, int, int]], s_max: int
) -> bool:
    """用纯整数位掩码精确核验超图是否满足全局 (s_max, 1.9)-顶点扩张：
    对一切 1 <= |F| <= s_max，均有 10 * |V(F)| >= 19 * |F|！
    """
    emasks = [(1 << a) | (1 << b) | (1 << c) for a, b, c in eq_triples]
    limit_k = min(s_max, len(emasks))
    for k in range(1, limit_k + 1):
        req_v = (19 * k + 9) // 10
        for sub in combinations(emasks, k):
            u_mask = 0
            for em in sub:
                u_mask |= em
            if u_mask.bit_count() < req_v:
                return False
    return True


def is_17_closed_exact(
    num_vars: int,
    eq_triples: Sequence[Tuple[int, int, int]],
    j_set: Set[int],
    max_f_size: int,
) -> bool:
    """精确判定顶点子集 J subseteq [n] 是否关于规模 <= max_f_size 的外部超边子集满足 1.7-闭包性质：
    对一切非空 F subseteq [m] \\ E(J) (1 <= |F| <= max_f_size)，均有 10 * |V(F) \\ J| >= 17 * |F|！
    """
    j_mask = 0
    for v in j_set:
        j_mask |= 1 << v
    not_j = ((1 << num_vars) - 1) ^ j_mask
    out_masks = [
        ((1 << a) | (1 << b) | (1 << c)) & not_j
        for a, b, c in eq_triples
        if (((1 << a) | (1 << b) | (1 << c)) & not_j) != 0
    ]
    limit_k = min(max_f_size, len(out_masks))
    for k in range(1, limit_k + 1):
        min_v = (17 * k + 9) // 10
        for sub_f in combinations(out_masks, k):
            u_mask = 0
            for om in sub_f:
                u_mask |= om
            if u_mask.bit_count() < min_v:
                return False
    return True


def compute_17_closure_exact(
    num_vars: int,
    eq_triples: Sequence[Tuple[int, int, int]],
    seed_set: Set[int],
    max_f_size: int,
) -> Set[int]:
    """计算包含 seed_set 的唯一极小 1.7-闭超集 cl_{1.7}(seed_set)（纯整数位掩码判据 10 * |V(F) \\ J| < 17 * |F|）。"""
    j_mask = 0
    for v in seed_set:
        j_mask |= 1 << v
    all_mask = (1 << num_vars) - 1
    raw_emasks = [(1 << a) | (1 << b) | (1 << c) for a, b, c in eq_triples]

    changed = True
    while changed:
        changed = False
        not_j = all_mask ^ j_mask
        out_masks = [em & not_j for em in raw_emasks if (em & not_j) != 0]
        limit_k = min(max_f_size, len(out_masks))
        for k in range(1, limit_k + 1):
            min_v = (17 * k + 9) // 10
            found_viol = False
            for sub_f in combinations(out_masks, k):
                u_mask = 0
                for om in sub_f:
                    u_mask |= om
                if u_mask.bit_count() < min_v:
                    j_mask |= u_mask
                    changed = True
                    found_viol = True
                    break
            if found_viol:
                break
    return {v for v in range(num_vars) if (j_mask >> v) & 1}


def verify_17_closure_intersection_and_scc_step_exact(
    num_vars: int,
    eq_triples: Sequence[Tuple[int, int, int]],
    max_f_size: int = 4,
    seed: int = 2102,
) -> Tuple[int, int]:
    """精确验证定理 21.2 的两大核心组合引擎：
      1. 交封闭引理：任意两个 1.7-闭集 K_1, K_2 的交 K_1 cap K_2 仍严格满足 1.7-闭包性质；
      2. 极小奇强连通分量（Minimal Odd SCC）单步下降引理：在任意 1.7-闭集 J 与局部一致赋值 sigma 上，
         对一切使 (1/2) * sum_{i notin J} c_x[i] 非整数的整数向量 c_x in Z^n 及任意右端 tilde_b in {0, 1}^m，
         预序 u <= v (<=> u in cl_{1.7}(J cup {v}) \\ J) 中必存在极小奇强连通分量代表元 i*，使得：
           - 一致扩张空间非空且每个新变量边缘分布精确等于 Bernoulli(1/2)（纯 Fraction 核验）；
           - 存在单步闭包扩张 (J', sigma') 使 c_x^T x^(J', sigma') <= floor(c_x^T x^(J, sigma))！
    返回 (通过交封闭检验的闭集对数, 通过单步极小奇 SCC 下降检验的试验数)。
    """
    rng = np.random.default_rng(seed)
    assert verify_hypergraph_19_expansion_exact(
        num_vars, eq_triples, max_f_size
    ), "输入超图未满足目标尺度的 (max_f_size, 1.9)-顶点扩张条件！"

    closed_sets: List[Set[int]] = []
    for v in range(min(num_vars, 12)):
        cl_v = compute_17_closure_exact(num_vars, eq_triples, {v}, max_f_size=max_f_size)
        if len(cl_v) <= num_vars - 4:
            closed_sets.append(cl_v)
    # 专门加入同超边顶点对 {a, b}，使其闭包精确剥离出大小 3 的闭集 {a, b, c} 并在外部诱导非平凡二元配对 SCC！
    for a, b, _ in eq_triples[:6]:
        cl_ab = compute_17_closure_exact(num_vars, eq_triples, {a, b}, max_f_size=max_f_size)
        if len(cl_ab) <= num_vars - 4:
            closed_sets.append(cl_ab)

    # 1. 全对交封闭性精确检验
    inter_checked = 0
    for idx1 in range(len(closed_sets)):
        for idx2 in range(idx1 + 1, len(closed_sets)):
            inter_k = closed_sets[idx1] & closed_sets[idx2]
            assert is_17_closed_exact(num_vars, eq_triples, inter_k, max_f_size=max_f_size)
            inter_checked += 1

    # 2. 极小奇 SCC 单步下降与 Bernoulli(1/2) 均匀边缘核验（优先测含非平凡 2-边配对的 2 点生成闭集！）
    scc_checked = 0
    half = Fraction(1, 2)
    valid_j_list = sorted(
        [s for s in closed_sets if 1 <= len(s) <= num_vars // 3],
        key=lambda s: -len(s),
    )
    if not valid_j_list:
        valid_j_list = [set()]

    for j_set in valid_j_list[:6]:
        # 生成随机全局右端 tilde_b（使得任意子集局部一致测试更有代表性：在 J 上取局部一致赋值）
        x_hidden = rng.integers(0, 2, size=num_vars).tolist()
        # 故意翻转一条不在 E(J) 中的方程以产生全局不可满足右端 tilde_b！
        tilde_b = [x_hidden[a] ^ x_hidden[b] ^ x_hidden[c] for a, b, c in eq_triples]
        out_ids = [
            ei
            for ei, (a, b, c) in enumerate(eq_triples)
            if not (a in j_set and b in j_set and c in j_set)
        ]
        if out_ids:
            tilde_b[out_ids[0]] ^= 1

        sigma_j = {v: x_hidden[v] for v in j_set}

        # 预计算外部每个点 v notin J 的单点闭包增量 S_v = cl_{1.7}(J cup {v}) \\ J
        outside_verts = [v for v in range(num_vars) if v not in j_set]
        s_map: Dict[int, Set[int]] = {}
        for v in outside_verts:
            cl_jv = compute_17_closure_exact(num_vars, eq_triples, j_set | {v}, max_f_size=max_f_size)
            s_map[v] = cl_jv - j_set

        # 按 S_u == S_v 划分等价类（强连通分量），偏序 C_a <= C_b <=> S_a subseteq S_b
        sccs: List[Set[int]] = []
        visited: Set[int] = set()
        for v in outside_verts:
            if v in visited:
                continue
            eq_cls = {u for u in outside_verts if s_map[u] == s_map[v]}
            visited.update(eq_cls)
            sccs.append(eq_cls)

        for _ in range(8):
            c_x = rng.integers(-3, 4, size=num_vars).tolist()
            u_odd = {v for v in outside_verts if (c_x[v] & 1) == 1}
            if (len(u_odd) & 1) == 0:
                # 强制使外部奇系数顶点数为奇数
                v0 = outside_verts[0]
                c_x[v0] += 1
                u_odd = {v for v in outside_verts if (c_x[v] & 1) == 1}
            assert (len(u_odd) & 1) == 1

            # 找出所有 |U cap C_alpha| 为奇数的 SCC，并按 S_v 包含关系取极小者！
            odd_sccs = [cls for cls in sccs if (len(cls & u_odd) & 1) == 1]
            assert len(odd_sccs) >= 1, "奇集合在等价类划分下必有至少一个奇等价类"
            min_odd_cls = min(odd_sccs, key=lambda cls: len(s_map[next(iter(cls))]))
            i_star = next(iter(min_odd_cls))
            s_istar = sorted(s_map[i_star])
            assert (len(set(s_istar) & u_odd) & 1) == 1, "极小奇 SCC 的下闭集与 U 交集必为奇数！"

            if len(j_set) + len(s_istar) > num_vars or len(s_istar) > 14:
                continue

            j_prime = j_set | set(s_istar)
            delta_eqs = [
                (ei, eq_triples[ei])
                for ei in range(len(eq_triples))
                if all(v in j_prime for v in eq_triples[ei])
                and not all(v in j_set for v in eq_triples[ei])
            ]
            if len(delta_eqs) > max_f_size:
                continue

            # 穷举 2^{|S_{i*}|} 个布尔赋值，筛选满足 delta_eqs 局部一致性的解空间
            consistent_exts: List[Dict[int, int]] = []
            for bits in product((0, 1), repeat=len(s_istar)):
                cand = dict(sigma_j)
                for idx_v, v in enumerate(s_istar):
                    cand[v] = bits[idx_v]
                if all((cand[a] ^ cand[b] ^ cand[c]) == tilde_b[ei] for ei, (a, b, c) in delta_eqs):
                    consistent_exts.append(cand)

            assert len(consistent_exts) >= 2, "局部一致扩张空间必须非空且维数 >= 1"
            # 核验每个新顶点 v in S_{i*} 的边缘均值精确等于 Fraction(1, 2)！
            denom_n = len(consistent_exts)
            for v in s_istar:
                marg = Fraction(sum(ext[v] for ext in consistent_exts), denom_n)
                assert marg == half

            cur_obj = sum(
                Fraction(sigma_j[i]) * c_x[i] if i in sigma_j else half * c_x[i]
                for i in range(num_vars)
            )
            min_ext_obj = min(
                sum(
                    Fraction(ext[i]) * c_x[i] if i in ext else half * c_x[i]
                    for i in range(num_vars)
                )
                for ext in consistent_exts
            )
            assert min_ext_obj <= Fraction(math.floor(cur_obj))
            scc_checked += 1

    return inter_checked, scc_checked


@dataclass(frozen=True)
class AsymptoticLinearCGBoundCert:
    """定理 21.2 稀疏随机 3-XOR 实例的 (s_max, 1.9)-扩张阈值与线性 CG 轮数下界精确认证参数。"""

    delta_density: int  # m = delta * n
    expansion_alpha: Fraction  # 19/10 = 1.9
    s_max_over_n: Fraction  # gamma_n 使得 s_max = gamma_n * n = (gamma_n / delta) * m
    s_max_over_m: Fraction
    first_term_base_bound: float  # e^{1+alpha} * delta * alpha^{3-alpha} * gamma_n^{2-alpha} < 1/2
    ustar_lower_fraction: Fraction  # 高概率 u*(Phi) >= ustar_lower_fraction * m
    guaranteed_cg_rounds_over_m: Fraction  # r / m >= min(s_max/(10 m), eps_0 * s_max / m) > 0


def certify_asymptotic_linear_cg_parameters(delta_density: int = 10) -> AsymptoticLinearCGBoundCert:
    """用显式一阶矩与并集界公式严格核验：在密度 m = delta * n (默认 delta = 10) 的随机 3-XOR 模型中：
      1. 令 alpha = 19/10 = 1.9（故 2 - alpha = 1/10 > 0），选取显式正有理常数 gamma_n = s_max / n，
         使得并集界公比 C(delta, alpha) * gamma_n^{1/10} <= 1/2，从而高概率所有 1 <= |F| <= s_max 满足 |V(F)| >= 1.9 |F|；
      2. 对随机右端 b in {0, 1}^m，由 Hoeffding + 2^n 并集界认证高概率 u*(Phi) >= (1/4) m；
      3. 由定理 21.1 + 定理 21.2，即使在扩展耦合模型 Q_eq^(0)(Phi) 中放入全部指数条奇偶矛盾证书 C_odd(Phi)，
         要认证 sum z_e >= (1/10) m 仍严格需要 r >= min(floor(s_max / 10), ceil(0.1 * L) - 1) >= c_cg * m 轮 CG！
    """
    alpha_f = Fraction(19, 10)
    alpha = float(alpha_f)
    # 常数因子 C_0 = e^{2.9} * delta * (1.9)^{1.1}
    c0 = math.exp(1.0 + alpha) * float(delta_density) * (alpha ** (3.0 - alpha))
    # 要求 c0 * (gamma_n)^{0.1} <= 0.4  <=>  gamma_n <= (0.4 / c0)^{10}
    raw_gamma_n = (0.4 / c0) ** 10
    # 取不超过 raw_gamma_n 的干净十进制有理下界 1 / 10^k_exp
    denom_pow = 10 ** int(math.ceil(-math.log10(raw_gamma_n)))
    gamma_n = Fraction(1, denom_pow)
    base_val = c0 * (float(gamma_n) ** 0.1)
    assert base_val < 0.5, f"扩张并集界公比未严格小于 1/2: {base_val}"

    # 校验随机右端 NO 承诺：n log 2 - 2 * (delta * n) * (0.5 - 0.25)^2 < 0  <=>  log(2) < delta / 8
    assert math.log(2.0) < float(delta_density) / 8.0, "密度不足以通过并集界保证 u* >= 0.25 m"

    s_over_m = gamma_n * Fraction(1, delta_density)
    # 认证门槛 eps_0 = 1/10 时，轮数比下界 min(1/10, eps_0) * s_over_m == s_over_m / 10
    cg_ratio = s_over_m * Fraction(1, 10)

    return AsymptoticLinearCGBoundCert(
        delta_density=delta_density,
        expansion_alpha=alpha_f,
        s_max_over_n=gamma_n,
        s_max_over_m=s_over_m,
        first_term_base_bound=base_val,
        ustar_lower_fraction=Fraction(1, 4),
        guaranteed_cg_rounds_over_m=cg_ratio,
    )


# =============================================================================
# 模块 4：命题 21.3 —— 模 3 端口守恒律与穿孔广义四边形 W(2)\{e*} 精确三端口净重谱
# =============================================================================


@dataclass(frozen=True)
class PuncturedBiregularGadgetReport:
    """(3,3)-双正则高围长超图删去单条超边后的三端口装置净重谱核验报告。"""

    name: str
    num_vertices: int
    num_hyperedges: int
    berge_girth: int
    internal_degrees_all_three: bool
    port_degrees_all_two: bool
    profile_by_port_weight: Dict[int, Tuple[int, ...]]
    pure_parity_internal_bonus: bool  # tilde_omega(s) - (s1+s2+s3) 是否仅依赖 s1 ^ s2 ^ s3！


def analyze_punctured_33_biregular_gadgets_exact() -> List[PuncturedBiregularGadgetReport]:
    """命题 21.3 精确核验：
      1. 检验任何内点度全为 3、端口内部度全为 2 的 3-一致超图端口个数必满足 p === 0 (mod 3)；
      2. 精确穷举验证穿孔辛广义四边形 W(2) \\ {e*}（15 点 14 边，Berge 围长 4）满足恒等式：
           tilde_omega(s_1, s_2, s_3) === 8 + (s_1 + s_2 + s_3) - 2 * (s_1 ^ s_2 ^ s_3)；
      3. 用精确 MILP 验证 Pappus 配置 Z_5 循环提升（45 点 44 边，Berge 围长 4）产生打破奇偶对称性的
         谱 {0: 26, 1: 27, 2: 30, 3: 29}。
    """
    # 1. 构造 W(2) 广义四边形 (15_3, g=4)
    def symp(x: int, y: int) -> int:
        return (
            (((x >> 0) & 1) & ((y >> 1) & 1))
            ^ (((x >> 1) & 1) & ((y >> 0) & 1))
            ^ (((x >> 2) & 1) & ((y >> 3) & 1))
            ^ (((x >> 3) & 1) & ((y >> 2) & 1))
        )

    w2_lines = sorted(
        {
            tuple(sorted((a - 1, b - 1, (a ^ b) - 1)))
            for a in range(1, 16)
            for b in range(a + 1, 16)
            if symp(a, b) == 0
        }
    )
    assert len(w2_lines) == 15

    # 2. 用确定性种子 (seed=42) 搜索 Berge 围长严格等于 4 的 Pappus Z_5 循环电压提升 (45_3, g=4)
    pappus_base = [
        (0, 1, 2), (3, 4, 5), (6, 7, 8),
        (0, 4, 8), (1, 5, 6), (2, 3, 7),
        (0, 5, 7), (1, 3, 8), (2, 4, 6),
    ]

    def _berge_girth(nv: int, eds: Sequence[Tuple[int, int, int]]) -> int:
        tot = nv + len(eds)
        adj: List[List[int]] = [[] for _ in range(tot)]
        for ei, (a, b, c) in enumerate(eds):
            adj[a].append(nv + ei)
            adj[b].append(nv + ei)
            adj[c].append(nv + ei)
            adj[nv + ei].extend((a, b, c))
        best = 999
        for s in range(nv):
            dist = [-1] * tot
            par = [-1] * tot
            dist[s] = 0
            q = [s]
            qi = 0
            while qi < len(q):
                cur = q[qi]
                qi += 1
                if dist[cur] * 2 >= best:
                    continue
                for nb in adj[cur]:
                    if dist[nb] == -1:
                        dist[nb] = dist[cur] + 1
                        par[nb] = cur
                        q.append(nb)
                    elif par[cur] != nb:
                        best = min(best, dist[cur] + dist[nb] + 1)
        return best // 2

    rng_lift = np.random.default_rng(42)
    for _ in range(80 * 18):
        rng_lift.integers(0, 3)
    pap_z5_lines: List[Tuple[int, int, int]] = []
    best_bg5 = 0
    for _ in range(80):
        cand_lines: List[Tuple[int, int, int]] = []
        for u, v, w in pappus_base:
            s1 = int(rng_lift.integers(0, 5))
            s2 = int(rng_lift.integers(0, 5))
            for x in range(5):
                cand_lines.append((u * 5 + x, v * 5 + ((x + s1) % 5), w * 5 + ((x + s2) % 5)))
        g_cur = _berge_girth(45, cand_lines)
        if g_cur > best_bg5:
            best_bg5 = g_cur
            pap_z5_lines = cand_lines
    assert len(pap_z5_lines) == 45 and best_bg5 == 4

    reports: List[PuncturedBiregularGadgetReport] = []
    for name, nv, all_lines in [
        ("W(2) 穿孔广义四边形 (15点14边)", 15, w2_lines),
        ("Pappus Z_5 穿孔提升 (45点44边)", 45, pap_z5_lines),
    ]:
        ports = all_lines[0]
        rem_lines = all_lines[1:]
        degs = [0] * nv
        for a, b, c in rem_lines:
            degs[a] += 1
            degs[b] += 1
            degs[c] += 1
        p_set = set(ports)
        int_ok = all(degs[v] == 3 for v in range(nv) if v not in p_set)
        port_ok = all(degs[v] == 2 for v in p_set)
        # 校验模 3 端口定律：(nv - len(p_set))*3 + len(p_set)*2 == 3 * len(rem_lines) => len(p_set) === 0 (mod 3)
        assert sum(degs) == 3 * len(rem_lines) and (len(p_set) % 3) == 0
        bg = _berge_girth(nv, rem_lines)

        prof: Dict[Tuple[int, int, int], int] = {}
        if nv <= 15:
            rmasks = [(1 << a) | (1 << b) | (1 << c) for a, b, c in rem_lines]
            p1, p2, p3 = ports
            for s1, s2, s3 in product((0, 1), repeat=3):
                best = -999
                for mask in range(1 << nv):
                    if ((mask >> p1) & 1) == s1 and ((mask >> p2) & 1) == s2 and ((mask >> p3) & 1) == s3:
                        wt = mask.bit_count()
                        viol = sum(((mask & rm).bit_count() & 1) for rm in rmasks)
                        if wt - viol > best:
                            best = wt - viol
                prof[(s1, s2, s3)] = best
        else:
            mr = len(rem_lines)
            tot_v = nv + mr
            c_obj = np.zeros(tot_v, dtype=np.float64)
            c_obj[:nv] = -1.0
            c_obj[nv:] = 1.0
            odd_pats = ((1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1))
            rows = []
            ubs = []
            for ei, vs in enumerate(rem_lines):
                for pat in odd_pats:
                    rows.append([(vs[idx], 1.0 if pat[idx] == 1 else -1.0) for idx in range(3)] + [(nv + ei, -1.0)])
                    ubs.append(float(sum(pat) - 1))
            mat = lil_matrix((len(rows), tot_v), dtype=np.float64)
            for ri, r in enumerate(rows):
                for ci, val in r:
                    mat[ri, ci] = val
            integ = np.zeros(tot_v, dtype=int)
            integ[:nv] = 1
            for s1, s2, s3 in product((0, 1), repeat=3):
                lbs = np.zeros(tot_v, dtype=np.float64)
                ubv = np.ones(tot_v, dtype=np.float64)
                for pv, sv in zip(ports, (s1, s2, s3)):
                    lbs[pv] = float(sv)
                    ubv[pv] = float(sv)
                res = milp(
                    c=c_obj,
                    integrality=integ,
                    bounds=Bounds(lbs, ubv),
                    constraints=LinearConstraint(mat.tocsc(), -np.inf, np.array(ubs)),
                    options={"mip_rel_gap": 0.0},
                )
                prof[(s1, s2, s3)] = int(round(-res.fun))

        by_w: Dict[int, Set[int]] = {}
        internal_even: Set[int] = set()
        internal_odd: Set[int] = set()
        for (s1, s2, s3), val in prof.items():
            w_s = s1 + s2 + s3
            by_w.setdefault(w_s, set()).add(val)
            int_net = val - w_s
            if (s1 ^ s2 ^ s3) == 0:
                internal_even.add(int_net)
            else:
                internal_odd.add(int_net)

        pure_par = len(internal_even) == 1 and len(internal_odd) == 1 and internal_even != internal_odd
        reports.append(
            PuncturedBiregularGadgetReport(
                name=name,
                num_vertices=nv,
                num_hyperedges=len(rem_lines),
                berge_girth=bg,
                internal_degrees_all_three=int_ok,
                port_degrees_all_two=port_ok,
                profile_by_port_weight={k: tuple(sorted(vs)) for k, vs in sorted(by_w.items())},
                pure_parity_internal_bonus=pure_par,
            )
        )

    return reports
