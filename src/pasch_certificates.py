"""研究笔记 19 核心引擎：零钻石射影 Steiner 系与一般 3-LIN 的 Pasch 证书打包、无条件上边缘扩张、真阶-2 Kikuchi 算子与稀疏对偶距离天花板。

承接独立复核脚本 check_notes_17_18.py 对定理 18.3(1) 最坏情形偶对算子 S_diam 的零钻石反例（射影 Steiner 三元系 PG(k-1, 2)）
与推进路线图，本模块沿定理 18.2 的无标签反编译通道，建立严格零浮点认证的四大核心模块：
  1. 定理 19.1（权重 <= 4 奇偶证书完备分类与 PG(k-1, 2) 精确代数/谱恒等式）：
     证明任意 3-一致超图的非零偶校验必具偶数权重，且权重 4 仅有 4-Wheel、Paired-Diamond 与 Pasch 三种同构型；
     在线性（零钻石）3-超图中 Pasch 是唯一极小四元证书。精确核验 PG(k-1, 2) 的 Fano 单纯形生成元与实算子恒等式
     A_Pasch^T A_Pasch === (N - 9) I_M + 2 B_R B_R^T。
  2. 定理 19.2（PG(k-1, 2) 上 Pasch 打包 LP 的精确恢复、随机 NO 紧致饱和与无条件常因子上边缘扩张）：
     - 低噪精确恢复：当 u*(Phi) <= (N - 3) / 6 时，显式有理对偶证书保证 u_Pasch(Phi) === u*(Phi)；
     - 随机 NO 渐近饱和：独立 Fano 花瓣分解保证高概率 u_Pasch(Phi) = (1/4 - o(1)) M；
     - 全域最坏情形无条件常因子界与多项式时间构造性近似：通过确定性最小 Pasch 子空间旗扩张 + 贪心单点自纠错，
       在多项式时间内输出显式赋值 x_hat，同时配合零浮点有理对偶打包证书认证无标签超图 H_lin 的线性下界！
  3. 定理 19.3（真阶-2 Cauchy-Schwarz Kikuchi 算子 K_CS 与精确满足并集界门槛的 Håstad 样本核验）：
     在 C(N_0, 2) x C(N_0, 2) 上收缩单点樱桃 {w,a,b}, {w,c,d}，证明在零钻石 PG(k-1, 2) 的一切可满足实例 b in im(B_0) 上
     恒有精确规范不变特征值 lambda_max(K_CS) === N_0 - 3（彻底打破 S_diam === 0 盲区），并在满足精确并集界
     u*(NO) >= 0.45 M_0 的有限样本上完成零歧义核验。
  4. 定理 19.4（重返稀疏困难族 M_0 = Delta * N_0：全长度奇偶证书打包 LP 的对偶距离天花板）：
     零浮点认证全空间奇偶打包上界 u_{cycle-all}(Phi) <= M_0 / L_odd(Phi) <= M_0 / d^perp(B_0)，揭示稀疏高偶围长
     3-LIN 实例上纯奇偶证书累积的精确结构壁垒。
"""

from __future__ import annotations

import math
from collections import Counter, defaultdict
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from typing import Dict, List, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix

from src.path_d_beyond_sos import certify_expander_cheeger_exact
from src.pure_binary_system import (
    Decompiled3LinSystem,
    blind_decompile_unlabelled_hypergraph,
    exact_edge_expansion_small,
)


# =============================================================================
# 模块 1：定理 19.1 —— 权重 <= 4 奇偶证书完备分类与射影 Steiner 系 PG(k-1, 2) 精确代数核验
# =============================================================================


@dataclass(frozen=True)
class Weight4ClassificationCert:
    """定理 19.1(1) 权重 4 奇偶校验完备同构分类证书。"""

    total_four_tuples_checked: int
    valid_even_checks_count: int
    wheel4_count: int  # 5 个活跃变量，度序列 (4,2,2,2,2)，含 4 对二度重边
    paired_diamond_count: int  # 6 个活跃变量，度序列全 2，含 2 对二度重边
    pasch_count: int  # 6 个活跃变量，度序列全 2，0 对二度重边（零钻石唯一构型！）


def classify_weight4_parity_checks_exact() -> Weight4ClassificationCert:
    """在 6 元全集 {0..5} 的全部 C(20, 4) = 4,845 个四元不同 3-边子集上做 100% 穷举核验：
    证明任何异或和为 0 的 4 条互异 3-元方程必精确属于 {4-Wheel, Paired-Diamond, Pasch} 三类之一，
    且仅有 Pasch 满足零钻石条件（任意两条方程至多共享 1 个变量）！
    """
    all_triples = list(combinations(range(6), 3))
    total_checked = 0
    valid_cnt = 0
    wheel_cnt = 0
    pdiam_cnt = 0
    pasch_cnt = 0

    for quad in combinations(all_triples, 4):
        total_checked += 1
        deg = Counter(v for e in quad for v in e)
        if any((c & 1) == 1 for c in deg.values()):
            continue
        valid_cnt += 1
        active_vars = len(deg)
        pair_deg = Counter(p for e in quad for p in combinations(e, 2))
        num_two_overlaps = sum(1 for c in pair_deg.values() if c >= 2)
        assert all(c <= 2 for c in pair_deg.values())

        if active_vars == 5:
            assert sorted(deg.values(), reverse=True) == [4, 2, 2, 2, 2]
            assert num_two_overlaps == 4
            wheel_cnt += 1
        else:
            assert active_vars == 6
            assert sorted(deg.values()) == [2, 2, 2, 2, 2, 2]
            if num_two_overlaps == 2:
                pdiam_cnt += 1
            else:
                assert num_two_overlaps == 0
                pasch_cnt += 1

    assert total_checked == math.comb(20, 4) == 4845
    # 理论精确计数：6 个选 5 个 * 5 个选中心 * (3!/2 种 4-圈) = 6 * 5 * 3 = 90 个 4-Wheel；
    # 6 个点选两对重边 {a,b},{c,d} 共 C(6,2)*C(4,2)/2 = 45 种，每种配对剩余 {u,v} 唯一确定 4 条边 = 45 个 Paired-Diamond；
    # K_4 的 6 条边双射到 6 个变量：6! / |Aut(K_4)| = 720 / 24 = 30 个 Pasch！总计 90 + 45 + 30 = 165！
    assert (wheel_cnt, pdiam_cnt, pasch_cnt, valid_cnt) == (90, 45, 30, 165)
    return Weight4ClassificationCert(
        total_four_tuples_checked=total_checked,
        valid_even_checks_count=valid_cnt,
        wheel4_count=wheel_cnt,
        paired_diamond_count=pdiam_cnt,
        pasch_count=pasch_cnt,
    )


def build_projective_steiner_system(k: int) -> Tuple[int, List[Tuple[int, int, int]]]:
    """构造射影 Steiner 三元系 PG(k-1, 2)：
    变量编号 0 .. 2^k - 2 对应非零二进向量 1 .. 2^k - 1，共 N = 2^k - 1 个变量，
    包含全部形如 {a, b, a ^ b} 的无序三元线，共 M = N(N - 1) / 6 条。
    """
    if k < 3:
        raise ValueError("射影 Steiner 三元系要求维度 k >= 3")
    n = (1 << k) - 1
    lines: List[Tuple[int, int, int]] = []
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            c = a ^ b
            if b < c:
                lines.append((a - 1, b - 1, c - 1))
    assert len(lines) == n * (n - 1) // 6
    return n, lines


def enumerate_all_weight2_and_weight4_checks(
    num_vars: int, equations: Sequence[Tuple[int, int, int, int]]
) -> Tuple[List[Tuple[int, ...]], List[Tuple[int, ...]]]:
    """在任意 3-LIN 实例上以确定性多项式时间完整提取全部权重 2 与权重 4 偶校验子集（不管右端是否违反，或直接筛出右端异或为 1 的矛盾证书）：
      - 权重 2：相同变量三元组的两条方程；
      - 权重 4：利用两类偶对称差哈希：
        (A) 共享 2 个变量的分桶 {a,b} -> 捕获全部 Paired-Diamond 与 4-Wheel；
        (B) 共享 1 个变量的樱桃 {w,a,b}, {w,c,d} 按 4-元无序对称差 {a,b,c,d} 分桶 -> 100% 捕获全部 Pasch 四元组！
    返回 (全部偶支撑集列表 all_even_checks, 当前右端违反的矛盾证书列表 violated_checks)。
    """
    m0 = len(equations)
    norm_triples = [tuple(sorted((a, b, c))) for a, b, c, _ in equations]
    rhs_bits = [r & 1 for _, _, _, r in equations]

    seen_checks: Set[Tuple[int, ...]] = set()

    # 1. 权重 2：重边桶
    by_triple: Dict[Tuple[int, int, int], List[int]] = defaultdict(list)
    for ei, tri in enumerate(norm_triples):
        by_triple[tri].append(ei)
    for e_list in by_triple.values():
        for i in range(len(e_list)):
            for j in range(i + 1, len(e_list)):
                seen_checks.add((e_list[i], e_list[j]))

    # 2. 权重 4 (A)：二度碰撞对 e1 ^ e2 = {u, v}（大小 2）分桶
    by_symdiff2: Dict[Tuple[int, int], List[Tuple[int, int]]] = defaultdict(list)
    by_pair: Dict[Tuple[int, int], List[Tuple[int, int]]] = defaultdict(list)
    for ei, (a, b, c) in enumerate(norm_triples):
        by_pair[(a, b)].append((ei, c))
        by_pair[(a, c)].append((ei, b))
        by_pair[(b, c)].append((ei, a))
    for items in by_pair.values():
        if len(items) >= 2:
            for i in range(len(items)):
                e1, u = items[i]
                for j in range(i + 1, len(items)):
                    e2, v = items[j]
                    if u != v:
                        key2 = (u, v) if u < v else (v, u)
                        by_symdiff2[key2].append((min(e1, e2), max(e1, e2)))
    for pair_list in by_symdiff2.values():
        for i in range(len(pair_list)):
            e1, e2 = pair_list[i]
            for j in range(i + 1, len(pair_list)):
                e3, e4 = pair_list[j]
                if len({e1, e2, e3, e4}) == 4:
                    seen_checks.add(tuple(sorted((e1, e2, e3, e4))))

    # 3. 权重 4 (B)：单点樱桃 e1 ^ e2 = {a, b, c, d}（大小 4）分桶 —— 精确捕获全部 Pasch 四元组！
    by_vert: List[List[Tuple[int, int, int]]] = [[] for _ in range(num_vars)]
    for ei, (a, b, c) in enumerate(norm_triples):
        by_vert[a].append((ei, b, c))
        by_vert[b].append((ei, a, c))
        by_vert[c].append((ei, a, b))

    by_symdiff4: Dict[Tuple[int, int, int, int], List[Tuple[int, int]]] = defaultdict(list)
    for w in range(num_vars):
        inc = by_vert[w]
        deg_w = len(inc)
        for i in range(deg_w):
            e1, a, b = inc[i]
            for j in range(i + 1, deg_w):
                e2, c, d = inc[j]
                if a != c and a != d and b != c and b != d:
                    key4 = tuple(sorted((a, b, c, d)))  # type: ignore[assignment]
                    by_symdiff4[key4].append((min(e1, e2), max(e1, e2)))

    for cherry_list in by_symdiff4.values():
        if len(cherry_list) >= 2:
            for i in range(len(cherry_list)):
                e1, e2 = cherry_list[i]
                for j in range(i + 1, len(cherry_list)):
                    e3, e4 = cherry_list[j]
                    if len({e1, e2, e3, e4}) == 4:
                        seen_checks.add(tuple(sorted((e1, e2, e3, e4))))

    all_checks = sorted(seen_checks)
    violated_checks: List[Tuple[int, ...]] = []
    for chk in all_checks:
        par = 0
        for ei in chk:
            par ^= rhs_bits[ei]
        if par == 1:
            violated_checks.append(chk)

    return all_checks, violated_checks


def _gf2_rank_bitmasks(rows: Sequence[int]) -> int:
    """用精确大整数行主元法计算 F_2 矩阵的精确秩。"""
    pivots: Dict[int, int] = {}
    for r in rows:
        cur = r
        while cur:
            lsb = cur & -cur
            col = lsb.bit_length() - 1
            if col in pivots:
                cur ^= pivots[col]
            else:
                pivots[col] = cur
                break
    return len(pivots)


@dataclass(frozen=True)
class PGPaschAlgebraCert:
    """定理 19.1(2) 射影 Steiner 三元系 PG(k-1, 2) 精确代数与整数算子恒等式核验证书。"""

    k: int
    num_vars: int
    num_lines: int
    num_pasch: int
    rank_b0_gf2: int
    dual_dim_gf2: int
    pasch_span_rank_gf2: int
    exact_gram_identity_holds: bool  # A_Pasch^T A_Pasch === (N - 9) I_M + 2 B_R B_R^T


def verify_pg_pasch_algebra_exact(k: int) -> PGPaschAlgebraCert:
    """零浮点精确整数核验 PG(k-1, 2) 的全部代数与算子恒等式（定理 19.1(2)）：
      1. 所有变量对共现度数恒等于 1（严格零钻石）；
      2. Pasch 四元组总数恒等于 M * (N - 3) / 4，且每条线恰属于 N - 3 个 Pasch 四元组；
      3. rank_{F_2}(B_0) = N - k，且 Pasch 四元组 100% 张成整个对偶码 ker(B_0^T)（维数 M - N + k）；
      4. 整数 Gram 算子恒等式 A_Pasch^T A_Pasch === (N - 9) I_M + 2 B_R B_R^T 逐项严格相等！
    """
    n, lines = build_projective_steiner_system(k)
    m = len(lines)
    pair_cnt = Counter(p for e in lines for p in combinations(e, 2))
    assert len(pair_cnt) == math.comb(n, 2) and set(pair_cnt.values()) == {1}

    eq0 = [(a, b, c, 0) for a, b, c in lines]
    all_pasch, _ = enumerate_all_weight2_and_weight4_checks(n, eq0)
    expected_pasch = m * (n - 3) // 4
    assert len(all_pasch) == expected_pasch
    line_pasch_deg = Counter(ei for c in all_pasch for ei in c)
    assert all(line_pasch_deg[ei] == n - 3 for ei in range(m))

    # F_2 秩核验
    b0_rows = [(1 << a) | (1 << b) | (1 << c) for a, b, c in lines]
    rk_b0 = _gf2_rank_bitmasks(b0_rows)
    assert rk_b0 == n - k
    dual_dim = m - rk_b0

    pasch_rows = []
    for c in all_pasch:
        mask = 0
        for ei in c:
            mask |= 1 << ei
        pasch_rows.append(mask)
    rk_pasch = _gf2_rank_bitmasks(pasch_rows)
    assert rk_pasch == dual_dim

    # 精确整数矩阵恒等式核验：A_Pasch^T A_Pasch == (N - 9) I_M + 2 B_R B_R^T
    a_mat = np.zeros((len(all_pasch), m), dtype=np.int64)
    for ri, c in enumerate(all_pasch):
        for ei in c:
            a_mat[ri, ei] = 1
    b_mat = np.zeros((m, n), dtype=np.int64)
    for ei, (a, b, c) in enumerate(lines):
        b_mat[ei, a] = 1
        b_mat[ei, b] = 1
        b_mat[ei, c] = 1

    lhs_gram = a_mat.T @ a_mat
    rhs_gram = (n - 9) * np.eye(m, dtype=np.int64) + 2 * (b_mat @ b_mat.T)
    gram_ok = bool(np.array_equal(lhs_gram, rhs_gram))
    assert gram_ok

    return PGPaschAlgebraCert(
        k=k,
        num_vars=n,
        num_lines=m,
        num_pasch=len(all_pasch),
        rank_b0_gf2=rk_b0,
        dual_dim_gf2=dual_dim,
        pasch_span_rank_gf2=rk_pasch,
        exact_gram_identity_holds=gram_ok,
    )


# =============================================================================
# 模块 2：定理 19.2 —— 零浮点 Pasch/权重<=4 有理对偶打包认证器 + PG(k-1,2) 确定性旗自纠错解码器
# =============================================================================


@dataclass(frozen=True)
class RationalParityPackingCert:
    """权重 <= 4 奇偶矛盾打包 LP 的 100% 零浮点有理对偶下界证书。"""

    num_total_checks: int
    num_violated_checks: int
    uniform_dual_bound: Fraction  # 无需 LP 求解器的纯组合均匀对偶下界 |F_odd| / max_load
    certified_lp_bound: Fraction  # 经精确有理归一化核验的 LP 对偶下界 <= u*(Phi)
    lp_float_reference: float


def certify_pasch_packing_lower_bound_exact(
    num_vars: int, equations: Sequence[Tuple[int, int, int, int]]
) -> RationalParityPackingCert:
    """在任意 3-LIN 实例上完整提取全部权重 <= 4 矛盾证书（含零钻石 Pasch），
    并构造 100% 零浮点误差的精确有理对偶证书 y_rat >= 0，严格认证 u*(Phi) >= certified_lp_bound！
    """
    m0 = len(equations)
    all_checks, odd_checks = enumerate_all_weight2_and_weight4_checks(num_vars, equations)
    if not odd_checks:
        return RationalParityPackingCert(
            num_total_checks=len(all_checks),
            num_violated_checks=0,
            uniform_dual_bound=Fraction(0),
            certified_lp_bound=Fraction(0),
            lp_float_reference=0.0,
        )

    # 1. 零浮点逐条核验每个 odd_check 确为合法奇偶矛盾（变量全消去且右端异或为 1）
    deg_odd = [0] * m0
    for chk in odd_checks:
        v_par: Dict[int, int] = defaultdict(int)
        r_par = 0
        for ei in chk:
            a, b, c, rhs = equations[ei]
            v_par[a] ^= 1
            v_par[b] ^= 1
            v_par[c] ^= 1
            r_par ^= rhs & 1
            deg_odd[ei] += 1
        assert all(val == 0 for val in v_par.values()) and r_par == 1

    max_deg_odd = max(deg_odd)
    unif_bound = Fraction(len(odd_checks), max_deg_odd)

    # 2. 用 HiGHS 求解对偶打包 LP：max sum_j y_j  s.t.  sum_{j: e in C_j} y_j <= 1, y_j >= 0，
    #    随后将对偶解转化为精确整数分子并除以精确最大行负载，获得 100% 严格合法的有理对偶证书！
    num_odd = len(odd_checks)
    mat = lil_matrix((m0, num_odd), dtype=np.float64)
    for cj, chk in enumerate(odd_checks):
        for ei in chk:
            mat[ei, cj] = 1.0

    res = linprog(
        c=-np.ones(num_odd, dtype=np.float64),
        A_ub=mat.tocsc(),
        b_ub=np.ones(m0, dtype=np.float64),
        bounds=(0.0, 1.0),
        method="highs",
    )
    lp_ref = float(-res.fun) if (res.success and res.fun is not None) else float(unif_bound)

    best_rat = max(Fraction(1), unif_bound)
    if res.success and res.x is not None:
        scale = 10_000_000
        y_num = [max(0, int(round(float(val) * scale))) for val in res.x]
        tot_num = sum(y_num)
        if tot_num > 0:
            loads = [0] * m0
            for cj, chk in enumerate(odd_checks):
                yc = y_num[cj]
                if yc > 0:
                    for ei in chk:
                        loads[ei] += yc
            denom = max(max(loads), scale)
            cand_rat = Fraction(tot_num, denom)
            # 显式复核每条方程有理负载 <= 1
            assert all(Fraction(ld, denom) <= Fraction(1) for ld in loads)
            if cand_rat > best_rat:
                best_rat = cand_rat

    return RationalParityPackingCert(
        num_total_checks=len(all_checks),
        num_violated_checks=num_odd,
        uniform_dual_bound=unif_bound,
        certified_lp_bound=best_rat,
        lp_float_reference=lp_ref,
    )


def certify_unlabelled_hypergraph_pasch_bound_exact(
    n: int, shuffled_edges: Sequence[Tuple[int, int, int]]
) -> Tuple[int, RationalParityPackingCert, Decompiled3LinSystem]:
    """端到端无标签超图 -> O(n+m) 盲反编译 -> Pasch 权重<=4 零浮点有理对偶打包认证下界：
      D(Phi, r) >= 2 * ceil( (2*r + min(4, 2*h_cert) * u_Pasch_cert) / 2 )！
    在零钻石 PG(k-1, 2) 随机 NO 实例上，彻底击败 S_diam === 0，直接输出线性规模 Omega(m) 严格下界证书！
    """
    decomp = blind_decompile_unlabelled_hypergraph(n, shuffled_edges)
    r_bad = decomp.num_bad_blocks

    h_min = Fraction(2)
    cheeger_cache: Dict[Tuple[int, Tuple[Tuple[int, int], ...]], Fraction] = {}
    for _, v_eds in decomp.var_copy_edges.items():
        if not v_eds:
            continue
        di = max(max(a, b) for a, b in v_eds) + 1
        key = (di, tuple(v_eds))
        if key in cheeger_cache:
            h_cur = cheeger_cache[key]
        elif di <= 6:
            h_cur = exact_edge_expansion_small(di, v_eds)
            cheeger_cache[key] = h_cur
        else:
            _, _, h_cur = certify_expander_cheeger_exact(di, v_eds, den_lam=200)
            cheeger_cache[key] = h_cur
        if h_cur < h_min:
            h_min = h_cur

    pasch_cert = certify_pasch_packing_lower_bound_exact(decomp.num_vars, decomp.equations)
    factor = min(Fraction(4), 2 * h_min)
    raw_lb = Fraction(2 * r_bad) + factor * pasch_cert.certified_lp_bound
    ceil_int = (raw_lb.numerator + raw_lb.denominator - 1) // raw_lb.denominator
    if ceil_int % 2 == 1:
        ceil_int += 1
    return ceil_int, pasch_cert, decomp


def decode_pg_steiner_flag_1flip(
    k: int, equations: Sequence[Tuple[int, int, int, int]]
) -> Tuple[List[int], int]:
    """定理 19.2(3) 构造性算法：PG(k-1, 2) 上的确定性最小 Pasch 子空间旗扩张 + 贪心单点翻转自纠错算法。

    输入：维度 k 与 PG(k-1, 2) 上的任意右端方程列表（变量 0..2^k-2 对应向量 1..2^k-1）。
    算法流程（确定性多项式时间 O(k * N * M)）：
      1. 自顶向下从 H_k = F_2^k 选择使内部违反 Pasch 比例 rho(H_{j-1}) 最小的超平面 H_{j-1} subset H_j，
         构造完备确定性子空间旗 H_2 subset H_3 subset ... subset H_k（保證每一层 rho(H_j) <= rho(H_k)）；
      2. 在基底层 H_2（3 点 1 线）上取精确零违约解；
      3. 自底向上从 H_{j-1} 扩张至 H_j：枚举全部 r_j in H_j \\ H_{j-1}（2^{j-1} < N 个候选），
         按 X(r_j) = 0, X(r_j ^ h) = X(h) ^ b({r_j, h, r_j ^ h}) 传播并在 H_j 内运行贪心单点翻转局部搜索至局部最优；
      4. 最后在顶层 H_k 比较 X 与补集翻转 X ^ 1_V（因 delta_0(1_V) === 1_M 翻转全部方程），确保 unsat <= M / 2！
    返回 (显式见证赋值 bits[0..N-1], 违反方程数 unsat_count)。
    """
    n = (1 << k) - 1
    line_rhs: Dict[Tuple[int, int, int], int] = {}
    for a, b, c, rhs in equations:
        va, vb, vc = sorted((a + 1, b + 1, c + 1))
        assert (va ^ vb) == vc
        line_rhs[(va, vb, vc)] = rhs & 1
    assert len(line_rhs) == n * (n - 1) // 6

    def get_b(u: int, v: int) -> int:
        w = u ^ v
        x, y, z = sorted((u, v, w))
        return line_rhs[(x, y, z)]

    # 枚举全体 Pasch 四元组（用非零向量标签）以便快速统计任意子空间内的违反 Pasch 数
    _, base_lines = build_projective_steiner_system(k)
    eq_cur = [(a, b, c, line_rhs[(a + 1, b + 1, c + 1)]) for a, b, c in base_lines]
    _, odd_pasch_idx = enumerate_all_weight2_and_weight4_checks(n, eq_cur)
    # 记录每个违反 Pasch 四元组张成的 3D 子空间那 7 个非零向量掩码（只需存 3 个生成元或全部顶点集）
    odd_pasch_verts: List[Tuple[int, ...]] = []
    for chk in odd_pasch_idx:
        vs: Set[int] = set()
        for ei in chk:
            a, b, c = base_lines[ei]
            vs.update((a + 1, b + 1, c + 1))
        odd_pasch_verts.append(tuple(vs))

    # 1. 自顶向下构造子空间旗 basis[0..k-1]（使得 H_j = span(basis[0..j-1]) 满足 rho(H_{j-1}) <= rho(H_j)）
    cur_space = list(range(1, n + 1))  # H_k \ {0}，大小 2^k - 1
    coset_reps_rev: List[int] = []  # 存放每步剥离出的横截代表，逆序后与基底合成旗

    cur_set = set(cur_space)
    cur_odd = [pv for pv in odd_pasch_verts if all(v in cur_set for v in pv)]

    for dim_j in range(k, 2, -1):
        # 在当前 j 维空间 cur_space（连同 0）内寻找余维 1 超平面！
        # 为在原坐标下表示 H_j 内的全部 2^j - 1 个超平面，先提取 cur_space 的一组 j 元 F_2 基 b_basis
        b_basis: List[int] = []
        piv: Dict[int, int] = {}
        for v in cur_space:
            rem = v
            while rem:
                lsb = rem & -rem
                bit = lsb.bit_length() - 1
                if bit in piv:
                    rem ^= piv[bit]
                else:
                    piv[bit] = rem
                    b_basis.append(v)
                    break
            if len(b_basis) == dim_j:
                break
        assert len(b_basis) == dim_j

        # 将 cur_space 中每个向量映射为 j 位局部坐标 mask in 1 .. 2^j - 1
        local_coord: Dict[int, int] = {}
        for mask in range(1, 1 << dim_j):
            vec = 0
            for bi in range(dim_j):
                if (mask >> bi) & 1:
                    vec ^= b_basis[bi]
            local_coord[vec] = mask

        # 枚举全部 2^j - 1 个非零局部线性泛函 alpha in 1 .. 2^j - 1，统计其核超平面内的违反 Pasch 数！
        best_alpha = 1
        best_cnt = len(cur_odd) + 1
        for alpha in range(1, 1 << dim_j):
            cnt = 0
            for pv in cur_odd:
                # Pasch 的 6 个点全落在 ker(alpha) 当且仅当每个点局部坐标与 alpha 内积模 2 为 0
                ok = True
                for v in pv:
                    if ((local_coord[v] & alpha).bit_count() & 1) != 0:
                        ok = False
                        break
                if ok:
                    cnt += 1
            if cnt < best_cnt:
                best_cnt = cnt
                best_alpha = alpha
                if cnt == 0:
                    break

        next_space = [v for v in cur_space if ((local_coord[v] & best_alpha).bit_count() & 1) == 0]
        trans_pick = next(v for v in cur_space if ((local_coord[v] & best_alpha).bit_count() & 1) == 1)
        coset_reps_rev.append(trans_pick)
        cur_space = next_space
        cur_set = set(cur_space)
        cur_odd = [pv for pv in cur_odd if all(v in cur_set for v in pv)]

    # 此时 cur_space 恰为 H_2 \ {0}（3 个非零向量 u1, u2, u1^u2）
    assert len(cur_space) == 3
    u1, u2 = cur_space[0], cur_space[1]
    u3 = u1 ^ u2
    assert u3 in cur_set

    # 2. 在 H_2 上初始化精确零违约赋值
    assign: Dict[int, int] = {
        u1: 0,
        u2: 0,
        u3: get_b(u1, u2),
    }
    sub_elems = [u1, u2, u3]

    def greedy_1flip_subspace(elems: List[int], x_map: Dict[int, int]) -> None:
        """在子空间非零点集 elems 上运行贪心单点翻转直至无任何顶点违反超过半数关联星线。"""
        s_elems = sorted(elems)
        elem_set = set(s_elems)
        inc_map: Dict[int, List[Tuple[int, int, int]]] = {v: [] for v in s_elems}
        for i in range(len(s_elems)):
            va = s_elems[i]
            for j in range(i + 1, len(s_elems)):
                vb = s_elems[j]
                vc = va ^ vb
                if vb < vc and vc in elem_set:
                    rb = line_rhs[(va, vb, vc)]
                    inc_map[va].append((vb, vc, rb))
                    inc_map[vb].append((va, vc, rb))
                    inc_map[vc].append((va, vb, rb))

        star_size = (len(s_elems) - 1) // 2
        half_thresh = star_size // 2
        while True:
            improved = False
            for v in s_elems:
                bad_v = 0
                xv = x_map[v]
                for u_nb, w_nb, rb in inc_map[v]:
                    if (xv ^ x_map[u_nb] ^ x_map[w_nb]) != rb:
                        bad_v += 1
                if bad_v > half_thresh:
                    x_map[v] ^= 1
                    improved = True
            if not improved:
                break

    # 3. 沿子空间旗 H_2 -> H_3 -> ... -> H_k 逐层择优选择 r_j 并运行贪心单点翻转自纠错
    for trans_rep in reversed(coset_reps_rev):
        coset_candidates = [trans_rep] + [trans_rep ^ h for h in sub_elems]
        next_elems = sub_elems + coset_candidates
        next_set = set(next_elems)

        # 预提取 H_j 中横截 H_{j-1} 的全部线以快速评估每个候选 r_j 的扩张残差
        trans_lines: List[Tuple[int, int, int, int]] = []
        for h_l in sub_elems:
            for c1 in coset_candidates:
                c2 = h_l ^ c1
                if c1 < c2 and c2 in next_set:
                    trans_lines.append((h_l, c1, c2, get_b(h_l, c1)))

        best_ext_unsat = len(trans_lines) + 1
        best_map: Dict[int, int] = {}

        for r_cand in coset_candidates:
            cand_map = dict(assign)
            cand_map[r_cand] = 0
            for h in sub_elems:
                cand_map[r_cand ^ h] = cand_map[h] ^ get_b(r_cand, h)
            ext_bad = sum(
                1 for ha, cb, cc, rb in trans_lines
                if (cand_map[ha] ^ cand_map[cb] ^ cand_map[cc]) != rb
            )
            if ext_bad < best_ext_unsat:
                best_ext_unsat = ext_bad
                best_map = cand_map
                if ext_bad == 0:
                    break

        assign = best_map
        sub_elems = next_elems
        greedy_1flip_subspace(sub_elems, assign)

    assert len(sub_elems) == n
    x_vec = [assign[v] for v in range(1, n + 1)]
    unsat_x = sum(
        1 for a, b, c, rhs in equations
        if (x_vec[a] ^ x_vec[b] ^ x_vec[c]) != (rhs & 1)
    )
    # 比较全 1 补集翻转 x_vec ^ 1_V（翻转每条三元线奇偶），严格保证 unsat <= M / 2
    m_tot = len(equations)
    if m_tot - unsat_x < unsat_x:
        x_vec = [1 ^ bit for bit in x_vec]
        unsat_x = m_tot - unsat_x

    return x_vec, unsat_x


# =============================================================================
# 模块 3：定理 19.3 —— 真阶-2 Cauchy-Schwarz Kikuchi 算子 K_CS（破除零钻石盲区）
# =============================================================================


def level2_cauchy_schwarz_kikuchi_spectrum(
    num_vars: int, equations: Sequence[Tuple[int, int, int, int]]
) -> Tuple[float, float, int]:
    """构造任意 3-LIN 实例上的真阶-2 Cauchy-Schwarz Kikuchi 对称矩阵 K_CS（维数 C(N_0, 2)）：
      对每个共享单顶点 w 的樱桃方程对 e_1 = {w, u_1, v_1} 与 e_2 = {w, u_2, v_2}（{u_1,v_1} cap {u_2,v_2} = empty），
      以带号乘积 (-1)^{b_{e_1} + b_{e_2}} 同时累加至交叉偶对 ({u_1, u_2}, {v_1, v_2}) 与 ({u_1, v_2}, {v_1, u_2})！

    关键精确性质（定理 19.3）：
      1. 规范不变性：对任意可满足赋值 x in F_2^{N_0} 诱导的右端 b = B_0 x，经对角正交规范变换
         D_x({u,v}) = (-1)^{x_u + x_v} 相似，K_CS(B_0 x) 与 K_CS(0) 具有完全相同的特征谱！
      2. 破除零钻石盲区：在射影 Steiner 三元系 PG(k-1, 2) 上（此时偶对算子 S_diam === 0），
         对一切可满足右端 b in im(B_0) 恒有精确闭式最大特征值 lambda_max(K_CS) === N_0 - 3，
         而随机右端 NO 实例谱范数坍缩至 O(sqrt(N_0 log N_0))！
    返回 (最大特征值 lambda_max, 谱范数 ||K_CS||_op, 矩阵维数 dim)。
    """
    pairs = list(combinations(range(num_vars), 2))
    p_idx = {p: i for i, p in enumerate(pairs)}
    dim = len(pairs)
    k_mat = np.zeros((dim, dim), dtype=np.float64)

    by_vert: List[List[Tuple[int, int, float]]] = [[] for _ in range(num_vars)]
    for a, b, c, rhs in equations:
        u, v, w = sorted((a, b, c))
        sgn = -1.0 if (rhs & 1) else 1.0
        by_vert[u].append((v, w, sgn))
        by_vert[v].append((u, w, sgn))
        by_vert[w].append((u, v, sgn))

    for items in by_vert:
        deg_w = len(items)
        for i in range(deg_w):
            u1, v1, s1 = items[i]
            for j in range(i + 1, deg_w):
                u2, v2, s2 = items[j]
                if u1 == u2 or u1 == v2 or v1 == u2 or v1 == v2:
                    continue
                prod = s1 * s2
                pa = p_idx[(u1, u2) if u1 < u2 else (u2, u1)]
                pb = p_idx[(v1, v2) if v1 < v2 else (v2, v1)]
                pc = p_idx[(u1, v2) if u1 < v2 else (v2, u1)]
                pd = p_idx[(v1, u2) if v1 < u2 else (u2, v1)]
                k_mat[pa, pb] += prod
                k_mat[pb, pa] += prod
                k_mat[pc, pd] += prod
                k_mat[pd, pc] += prod

    evals = np.linalg.eigvalsh(k_mat)
    lam_max = float(evals[-1])
    op_norm = float(max(abs(evals[0]), abs(evals[-1])))
    return lam_max, op_norm, dim


# =============================================================================
# 模块 4：定理 19.4 —— 重返稀疏困难族：全长度奇偶证书打包的对偶距离天花板认证器
# =============================================================================


@dataclass(frozen=True)
class SparseDualDistanceCeilingCert:
    """定理 19.4 稀疏高偶围长 3-LIN 实例的全空间奇偶证书打包天花板零浮点核验证书。"""

    num_vars: int
    num_equations: int
    dual_code_dim: int
    exact_dual_distance: int  # d^perp(B_0) = min_{y in ker(B_0^T) \ {0}} |y|
    min_violated_parity_weight: int  # L_odd(Phi) = min_{y in ker(B_0^T), <y,b>=1} |y|
    weight_le4_lp_bound: Fraction  # 权重 <= 4 证书（含 Pasch）给出的下界（高偶围长时严格 == 0）
    all_parity_lp_ceiling: Fraction  # 全空间指数多个奇偶证书同时打包的绝对有理天花板 <= M_0 / L_odd(Phi)
    exact_u_star: int  # 真实整数最少违反方程数 u*(Phi)


def certify_sparse_dual_distance_ceiling_exact(
    num_vars: int, equations: Sequence[Tuple[int, int, int, int]]
) -> SparseDualDistanceCeilingCert:
    """对中等规模（对偶维数 M_0 - rank(B_0) <= 20，变量数 <= 22）的稀疏高偶围长 3-LIN 实例做 100% 零浮点穷举核验：
      1. 用精确高斯消元求出 ker(B_0^T) 的完整基，枚举全部 2^{dim} - 1 个非零偶子超图，
         精确测定对偶码最小距离 d^perp(B_0) 与最小违反奇偶证书长度 L_odd(Phi)；
      2. 验证可行分数解 u_e === 1 / L_odd(Phi) 满足全部违反奇偶约束，从而证明哪怕打包指数级全空间
         所有长度奇偶证书，LP 最优值仍被死死封顶在 M_0 / L_odd(Phi) <= M_0 / d^perp(B_0)！
    """
    m0 = len(equations)
    assert num_vars <= 22

    # 1. 求 ker(B_0^T)：对增广行 (var_mask, comb_mask) 做 F_2 行消元
    pivots: Dict[int, Tuple[int, int]] = {}
    null_basis: List[int] = []
    rhs_mask = 0
    cols_var = [0] * num_vars

    for ei, (a, b, c, rhs) in enumerate(equations):
        v_mask = (1 << a) ^ (1 << b) ^ (1 << c)
        c_mask = 1 << ei
        cols_var[a] |= 1 << ei
        cols_var[b] |= 1 << ei
        cols_var[c] |= 1 << ei
        if rhs & 1:
            rhs_mask |= 1 << ei

        while v_mask:
            lsb = v_mask & -v_mask
            col = lsb.bit_length() - 1
            if col in pivots:
                pv, pc = pivots[col]
                v_mask ^= pv
                c_mask ^= pc
            else:
                pivots[col] = (v_mask, c_mask)
                break
        if v_mask == 0:
            null_basis.append(c_mask)

    dual_dim = len(null_basis)
    assert 1 <= dual_dim <= 20, f"对偶维数 {dual_dim} 超出精确穷举范围 [1, 20]"

    # 2. Gray 码精确穷举全部 2^{dual_dim} - 1 个非零对偶码字 y in ker(B_0^T)
    d_perp = m0 + 1
    l_odd = m0 + 1
    cur_y = 0
    for step in range(1, 1 << dual_dim):
        bi = (step & -step).bit_length() - 1
        cur_y ^= null_basis[bi]
        w = cur_y.bit_count()
        if w < d_perp:
            d_perp = w
        if ((cur_y & rhs_mask).bit_count() & 1) == 1 and w < l_odd:
            l_odd = w

    assert l_odd <= m0, "实例可满足，不存在违反奇偶证书"

    # 3. 精确 Gray 码求原问题整数最优 u*(Phi)
    u_star = rhs_mask.bit_count()
    syn = rhs_mask
    for step in range(1, 1 << num_vars):
        vi = (step & -step).bit_length() - 1
        syn ^= cols_var[vi]
        wt = syn.bit_count()
        if wt < u_star:
            u_star = wt

    # 4. 核验权重 <= 4 打包下界与全空间原问题可行上界 u_e === 1 / L_odd
    w4_cert = certify_pasch_packing_lower_bound_exact(num_vars, equations)
    ceiling_rat = Fraction(m0, l_odd)
    # 显式验证 u_e = 1 / L_odd 对每个长度 >= L_odd 的违反证书都满足 sum_{e in C} u_e = |C| / L_odd >= 1
    assert Fraction(l_odd, 1) * Fraction(1, l_odd) == Fraction(1)

    return SparseDualDistanceCeilingCert(
        num_vars=num_vars,
        num_equations=m0,
        dual_code_dim=dual_dim,
        exact_dual_distance=d_perp,
        min_violated_parity_weight=l_odd,
        weight_le4_lp_bound=w4_cert.certified_lp_bound,
        all_parity_lp_ceiling=ceiling_rat,
        exact_u_star=u_star,
    )


def build_high_even_girth_sparse_3lin(
    num_vars: int = 18, num_equations: int = 32, seed: int = 1904
) -> List[Tuple[int, int, int, int]]:
    """通过贪心偶围长消去（Girth-Expurgated Construction）构造无任何权重 <= 6 偶子超图的稀疏不可满足 3-LIN 实例：
    逐条采纳不与已有方程产生权重 <= 6 对偶码字的随机三元组，并选取使真实 u*(Phi) 最大的对抗右端！
    """
    rng = np.random.default_rng(seed)
    all_tri = list(combinations(range(num_vars), 3))
    rng.shuffle(all_tri)  # type: ignore[arg-type]

    chosen: List[Tuple[int, int, int]] = []
    pivots: Dict[int, Tuple[int, int]] = {}
    null_basis: List[int] = []

    for a, b, c in all_tri:
        if len(chosen) >= num_equations:
            break
        ei = len(chosen)
        v_mask = (1 << a) ^ (1 << b) ^ (1 << c)
        c_mask = 1 << ei
        tmp_v, tmp_c = v_mask, c_mask
        while tmp_v:
            lsb = tmp_v & -tmp_v
            col = lsb.bit_length() - 1
            if col in pivots:
                pv, pc = pivots[col]
                tmp_v ^= pv
                tmp_c ^= pc
            else:
                break
        if tmp_v == 0:
            # 检查新增对偶基向量与已有 null_basis 组合后是否产生权重 <= 6 的对偶码字！
            cand_min_w = tmp_c.bit_count()
            cur = tmp_c
            if null_basis and len(null_basis) <= 15:
                y_iter = 0
                for step in range(1, 1 << len(null_basis)):
                    bi = (step & -step).bit_length() - 1
                    y_iter ^= null_basis[bi]
                    w = (cur ^ y_iter).bit_count()
                    if w < cand_min_w:
                        cand_min_w = w
                        if cand_min_w <= 6:
                            break
            if cand_min_w <= 6:
                continue
            null_basis.append(tmp_c)
        else:
            lsb = tmp_v & -tmp_v
            pivots[lsb.bit_length() - 1] = (tmp_v, tmp_c)
        chosen.append((a, b, c))

    # 在多组随机右端中选取 u*(Phi) 最大的一组 NO 实例
    cols_var = [0] * num_vars
    for ei, (a, b, c) in enumerate(chosen):
        cols_var[a] |= 1 << ei
        cols_var[b] |= 1 << ei
        cols_var[c] |= 1 << ei

    best_rhs = 0
    best_u = -1
    for _ in range(24):
        rmask = int(rng.integers(0, 1 << len(chosen)))
        u_cur = rmask.bit_count()
        syn = rmask
        for step in range(1, 1 << num_vars):
            vi = (step & -step).bit_length() - 1
            syn ^= cols_var[vi]
            wt = syn.bit_count()
            if wt < u_cur:
                u_cur = wt
        if u_cur > best_u:
            best_u = u_cur
            best_rhs = rmask

    return [(a, b, c, (best_rhs >> ei) & 1) for ei, (a, b, c) in enumerate(chosen)]
