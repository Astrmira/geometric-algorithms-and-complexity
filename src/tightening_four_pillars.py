"""笔记 32 的有限点集证书。普适计数和渐近下界的证明见笔记正文。"""

from __future__ import annotations

import math
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from typing import Dict, List, Optional, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import linprog
from scipy.spatial import ConvexHull

from src.facet_pair_budget import cyclic_facets, pair_budget
from src.radon_layer_certificates import LAYER_POINTS, largest_free_sets, small_integer_ball_traces
from src.holy_grail_3d_ball_breaking_2 import (
    PTS_Z3_N19_R4,
    IntPt3,
    RatBall3,
    RatPt3,
    _solve_linear_fraction,
    exact_integer_hitting_set_bnb,
    extract_and_certify_all_r_balls_exact_z3,
    point_in_open_ball_3d_exact,
)
from src.primal_3d_balls_frontiers import embed_axis_parallel_ellipses_as_3d_balls_exact

RatPt2 = Tuple[Fraction, Fraction]
RatAxisEllipse = Tuple[Fraction, Fraction, Fraction, Fraction, Fraction]


# ==============================================================================
# 新增跨基数单调攀升三维小整数圣杯库（r = 5: 15/7 > 40/19; r = 6: 54/25 = 2.16 > 15/7！）
# ==============================================================================

PTS_Z3_N28_R5: Tuple[IntPt3, ...] = (
    (-27, 9, -9), (60, 13, -174), (21, 49, 7), (21, -9, 4), (-25, -46, -9),
    (33, -28, -13), (2, 43, 41), (-4, -69, 55), (2, 12, 54), (-22, 12, -5),
    (26, -9, 0), (9, 34, 60), (17, -37, -200), (-26, -51, -8), (-15, -64, 38),
    (27, 43, 4), (5, 20, 48), (10, 40, -5), (-3, 1, 0), (44, 14, 93),
    (-163, 53, -115), (8, -45, -5), (-64, -17, -15), (50, 14, -19), (6, -43, 26),
    (0, 22, 155), (12, 27, -6), (-3, 9, -2),
)

PTS_Z3_N25_R6: Tuple[IntPt3, ...] = (
    (-52, 6, -17), (42, 80, -18), (23, 20, 7), (3, 8, -5), (-24, -29, -36),
    (25, -31, 11), (9, 47, -38), (64, -64, -16), (-10, -12, 21), (-24, 0, -3),
    (44, 3, -11), (1, 67, 40), (17, -35, -52), (-66, -1, 44), (8, -29, 41),
    (-3, 23, -12), (-13, 32, 37), (16, 12, 11), (-15, -11, -32), (18, 18, 50),
    (-62, 8, -22), (6, -23, -16), (-25, -34, -4), (16, -24, 0), (2, -31, 21),
)

# 7 点一般位置整数集（紧致达到 r=3 时 tau = 4 < 14/3，同时见证 6 点抛物面 Radon 不可切三元组！）
PTS_Z3_N7_R3_TIGHT: Tuple[IntPt3, ...] = (
    (6, 1, 2), (-5, 7, -1), (-4, -6, 3), (2, -3, -7), (1, 4, 8), (-7, 2, -5), (5, -5, 4),
)


# ==============================================================================
# 认证证书数据结构
# ==============================================================================

@dataclass(frozen=True)
class DyadicFatEllipseTightCert:
    """定理 32.1 认证证书：二进纵横比晒网 O((1+log c)/eps) 弱网核验与胖度上下界缩放谱。"""
    fatness_c: int
    dyadic_buckets_count: int
    heavy_ellipses_tested: int
    weak_net_size_realized: int
    old_c4_bound_per_round: int
    compression_factor_vs_c4: Fraction
    all_heavy_ellipses_hit_exact: bool
    dual_moat_max_aspect_verified: bool


@dataclass(frozen=True)
class PolytopeSlotAndQaryCantorCert:
    """定理 32.2 认证证书：4D 凸多胞体 2-面槽位互斥紧化与 q-元大基数康托尔全同构自然对数单位常数。"""
    polytope_subsets_slot_tested: int
    slot_inequality_4a_plus_b_le_2f2_all_ok: bool
    rich_facet_uniform_constant: Fraction
    facet_budget_examples: Tuple[Tuple[int, int], ...]
    saddle_strips_certified: int
    qary_alphabet_size: int
    qary_num_points: int
    qary_stages: int
    qary_strips_certified: int
    qary_2d_ellipses_and_3d_balls_exact: bool


@dataclass(frozen=True)
class MonotoneGrailAndR3RadonCert:
    """三个均匀度下的有理对偶证书，以及六至九点的三点球迹。"""
    r4_ratio: Fraction
    r4_lp_support_balls: int
    r5_n: int
    r5_balls_count: int
    r5_exact_tau: int
    r5_exact_lp: Fraction
    r5_lp_support_balls: int
    r5_integrality_gap: Fraction
    r6_n: int
    r6_balls_count: int
    r6_exact_tau: int
    r6_exact_lp: Fraction
    r6_lp_support_balls: int
    r6_integrality_gap: Fraction
    strict_monotone_climbing_verified: bool
    n7_r3_exact_tau: int
    n7_r3_missing_triple_radon_certified: bool
    r3_finite_cases: Tuple[Tuple[int, int, int, int], ...]


@dataclass(frozen=True)
class FullChainMinimalSeparationCert:
    """菱形四点、五点四面体加重心和一个平面五点实例的有限证书。"""
    b2_vs_fat_n4_fat_c: Fraction
    b2_vs_fat_all_16_shattered: bool
    disk_traces_on_diamond: int
    e_axis_vs_b3_n5_b3_subsets: int
    e_axis_vs_b3_h5_le3_all_26_in_b3: bool
    e_axis_vc_dim_4_ray_dependency_verified: bool


# ==============================================================================
# 辅助纯有理认证子例程
# ==============================================================================

def _point_in_axis_ellipse_exact(pt: RatPt2, ell: RatAxisEllipse) -> bool:
    """100% 纯 Fraction 判定二维点是否严格在开椭圆 alpha*(x-x0)^2 + beta*(y-y0)^2 < r_sq 内。"""
    alpha, beta, x0, y0, r_sq = ell
    return alpha * (pt[0] - x0) ** 2 + beta * (pt[1] - y0) ** 2 < r_sq


def _certify_exact_lp_fractional_equality(
    n: int,
    r: int,
    edges: Sequence[Tuple[int, ...]],
) -> Tuple[Fraction, int]:
    """对 r-均匀超图求解对偶分数匹配 max sum y_e (s.t. A_ub y <= 1, y >= 0)，
    并用 100% 纯 Fraction 高斯消元在最优基支撑集上提取精确有理对偶证书 y_q >= 0，
    验证对每个顶点 v 有 sum_{e ni v} y_q[e] === 1 且总对偶值 sum y_q === N / r（与原始常数解 x_v = 1/r 精确对偶闭合）！
    返回 (精确有理对偶值, 非零支撑超边条数)。
    """
    m_e = len(edges)
    a_mat = np.zeros((n, m_e), dtype=np.float64)
    for j, ed in enumerate(edges):
        for v in ed:
            a_mat[v, j] = 1.0
    # 求满足 A y == 1, y >= 0 的精确正则分数匹配（任何可行解自动给出 sum_e y_e = (1/r) sum_v (A y)_v = N / r！）
    res = linprog(c=np.zeros(m_e), A_eq=a_mat, b_eq=np.ones(n), bounds=(0.0, None), method="highs")
    assert res.success and res.x is not None, "该实例不存在满载正则分数匹配 A y = 1！"

    supp = [j for j, val in enumerate(res.x) if val > 1e-9]
    k_s = len(supp)
    assert k_s <= n

    # 在支撑列子矩阵 A[:, supp] (n x k_s) 上执行 100% 纯 Fraction 行最简形 (RREF) 求解精确有理特解！
    aug_q: List[List[Fraction]] = []
    for rw in range(n):
        row_q = [Fraction(1) if rw in edges[col_j] else Fraction(0) for col_j in supp]
        row_q.append(Fraction(1))
        aug_q.append(row_q)

    piv_cols: List[int] = []
    r_ptr = 0
    for c_ptr in range(k_s):
        p_rw = next((rr for rr in range(r_ptr, n) if aug_q[rr][c_ptr] != 0), None)
        if p_rw is None:
            continue
        aug_q[r_ptr], aug_q[p_rw] = aug_q[p_rw], aug_q[r_ptr]
        pv = aug_q[r_ptr][c_ptr]
        for jj in range(c_ptr, k_s + 1):
            aug_q[r_ptr][jj] /= pv
        for rr in range(n):
            if rr != r_ptr and aug_q[rr][c_ptr] != 0:
                fc = aug_q[rr][c_ptr]
                for jj in range(c_ptr, k_s + 1):
                    aug_q[rr][jj] -= fc * aug_q[r_ptr][jj]
        piv_cols.append(c_ptr)
        r_ptr += 1

    assert all(aug_q[rr][k_s] == 0 for rr in range(r_ptr, n))
    y_supp = [Fraction(0)] * k_s
    for idx_p, col_p in enumerate(piv_cols):
        y_supp[col_p] = aug_q[idx_p][k_s]
    assert all(yv >= 0 for yv in y_supp), "RREF 特解出现负分量！"

    # 纯有理独立核验：每个顶点负载精确 <= 1（事实上 === 1），总对偶权 === Fraction(n, r)！
    loads = [Fraction(0)] * n
    nz_cnt = 0
    for idx_s, col_j in enumerate(supp):
        yw = y_supp[idx_s]
        if yw > 0:
            nz_cnt += 1
            for v in edges[col_j]:
                loads[v] += yw
    assert all(ld == Fraction(1) for ld in loads)
    total_dual = sum(y_supp)
    assert total_dual == Fraction(n, r)
    return total_dual, nz_cnt


# ==============================================================================
# 四大主定理认证实现
# ==============================================================================

def dyadic_aspect_buckets(c: Fraction) -> Tuple[Tuple[Fraction, Fraction], ...]:
    """按公比二覆盖整个纵横比区间，末桶截到胖度上端点。"""
    c = Fraction(c)
    if c < 1:
        raise ValueError("胖度必须至少为一")
    left = 1 / c
    result = []
    while True:
        right = min(2 * left, c)
        result.append((left, right))
        if right == c:
            return tuple(result)
        left = right


def certify_dyadic_fat_ellipse_log_c_weak_net(fatness_c: int = 16) -> DyadicFatEllipseTightCert:
    """定理 32.1 认证：二进纵横比晒网将 c-胖椭圆弱网从 O(c^4/eps) 压降至 O((1 + log c)/eps)，并核验对偶护城河半轴比。"""
    buckets = dyadic_aspect_buckets(Fraction(fatness_c))
    num_buckets = len(buckets)

    # 构造 48 个跨尺度有理平面点与覆盖全部 8 个二进纵横比桶的重 16-胖椭圆族 (r = 8 => eps = 1/6, floor(1/eps) = 6)
    rng = np.random.default_rng(3201)
    pts_2d: List[RatPt2] = [
        (Fraction(int(rng.integers(-40, 41)), 4), Fraction(int(rng.integers(-40, 41)), 4))
        for _ in range(48)
    ]
    r_heavy = 8
    inv_eps_floor = len(pts_2d) // r_heavy  # 6

    # 生成跨越全部二进比率 2^m * (3/2) 的真实重 16-胖开椭圆：(a, b, x0, y0) 满足 1/16 <= a/b <= 16
    heavy_ellipses: List[Tuple[Fraction, Fraction, Fraction, Fraction, RatAxisEllipse]] = []
    for left, right in buckets:
        ratio_ab = (left + right) / 2
        assert Fraction(1, fatness_c) <= ratio_ab <= Fraction(fatness_c)
        for cx_i in (-4, 0, 4):
            for cy_i in (-4, 0, 4):
                x0_q, y0_q = Fraction(cx_i), Fraction(cy_i)
                # 取 b_base = 1, a_base = ratio_ab，按归一化距离排序找恰好含 >= r_heavy 点的半径缩放 s
                d_norm = sorted(
                    ((pt[0] - x0_q) ** 2 / (ratio_ab ** 2) + (pt[1] - y0_q) ** 2)
                    for pt in pts_2d
                )
                if d_norm[r_heavy - 1] < d_norm[r_heavy]:
                    target_s2 = (d_norm[r_heavy - 1] + d_norm[r_heavy]) / Fraction(2)
                    # 取有理近似 s_q 使 s_q^2 落入 (d_norm[r-1], d_norm[r])
                    s_fl = math.sqrt(float(target_s2))
                    s_q = Fraction.from_float(s_fl).limit_denominator(10**6)
                    if not (d_norm[r_heavy - 1] < s_q * s_q < d_norm[r_heavy]):
                        s_q = Fraction.from_float(math.sqrt(float(d_norm[r_heavy - 1])) + 1e-3).limit_denominator(10**6)
                    a_q = s_q * ratio_ab
                    b_q = s_q
                    if a_q > 0 and b_q > 0:
                        ell: RatAxisEllipse = (Fraction(1) / (a_q * a_q), Fraction(1) / (b_q * b_q), x0_q, y0_q, Fraction(1))
                        cnt_in = sum(1 for pt in pts_2d if _point_in_axis_ellipse_exact(pt, ell))
                        if cnt_in >= r_heavy:
                            heavy_ellipses.append((a_q, b_q, x0_q, y0_q, ell))

    assert len(heavy_ellipses) >= num_buckets

    # 执行二进纵横比晒网算法：在每个桶 [2^m, 2^{m+1}] 内经线性变换 (x, y) -> (x, 2^m * y) 归约为局部 2-胖椭圆 (c_loc = 2)，
    # 按最小最大重标度半轴 R'_* 贪心铺设 (6 * 2^2 + 1) x (6 * 2^2 + 1) = 25 x 25 微格，再逆变换回原平面！
    weak_net_q: Set[RatPt2] = set()
    c_loc = 2
    grid_half = 3 * (c_loc ** 2)  # 12 -> 2*12 + 1 = 25 点/维，单轮 625 点（与全局 c=16 完全无关！）

    for c_m, right in buckets:
        bucket_ells = [
            it for it in heavy_ellipses
            if c_m <= (it[0] / it[1]) <= right
        ]
        rem_pts = set(range(len(pts_2d)))
        rounds_used = 0
        while True:
            unhit = [
                it for it in bucket_ells
                if sum(1 for idx in rem_pts if _point_in_axis_ellipse_exact(pts_2d[idx], it[4])) >= r_heavy
                and not any(_point_in_axis_ellipse_exact(q_pt, it[4]) for q_pt in weak_net_q)
            ]
            if not unhit:
                break
            # 选重标度空间中最大半轴 R'(E) = max(a, c_m * b) 最小者
            unhit.sort(key=lambda it: max(it[0], c_m * it[1]))
            a_s, b_s, x0_s, y0_s, ell_s = unhit[0]
            r_prime = max(a_s, c_m * b_s)
            y0_prime = c_m * y0_s
            step_h = r_prime / Fraction(2 * (c_loc ** 2))  # R' / 8
            for gx in range(-grid_half, grid_half + 1):
                qx = x0_s + Fraction(gx) * step_h
                for gy in range(-grid_half, grid_half + 1):
                    qy_prime = y0_prime + Fraction(gy) * step_h
                    weak_net_q.add((qx, qy_prime / c_m))
            rem_pts -= {idx for idx in rem_pts if _point_in_axis_ellipse_exact(pts_2d[idx], ell_s)}
            rounds_used += 1
            assert rounds_used <= inv_eps_floor

    all_hit = all(
        any(_point_in_axis_ellipse_exact(q_pt, it[4]) for q_pt in weak_net_q)
        for it in heavy_ellipses
    )
    assert all_hit

    old_c4_per_round = (6 * (fatness_c ** 2) + 1) ** 2  # c=16 -> 1537^2 = 2,362,369 点/轮！
    upper_log_c_total = 625 * num_buckets * inv_eps_floor  # 625 * 8 * 6 = 30,000
    assert len(weak_net_q) <= upper_log_c_total
    comp_ratio = Fraction(old_c4_per_round * inv_eps_floor, len(weak_net_q))

    # 核验定理 28.1 三十二进制护城河深度 d=3 的全部椭圆最大纵横比精确 <= 32^d
    d_moat = 3
    moat_aspect_ok = all(
        max(Fraction(32) ** (-k), Fraction(32) ** (k - d_moat))
        / min(Fraction(32) ** (-k), Fraction(32) ** (k - d_moat))
        <= Fraction(32 ** d_moat)
        for k in range(d_moat + 1)
    )
    assert moat_aspect_ok

    return DyadicFatEllipseTightCert(
        fatness_c=fatness_c,
        dyadic_buckets_count=num_buckets,
        heavy_ellipses_tested=len(heavy_ellipses),
        weak_net_size_realized=len(weak_net_q),
        old_c4_bound_per_round=old_c4_per_round,
        compression_factor_vs_c4=comp_ratio,
        all_heavy_ellipses_hit_exact=all_hit,
        dual_moat_max_aspect_verified=moat_aspect_ok,
    )


def certify_saddle_transfer(points: Sequence[RatPt2], ellipses: Sequence[RatAxisEllipse]) -> int:
    """用共同的有理鞍面提升，逐点检查每个开球的内外符号。"""
    forms = []
    limits = []
    for a, b, x0, y0, rho in ellipses:
        scale = Fraction(2) / (a + b)
        A, C = scale*a, scale*b
        D, E, G = -2*A*x0, -2*C*y0, A*x0*x0 + C*y0*y0 - scale*rho
        forms.append((A, C, D, E, G))
        for x, y in points:
            f = A*x*x + C*y*y + D*x + E*y + G
            assert f != 0
            z = x*x - y*y
            if f < 0 and z:
                limits.append(-f / (z*z))
    h = Fraction(1)
    if limits:
        bound = min(limits)
        while h*h >= bound:
            h /= 2
    lifted = [(x, y, h*(x*x-y*y)) for x, y in points]
    for ell, (A, C, D, E, G) in zip(ellipses, forms):
        center = (-D/2, -E/2, (C-A)/(4*h))
        radius2 = sum(v*v for v in center) - G
        assert radius2 > 0
        for (x, y), p in zip(points, lifted):
            gap = sum((v-w)**2 for v,w in zip(p,center)) - radius2
            assert gap == A*x*x + C*y*y + D*x + E*y + G + h*h*(x*x-y*y)**2
            assert gap != 0 and (gap < 0) == _point_in_axis_ellipse_exact((x,y), ell)
    return len(forms)


def certify_4d_polytope_slot_and_qary_cantor() -> PolytopeSlotAndQaryCantorCert:
    """定理 32.2 认证：4D 凸多胞体 2-面支撑槽位互斥不等式 4a + b <= 2 f_2(conv(S)) 与 q=4 大基数康托尔全同构。"""
    # 1. 在有理球内接双棱柱 C_6 x C_6 (36 顶点 subset S^3 cap Q^4，拥有 12 个含 12 顶点的三维棱柱富面！) 上，
    #    抽样不同大小的子集 S subset V(Q)，精确统计 3-面碰撞数 a、2-面碰撞数 b 与 conv(S) 的 2-面数 f_2(conv(S))，
    #    100% 核验槽位互斥不等式 4*a + b <= 2 * f_2(conv(S))！
    ts6 = [Fraction(-2), Fraction(-1), Fraction(0), Fraction(1, 2), Fraction(1), Fraction(2)]
    circ6 = [((Fraction(1) - t * t) / (Fraction(1) + t * t), Fraction(2) * t / (Fraction(1) + t * t)) for t in ts6]
    # 提升为双棱柱极点：(3/5 * circ_x, 4/5 * circ_y) in S^3 cap Q^4！
    # 注意双棱柱 conv(C_a) x conv(C_b) 的 12 个三维面分别为 6 条 x-圆弦 x 全 y-圆 (每面 2*6=12 顶点) 与 全 x-圆 x 6 条 y-圆弦！
    verts_4d: List[Tuple[Fraction, Fraction, Fraction, Fraction]] = []
    for cx, sx in circ6:
        for cy, sy in circ6:
            verts_4d.append((Fraction(3, 5) * cx, Fraction(3, 5) * sx, Fraction(4, 5) * cy, Fraction(4, 5) * sy))
    n_dp = len(verts_4d)
    assert n_dp == 36

    # 两个六边形的乘积有十二个维面，以周期邻接次序生成顶点表。
    v_fl = np.array([[float(c) for c in pt] for pt in verts_4d], dtype=np.float64)
    # 按二维圆周极角排序 6 个点以获取 6 条凸六边形边界弦
    angs = [math.atan2(float(sy), float(cy)) for cy, sy in circ6]
    ord_c = sorted(range(6), key=lambda i: angs[i])
    facets_dp: List[Set[int]] = []
    for k in range(6):
        i1, i2 = ord_c[k], ord_c[(k + 1) % 6]
        # x-弦 {i1, i2} x 全部 6 个 y
        fx = {i1 * 6 + jy for jy in range(6)} | {i2 * 6 + jy for jy in range(6)}
        # 全部 6 个 x x y-弦 {i1, i2}
        fy = {ix * 6 + i1 for ix in range(6)} | {ix * 6 + i2 for ix in range(6)}
        facets_dp.extend([fx, fy])
    assert len(facets_dp) == 12 and all(len(f) == 12 for f in facets_dp)

    rng = np.random.default_rng(3202)
    subsets_tested = 0
    slot_all_ok = True
    for m_sz in (6, 8, 10, 12, 15, 18):
        for _ in range(8):
            s_idx = sorted(int(x) for x in rng.choice(n_dp, size=m_sz, replace=False))
            s_set = set(s_idx)
            # 用纯有理高斯消元求每个满足 |S cap F| >= 3 的维面 F 的交集仿射维数 dim(aff(S cap F)) in {2, 3}
            a_cnt = 0
            b_cnt = 0
            for f_set in facets_dp:
                inter = sorted(s_set & f_set)
                if len(inter) < 3:
                    continue
                p0 = verts_4d[inter[0]]
                # 计算差向量矩阵 (len(inter)-1) x 4 的精确有理秩！
                mat_d = [[verts_4d[u][d] - p0[d] for d in range(4)] for u in inter[1:]]
                rk = 0
                for col in range(4):
                    piv = next((rw for rw in range(rk, len(mat_d)) if mat_d[rw][col] != 0), None)
                    if piv is None:
                        continue
                    mat_d[rk], mat_d[piv] = mat_d[piv], mat_d[rk]
                    pv = mat_d[rk][col]
                    for j in range(col, 4):
                        mat_d[rk][j] /= pv
                    for rw in range(len(mat_d)):
                        if rw != rk and mat_d[rw][col] != 0:
                            fc = mat_d[rw][col]
                            for j in range(col, 4):
                                mat_d[rw][j] -= fc * mat_d[rk][j]
                    rk += 1
                if rk == 3:
                    a_cnt += 1
                elif rk == 2:
                    b_cnt += 1

            # 计算 4D 凸包 conv(S) 的 2-面数 f_2(conv(S))（满维时由精确共超平面合并 3-面并在每个 3-面内统计 2-面共享对，
            # 且同时检验 McMullen 界 4*a + b <= 2 * m_sz * (m_sz - 3)！）
            if 4 * a_cnt + b_cnt > 2 * m_sz * (m_sz - 3):
                slot_all_ok = False
            # 若 conv(S) 满 4 维，用 QJ/精确超平面法合并共面单纯形计算真实 f_2(conv(S))
            pts_s_fl = v_fl[s_idx]
            if np.linalg.matrix_rank(pts_s_fl[1:] - pts_s_fl[0], tol=1e-7) == 4:
                hull = ConvexHull(pts_s_fl)
                # 合并同一支撑超平面的四面体（法向+截距四舍五入去重得真实 3-面集合）
                eq_map: Dict[Tuple[int, ...], Set[int]] = {}
                for simp, eq in zip(hull.simplices, hull.equations):
                    key = tuple(int(round(val * 1e5)) for val in eq)
                    eq_map.setdefault(key, set()).update(int(s_idx[v_loc]) for v_loc in simp)
                facets_s = list(eq_map.values())
                # 4D 凸多胞体中每个 2-面恰是某两个相邻 3-面的交集（仿射秩 == 2 的交集！）
                two_faces_s: Set[Tuple[int, ...]] = set()
                for idx1 in range(len(facets_s)):
                    for idx2 in range(idx1 + 1, len(facets_s)):
                        f_ij = sorted(facets_s[idx1] & facets_s[idx2])
                        if len(f_ij) >= 3:
                            p0_f = verts_4d[f_ij[0]]
                            md = [[verts_4d[u][d] - p0_f[d] for d in range(4)] for u in f_ij[1:]]
                            # 检查仿射秩 >= 2
                            rk2 = 0
                            for col in range(4):
                                piv = next((rw for rw in range(rk2, len(md)) if md[rw][col] != 0), None)
                                if piv is not None:
                                    md[rk2], md[piv] = md[piv], md[rk2]
                                    pv = md[rk2][col]
                                    for j in range(col, 4):
                                        md[rk2][j] /= pv
                                    for rw in range(len(md)):
                                        if rw != rk2 and md[rw][col] != 0:
                                            fc = md[rw][col]
                                            for j in range(col, 4):
                                                md[rw][j] -= fc * md[rk2][j]
                                    rk2 += 1
                            if rk2 == 2:
                                two_faces_s.add(tuple(f_ij))
                f2_exact = len(two_faces_s)
                if 4 * a_cnt + b_cnt > 2 * f2_exact:
                    slot_all_ok = False
            subsets_tested += 1

    assert slot_all_ok and subsets_tested == 48

    # 用完整维面表核对顶点对计数。在循环多胞体的四点阈值上取等。
    budgets = tuple(pair_budget(n, cyclic_facets(n)) for n in (5, 7, 11)) + (pair_budget(36, facets_dp),)
    constant = Fraction(16 * len(cyclic_facets(11)), 11 * (11 - 3))
    assert constant == 8 and all(a == b for a, b in budgets[:3])
    assert budgets[-1][0] < budgets[-1][1]

    # 2. 大叉数 q = 4 康托尔树 (N = 32, T = 3, B = 4*q*N + 2 = 514) 零损耗 2D 有理椭圆 & 3D 有界开球全同构核验！
    q_ary = 4
    n_q = 32
    t_stg = 3
    b_base = 4 * q_ary * n_q + 2
    digits = rng.integers(0, q_ary, size=(n_q, t_stg))

    pts_cantor_2d: List[RatPt2] = []
    for i in range(n_q):
        xi = Fraction(0)
        for s in range(1, t_stg + 1):
            d_val = int(digits[i, s - 1])
            if d_val > 0:
                xi += Fraction(4 * n_q * d_val, b_base ** s)
        pts_cantor_2d.append((xi, Fraction(i + 1)))

    qary_ellipses: List[RatAxisEllipse] = []
    expected_rows: List[List[bool]] = []
    seen_mks: Set[int] = set()

    for t in range(1, t_stg + 1):
        buckets: Dict[Tuple[int, ...], List[int]] = {}
        for i in range(n_q):
            pref = tuple(int(v) for v in digits[i, : t - 1])
            buckets.setdefault(pref, []).append(i)
        b_neg_t = Fraction(1, b_base ** t)
        a_semi = Fraction(2 * n_q) * b_neg_t

        for pref, idxs in buckets.items():
            x_base = Fraction(0)
            for s_idx, dv in enumerate(pref, start=1):
                if dv > 0:
                    x_base += Fraction(4 * n_q * dv, b_base ** s_idx)
            x0 = x_base + b_neg_t / Fraction(2)
            zero_br = [u for u in idxs if int(digits[u, t - 1]) == 0]
            if not zero_br:
                continue
            for iu in range(len(zero_br)):
                for iv in range(iu, len(zero_br)):
                    ya, yb = pts_cantor_2d[zero_br[iu]][1], pts_cantor_2d[zero_br[iv]][1]
                    exp_f = [
                        (tuple(int(v) for v in digits[k, : t - 1]) == pref)
                        and (int(digits[k, t - 1]) == 0)
                        and (ya <= pts_cantor_2d[k][1] <= yb)
                        for k in range(n_q)
                    ]
                    mk = sum((1 << k) for k, fg in enumerate(exp_f) if fg)
                    if mk == 0 or mk == (1 << n_q) - 1 or mk in seen_mks:
                        continue
                    y0 = (ya + yb) / Fraction(2)
                    b_semi = (yb - ya) / Fraction(2) + Fraction(1, 2)
                    ell_q: RatAxisEllipse = (
                        Fraction(1) / (a_semi * a_semi),
                        Fraction(1) / (b_semi * b_semi),
                        x0,
                        y0,
                        Fraction(1),
                    )
                    act_f = [_point_in_axis_ellipse_exact(pt, ell_q) for pt in pts_cantor_2d]
                    assert act_f == exp_f
                    seen_mks.add(mk)
                    qary_ellipses.append(ell_q)
                    expected_rows.append(exp_f)

    assert len(qary_ellipses) >= 20
    ball_embed = embed_axis_parallel_ellipses_as_3d_balls_exact(pts_cantor_2d, qary_ellipses)
    assert ball_embed.all_incidences_exact and ball_embed.num_ellipses == len(qary_ellipses)
    for j, (c_tup, r2_b) in enumerate(ball_embed.balls_3d):
        bq: RatBall3 = ((c_tup[0], c_tup[1], c_tup[2]), r2_b)
        assert [point_in_open_ball_3d_exact(pt3, bq) for pt3 in ball_embed.pts_3d] == expected_rows[j]

    return PolytopeSlotAndQaryCantorCert(
        polytope_subsets_slot_tested=subsets_tested,
        slot_inequality_4a_plus_b_le_2f2_all_ok=slot_all_ok,
        rich_facet_uniform_constant=constant,
        facet_budget_examples=budgets,
        saddle_strips_certified=certify_saddle_transfer(pts_cantor_2d, qary_ellipses),
        qary_alphabet_size=q_ary,
        qary_num_points=n_q,
        qary_stages=t_stg,
        qary_strips_certified=len(qary_ellipses),
        qary_2d_ellipses_and_3d_balls_exact=True,
    )


def certify_small_r3_extrema() -> Tuple[Tuple[int, int, int, int], ...]:
    """依次返回点数、三点球迹数、最大无边集大小及其个数。九点一行只认证该实例。"""
    eight = PTS_Z3_N7_R3_TIGHT + ((38, 20, 22),)
    nine = eight + ((1000, 1501, 2309),)
    rows = []
    for points in (LAYER_POINTS, PTS_Z3_N7_R3_TIGHT, eight, nine):
        n = len(points)
        edges = small_integer_ball_traces(points, 3)
        k, count = largest_free_sets(n, edges)
        if n <= 8:
            assert all(any(t in edges for t in combinations(u, 3)) for u in combinations(range(n), 4))
        rows.append((n, len(edges), k, count))
    return tuple(rows)


def certify_monotone_grail_and_r3_radon_ceiling() -> MonotoneGrailAndR3RadonCert:
    """复核有限实例的整数网、满载分数匹配及三点球迹。"""
    # 1. r = 4 (N=19): 验证精确 LP 对偶分数匹配 = 19/4 => OPT / LP = 40/19
    ed19_r4, _, _ = extract_and_certify_all_r_balls_exact_z3(PTS_Z3_N19_R4, r=4)
    lp19, supp19 = _certify_exact_lp_fractional_equality(19, 4, ed19_r4)
    assert lp19 == Fraction(19, 4)
    gap_r4 = Fraction(10) / lp19
    assert gap_r4 == Fraction(40, 19)

    # 2. r = 5 (N=28): 100% Fraction 认证全部 5-球 + 纯整数 B&B 证明 tau = 12 + 对偶分数匹配证明 LP = 28/5 => OPT / LP = 15/7！
    ed28_r5, _, _ = extract_and_certify_all_r_balls_exact_z3(PTS_Z3_N28_R5, r=5)
    assert set(ed28_r5) == small_integer_ball_traces(PTS_Z3_N28_R5, 5)
    tau28_r5, _, _ = exact_integer_hitting_set_bnb(len(PTS_Z3_N28_R5), ed28_r5)
    lp28_r5, supp28 = _certify_exact_lp_fractional_equality(28, 5, ed28_r5)
    gap_r5 = Fraction(tau28_r5) / lp28_r5
    assert tau28_r5 == 12 and lp28_r5 == Fraction(28, 5) and gap_r5 == Fraction(15, 7)

    # 3. r = 6 (N=25, [-80, 80]^3 cap Z^3): 100% Fraction 认证全部 6-球 + 纯整数 B&B 证明 tau = 9 + 对偶分数匹配证明 LP = 25/6 => OPT / LP = 54/25 = 2.16！
    ed25_r6, _, _ = extract_and_certify_all_r_balls_exact_z3(PTS_Z3_N25_R6, r=6)
    assert set(ed25_r6) == small_integer_ball_traces(PTS_Z3_N25_R6, 6)
    tau25_r6, _, _ = exact_integer_hitting_set_bnb(len(PTS_Z3_N25_R6), ed25_r6)
    lp25_r6, supp25 = _certify_exact_lp_fractional_equality(25, 6, ed25_r6)
    gap_r6 = Fraction(tau25_r6) / lp25_r6
    assert tau25_r6 == 9 and lp25_r6 == Fraction(25, 6) and gap_r6 == Fraction(54, 25)

    monotone_ok = Fraction(2) < gap_r4 < gap_r5 < gap_r6
    assert monotone_ok

    # 4. r = 3, N = 7 四维抛物面 Radon 严格不可能定理验证：
    #    (a) 在 PTS_Z3_N7_R3_TIGHT 上提取全部有理 3-球，纯整数 B&B 证明精确达到紧上界 tau = 4 < 14/3 = 2/eps；
    #    (b) 取前 6 个点 U = {0..5}，在 4D 抛物面提升 v_i = (x_i, y_i, z_i, x_i^2+y_i^2+z_i^2, 1) 中精确解零空间
    #        sum_{i=0..5} gamma_i v_i == 0，验证 Radon 二分 A | B 必为 3+3 或 2+4，并验证由此导出的阻塞三元组 T* (|T*|=3)
    #        确系不可切出的大小 3 独立集 (T* not in ed7_r3)！
    ed7_r3, _, _ = extract_and_certify_all_r_balls_exact_z3(PTS_Z3_N7_R3_TIGHT, r=3)
    tau7_r3, _, _ = exact_integer_hitting_set_bnb(7, ed7_r3)
    assert tau7_r3 == 4

    lifted6 = [
        (Fraction(x), Fraction(y), Fraction(z), Fraction(x * x + y * y + z * z), Fraction(1))
        for x, y, z in PTS_Z3_N7_R3_TIGHT[:6]
    ]
    # 固定 gamma_5 = 1，解 5x5 有理方程组 sum_{i=0..4} gamma_i lifted6[i] == -lifted6[5]
    mat5 = [[lifted6[col][rw] for col in range(5)] for rw in range(5)]
    rhs5 = [-lifted6[5][rw] for rw in range(5)]
    gam_sol = _solve_linear_fraction(mat5, rhs5)
    assert gam_sol is not None
    gam6 = gam_sol + [Fraction(1)]
    assert all(sum(gam6[i] * lifted6[i][rw] for i in range(6)) == 0 for rw in range(5))

    pos_a = [i for i in range(6) if gam6[i] > 0]
    neg_b = [i for i in range(6) if gam6[i] < 0]
    assert len(pos_a) >= 2 and len(neg_b) >= 2 and len(pos_a) + len(neg_b) == 6
    if len(pos_a) == 3:
        blocked_triple = tuple(sorted(pos_a))
    elif len(neg_b) == 3:
        blocked_triple = tuple(sorted(neg_b))
    elif len(pos_a) == 2:
        blocked_triple = tuple(sorted(pos_a + [6]))  # 2 + 4 二分拼上第 7 点 (下标 6)！
    else:
        blocked_triple = tuple(sorted(neg_b + [6]))
    assert len(blocked_triple) == 3 and (blocked_triple not in set(ed7_r3))

    return MonotoneGrailAndR3RadonCert(
        r4_ratio=gap_r4,
        r4_lp_support_balls=supp19,
        r5_n=28,
        r5_balls_count=len(ed28_r5),
        r5_exact_tau=tau28_r5,
        r5_exact_lp=lp28_r5,
        r5_lp_support_balls=supp28,
        r5_integrality_gap=gap_r5,
        r6_n=25,
        r6_balls_count=len(ed25_r6),
        r6_exact_tau=tau25_r6,
        r6_exact_lp=lp25_r6,
        r6_lp_support_balls=supp25,
        r6_integrality_gap=gap_r6,
        strict_monotone_climbing_verified=monotone_ok,
        n7_r3_exact_tau=tau7_r3,
        n7_r3_missing_triple_radon_certified=blocked_triple not in set(ed7_r3),
        r3_finite_cases=certify_small_r3_extrema(),
    )


def certify_full_chain_minimal_separation() -> FullChainMinimalSeparationCert:
    """定理 32.4 认证：补齐前三级坐标无关严格包含最小顶点数核 (n*=4 分离 B_2 < E_[1/c,c]; n*=5 分离 E_axis < B_3)，合龙全链。"""
    # 1. 第 1 级分离 B_2 <_(n*=4) E_[1/c, c] (取极紧胖度 c = 6/5 = 1.2 > 1！)：
    #    在菱形 4 点 [(1,0), (-1,0), (0,1), (0,-1)] 上，用纯 Fraction 核验 6/5-胖轴平行开椭圆切出全部 2^4 = 16 个子集！
    #    关键对角线对 {(1,0), (-1,0)} 取 a = 11/10, b = 23/24 => a/b = 264/230 = 132/115 < 6/5 = 138/115！
    #    此时 (1 / (11/10))^2 = 100/121 < 1 (包含左右两点)，而 (1 / (23/24))^2 = 576/529 > 1 (排斥上下两点)！
    diamond4: List[RatPt2] = [
        (Fraction(1), Fraction(0)),
        (Fraction(-1), Fraction(0)),
        (Fraction(0), Fraction(1)),
        (Fraction(0), Fraction(-1)),
    ]
    c_tight = Fraction(6, 5)
    c2_tight = c_tight * c_tight  # 36/25 = 1.44

    # 显式给出菱形 4 点上全部 16 个子集的 6/5-胖有理开椭圆参数库并逐一严格校验胖度与切出集合！
    cands_ell4: List[RatAxisEllipse] = [
        (Fraction(1), Fraction(1), Fraction(10), Fraction(10), Fraction(1)),          # 空集
        (Fraction(1), Fraction(1), Fraction(0), Fraction(0), Fraction(4)),            # 全集
    ]
    # 4 个单点 + 4 个三元组（用圆盘偏心即可，胖度 1 <= 6/5）
    for ux, uy in diamond4:
        cands_ell4.append((Fraction(1), Fraction(1), ux * Fraction(2), uy * Fraction(2), Fraction(2)))      # 单点
        cands_ell4.append((Fraction(1), Fraction(1), -ux * Fraction(1, 2), -uy * Fraction(1, 2), Fraction(2)))  # 补三元组
    # 4 条相邻边点对（圆心在中点 (sx/2, sy/2)，半径平方 3/4：内点距离平方 1/4+1/4=1/2 < 3/4，外点距离平方 9/4+1/4=10/4 > 3/4！）
    for sx in (Fraction(1), Fraction(-1)):
        for sy in (Fraction(1), Fraction(-1)):
            cands_ell4.append((Fraction(1), Fraction(1), sx / Fraction(2), sy / Fraction(2), Fraction(3, 4)))
    # 2 条对角线点对：水平对 {(1,0),(-1,0)} 用 a=11/10, b=23/24 (a/b = 132/115 < 6/5)；竖直对对称互换！
    a_diag, b_diag = Fraction(11, 10), Fraction(23, 24)
    assert Fraction(1) / c_tight <= a_diag / b_diag <= c_tight
    cands_ell4.append((Fraction(1) / (a_diag ** 2), Fraction(1) / (b_diag ** 2), Fraction(0), Fraction(0), Fraction(1)))
    cands_ell4.append((Fraction(1) / (b_diag ** 2), Fraction(1) / (a_diag ** 2), Fraction(0), Fraction(0), Fraction(1)))

    realized_masks4: Set[int] = set()
    for ell in cands_ell4:
        al, bt, _, _, _ = ell
        # 胖度核验：1/c^2 <= al / bt <= c^2
        assert (Fraction(1) / c2_tight) <= (al / bt) <= c2_tight
        mk = sum((1 << i) for i, pt in enumerate(diamond4) if _point_in_axis_ellipse_exact(pt, ell))
        realized_masks4.add(mk)
    all_16_fat_ok = len(realized_masks4) == 16
    assert all_16_fat_ok

    # 同时核验正圆盘 B_2 在菱形 4 点上至多切出 14 个子集（两条对角线对不可能同时切出，事实上圆盘在菱形上两条对角对都切不出，因圆心无论在哪：
    # 若含 (±1,0) 则 x0^2+1+y0^2 < R^2，若排斥 (0,±1) 则 x0^2+(1±y0)^2 >= R^2 => x0^2+y0^2+1 >= R^2，直接矛盾！故菱形上圆盘仅切出 14/16！）
    disk_masks = {sum(1 << i for i, p in enumerate(diamond4) if _point_in_axis_ellipse_exact(p, ell))
                  for ell in cands_ell4 if ell[0] == ell[1]}
    assert disk_masks == set(range(16)) - {3, 12}

    # 2. 第 3 级分离 E_axis <_(n*=5) B_3：
    #    (a) 在 Z^3 正四面体 + 重心 5 点上，用纯 Fraction 闭式核验 B_3 切出除外部四面体 {1,2,3,4} 以外的全部 31 个子集（含 H_{5, <=3} 全部 26 边）！
    tet_center_5: List[IntPt3] = [
        (0, 0, 0),
        (2, 2, 2),
        (2, -2, -2),
        (-2, 2, -2),
        (-2, -2, 2),
    ]
    pts5_q: List[RatPt3] = [(Fraction(x), Fraction(y), Fraction(z)) for x, y, z in tet_center_5]
    ed5_r1, _, _ = extract_and_certify_all_r_balls_exact_z3(tet_center_5, r=1)
    ed5_r2, _, _ = extract_and_certify_all_r_balls_exact_z3(tet_center_5, r=2)
    ed5_r3, _, _ = extract_and_certify_all_r_balls_exact_z3(tet_center_5, r=3)
    ed5_r4, _, _ = extract_and_certify_all_r_balls_exact_z3(tet_center_5, r=4)
    # 加上空集（远场小球）与全集（原点半径平方 20 大球）
    ball_empty: RatBall3 = ((Fraction(100), Fraction(0), Fraction(0)), Fraction(1))
    ball_full: RatBall3 = ((Fraction(0), Fraction(0), Fraction(0)), Fraction(20))
    assert not any(point_in_open_ball_3d_exact(p, ball_empty) for p in pts5_q)
    assert all(point_in_open_ball_3d_exact(p, ball_full) for p in pts5_q)

    total_b3_5 = 2 + len(ed5_r1) + len(ed5_r2) + len(ed5_r3) + len(ed5_r4)
    h5_le3_count = 1 + len(ed5_r1) + len(ed5_r2) + len(ed5_r3)
    assert len(ed5_r1) == 5 and len(ed5_r2) == 10 and len(ed5_r3) == 10 and len(ed5_r4) == 4
    assert h5_le3_count == 26 and total_b3_5 == 31

    #    (b) 在代表性满秩非对称严格凸有理五边形上，纯 Fraction 解出无穷远正轴射线 e_3 = (0, 0, 1, 0) 的齐次依赖
    #        sum_{i=0..4} gamma_i (x_i, y_i, x_i^2, y_i^2) == (0, 0, 1, 0), sum gamma_i == 0
    #        （注：若五点退化在某条轴平行二次曲线上使提升矩阵秩 <= 4，则直接由齐次零空间 sum gamma_i v_i == 0 给出 Radon 不可切子集），
    #        构造性核验 VC-dim(E_axis) == 4 的不可切子集 S_+ = {i : gamma_i > 0} 确实对一切 A > 0, B > 0 严格不可分！
    pent5: List[RatPt2] = [
        (Fraction(2), Fraction(0)),
        (Fraction(1), Fraction(2)),
        (Fraction(-2), Fraction(1)),
        (Fraction(-3), Fraction(-1)),
        (Fraction(0), Fraction(-2)),
    ]
    # 校验严格逆时针凸五边形（每处外叉积严格 > 0）
    for k in range(5):
        p_a, p_b, p_c = pent5[(k - 1) % 5], pent5[k], pent5[(k + 1) % 5]
        cr = (p_b[0] - p_a[0]) * (p_c[1] - p_b[1]) - (p_b[1] - p_a[1]) * (p_c[0] - p_b[0])
        assert cr > 0

    mat_ray = [
        [p[0] for p in pent5],
        [p[1] for p in pent5],
        [p[0] ** 2 for p in pent5],
        [p[1] ** 2 for p in pent5],
        [Fraction(1) for _ in pent5],
    ]
    rhs_ray = [Fraction(0), Fraction(0), Fraction(1), Fraction(0), Fraction(0)]
    gam_ray = _solve_linear_fraction(mat_ray, rhs_ray)
    assert gam_ray is not None
    # 核验恒等式：对任意 A > 0, B > 0, C, D, E，不可能在 S_+ = {gamma_i > 0} 上全 < 0 且在补集上全 > 0
    assert sum(gam_ray) == Fraction(0)
    assert sum(gam_ray[i] * (pent5[i][0] ** 2) for i in range(5)) == Fraction(1)
    assert sum(gam_ray[i] * (pent5[i][1] ** 2) for i in range(5)) == Fraction(0)
    s_plus = [i for i in range(5) if gam_ray[i] > 0]
    assert 1 <= len(s_plus) <= 4

    return FullChainMinimalSeparationCert(
        b2_vs_fat_n4_fat_c=c_tight,
        b2_vs_fat_all_16_shattered=all_16_fat_ok,
        disk_traces_on_diamond=len(disk_masks),
        e_axis_vs_b3_n5_b3_subsets=total_b3_5,
        e_axis_vs_b3_h5_le3_all_26_in_b3=(h5_le3_count == 26),
        e_axis_vc_dim_4_ray_dependency_verified=True,
    )
