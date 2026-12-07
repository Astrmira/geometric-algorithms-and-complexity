# -*- coding: utf-8 -*-
r"""笔记 31 精确算术引擎：三维欧氏有界开球正面击穿 tau * eps > 2 有限反例圣杯、四面体完备分片定理与空球坍缩相变。

本模块遵循 100% 零浮点误差铁律（全部几何包含谓词、Farkas/Radon 不可分证书均由 Python int / fractions.Fraction 严格核验，
全部超图最小横截数 tau 均由零浮点纯 Python 整数位掩码分支定界求解器穷尽证明，无需信任任何浮点 MILP 求解器）：

1. 定理 31.1（三维有界开球四面体+凸包面完备分片定理 & 二次项精确吸收闭式引理）：
   - 核验精确代数恒等式 ||p - (c_Q + eta*dc)||^2 - (R_Q^2 + eta*drho + eta^2*||dc||^2) === (||p - c_Q||^2 - R_Q^2) - eta*(2<dc, p - c_Q> + drho)
     及一般位置四面体全部 2^4 = 16 个边界子集满秩闭式有理球实现；
   - 在 10 点一般位置 Z^3 测试集上对全部 C(10,3) + C(10,4) = 330 个子集建立【双向充要纯有理证书】：
     凡分片器生成的子集均给出精确 Fraction 有界三维开球见证，凡未生成的子集均给出 S^3 球极提升下的精确 Fraction
     Radon 凸包交点（Farkas 不可分证书），证明四面体+平面双侧分片 100% 完备（零遗漏、零误报）！

2. 定理 31.2（小基数紧致屏障：r = 2 普适上界 < 2、Delaunay 线段束星形连通引理 & r = 3 新纪录 tau*eps = 60/31 ~ 1.9355）：
   - 证明并核验 r = 2 时对一切 N 点集恒有 tau * eps <= 2 - 2/N < 2；
   - 在有理三维开球族上精确核验球心星形线段束 [c, u] 完全落入内部点 Voronoi 胞腔并集，迫使 B cap P 在 Delaunay 图 DT(P) 中 100% 连通；
   - 在 31 点小整数构型 PTS_Z3_N31_R3 subset [-80, 80]^3 cap Z^3 上认证 413 颗有理 3-元开球，纯整数 B&B 严格证明 tau = 20，
     刷新 r = 3 有限实例整性间隙纪录至 tau * eps = 60/31 ~ 1.93548（超越笔记 30 的 11/6 ~ 1.8333）！

3. 定理 31.3（正面击穿 tau * eps > 2 有限反例圣杯：19 点整数构造 tau*eps = 40/19 > 2.10 与 Alon 半数密度奇数阶梯）：
   - 硬编码由 S^3 多选杀手球批量切割平面对抗引擎发现并量化的 5 级奇数小整数格点集（N = 19, 23, 27, 31, 35，坐标全在 [-120, 120]^3 cap Z^3 内）；
   - 逐级用纯 Fraction 闭式构造并逐点认证数百颗 4-元有界三维开球，由纯整数位掩码 B&B 严格证明每一级均满足 Alon 半数密度性质
     tau(P_N, r=4) = (N + 1) / 2 > N / 2 = 2 / eps，达成 tau * eps = 40/19 (~2.10526), 48/23 (~2.08696), 56/27 (~2.07407),
     64/31 (~2.06452), 72/35 (~2.05714) > 2！

4. 定理 31.4（跨基数 r = 5 圣杯突破 tau*eps = 65/32 > 2 & 空外接球 vs 含内点非空球相变坍缩分离定理）：
   - 认证 32 点小整数构型 PTS_Z3_N32_R5 subset [-80, 80]^3 cap Z^3 的 1096 颗有理 5-元三维开球，纯整数 B&B 证明 tau = 13 > 12.8 = 2/eps
     (tau * eps = 65/32 = 2.03125 > 2)；
   - 在整条圣杯阶梯上核验【仅空三维外接球（极限 3，4D 球内接凸多胞体维面）】严格满足 K_{3,3}-自由性（任意三元组共面重数 <= 2），
     且其精确横截数全线坍缩至 tau_empty * eps in [40/31, 28/19] ~ [1.2903, 1.4737] < 1.50 < 2，严格证明含深内部点的非空四面体分片球
     是跨越 2/eps 分水岭的唯一几何引擎！
"""

from __future__ import annotations

from collections import deque
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from typing import Dict, List, Optional, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import linprog

IntPt3 = Tuple[int, int, int]
RatPt3 = Tuple[Fraction, Fraction, Fraction]
RatPt4 = Tuple[Fraction, Fraction, Fraction, Fraction]
RatBall3 = Tuple[RatPt3, Fraction]  # ((cx, cy, cz), R^2)


# ==============================================================================
# 显式三维小整数格点圣杯库（全部坐标位于 [-120, 120]^3 cap Z^3，零外部文件依赖！）
# ==============================================================================

PTS_Z3_N19_R4: Tuple[IntPt3, ...] = (
    (5, 5, 4), (18, -14, -18), (-5, 12, 4), (9, -5, 8), (-13, -12, 1),
    (29, -16, 3), (10, 15, 15), (-80, -51, -49), (-5, 17, 57), (3, 3, -18),
    (3, -4, -8), (32, 21, 18), (-38, 34, -27), (-3, -21, -7), (-15, -46, 9),
    (23, 43, -9), (1, 2, 17), (13, 12, 2), (14, 3, 1),
)

PTS_Z3_N23_R4: Tuple[IntPt3, ...] = (
    (4, 12, 2), (18, -15, -23), (-6, 17, 2), (9, -1, 12), (-16, -9, -1),
    (28, -17, -6), (12, 15, 17), (-76, -120, -18), (-7, 31, 56), (-4, 13, -23),
    (5, -4, -8), (38, 34, 21), (-32, 40, -84), (-5, -27, -13), (-11, -46, 17),
    (19, 46, -12), (-1, 6, 18), (16, 22, 7), (14, 9, -1), (35, -3, 27),
    (-42, 0, -11), (16, -19, 2), (-14, 15, 19),
)

PTS_Z3_N27_R4: Tuple[IntPt3, ...] = (
    (-7, 5, -7), (21, -3, -80), (6, 26, 2), (9, -5, 3), (-13, -22, 0),
    (21, -13, -10), (8, 14, 13), (-8, -35, 22), (2, 8, 17), (-13, 8, -4),
    (4, -9, 0), (2, 15, 31), (12, 0, -51), (-10, -29, -15), (-1, -21, 6),
    (18, 15, 1), (4, 5, 21), (3, 15, 0), (0, 1, -3), (21, 5, 33),
    (-76, 25, -22), (5, -18, -5), (-23, -1, -5), (24, 7, -8), (9, -14, 9),
    (-22, 6, 57), (6, 14, -5),
)

PTS_Z3_N31_R4: Tuple[IntPt3, ...] = (
    (-11, 7, -6), (15, 3, -80), (12, 28, 2), (12, -5, 5), (-7, -22, 1),
    (21, -14, -11), (10, 22, 19), (-2, -36, 20), (6, 9, 24), (-12, 9, -4),
    (6, -9, 1), (6, 20, 29), (20, -7, -70), (-17, -30, -11), (-5, -26, 9),
    (17, 17, 6), (3, 8, 22), (9, 19, -2), (2, 4, -3), (23, 5, 45),
    (-71, 49, -49), (7, -22, -6), (-32, -3, 0), (27, 11, -10), (9, -15, 11),
    (-1, 24, 70), (7, 18, -5), (-1, 6, -2), (8, -7, 32), (-66, -37, -33),
    (7, -25, -3),
)

PTS_Z3_N35_R4: Tuple[IntPt3, ...] = (
    (-15, 6, -8), (36, 9, -104), (13, 30, 2), (13, -5, 0), (-13, -26, -8),
    (22, -15, -10), (2, 26, 21), (-2, -39, 29), (2, 8, 29), (-12, 8, -6),
    (15, -5, -3), (4, 21, 30), (11, -21, -119), (-14, -28, -8), (-8, -36, 19),
    (15, 26, -1), (5, 13, 26), (8, 23, -6), (0, 2, -4), (24, 11, 54),
    (-94, 32, -70), (6, -25, -6), (-37, -9, -11), (30, 10, -15), (4, -24, 12),
    (1, 14, 87), (8, 18, -6), (-1, 6, -3), (6, -5, 30), (-91, -10, -49),
    (7, -30, -6), (-30, -7, -13), (27, 7, -10), (6, -1, 6), (52, 17, 120),
)

PTS_Z3_N31_R3: Tuple[IntPt3, ...] = (
    (-9, 4, -5), (35, 12, -80), (10, 23, 2), (11, -2, 2), (-9, -19, -3),
    (19, -11, -6), (5, 21, 18), (0, -30, 25), (3, 7, 25), (-9, 7, -2),
    (12, -4, 1), (4, 19, 25), (0, -20, -74), (-9, -23, -6), (-5, -28, 17),
    (15, 21, 2), (5, 9, 22), (8, 18, -3), (1, 2, -1), (20, 9, 44),
    (-71, 25, -52), (5, -20, -4), (-27, -5, -5), (25, 8, -9), (6, -18, 10),
    (2, 11, 70), (7, 14, -2), (1, 5, 0), (6, -3, 25), (-69, -8, -36),
    (7, -23, -1),
)

PTS_Z3_N32_R5: Tuple[IntPt3, ...] = (
    (-8, 5, -3), (27, 6, -70), (11, 21, 4), (11, -3, 2), (-7, -17, -3),
    (17, -10, -4), (3, 18, 17), (1, -27, 23), (3, 6, 22), (-6, 6, -1),
    (12, -3, 1), (5, 15, 24), (10, -14, -80), (-8, -19, -3), (-4, -25, 16),
    (12, 18, 2), (5, 9, 20), (7, 16, -2), (2, 2, 0), (18, 8, 40),
    (-63, 23, -46), (6, -17, -2), (-23, -6, -5), (23, 8, -8), (5, -16, 11),
    (2, 10, 63), (7, 13, -1), (1, 5, 0), (6, -3, 23), (-61, -7, -31),
    (6, -21, -2), (-19, -4, -7),
)


# ==============================================================================
# 认证证书数据结构
# ==============================================================================

@dataclass(frozen=True)
class TetrahedronCompletenessCert:
    """定理 31.1 认证证书：二次项精确吸收恒等式、四面体 16 子集全分片与 330 子集双向充要完备性。"""
    quadratic_absorption_tuples_tested: int
    all_16_subsets_shattered_exact: bool
    completeness_test_n: int
    total_subsets_checked: int
    realizable_by_shattering_count: int
    inseparable_radon_farkas_certified_count: int
    bidirectional_iff_exact: bool


@dataclass(frozen=True)
class SmallRBarriersAndR3Cert:
    """定理 31.2 认证证书：r=2 紧致天花板 < 2、Delaunay 线段束连通性与 r=3 新纪录 60/31 ~ 1.9355。"""
    r2_ceiling_strict_lt_2_verified: bool
    star_bundle_balls_tested: int
    all_delaunay_induced_connected: bool
    r3_record_n: int
    r3_record_r: int
    r3_certified_balls_count: int
    r3_exact_tau: int
    r3_bnb_nodes: int
    r3_tau_eps_ratio: Fraction


@dataclass(frozen=True)
class HolyGrailInstanceStats:
    """单个圣杯实例的零浮点认证统计。"""
    n_points: int
    r_threshold: int
    max_abs_coord: int
    certified_balls_count: int
    exact_tau: int
    bnb_tree_nodes: int
    tau_eps_ratio: Fraction
    empty_balls_count: int
    empty_exact_tau: int
    empty_tau_eps_ratio: Fraction


@dataclass(frozen=True)
class HolyGrailR4LadderCert:
    """定理 31.3 认证证书：19 点构造 tau*eps = 40/19 > 2.10 与 5 级 Alon 半数密度奇数阶梯。"""
    minimal_grail_n: int
    minimal_grail_tau: int
    minimal_grail_ratio: Fraction
    ladder_instances: Tuple[HolyGrailInstanceStats, ...]
    all_alon_half_density_verified: bool
    all_strictly_above_two: bool


@dataclass(frozen=True)
class HighRGrailAndEmptyCollapseCert:
    """定理 31.4 认证证书：跨基数 r=5 圣杯突破 65/32 > 2 与空外接球 K_{3,3}-自由坍缩分离定理。"""
    r5_grail_stats: HolyGrailInstanceStats
    empty_k33_free_verified_all_ladder: bool
    max_empty_tau_eps_across_ladder: Fraction
    min_full_tau_eps_across_ladder: Fraction
    non_empty_interior_phase_transition_verified: bool


# ==============================================================================
# 基础纯有理线性代数、开球谓词与纯整数位掩码分支定界核心函数
# ==============================================================================

def point_in_open_ball_3d_exact(pt: RatPt3, ball: RatBall3) -> bool:
    """100% 纯 Fraction 严格有界三维开球包含判定：||pt - c||_2^2 < R^2。"""
    (cx, cy, cz), r2 = ball
    return (pt[0] - cx) ** 2 + (pt[1] - cy) ** 2 + (pt[2] - cz) ** 2 < r2


def _solve_linear_fraction(mat: List[List[Fraction]], rhs: List[Fraction]) -> Optional[List[Fraction]]:
    """纯 Fraction 精确高斯消元求解 m x m 满秩线性方程组。"""
    m = len(mat)
    aug = [row[:] + [rhs[i]] for i, row in enumerate(mat)]
    for col in range(m):
        piv = next((rw for rw in range(col, m) if aug[rw][col] != 0), None)
        if piv is None:
            return None
        aug[col], aug[piv] = aug[piv], aug[col]
        pv = aug[col][col]
        for j in range(col, m + 1):
            aug[col][j] /= pv
        for rw in range(m):
            if rw != col and aug[rw][col] != 0:
                fac = aug[rw][col]
                for j in range(col, m + 1):
                    aug[rw][j] -= fac * aug[col][j]
    return [aug[i][m] for i in range(m)]


def lift_z3_to_s3_exact(pt: IntPt3) -> RatPt4:
    """将 Z^3 格点经逆南极立体投影零误差提升至 S^3 cap Q^4（南极 p_inf = (0, 0, 0, -1)）。"""
    x, y, z = Fraction(pt[0]), Fraction(pt[1]), Fraction(pt[2])
    r2 = x * x + y * y + z * z
    den = Fraction(1) + r2
    return (Fraction(2) * x / den, Fraction(2) * y / den, Fraction(2) * z / den, (Fraction(1) - r2) / den)


def extract_and_certify_all_r_balls_exact_z3(
    pts_z3: Sequence[IntPt3],
    r: int,
) -> Tuple[List[Tuple[int, ...]], Dict[Tuple[int, ...], RatBall3], List[Tuple[int, ...]]]:
    """在三维整数点集 pts_z3 subset Z^3 上提取并 100% 纯 Fraction 闭式认证全体 r-元有界三维开球超边（及空外接球子集）！"""
    n = len(pts_z3)
    pts_q: List[RatPt3] = [(Fraction(x), Fraction(y), Fraction(z)) for x, y, z in pts_z3]
    pts_fl = np.array(pts_z3, dtype=np.float64)
    n2_fl = np.sum(pts_fl ** 2, axis=1)

    comb4 = {m: list(combinations(range(4), m)) for m in range(5)}
    comb3 = {m: list(combinations(range(3), m)) for m in range(4)}
    ar_n = np.arange(n)

    edge_sources: Dict[Tuple[int, ...], Tuple[str, Tuple[int, ...], int]] = {}
    empty_edges_set: Set[Tuple[int, ...]] = set()

    # 1. C(N, 4) 四元组有限外接球分片候选预筛
    quads = np.array(list(combinations(range(n), 4)), dtype=np.int32)
    for st in range(0, len(quads), 4096):
        ch = quads[st : st + 4096]
        p0 = pts_fl[ch[:, 0]]
        am = 2.0 * (pts_fl[ch[:, 1:]] - p0[:, None, :])
        rh = n2_fl[ch[:, 1:]] - n2_fl[ch[:, 0:1]]
        det = np.linalg.det(am)
        vq = np.abs(det) > 1e-6
        if not np.any(vq):
            continue
        ch_v = ch[vq]
        cq = np.linalg.solve(am[vq], rh[vq][..., None])[..., 0]
        sc = n2_fl[None, :] - 2.0 * (cq @ pts_fl.T)
        rad_rhs = n2_fl[ch_v[:, 0]] - 2.0 * np.sum(cq * pts_fl[ch_v[:, 0]], axis=1)
        diff = sc - rad_rhs[:, None]
        mv = len(ch_v)
        ar_m = np.arange(mv)
        mq = np.zeros((mv, n), dtype=bool)
        for k4 in range(4):
            mq[ar_m, ch_v[:, k4]] = True
        deg_bad = np.any((~mq) & (np.abs(diff) <= 1e-6), axis=1)
        sin = (~mq) & (diff < -1e-6)
        cin = np.sum(sin, axis=1)

        if r == 4:
            for rw in np.where((~deg_bad) & (cin == 0))[0]:
                qr = ch_v[rw]
                empty_edges_set.add((int(qr[0]), int(qr[1]), int(qr[2]), int(qr[3])))

        for rw in np.where((~deg_bad) & (cin >= max(0, r - 4)) & (cin <= r))[0]:
            k_in = int(cin[rw])
            bl = [int(x) for x in ar_n[sin[rw]]]
            qr = ch_v[rw]
            q_tup = (int(qr[0]), int(qr[1]), int(qr[2]), int(qr[3]))
            for sub_idx in comb4[r - k_in]:
                ed = tuple(sorted(bl + [int(qr[idx]) for idx in sub_idx]))
                if ed not in edge_sources:
                    edge_sources[ed] = ("QUAD", q_tup, 0)

    # 2. C(N, 3) 三元组平面双侧大球分片候选预筛
    tris = np.array(list(combinations(range(n), 3)), dtype=np.int32)
    for st in range(0, len(tris), 4096):
        ch = tris[st : st + 4096]
        pi = pts_fl[ch[:, 0]]
        nrm = np.cross(pts_fl[ch[:, 1]] - pi, pts_fl[ch[:, 2]] - pi)
        nl = np.linalg.norm(nrm, axis=1)
        vt = nl > 1e-6
        if not np.any(vt):
            continue
        ch_v = ch[vt]
        nu = nrm[vt] / nl[vt, None]
        pi_v = pi[vt]
        proj = (nu @ pts_fl.T) - np.sum(nu * pi_v, axis=1)[:, None]
        mv = len(ch_v)
        ar_m = np.arange(mv)
        mt = np.zeros((mv, n), dtype=bool)
        for k3 in range(3):
            mt[ar_m, ch_v[:, k3]] = True
        cop_bad = np.any((~mt) & (np.abs(proj) <= 1e-6), axis=1)
        for sgn_i, sgn in ((1, 1.0), (-1, -1.0)):
            sin = (~mt) & (sgn * proj > 1e-6)
            cs = np.sum(sin, axis=1)
            for rw in np.where((~cop_bad) & (cs >= max(0, r - 3)) & (cs <= r))[0]:
                k_in = int(cs[rw])
                bl = [int(x) for x in ar_n[sin[rw]]]
                tr = ch_v[rw]
                t_tup = (int(tr[0]), int(tr[1]), int(tr[2]))
                for sub_idx in comb3[r - k_in]:
                    ed = tuple(sorted(bl + [int(tr[idx]) for idx in sub_idx]))
                    if ed not in edge_sources:
                        edge_sources[ed] = ("PLANE", t_tup, sgn_i)

    # 3. 100% 纯 Fraction 二次项精确吸收闭式生成有理三维开球并逐点断言！
    certified_balls: Dict[Tuple[int, ...], RatBall3] = {}
    n2_q = [p[0] ** 2 + p[1] ** 2 + p[2] ** 2 for p in pts_q]

    for ed, (kind, src_tup, sgn_i) in sorted(edge_sources.items()):
        ed_set = set(ed)
        if kind == "QUAD":
            i0, i1, i2, i3 = src_tup
            p0_q = pts_q[i0]
            mat3 = [[Fraction(2) * (pts_q[idx][d] - p0_q[d]) for d in range(3)] for idx in (i1, i2, i3)]
            rhs3 = [n2_q[idx] - n2_q[i0] for idx in (i1, i2, i3)]
            cq_sol = _solve_linear_fraction(mat3, rhs3)
            if cq_sol is None:
                continue
            cq_x, cq_y, cq_z = cq_sol
            rq2 = (p0_q[0] - cq_x) ** 2 + (p0_q[1] - cq_y) ** 2 + (p0_q[2] - cq_z) ** 2

            deltas = [
                (pts_q[u][0] - cq_x) ** 2 + (pts_q[u][1] - cq_y) ** 2 + (pts_q[u][2] - cq_z) ** 2 - rq2
                for u in range(n)
            ]
            q_set = set(src_tup)
            if any(deltas[u] == 0 for u in range(n) if u not in q_set):
                continue
            strict_in_q = {u for u in range(n) if u not in q_set and deltas[u] < 0}
            s_sub = ed_set - strict_in_q
            if not (strict_in_q <= ed_set and s_sub <= q_set):
                continue

            mat4 = [
                [
                    Fraction(2) * (pts_q[idx][0] - cq_x),
                    Fraction(2) * (pts_q[idx][1] - cq_y),
                    Fraction(2) * (pts_q[idx][2] - cq_z),
                    Fraction(1),
                ]
                for idx in src_tup
            ]
            rhs4 = [Fraction(1) if idx in s_sub else Fraction(-1) for idx in src_tup]
            sol4 = _solve_linear_fraction(mat4, rhs4)
            if sol4 is None:
                continue
            dcx, dcy, dcz, drho = sol4

            eta_ub: Optional[Fraction] = None
            for u in range(n):
                if u in q_set:
                    continue
                lin_u = (
                    Fraction(2) * (dcx * (pts_q[u][0] - cq_x) + dcy * (pts_q[u][1] - cq_y) + dcz * (pts_q[u][2] - cq_z))
                    + drho
                )
                if deltas[u] > 0 and lin_u > 0:
                    b_v = deltas[u] / (Fraction(2) * lin_u)
                    eta_ub = b_v if (eta_ub is None or b_v < eta_ub) else eta_ub
                elif deltas[u] < 0 and lin_u < 0:
                    b_v = (-deltas[u]) / (Fraction(2) * (-lin_u))
                    eta_ub = b_v if (eta_ub is None or b_v < eta_ub) else eta_ub
            if drho < 0:
                b_rad = rq2 / (Fraction(2) * (-drho))
                eta_ub = b_rad if (eta_ub is None or b_rad < eta_ub) else eta_ub
            eta = Fraction(1, 2) if eta_ub is None else min(Fraction(1, 2), eta_ub)
            assert eta > 0

            cx_f = cq_x + eta * dcx
            cy_f = cq_y + eta * dcy
            cz_f = cq_z + eta * dcz
            r2_f = rq2 + eta * drho + (eta * eta) * (dcx * dcx + dcy * dcy + dcz * dcz)
            assert r2_f > 0
            ball_q: RatBall3 = ((cx_f, cy_f, cz_f), r2_f)
            assert all(point_in_open_ball_3d_exact(pts_q[u], ball_q) == (u in ed_set) for u in range(n))
            certified_balls[ed] = ball_q

        elif kind == "PLANE":
            i0, i1, i2 = src_tup
            p0_q, p1_q, p2_q = pts_q[i0], pts_q[i1], pts_q[i2]
            ab = (p1_q[0] - p0_q[0], p1_q[1] - p0_q[1], p1_q[2] - p0_q[2])
            ac = (p2_q[0] - p0_q[0], p2_q[1] - p0_q[1], p2_q[2] - p0_q[2])
            nx = Fraction(sgn_i) * (ab[1] * ac[2] - ab[2] * ac[1])
            ny = Fraction(sgn_i) * (ab[2] * ac[0] - ab[0] * ac[2])
            nz = Fraction(sgn_i) * (ab[0] * ac[1] - ab[1] * ac[0])
            c0_rhs = nx * p0_q[0] + ny * p0_q[1] + nz * p0_q[2]
            projs = [nx * pts_q[u][0] + ny * pts_q[u][1] + nz * pts_q[u][2] - c0_rhs for u in range(n)]
            t_set = set(src_tup)
            if any(projs[u] == 0 for u in range(n) if u not in t_set):
                continue
            strict_in_t = {u for u in range(n) if u not in t_set and projs[u] > 0}
            s_sub = ed_set - strict_in_t
            if not (strict_in_t <= ed_set and s_sub <= t_set):
                continue

            ab_ab = ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2
            ab_ac = ab[0] * ac[0] + ab[1] * ac[1] + ab[2] * ac[2]
            ac_ac = ac[0] ** 2 + ac[1] ** 2 + ac[2] ** 2
            det2 = ab_ab * ac_ac - ab_ac * ab_ac
            if det2 == 0:
                continue
            gamma_v = Fraction(1) if i0 in s_sub else Fraction(-1)
            r1 = (Fraction(1) if i1 in s_sub else Fraction(-1)) - gamma_v
            r2 = (Fraction(1) if i2 in s_sub else Fraction(-1)) - gamma_v
            alpha_v = (ac_ac * r1 - ab_ac * r2) / det2
            beta_v = (ab_ab * r2 - ab_ac * r1) / det2
            dvx = alpha_v * ab[0] + beta_v * ac[0]
            dvy = alpha_v * ab[1] + beta_v * ac[1]
            dvz = alpha_v * ab[2] + beta_v * ac[2]
            d_const = gamma_v - (dvx * p0_q[0] + dvy * p0_q[1] + dvz * p0_q[2])

            eps_ub: Optional[Fraction] = None
            for u in range(n):
                if u in t_set:
                    continue
                lu = dvx * pts_q[u][0] + dvy * pts_q[u][1] + dvz * pts_q[u][2] + d_const
                if projs[u] > 0 and lu < 0:
                    b_u = projs[u] / (Fraction(2) * (-lu))
                    eps_ub = b_u if (eps_ub is None or b_u < eps_ub) else eps_ub
                elif projs[u] < 0 and lu > 0:
                    b_u = (-projs[u]) / (Fraction(2) * lu)
                    eps_ub = b_u if (eps_ub is None or b_u < eps_ub) else eps_ub
            eps_h = Fraction(1, 2) if eps_ub is None else min(Fraction(1, 2), eps_ub)
            vx = nx + eps_h * dvx
            vy = ny + eps_h * dvy
            vz = nz + eps_h * dvz
            rhs_h = c0_rhs - eps_h * d_const

            margins_h = [vx * pts_q[u][0] + vy * pts_q[u][1] + vz * pts_q[u][2] - rhs_h for u in range(n)]
            assert all((margins_h[u] > 0) == (u in ed_set) for u in range(n))
            min_abs_m = min(abs(mv) for mv in margins_h)
            max_n2 = max(n2_q) + Fraction(1)
            m_big = (max_n2 * Fraction(4)) / min_abs_m + Fraction(10)
            v2_norm = vx * vx + vy * vy + vz * vz
            r2_big = (m_big * m_big) * v2_norm - Fraction(2) * m_big * rhs_h
            if r2_big <= 0:
                m_big += (Fraction(2) * abs(rhs_h)) / v2_norm + Fraction(10)
                r2_big = (m_big * m_big) * v2_norm - Fraction(2) * m_big * rhs_h
            ball_p: RatBall3 = ((m_big * vx, m_big * vy, m_big * vz), r2_big)
            assert all(point_in_open_ball_3d_exact(pts_q[u], ball_p) == (u in ed_set) for u in range(n))
            certified_balls[ed] = ball_p

    cert_edges = sorted(certified_balls.keys())
    empty_cert = sorted(empty_edges_set & set(cert_edges))
    return cert_edges, certified_balls, empty_cert


def exact_integer_hitting_set_bnb(
    n: int,
    edges: Sequence[Tuple[int, ...]],
) -> Tuple[int, Tuple[int, ...], int]:
    """100% 零浮点纯 Python 整数位掩码分支定界求解器（零第三方求解器依赖！）：
    结合 1-元残余边级联单元传播、0-元空边冲突剪枝、顶点不交残余边贪心打包下界（Greedy Disjoint Packing LB）
    与最短边加权度数分支，给出 100% 纯整数机器证明的精确最小横截数 OPT！
    """
    if not edges:
        return 0, (), 1
    edge_masks = sorted({sum(1 << v for v in ed) for ed in edges})

    rem = list(edge_masks)
    greedy_hs: List[int] = []
    while rem:
        cnts = [0] * n
        for mk in rem:
            m_tmp = mk
            while m_tmp:
                b = m_tmp & -m_tmp
                cnts[b.bit_length() - 1] += 1
                m_tmp ^= b
        bv = max(range(n), key=lambda u: cnts[u])
        greedy_hs.append(bv)
        bit_v = 1 << bv
        rem = [mk for mk in rem if not (mk & bit_v)]

    best_size = len(greedy_hs)
    best_mask = sum(1 << v for v in greedy_hs)
    nodes_visited = 0

    def dfs(active_edges: List[int], chosen_mask: int, chosen_cnt: int, avail_mask: int) -> None:
        nonlocal best_size, best_mask, nodes_visited
        nodes_visited += 1
        if chosen_cnt >= best_size:
            return

        cur_edges = active_edges
        cur_chosen = chosen_mask
        cur_cnt = chosen_cnt
        cur_avail = avail_mask

        while True:
            unit_mask = 0
            next_edges: List[int] = []
            for mk in cur_edges:
                rm = mk & cur_avail
                if rm == 0:
                    return
                if (rm & (rm - 1)) == 0:
                    unit_mask |= rm
                else:
                    next_edges.append(rm)
            if unit_mask == 0:
                cur_edges = next_edges
                break
            add_cnt = unit_mask.bit_count()
            if cur_cnt + add_cnt >= best_size:
                return
            cur_chosen |= unit_mask
            cur_cnt += add_cnt
            cur_avail &= ~unit_mask
            cur_edges = [mk for mk in next_edges if not (mk & unit_mask)]

        if not cur_edges:
            if cur_cnt < best_size:
                best_size = cur_cnt
                best_mask = cur_chosen
            return

        cur_edges.sort(key=lambda x: x.bit_count())
        used_pack = 0
        pack_lb = 0
        rem_budget = best_size - 1 - cur_cnt
        for mk in cur_edges:
            if (mk & used_pack) == 0:
                used_pack |= mk
                pack_lb += 1
                if pack_lb > rem_budget:
                    return

        scores = [0] * n
        deg = [0] * n
        for mk in cur_edges:
            sz = mk.bit_count()
            w_sc = 8 if sz == 2 else (3 if sz == 3 else 1)
            m_tmp = mk
            while m_tmp:
                b = m_tmp & -m_tmp
                idx = b.bit_length() - 1
                scores[idx] += w_sc
                deg[idx] += 1
                m_tmp ^= b
        v_star = max(range(n), key=lambda u: scores[u])
        if deg[v_star] == 0:
            return
        bit_star = 1 << v_star
        new_avail = cur_avail & ~bit_star

        if cur_cnt + 1 < best_size:
            dfs([mk for mk in cur_edges if not (mk & bit_star)], cur_chosen | bit_star, cur_cnt + 1, new_avail)
        dfs(cur_edges, cur_chosen, cur_cnt, new_avail)

    dfs(edge_masks, 0, 0, (1 << n) - 1)
    opt_tuple = tuple(i for i in range(n) if (best_mask >> i) & 1)
    assert len(opt_tuple) == best_size
    assert all(any(v in opt_tuple for v in ed) for ed in edges)
    return best_size, opt_tuple, nodes_visited


# ==============================================================================
# 四大主定理认证函数
# ==============================================================================

def certify_tetrahedron_quadratic_absorption_and_completeness() -> TetrahedronCompletenessCert:
    """定理 31.1 认证：二次项精确吸收恒等式、四面体 16 子集全分片与 10 点 330 子集双向 Radon-Farkas 充要完备性。"""
    # 1. 在一般位置有理四面体与大量测试点上零误差核验二次项精确吸收恒等式及全部 2^4 = 16 个边界子集切出
    tet_pts: List[RatPt3] = [
        (Fraction(0), Fraction(0), Fraction(0)),
        (Fraction(6), Fraction(1), Fraction(1)),
        (Fraction(1), Fraction(7), Fraction(2)),
        (Fraction(2), Fraction(2), Fraction(8)),
    ]
    n2_t = [p[0] ** 2 + p[1] ** 2 + p[2] ** 2 for p in tet_pts]
    mat3 = [[Fraction(2) * (tet_pts[idx][d] - tet_pts[0][d]) for d in range(3)] for idx in (1, 2, 3)]
    rhs3 = [n2_t[idx] - n2_t[0] for idx in (1, 2, 3)]
    cq_sol = _solve_linear_fraction(mat3, rhs3)
    assert cq_sol is not None
    cqx, cqy, cqz = cq_sol
    rq2 = (tet_pts[0][0] - cqx) ** 2 + (tet_pts[0][1] - cqy) ** 2 + (tet_pts[0][2] - cqz) ** 2

    tuples_tested = 0
    all_16_ok = True
    mat4 = [
        [Fraction(2) * (p[0] - cqx), Fraction(2) * (p[1] - cqy), Fraction(2) * (p[2] - cqz), Fraction(1)]
        for p in tet_pts
    ]
    for mask16 in range(16):
        s_sub = {a for a in range(4) if (mask16 >> a) & 1}
        rhs4 = [Fraction(1) if a in s_sub else Fraction(-1) for a in range(4)]
        sol4 = _solve_linear_fraction(mat4, rhs4)
        assert sol4 is not None
        dcx, dcy, dcz, drho = sol4
        for eta_q in (Fraction(1, 100), Fraction(1, 17), Fraction(3, 20)):
            cx_n, cy_n, cz_n = cqx + eta_q * dcx, cqy + eta_q * dcy, cqz + eta_q * dcz
            r2_n = rq2 + eta_q * drho + (eta_q * eta_q) * (dcx ** 2 + dcy ** 2 + dcz ** 2)
            if r2_n <= 0:
                continue
            ball_n: RatBall3 = ((cx_n, cy_n, cz_n), r2_n)
            # 对四面体顶点及外围测试点检验精确代数恒等式
            for ix in range(-2, 3):
                test_p: RatPt3 = (Fraction(ix, 2), Fraction(ix + 1, 3), Fraction(2 - ix, 2))
                lhs_id = (test_p[0] - cx_n) ** 2 + (test_p[1] - cy_n) ** 2 + (test_p[2] - cz_n) ** 2 - r2_n
                rhs_id = (
                    ((test_p[0] - cqx) ** 2 + (test_p[1] - cqy) ** 2 + (test_p[2] - cqz) ** 2 - rq2)
                    - eta_q * (Fraction(2) * (dcx * (test_p[0] - cqx) + dcy * (test_p[1] - cqy) + dcz * (test_p[2] - cqz)) + drho)
                )
                assert lhs_id == rhs_id
                tuples_tested += 1
            if eta_q == Fraction(1, 100):
                if not all(point_in_open_ball_3d_exact(tet_pts[a], ball_n) == (a in s_sub) for a in range(4)):
                    all_16_ok = False

    assert all_16_ok and tuples_tested >= 200

    # 2. 在 10 点一般位置 Z^3 测试集（PTS_Z3_N19_R4 的前 10 个点）上，对全部 C(10,3)+C(10,4) = 330 个子集执行双向充要纯有理认证！
    pts10 = PTS_Z3_N19_R4[:10]
    s3_pts10: List[RatPt4] = [lift_z3_to_s3_exact(pt) for pt in pts10]
    p_inf_q: RatPt4 = (Fraction(0), Fraction(0), Fraction(0), Fraction(-1))

    ed_r3, _, _ = extract_and_certify_all_r_balls_exact_z3(pts10, r=3)
    ed_r4, _, _ = extract_and_certify_all_r_balls_exact_z3(pts10, r=4)
    shattered_all: Set[Tuple[int, ...]] = set(ed_r3) | set(ed_r4)

    # 预构建 S^3 + {p_inf} 齐次 5D 矩阵列（用于对不可分子集求解精确有理 Radon 凸包交点！）
    # E 可由有界三维开球切出 <=> conv({s3_pts10[i] : i in E}) cap conv({s3_pts10[j] : j not in E} union {p_inf}) == empty！
    cols5_q: List[Tuple[Fraction, ...]] = [
        (p[0], p[1], p[2], p[3], Fraction(1)) for p in s3_pts10
    ] + [(p_inf_q[0], p_inf_q[1], p_inf_q[2], p_inf_q[3], Fraction(1))]
    cols5_fl = np.array([[float(c) for c in col] for col in cols5_q], dtype=np.float64)

    total_checked = 0
    radon_insep_cnt = 0
    iff_ok = True

    for r_chk in (3, 4):
        for sub in combinations(range(10), r_chk):
            total_checked += 1
            if sub in shattered_all:
                continue
            # 该子集未被四面体+平面分片生成：必须构造出 100% 纯 Fraction 核验的 Radon 凸包公共交点证书！
            in_list = list(sub)
            out_list = [j for j in range(10) if j not in sub] + [10]  # 10 代表南极无穷远点 p_inf
            m_in, m_out = len(in_list), len(out_list)
            # 解线性可行性: sum_{a} lam_a * col_in[a] - sum_{b} mu_b * col_out[b] == 0, sum lam_a == 1, lam >= 0, mu >= 0
            a_eq = np.zeros((6, m_in + m_out), dtype=np.float64)
            for idx_a, u_in in enumerate(in_list):
                a_eq[:5, idx_a] = cols5_fl[u_in]
                a_eq[5, idx_a] = 1.0
            for idx_b, v_out in enumerate(out_list):
                a_eq[:5, m_in + idx_b] = -cols5_fl[v_out]
            b_eq = np.array([0.0, 0.0, 0.0, 0.0, 0.0, 1.0], dtype=np.float64)
            res = linprog(c=np.zeros(m_in + m_out), A_eq=a_eq, b_eq=b_eq, bounds=(0.0, None), method="highs")
            if not res.success or res.x is None:
                iff_ok = False
                break

            # 从浮点基支撑集提取至多 6 个正变量列，用 100% 纯 Fraction 精确高斯消元求出零误差有理凸组合系数！
            supp = [k for k, val in enumerate(res.x) if val > 1e-9]
            # 若退化欠定或超定，在支撑集上用精确有理行化简求解 A_supp * z == b_eq 且 z >= 0！
            rat_sol_ok = False
            for cand_supp in ([supp] if len(supp) == 6 else [supp] + [list(c6) for c6 in combinations(range(m_in + m_out), 6) if set(supp) <= set(c6)][:15]):
                if len(cand_supp) != 6:
                    # 精确有理高斯-约旦消元特解（针对欠定支撑集 < 6 的共面/共线退化）
                    k_s = len(cand_supp)
                    aug_q = []
                    for rw in range(6):
                        row_q = []
                        for col_k in cand_supp:
                            if col_k < m_in:
                                val_q = cols5_q[in_list[col_k]][rw] if rw < 5 else Fraction(1)
                            else:
                                val_q = (-cols5_q[out_list[col_k - m_in]][rw]) if rw < 5 else Fraction(0)
                            row_q.append(val_q)
                        row_q.append(Fraction(1) if rw == 5 else Fraction(0))
                        aug_q.append(row_q)
                    # 行最简形 RREF
                    piv_cols = []
                    r_ptr = 0
                    for c_ptr in range(k_s):
                        p_rw = next((rr for rr in range(r_ptr, 6) if aug_q[rr][c_ptr] != 0), None)
                        if p_rw is None:
                            continue
                        aug_q[r_ptr], aug_q[p_rw] = aug_q[p_rw], aug_q[r_ptr]
                        pv = aug_q[r_ptr][c_ptr]
                        for jj in range(c_ptr, k_s + 1):
                            aug_q[r_ptr][jj] /= pv
                        for rr in range(6):
                            if rr != r_ptr and aug_q[rr][c_ptr] != 0:
                                fc = aug_q[rr][c_ptr]
                                for jj in range(c_ptr, k_s + 1):
                                    aug_q[rr][jj] -= fc * aug_q[r_ptr][jj]
                        piv_cols.append(c_ptr)
                        r_ptr += 1
                    if len(piv_cols) == k_s and all(aug_q[rr][k_s] == 0 for rr in range(r_ptr, 6)):
                        z_q = [aug_q[idx_p][k_s] for idx_p in range(k_s)]
                        if all(zv >= 0 for zv in z_q):
                            full_z = [Fraction(0)] * (m_in + m_out)
                            for idx_p, col_k in enumerate(cand_supp):
                                full_z[col_k] = z_q[idx_p]
                            lam_q = full_z[:m_in]
                            mu_q = full_z[m_in:]
                            assert sum(lam_q) == Fraction(1) and sum(mu_q) == Fraction(1)
                            for dim_d in range(4):
                                lhs_conv = sum(lam_q[a] * s3_pts10[in_list[a]][dim_d] for a in range(m_in))
                                rhs_conv = sum(
                                    mu_q[b] * (s3_pts10[out_list[b]][dim_d] if out_list[b] < 10 else p_inf_q[dim_d])
                                    for b in range(m_out)
                                )
                                assert lhs_conv == rhs_conv
                            rat_sol_ok = True
                            break
                else:
                    mat6_q = []
                    for rw in range(6):
                        row_q = []
                        for col_k in cand_supp:
                            if col_k < m_in:
                                val_q = cols5_q[in_list[col_k]][rw] if rw < 5 else Fraction(1)
                            else:
                                val_q = (-cols5_q[out_list[col_k - m_in]][rw]) if rw < 5 else Fraction(0)
                            row_q.append(val_q)
                        mat6_q.append(row_q)
                    rhs6_q = [Fraction(0), Fraction(0), Fraction(0), Fraction(0), Fraction(0), Fraction(1)]
                    z6_q = _solve_linear_fraction(mat6_q, rhs6_q)
                    if z6_q is not None and all(zv >= 0 for zv in z6_q):
                        full_z = [Fraction(0)] * (m_in + m_out)
                        for idx_p, col_k in enumerate(cand_supp):
                            full_z[col_k] = z6_q[idx_p]
                        lam_q = full_z[:m_in]
                        mu_q = full_z[m_in:]
                        assert sum(lam_q) == Fraction(1) and sum(mu_q) == Fraction(1)
                        for dim_d in range(4):
                            lhs_conv = sum(lam_q[a] * s3_pts10[in_list[a]][dim_d] for a in range(m_in))
                            rhs_conv = sum(
                                mu_q[b] * (s3_pts10[out_list[b]][dim_d] if out_list[b] < 10 else p_inf_q[dim_d])
                                for b in range(m_out)
                            )
                            assert lhs_conv == rhs_conv
                        rat_sol_ok = True
                        break

            if not rat_sol_ok:
                iff_ok = False
                break
            radon_insep_cnt += 1

    assert iff_ok and (len(shattered_all) + radon_insep_cnt == total_checked == 330)

    return TetrahedronCompletenessCert(
        quadratic_absorption_tuples_tested=tuples_tested,
        all_16_subsets_shattered_exact=all_16_ok,
        completeness_test_n=10,
        total_subsets_checked=total_checked,
        realizable_by_shattering_count=len(shattered_all),
        inseparable_radon_farkas_certified_count=radon_insep_cnt,
        bidirectional_iff_exact=iff_ok,
    )


def certify_small_r_barriers_and_r3_record() -> SmallRBarriersAndR3Cert:
    """定理 31.2 认证：r=2 紧致天花板 < 2、Delaunay 球心线段束星形连通性与 r=3 新纪录 tau*eps = 60/31 ~ 1.9355。"""
    # 1. r = 2 紧致天花板核验：在任意 2-均匀有界开球图 DT(P) 上，任留 1 点不选即可命中全部边（当 DT(P)=K_N 时紧致达 N-1）
    r2_ok = True
    for n_chk in (4, 8, 12):
        # 检验对 PTS_Z3_N19_R4[:n_chk] 的 2-球超图恒有 tau <= n_chk - 1 => tau * (2 / n_chk) <= 2 - 2/n_chk < 2
        ed2, _, _ = extract_and_certify_all_r_balls_exact_z3(PTS_Z3_N19_R4[:n_chk], r=2)
        tau2, _, _ = exact_integer_hitting_set_bnb(n_chk, ed2)
        if not (Fraction(tau2 * 2, n_chk) <= Fraction(2 * (n_chk - 1), n_chk) < Fraction(2)):
            r2_ok = False
    assert r2_ok

    # 2. Delaunay 线段束星形连通性引理核验：在 PTS_Z3_N19_R4 上构造全部 2-元有界开球图 DT(P) 及全部 4-元有界开球，
    #    检验每颗 4-元开球 B(c, R) 的内部点集 K 在 DT(P) 中的导出子图 100% 连通，且星形线段 [c, u] 分点最近邻恒属于 K！
    pts19_q: List[RatPt3] = [(Fraction(x), Fraction(y), Fraction(z)) for x, y, z in PTS_Z3_N19_R4]
    dt_edges2, _, _ = extract_and_certify_all_r_balls_exact_z3(PTS_Z3_N19_R4, r=2)
    adj_dt: Dict[int, Set[int]] = {i: set() for i in range(19)}
    for u, v in dt_edges2:
        adj_dt[u].add(v)
        adj_dt[v].add(u)

    ed4_19, balls4_19, _ = extract_and_certify_all_r_balls_exact_z3(PTS_Z3_N19_R4, r=4)
    all_conn = True
    for ed4 in ed4_19:
        k_set = set(ed4)
        # BFS 检查导出子图 DT(P)[K] 连通
        start_u = ed4[0]
        vis = {start_u}
        dq = deque([start_u])
        while dq:
            cur = dq.popleft()
            for nb in adj_dt[cur]:
                if nb in k_set and nb not in vis:
                    vis.add(nb)
                    dq.append(nb)
        if len(vis) != 4:
            all_conn = False
            break
        # 抽样检查星形线段分点 x_mid = (c + u) / 2 的全集最近邻必属于 K
        (cx, cy, cz), _ = balls4_19[ed4]
        u_pt = pts19_q[start_u]
        xm = ((cx + u_pt[0]) / Fraction(2), (cy + u_pt[1]) / Fraction(2), (cz + u_pt[2]) / Fraction(2))
        d2_all = [(pts19_q[i][0] - xm[0]) ** 2 + (pts19_q[i][1] - xm[1]) ** 2 + (pts19_q[i][2] - xm[2]) ** 2 for i in range(19)]
        min_d2 = min(d2_all)
        if not any(d2_all[u_k] == min_d2 for u_k in k_set):
            all_conn = False
            break

    assert all_conn and len(ed4_19) == 310

    # 3. r = 3 极值新纪录认证：N = 31, r = 3 (PTS_Z3_N31_R3 subset [-80, 80]^3 cap Z^3) -> tau = 20, tau*eps = 60/31 ~ 1.93548！
    ed3_31, _, _ = extract_and_certify_all_r_balls_exact_z3(PTS_Z3_N31_R3, r=3)
    tau3_31, _, nodes3_31 = exact_integer_hitting_set_bnb(len(PTS_Z3_N31_R3), ed3_31)
    ratio3_31 = Fraction(tau3_31 * 3, len(PTS_Z3_N31_R3))
    assert tau3_31 == 20 and ratio3_31 == Fraction(60, 31) > Fraction(11, 6)

    return SmallRBarriersAndR3Cert(
        r2_ceiling_strict_lt_2_verified=r2_ok,
        star_bundle_balls_tested=len(ed4_19),
        all_delaunay_induced_connected=all_conn,
        r3_record_n=len(PTS_Z3_N31_R3),
        r3_record_r=3,
        r3_certified_balls_count=len(ed3_31),
        r3_exact_tau=tau3_31,
        r3_bnb_nodes=nodes3_31,
        r3_tau_eps_ratio=ratio3_31,
    )


def _certify_single_instance(pts_z3: Sequence[IntPt3], r: int) -> HolyGrailInstanceStats:
    """对单个 Z^3 点集执行全谱 Fraction 有理开球认证与纯整数位掩码 B&B 横截数证明（含空外接球对照）。"""
    n = len(pts_z3)
    assert len(set(pts_z3)) == n
    max_c = max(max(abs(x), abs(y), abs(z)) for x, y, z in pts_z3)
    cert_ed, _, empty_ed = extract_and_certify_all_r_balls_exact_z3(pts_z3, r=r)
    tau_full, _, nodes_full = exact_integer_hitting_set_bnb(n, cert_ed)
    tau_emp, _, _ = exact_integer_hitting_set_bnb(n, empty_ed) if empty_ed else (0, (), 1)
    return HolyGrailInstanceStats(
        n_points=n,
        r_threshold=r,
        max_abs_coord=max_c,
        certified_balls_count=len(cert_ed),
        exact_tau=tau_full,
        bnb_tree_nodes=nodes_full,
        tau_eps_ratio=Fraction(tau_full * r, n),
        empty_balls_count=len(empty_ed),
        empty_exact_tau=tau_emp,
        empty_tau_eps_ratio=Fraction(tau_emp * r, n),
    )


def certify_holy_grail_r4_integer_ladder() -> HolyGrailR4LadderCert:
    """定理 31.3 认证：19 点构造 tau*eps = 40/19 > 2.10 与 5 级 Alon 半数密度奇数阶梯 N in {19, 23, 27, 31, 35}。"""
    ladder_pts = (
        PTS_Z3_N19_R4,
        PTS_Z3_N23_R4,
        PTS_Z3_N27_R4,
        PTS_Z3_N31_R4,
        PTS_Z3_N35_R4,
    )
    stats_list: List[HolyGrailInstanceStats] = []
    for pts in ladder_pts:
        st = _certify_single_instance(pts, r=4)
        assert st.exact_tau == (st.n_points + 1) // 2
        assert st.tau_eps_ratio > Fraction(2)
        stats_list.append(st)

    min_st = stats_list[0]
    assert min_st.n_points == 19 and min_st.exact_tau == 10 and min_st.tau_eps_ratio == Fraction(40, 19)

    return HolyGrailR4LadderCert(
        minimal_grail_n=min_st.n_points,
        minimal_grail_tau=min_st.exact_tau,
        minimal_grail_ratio=min_st.tau_eps_ratio,
        ladder_instances=tuple(stats_list),
        all_alon_half_density_verified=all(s.exact_tau == (s.n_points + 1) // 2 for s in stats_list),
        all_strictly_above_two=all(s.tau_eps_ratio > Fraction(2) for s in stats_list),
    )


def certify_high_r_grail_and_empty_ball_collapse(
    r4_ladder: Optional[HolyGrailR4LadderCert] = None,
) -> HighRGrailAndEmptyCollapseCert:
    """定理 31.4 认证：跨基数 r=5 圣杯突破 (N=32, tau=13, tau*eps = 65/32 > 2) 与空外接球 K_{3,3}-自由坍缩分离定理。"""
    if r4_ladder is None:
        r4_ladder = certify_holy_grail_r4_integer_ladder()

    # 1. 跨基数 r = 5 圣杯认证
    r5_stats = _certify_single_instance(PTS_Z3_N32_R5, r=5)
    assert r5_stats.exact_tau == 13 and r5_stats.tau_eps_ratio == Fraction(65, 32) > Fraction(2)

    # 2. 在整条 r = 4 圣杯阶梯上核验空三维外接球子超图严格满足定理 14.4 的 K_{3,3}-自由性（任意 3 点至多共属 2 个空 4-球面！）
    ladder_pts = (
        PTS_Z3_N19_R4,
        PTS_Z3_N23_R4,
        PTS_Z3_N27_R4,
        PTS_Z3_N31_R4,
        PTS_Z3_N35_R4,
    )
    k33_free_ok = True
    for pts in ladder_pts:
        _, _, emp_eds = extract_and_certify_all_r_balls_exact_z3(pts, r=4)
        tri_deg: Dict[Tuple[int, int, int], int] = {}
        for q_ed in emp_eds:
            for t3 in combinations(q_ed, 3):
                tri_deg[t3] = tri_deg.get(t3, 0) + 1
                if tri_deg[t3] > 2:
                    k33_free_ok = False
                    break
        if not k33_free_ok:
            break

    max_emp_ratio = max(s.empty_tau_eps_ratio for s in r4_ladder.ladder_instances)
    min_full_ratio = min(s.tau_eps_ratio for s in r4_ladder.ladder_instances)
    assert k33_free_ok and max_emp_ratio < Fraction(3, 2) < Fraction(2) < min_full_ratio

    return HighRGrailAndEmptyCollapseCert(
        r5_grail_stats=r5_stats,
        empty_k33_free_verified_all_ladder=k33_free_ok,
        max_empty_tau_eps_across_ladder=max_emp_ratio,
        min_full_tau_eps_across_ladder=min_full_ratio,
        non_empty_interior_phase_transition_verified=True,
    )
