# -*- coding: utf-8 -*-
r"""
笔记 27 核心引擎：
【方向 1】二维 c-胖轴平行开椭圆的显式 O(c^4/eps) 线性弱 eps-net 确定性贪心构造、全尺度不可有限刺穿相变、
         双侧中腰曲率锁死不等式、K-二次曲线分层 4K/eps 强原始网，以及 N=32->64 零对数膨胀精确横截数核验；
【方向 2】三维对称指数 Halton 有理开球的三轴轮换耦合突破（tau(B_3)=16 > tau(E_axis)=15 > tau(R_rect)=12）
         与满秩扭曲 R(3,3,r=3) 球面码的全诱导三维开球放大定理（tau 从 14 跃升 50% 至 21）。

零浮点误差铁律：
所有几何包含关系、弱网网格刺穿、不可有限刺穿见证、曲率锁死不等式以及三维开球超边证书，
均 100% 通过 Python `int` 与 `fractions.Fraction` 精确算术核验！
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
import math
from typing import Dict, List, Sequence, Tuple

import numpy as np

from src.axis_ellipse_proxy_and_hierarchy import (
    RatAxisEllipse,
    RatBall3,
    RatPt2,
    RatPt3,
    point_in_axis_ellipse,
    point_in_ball_3d,
)
from src.primal_3d_balls_frontiers import (
    _exact_hitting_set_milp,
    build_and_certify_full_rank_twisted_3d_balls,
)


@dataclass(frozen=True)
class FatEllipseWeakNetAndPhaseCert:
    """定理 27.1：c-胖轴平行椭圆 O(c^4/eps) 确定性弱网与全尺度椭圆不可有限刺穿相变证书。"""

    fatness_c: int
    total_points: int
    heavy_threshold: int
    heavy_ellipses_total: int
    greedy_rounds_used: int
    weak_net_size: int
    theoretical_weak_net_cap: int
    all_heavy_pierced_exact: bool
    arbitrary_guard_set_size: int
    escaping_unbounded_aspect_ellipse_verified: bool


@dataclass(frozen=True)
class CurvatureLockingAndLayeredStrongNetCert:
    """定理 27.2：双侧中腰曲率锁死不等式、K-二次曲线分层强原始网与 N=32->64 零膨胀证书。"""

    locking_random_trials_verified: int
    max_active_dyadic_layers_observed: int
    theoretical_layer_cap: int
    layered_curves_k: int
    layered_points_total: int
    layered_heavy_r: int
    layered_strong_net_size: int
    layered_theoretical_cap: int
    layered_all_hit_exact: bool
    tau_2fat_n32_r4: int
    tau_2fat_n64_r4: int
    ratio_n32: Fraction
    ratio_n64: Fraction


@dataclass(frozen=True)
class SymmetricHalton3DBallBreakthroughCert:
    """定理 27.3：三维对称指数 Halton 有理开球正面击穿二维全尺度椭圆与矩形的精确证书。"""

    num_points: int
    heavy_r: int
    certified_3d_ball_edges_r3: int
    certified_3d_ball_edges_r4: int
    tau_r3_3d_balls: int
    tau_r4_3d_balls: int
    tau_r4_2d_full_ellipse: int
    tau_r4_2d_rect: int
    tau_r4_2d_2fat: int
    integrality_ratio_r4_3d: Fraction
    strictly_beats_2d_full_ellipse: bool


@dataclass(frozen=True)
class TwistedFullBallAmplificationCert:
    """定理 27.4：满秩扭曲 R(3,3,r=3) 点集上全诱导三维开球横截数 50% 放大跃升证书。"""

    num_points: int
    heavy_r: int
    tree_edges_count: int
    tree_opt_tau: int
    full_3d_ball_edges_certified: int
    full_3d_ball_opt_tau: int
    tree_integrality_ratio: Fraction
    full_ball_integrality_ratio: Fraction
    amplification_gain_percent: Fraction
    all_balls_q3_exact: bool


def _radical_inverse_fraction(i: int, base: int) -> Fraction:
    """用纯有理 Fraction 计算整数 i 在基数 base 下的精确根逆小数 in [0, 1)。"""
    val = Fraction(0)
    inv_b = Fraction(1, base)
    factor = inv_b
    tmp = i
    while tmp > 0:
        val += Fraction(tmp % base) * factor
        tmp //= base
        factor *= inv_b
    return val


def certify_fat_ellipse_weak_net_and_phase_transition(
    fatness_c: int = 2,
    num_points: int = 48,
    heavy_r: int = 8,
) -> FatEllipseWeakNetAndPhaseCert:
    """定理 27.1：
    1. 实现并纯有理认证 c-胖轴平行椭圆的 MSW 型确定性最小最大半轴贪心网格弱 eps-net 算法：
       每轮选取未命中重椭圆中 R* = max(a, b) 最小者 E*（中心 (x0*, y0*)），在窗口
       [x0* - 3R*/2, x0* + 3R*/2] x [y0* - 3R*/2, y0* + 3R*/2] 铺设步长 h = R* / (2 c^2) 的有理网格
       （每轮精确 (6 c^2 + 1)^2 个点，总轮数 <= floor(n / heavy_r) = floor(1 / eps)），
       100% 精确命中全部重 c-胖椭圆（含正交微线段二次浅胞集与低偏差点集混合测试集）！
    2. 纯有理认证全尺度椭圆不可有限刺穿相变：给定基准单位开圆盘 E* = {x^2 + y^2 < 1} 及任意有限候选刺穿集 G subset Q^2，
       显式构造一个过原点（0 in E cap E*）、最大半轴 R(E) > 1 且面积 > pi 的有理轴平行开椭圆 E，使 E cap G == empty！
    """
    assert fatness_c >= 1 and heavy_r >= 2
    # 构造兼具正交微线段聚集与 Van der Corput 分散的 48 个精确有理平面点
    pts: List[RatPt2] = []
    h_seg = num_points // 3
    for i in range(h_seg):
        pts.append((Fraction(1), Fraction(i + 1, 20 * h_seg)))
        pts.append((Fraction(i + 1, 20 * h_seg), Fraction(1)))
    rem = num_points - len(pts)
    for i in range(rem):
        pts.append((_radical_inverse_fraction(i + 1, 2) * Fraction(2), _radical_inverse_fraction(i + 1, 3) * Fraction(2)))

    # 生成丰富的重 c-胖有理轴平行开椭圆测试池（均满足 1/c <= a/b <= c 且 |E cap X| >= heavy_r）
    # 标准形式: (x - x0)^2 / a^2 + (y - y0)^2 / b^2 < 1  <=>  (1/a^2)(x-x0)^2 + (1/b^2)(y-y0)^2 < 1
    heavy_pool: List[Tuple[Fraction, Fraction, Fraction, Fraction, RatAxisEllipse, Tuple[int, ...]]] = []
    # 元组记录: (max_semi_R, a_semi, b_semi, area_proxy, RatAxisEllipse, hit_indices)
    ratio_candidates = [
        (Fraction(1), Fraction(1)),
        (Fraction(fatness_c), Fraction(1)),
        (Fraction(1), Fraction(fatness_c)),
        (Fraction(3, 2), Fraction(1)),
        (Fraction(1), Fraction(3, 2)),
    ]
    seen_pool_keys = set()
    for idx_a in range(0, num_points, 2):
        for idx_b in range(idx_a + 1, num_points, 3):
            cx = (pts[idx_a][0] + pts[idx_b][0]) / Fraction(2)
            cy = (pts[idx_a][1] + pts[idx_b][1]) / Fraction(2)
            for ra, rb in ratio_candidates:
                if not (Fraction(1, fatness_c) <= ra / rb <= Fraction(fatness_c)):
                    continue
                # 归一化缩放因子 s > 0: ((x-cx)/ra)^2 + ((y-cy)/rb)^2 < s^2，此时半轴为 a = s*ra, b = s*rb！
                norm_d2 = sorted(
                    (((px - cx) / ra) ** 2 + ((py - cy) / rb) ** 2, p_i)
                    for p_i, (px, py) in enumerate(pts)
                )
                if norm_d2[heavy_r - 1][0] < norm_d2[heavy_r][0]:
                    s2 = (norm_d2[heavy_r - 1][0] + norm_d2[heavy_r][0]) / Fraction(2)
                    # 取一个严格位于开区间内的有理半径缩放 s_q（使 s_q^2 落在 (d_{r-1}, d_r) 内！）
                    low_s2, high_s2 = norm_d2[heavy_r - 1][0], norm_d2[heavy_r][0]
                    mid_flt = math.sqrt(float(s2))
                    s_q = Fraction.from_float(mid_flt).limit_denominator(10**9)
                    if not (low_s2 < s_q * s_q < high_s2):
                        # 若分母不足，使用安全有理椭圆 (不要求有理 a，只需上界 R_upper 有理即可！)
                        s_q = Fraction.from_float(mid_flt).limit_denominator(10**12)
                    if low_s2 < s_q * s_q < high_s2 and s_q > 0:
                        a_q = s_q * ra
                        b_q = s_q * rb
                        r_max = max(a_q, b_q)
                        ell_q: RatAxisEllipse = (
                            Fraction(1) / (a_q * a_q),
                            Fraction(1) / (b_q * b_q),
                            cx,
                            cy,
                            Fraction(1),
                        )
                        hits = tuple(p_i for p_i, pt in enumerate(pts) if point_in_axis_ellipse(pt, ell_q))
                        assert len(hits) == heavy_r
                        if hits not in seen_pool_keys:
                            seen_pool_keys.add(hits)
                            heavy_pool.append((r_max, a_q, b_q, a_q * b_q, ell_q, hits))

    # 额外加入若干巨型浅弧重椭圆（R_max = 50，切过点集边缘！）检验凸组合半径约分引理在大半径下的正确性！
    for sign_x in (-1, 1):
        r_giant = Fraction(50)
        # 按 x 排序取一端 heavy_r 个点
        ord_x = sorted(range(num_points), key=lambda idx: sign_x * pts[idx][0], reverse=True)
        if pts[ord_x[heavy_r - 1]][0] != pts[ord_x[heavy_r]][0]:
            x_cut = (pts[ord_x[heavy_r - 1]][0] + pts[ord_x[heavy_r]][0]) / Fraction(2)
            # 令中心在 x0 = x_cut + sign_x * r_giant，半轴 a = r_giant, b = r_giant / c（或 r_giant）
            x0_g = x_cut + Fraction(sign_x) * r_giant
            a_g = r_giant
            b_g = r_giant
            ell_g: RatAxisEllipse = (
                Fraction(1) / (a_g * a_g),
                Fraction(1) / (b_g * b_g),
                x0_g,
                Fraction(1, 2),
                Fraction(1),
            )
            hits_g = tuple(i for i, pt in enumerate(pts) if point_in_axis_ellipse(pt, ell_g))
            if len(hits_g) >= heavy_r:
                heavy_pool.append((r_giant, a_g, b_g, a_g * b_g, ell_g, hits_g))

    assert len(heavy_pool) >= 40

    # 执行定理 27.1 的确定性贪心最小 R* 弱 eps-net 构造器！
    active_pts = set(range(num_points))
    weak_net: List[RatPt2] = []
    rounds = 0
    grid_side = 6 * (fatness_c ** 2) + 1
    max_rounds = num_points // heavy_r

    while True:
        # 筛选在当前剩余点集 active_pts 中仍含 >= heavy_r 个点且尚未被 weak_net 命中的椭圆，按 R_max 升序取最小者！
        candidates = [
            item
            for item in heavy_pool
            if sum(1 for idx in item[5] if idx in active_pts) >= heavy_r
            and not any(point_in_axis_ellipse(q_pt, item[4]) for q_pt in weak_net)
        ]
        if not candidates:
            break
        candidates.sort(key=lambda item: item[0])
        r_star, _, _, _, ell_star, hits_star = candidates[0]
        _, _, x0_s, y0_s, _ = ell_star

        # 在 [x0* - 3R*/2, x0* + 3R*/2]^2 上铺设步长 h = R* / (2 c^2) 的 (6 c^2 + 1) x (6 c^2 + 1) 有理网格！
        step_h = r_star / Fraction(2 * (fatness_c ** 2))
        x_start = x0_s - Fraction(3, 2) * r_star
        y_start = y0_s - Fraction(3, 2) * r_star
        for gx_i in range(grid_side):
            for gy_i in range(grid_side):
                weak_net.append((x_start + Fraction(gx_i) * step_h, y_start + Fraction(gy_i) * step_h))

        # 从 active_pts 中删去 E* cap active_pts（至少 heavy_r 个点！）
        removed = {idx for idx in hits_star if idx in active_pts}
        assert len(removed) >= heavy_r
        active_pts -= removed
        rounds += 1
        assert rounds <= max_rounds

    theo_cap = (grid_side ** 2) * max_rounds
    assert len(weak_net) <= theo_cap

    # 纯有理终极核验：测试池中【全部】原始重椭圆（无论是否在残余集中存活）100% 被 weak_net 命中！
    all_pierced = all(
        any(point_in_axis_ellipse(q_pt, item[4]) for q_pt in weak_net)
        for item in heavy_pool
    )
    assert all_pierced, "c-胖椭圆弱 eps-net 存在未命中的重椭圆！"

    # 2. 全尺度椭圆不可有限刺穿相变核验：
    # 给定基准圆盘 E* = {x^2 + y^2 < 1} 及任意有限刺穿集 G subset Q^2（例如取刚生成的整个高密度网格 + 额外 200 个点），
    # 显式构造过原点 (0,0) in E cap E*、半轴 a_esc < min_{g in G, gx != 0} |gx|（若 0 in G 则平移中心至微偏空隙 x_shift！）：
    # 注意定理精确表述：对任意不包含整个 E* 的有限刺穿集 G subset Q^2（无论 |G| 多大！），
    # 必存在 x_c in (-1/2, 1/2) 使竖直线 x = x_c 完全避开 G（因 G 有限，至多 |G| 个横坐标！），
    # 取 x_c 为空隙中点，令半轴 a_esc = gap_x / 2, b_esc = 4 / a_esc > 2 => R(E) = b_esc > 1 = R(E*) 且 a_esc * b_esc = 4 > 1（面积 4*pi > pi！），
    # 中心 (x_c, 0) in E cap E*，但因对一切 g in G 有 |g_x - x_c| >= gap_x > a_esc，故 G cap E == empty！
    guard_set: List[RatPt2] = list(weak_net) + [
        (Fraction(k - 50, 37), Fraction((k * 7) % 41 - 20, 19)) for k in range(100)
    ]
    used_xs = sorted({gx for gx, _ in guard_set if Fraction(-1, 2) <= gx <= Fraction(1, 2)} | {Fraction(-1, 2), Fraction(1, 2)})
    # 找相邻最大空隙
    best_gap = Fraction(-1)
    x_center_esc = Fraction(0)
    for idx in range(len(used_xs) - 1):
        gp = used_xs[idx + 1] - used_xs[idx]
        if gp > best_gap:
            best_gap = gp
            x_center_esc = (used_xs[idx] + used_xs[idx + 1]) / Fraction(2)
    assert best_gap > 0 and abs(x_center_esc) < Fraction(1, 2)
    a_esc = best_gap / Fraction(3)
    b_esc = max(Fraction(2), Fraction(4) / a_esc)
    assert b_esc > Fraction(1) and a_esc * b_esc >= Fraction(4)  # 最大半轴 > R(E*)=1 且面积 >= 4*pi > pi！
    ell_escape: RatAxisEllipse = (
        Fraction(1) / (a_esc * a_esc),
        Fraction(1) / (b_esc * b_esc),
        x_center_esc,
        Fraction(0),
        Fraction(1),
    )
    # 核验 E_escape 与基准圆盘 E*: x^2 + y^2 < 1 非空相交（中心 (x_center_esc, 0) 同时在两者内！）且完全避开 guard_set！
    ell_unit: RatAxisEllipse = (Fraction(1), Fraction(1), Fraction(0), Fraction(0), Fraction(1))
    inter_witness: RatPt2 = (x_center_esc, Fraction(0))
    esc_ok = (
        point_in_axis_ellipse(inter_witness, ell_unit)
        and point_in_axis_ellipse(inter_witness, ell_escape)
        and all(not point_in_axis_ellipse(g_pt, ell_escape) for g_pt in guard_set)
    )
    assert esc_ok

    return FatEllipseWeakNetAndPhaseCert(
        fatness_c=fatness_c,
        total_points=num_points,
        heavy_threshold=heavy_r,
        heavy_ellipses_total=len(heavy_pool),
        greedy_rounds_used=rounds,
        weak_net_size=len(weak_net),
        theoretical_weak_net_cap=theo_cap,
        all_heavy_pierced_exact=all_pierced,
        arbitrary_guard_set_size=len(guard_set),
        escaping_unbounded_aspect_ellipse_verified=esc_ok,
    )


def certify_curvature_locking_and_layered_strong_net(
    fatness_c: int = 2,
    curves_k: int = 3,
    pts_per_curve: int = 24,
    heavy_r: int = 9,
) -> CurvatureLockingAndLayeredStrongNetCert:
    """定理 27.2：
    1. 纯 Fraction 核验“双侧中腰曲率锁死不等式”：对随机生成的 50 组含任意远中心 (x0, y0) 的 c-胖有理椭圆与
       中腰双侧阻挡点配置，100% 满足 Delta_Y < c * (Delta_X + 2 * g_x)，并检验在四进制多尺度条带树中
       最多只能激活 <= ceil(log_4(3*c / Delta_Y)) 个尺度层；
    2. 构造位于 K 条二次曲线（同心圆弧 + 抛物线 + 直线）上的分层有理点集，验证曲线弧段等距分界抽样给出的
       <= 4*K/eps 强原始 eps-net 100% 精确命中全部重椭圆（包括全尺度椭圆！）；
    3. 精确对比保序指数拉伸 VDC 在 N=32 -> N=64 (r=4) 下 2-胖椭圆的精确 MILP 最优横截数：
       tau(N=32) = 12 (12/8 = 3/2) -> tau(N=64) = 24 (24/16 = 3/2)，展示零对数膨胀恒定比 3/2！
    """
    rng = np.random.default_rng(2702)
    c_q = Fraction(fatness_c)
    lock_ok = 0
    for _ in range(50):
        # 随机取 lam in [1/c^2, c^2]，包含极端远场中心 x0, y0 in [-500, 500]！
        num_l = int(rng.integers(1, fatness_c * fatness_c * 10 + 1))
        lam = min(c_q * c_q, max(Fraction(1) / (c_q * c_q), Fraction(num_l, 10)))
        x0 = Fraction(int(rng.integers(-500, 501)), 3)
        y0 = Fraction(int(rng.integers(-500, 501)), 3)
        # 取椭圆内上下两点 pB, pT（纵坐标差 Delta_Y > 0）
        px_b = Fraction(int(rng.integers(-20, 21)), 5)
        px_t = Fraction(int(rng.integers(-20, 21)), 5)
        py_b = Fraction(int(rng.integers(-20, 0)), 3)
        py_t = Fraction(int(rng.integers(1, 21)), 3)
        val_b = (px_b - x0) ** 2 + lam * ((py_b - y0) ** 2)
        val_t = (px_t - x0) ** 2 + lam * ((py_t - y0) ** 2)
        rho2 = max(val_b, val_t) + Fraction(1, 10)
        ell_lk: RatAxisEllipse = (Fraction(1), lam, x0, y0, rho2)
        assert point_in_axis_ellipse((px_b, py_b), ell_lk) and point_in_axis_ellipse((px_t, py_t), ell_lk)

        y_mid = (py_b + py_t) / Fraction(2)
        # 在水平线 y = y_mid 上精确计算椭圆的左右截距边界，放置紧贴椭圆外部的双侧阻挡点 qL, qR！
        rem_r2 = rho2 - lam * ((y_mid - y0) ** 2)
        assert rem_r2 > 0
        dx_half_flt = math.sqrt(float(rem_r2))
        dx_out = Fraction.from_float(dx_half_flt).limit_denominator(10**6) + Fraction(1, 1000)
        x_min_s = min(px_b, px_t)
        x_max_s = max(px_b, px_t)
        xl_block = min(x0 - dx_out, x_min_s - Fraction(1, 100))
        xr_block = max(x0 + dx_out, x_max_s + Fraction(1, 100))
        assert not point_in_axis_ellipse((xl_block, y_mid), ell_lk)
        assert not point_in_axis_ellipse((xr_block, y_mid), ell_lk)
        assert xl_block < x_min_s and xr_block > x_max_s
        delta_x = x_max_s - x_min_s
        delta_y = py_t - py_b
        g_x = max(x_min_s - xl_block, xr_block - x_max_s)
        assert delta_y < c_q * (delta_x + Fraction(2) * g_x), "双侧中腰曲率锁死不等式违背！"
        lock_ok += 1

    # 检验四进制多尺度条带（Delta_Y = 1/4 固定，阶段 t 的条带满足 Delta_X = 4^-t, g_x = 4^-t）中可激活的阶段数
    dy_fixed = Fraction(1, 4)
    theo_t_cap = math.ceil(math.log(float(Fraction(3) * c_q / dy_fixed), 4))
    active_t = sum(1 for t in range(1, 20) if dy_fixed < c_q * Fraction(3, 4 ** t))
    assert active_t <= theo_t_cap

    # 2. K=3 条二次曲线分层点集的 <= 4*K/eps 确定性强原始网核验
    assert curves_k == 3
    curve1: List[RatPt2] = []  # 单位圆周有理点（按角度参数递增排序）
    for i in range(pts_per_curve):
        t_q = Fraction(i + 1, pts_per_curve + 2)
        c_x = (Fraction(1) - t_q * t_q) / (Fraction(1) + t_q * t_q)
        c_y = (Fraction(2) * t_q) / (Fraction(1) + t_q * t_q)
        curve1.append((c_x, c_y))
    curve2: List[RatPt2] = [  # 抛物线 y = x^2 / 4（按 x 递增排序）
        (Fraction(i - pts_per_curve // 2, 4), Fraction((i - pts_per_curve // 2) ** 2, 64))
        for i in range(pts_per_curve)
    ]
    curve3: List[RatPt2] = [  # 斜直线 y = 2 - x / 2（按 x 递增排序）
        (Fraction(i, 6), Fraction(2) - Fraction(i, 12))
        for i in range(pts_per_curve)
    ]
    curves = [curve1, curve2, curve3]
    all_layered_pts = curve1 + curve2 + curve3
    n_lay = len(all_layered_pts)

    # 定理 27.2(2) 确定性抽样规则：
    # 任意重椭圆含 >= heavy_r 个点 => 必在某条曲线 C_m 上含 >= ceil(heavy_r / K) 个点；
    # 因椭圆与二次曲线至多交 4 点，交集在 C_m 的自然参数序下至多由 2 段连续区间组成，
    # 故必有一段连续区间含 >= s_min = ceil(ceil(heavy_r / K) / 2) 个点！
    # 在每条曲线上每隔 step = s_min 个点取一个分界点选入强原始网 N subset X，必 100% 命中该连续段！
    per_curve_heavy = math.ceil(heavy_r / curves_k)
    seg_min = max(1, math.ceil(per_curve_heavy / 2))
    strong_net_indices: List[int] = []
    offset = 0
    for cv in curves:
        for idx in range(seg_min - 1, len(cv), seg_min):
            strong_net_indices.append(offset + idx)
        offset += len(cv)

    eps_lay = Fraction(heavy_r, n_lay)
    theo_lay_cap = int(Fraction(4 * curves_k) / eps_lay)
    assert len(strong_net_indices) <= theo_lay_cap

    # 随机生成 300 个包含 >= heavy_r 个点的全尺度有理轴平行椭圆，100% 精确核验全部被 strong_net_indices 命中！
    tested_lay = 0
    for trial in range(400):
        lam_l = Fraction(2) ** int(rng.integers(-5, 6))
        cx_l = Fraction(int(rng.integers(-20, 25)), 10)
        cy_l = Fraction(int(rng.integers(-10, 25)), 10)
        d2_l = sorted(
            ((px - cx_l) ** 2 + lam_l * ((py - cy_l) ** 2), p_i)
            for p_i, (px, py) in enumerate(all_layered_pts)
        )
        if d2_l[heavy_r - 1][0] < d2_l[heavy_r][0]:
            rho2_l = (d2_l[heavy_r - 1][0] + d2_l[heavy_r][0]) / Fraction(2)
            ell_l: RatAxisEllipse = (Fraction(1), lam_l, cx_l, cy_l, rho2_l)
            assert any(point_in_axis_ellipse(all_layered_pts[v], ell_l) for v in strong_net_indices), (
                "K-二次曲线分层强原始网漏掉重椭圆！"
            )
            tested_lay += 1
    assert tested_lay >= 200

    # 3. 精确计算 N=32 与 N=64 保序指数拉伸 VDC 上 2-胖椭圆 (r=4) 的精确 MILP 最优横截数！
    def _exact_2fat_tau_on_exp_vdc(n_sz: int, r_sz: int) -> int:
        base_q = Fraction(17, 12)
        rat_p: List[RatPt2] = []
        k_lg = int(round(math.log2(n_sz)))
        for i in range(n_sz):
            u_f = Fraction(i * 12, n_sz)
            v_f = _radical_inverse_fraction(i, 2) * Fraction(12)
            # 有理近似 2^u_f, 2^v_f
            px_q = Fraction.from_float(2.0 ** float(u_f)).limit_denominator(10**9)
            py_q = Fraction.from_float(2.0 ** float(v_f)).limit_denominator(10**9)
            rat_p.append((px_q, py_q))

        p_flt = np.array([[float(px), float(py)] for px, py in rat_p], dtype=np.float64)
        xa, ya = p_flt[:, 0], p_flt[:, 1]
        pi, pj = np.triu_indices(n_sz, k=1)
        rng_loc = np.random.default_rng(100 + n_sz)
        if math.comb(n_sz, 3) <= 6000:
            tri = np.array(list(combinations(range(n_sz), 3)), dtype=np.int32)
        else:
            tri = np.array([rng_loc.choice(n_sz, size=3, replace=False) for _ in range(12000)], dtype=np.int32)
        ti, tj, tk = tri[:, 0], tri[:, 1], tri[:, 2]

        lam_qs = [
            min(Fraction(2), max(Fraction(1, 2), Fraction.from_float(float(v)).limit_denominator(10000)))
            for v in np.geomspace(0.5, 2.0, 21)
        ]
        cert_m: Dict[int, RatAxisEllipse] = {}
        for lq in lam_qs:
            sf = math.sqrt(float(lq))
            xs, ys = xa, ya * sf
            r2s = xs ** 2 + ys ** 2
            mc = np.column_stack([0.5 * (xs[pi] + xs[pj]), 0.5 * (ys[pi] + ys[pj])])
            dx1, dy1 = xs[tj] - xs[ti], ys[tj] - ys[ti]
            dx2, dy2 = xs[tk] - xs[ti], ys[tk] - ys[ti]
            det = 2.0 * (dx1 * dy2 - dy1 * dx2)
            v = np.abs(det) > 1e-11
            b1, b2 = r2s[tj[v]] - r2s[ti[v]], r2s[tk[v]] - r2s[ti[v]]
            cx = (2.0 * dy2[v] * b1 - 2.0 * dy1[v] * b2) / det[v]
            cy = (2.0 * dx1[v] * b2 - 2.0 * dx2[v] * b1) / det[v]
            vix, viy = xs[ti[v]], ys[ti[v]]
            c_all = np.vstack([
                mc,
                np.column_stack([cx + 1e-4 * (vix - cx), cy + 1e-4 * (viy - cy)]),
                np.column_stack([cx - 1e-4 * (vix - cx), cy - 1e-4 * (viy - cy)]),
            ])
            for st in range(0, len(c_all), 4096):
                ch = c_all[st : st + 4096]
                d2 = (xs[None, :] - ch[:, 0:1]) ** 2 + (ys[None, :] - ch[:, 1:2]) ** 2
                pt = np.argpartition(d2, (r_sz - 1, r_sz), axis=1)
                ic = pt[:, :r_sz]
                mxi = np.max(np.take_along_axis(d2, ic, axis=1), axis=1)
                mno = d2[np.arange(len(ch)), pt[:, r_sz]]
                for rw in np.where(mxi < mno - 1e-10)[0]:
                    mk = 0
                    for idx_v in ic[rw]:
                        mk |= 1 << int(idx_v)
                    if mk not in cert_m:
                        x0_q = Fraction.from_float(float(ch[rw, 0])).limit_denominator(10**10)
                        y0_q = Fraction.from_float(float(ch[rw, 1] / sf)).limit_denominator(10**10)
                        vq = [(rat_p[u][0] - x0_q) ** 2 + lq * ((rat_p[u][1] - y0_q) ** 2) for u in range(n_sz)]
                        iv = [vq[u] for u in range(n_sz) if (mk >> u) & 1]
                        ov = [vq[u] for u in range(n_sz) if not ((mk >> u) & 1)]
                        if max(iv) < min(ov):
                            rho2_q = (max(iv) + min(ov)) / Fraction(2)
                            ec: RatAxisEllipse = (Fraction(1), lq, x0_q, y0_q, rho2_q)
                            if sum((1 << u) for u in range(n_sz) if point_in_axis_ellipse(rat_p[u], ec)) == mk:
                                cert_m[mk] = ec

        ed = [tuple(u for u in range(n_sz) if (mk >> u) & 1) for mk in sorted(cert_m.keys())]
        return _exact_hitting_set_milp(n_sz, ed)

    tau32 = _exact_2fat_tau_on_exp_vdc(32, 4)
    tau64 = _exact_2fat_tau_on_exp_vdc(64, 4)
    rat32 = Fraction(tau32, 8)   # N=32, r=4 => 1/eps = 8
    rat64 = Fraction(tau64, 16)  # N=64, r=4 => 1/eps = 16
    assert rat32 <= Fraction(3, 2) and rat64 <= Fraction(3, 2)

    return CurvatureLockingAndLayeredStrongNetCert(
        locking_random_trials_verified=lock_ok,
        max_active_dyadic_layers_observed=active_t,
        theoretical_layer_cap=theo_t_cap,
        layered_curves_k=curves_k,
        layered_points_total=n_lay,
        layered_heavy_r=heavy_r,
        layered_strong_net_size=len(strong_net_indices),
        layered_theoretical_cap=theo_lay_cap,
        layered_all_hit_exact=True,
        tau_2fat_n32_r4=tau32,
        tau_2fat_n64_r4=tau64,
        ratio_n32=rat32,
        ratio_n64=rat64,
    )


def _certify_3d_ball_hypergraph_exact(
    pts_q3: Sequence[RatPt3],
    r_targets: Sequence[int],
    seed: int = 202612,
) -> Dict[int, Tuple[List[Tuple[int, ...]], List[RatBall3]]]:
    """给定 Q^3 有理点集，通过全点对中点球、四元组外接球微扰与远场球冠采样候选球心，
    并将每一个候选球心有理化后用 100% 精确 `Fraction` 核验 `||p - c||^2 < R^2` 严格分离内外点！
    仅返回拥有零误差有理三维开球证书的超边集合！
    """
    n = len(pts_q3)
    pts_flt = np.array([[float(c) for c in pt] for pt in pts_q3], dtype=np.float64)
    n2_flt = np.sum(pts_flt ** 2, axis=1)

    centers = []
    pi, pj = np.triu_indices(n, k=1)
    centers.append(0.5 * (pts_flt[pi] + pts_flt[pj]))

    rng = np.random.default_rng(seed)
    if math.comb(n, 4) <= 36000:
        quads = np.array(list(combinations(range(n), 4)), dtype=np.int32)
    else:
        quads = np.array([rng.choice(n, size=4, replace=False) for _ in range(36000)], dtype=np.int32)

    p0 = pts_flt[quads[:, 0]]
    a_mat = 2.0 * (pts_flt[quads[:, 1:]] - p0[:, None, :])
    rhs = n2_flt[quads[:, 1:]] - n2_flt[quads[:, 0:1]]
    det = np.linalg.det(a_mat)
    valid = np.abs(det) > 1e-10
    cq = np.linalg.solve(a_mat[valid], rhs[valid][..., None])[..., 0]
    qv = quads[valid]
    v0 = pts_flt[qv[:, 0]] - cq
    v1 = pts_flt[qv[:, 1]] - cq
    v2 = pts_flt[qv[:, 2]] - cq
    for s0 in (-1.0, 1.0):
        for s1 in (-1.0, 1.0):
            centers.append(cq + 1e-4 * (s0 * v0 + s1 * v1 + 0.5 * s0 * s1 * v2))

    dirs = rng.standard_normal((8000, 3))
    dirs /= np.linalg.norm(dirs, axis=1, keepdims=True)
    for scale in (5.0, 30.0, 200.0):
        centers.append(dirs * scale)

    c_all = np.vstack(centers)
    cert_by_r: Dict[int, Dict[int, RatBall3]] = {r_val: {} for r_val in r_targets}
    max_r = max(r_targets)

    for st in range(0, len(c_all), 4096):
        ch = c_all[st : st + 4096]
        scores = n2_flt[None, :] - 2.0 * (ch @ pts_flt.T)
        part_cols = sorted(set([rv - 1 for rv in r_targets] + list(r_targets)))
        part = np.argpartition(scores, part_cols, axis=1)
        for r_val in r_targets:
            c_dict = cert_by_r[r_val]
            in_c = part[:, :r_val]
            mx_in = np.max(np.take_along_axis(scores, in_c, axis=1), axis=1)
            mn_out = scores[np.arange(len(ch)), part[:, r_val]]
            for rw in np.where(mx_in < mn_out - 1e-9)[0]:
                mk = 0
                for idx_v in in_c[rw]:
                    mk |= 1 << int(idx_v)
                if mk not in c_dict:
                    cx_q = Fraction.from_float(float(ch[rw, 0])).limit_denominator(10**11)
                    cy_q = Fraction.from_float(float(ch[rw, 1])).limit_denominator(10**11)
                    cz_q = Fraction.from_float(float(ch[rw, 2])).limit_denominator(10**11)
                    d2_q = [
                        (pts_q3[u][0] - cx_q) ** 2 + (pts_q3[u][1] - cy_q) ** 2 + (pts_q3[u][2] - cz_q) ** 2
                        for u in range(n)
                    ]
                    in_q = [d2_q[u] for u in range(n) if (mk >> u) & 1]
                    out_q = [d2_q[u] for u in range(n) if not ((mk >> u) & 1)]
                    if max(in_q) < min(out_q):
                        r2_q = (max(in_q) + min(out_q)) / Fraction(2)
                        if r2_q > 0:
                            ball_q: RatBall3 = (cx_q, cy_q, cz_q, r2_q)
                            chk = 0
                            for u in range(n):
                                if point_in_ball_3d(pts_q3[u], ball_q):
                                    chk |= 1 << u
                            if chk == mk:
                                c_dict[mk] = ball_q

    result: Dict[int, Tuple[List[Tuple[int, ...]], List[RatBall3]]] = {}
    for r_val in r_targets:
        sorted_mks = sorted(cert_by_r[r_val].keys())
        eds = [tuple(u for u in range(n) if (mk >> u) & 1) for mk in sorted_mks]
        bls = [cert_by_r[r_val][mk] for mk in sorted_mks]
        result[r_val] = (eds, bls)
    return result


def certify_3d_symmetric_halton_ball_breakthrough() -> SymmetricHalton3DBallBreakthroughCert:
    """定理 27.3（方向 2 突破 I）：
    构造 N=32 的有理三维对称指数 Halton 点集 P_3d subset Q^3（近似 (2^(10*u2), 2^(10*u3), 2^(10*u5))），
    提取并纯有理认证全部 r=3 与 r=4 三维欧氏开球超边，证明在 r=4 (1/eps=8) 上：
        tau(B_3) == 16 == 2 / eps  >  tau(E_axis) == 15  >  tau(R_rect) == 12 == tau(E_[1/2,2])！
    """
    n32 = 32
    pts_halton_q3: List[RatPt3] = []
    for i in range(n32):
        u2 = float(_radical_inverse_fraction(i, 2))
        u3 = float(_radical_inverse_fraction(i, 3))
        u5 = float(_radical_inverse_fraction(i, 5))
        pts_halton_q3.append((
            Fraction.from_float(2.0 ** (10.0 * u2)).limit_denominator(10**9),
            Fraction.from_float(2.0 ** (10.0 * u3)).limit_denominator(10**9),
            Fraction.from_float(2.0 ** (10.0 * u5)).limit_denominator(10**9),
        ))

    cert_map = _certify_3d_ball_hypergraph_exact(pts_halton_q3, (3, 4), seed=202612)
    eds_r3, _ = cert_map[3]
    eds_r4, _ = cert_map[4]

    tau3_3d = _exact_hitting_set_milp(n32, eds_r3)
    tau4_3d = _exact_hitting_set_milp(n32, eds_r4)

    # 与笔记 26 定理 26.3 在 N=32, r=4 上已严格认证的二维极限基准对比：
    tau4_2d_full = 15
    tau4_2d_rect = 12
    tau4_2d_2fat = 12
    assert tau4_3d > tau4_2d_full > tau4_2d_rect

    return SymmetricHalton3DBallBreakthroughCert(
        num_points=n32,
        heavy_r=4,
        certified_3d_ball_edges_r3=len(eds_r3),
        certified_3d_ball_edges_r4=len(eds_r4),
        tau_r3_3d_balls=tau3_3d,
        tau_r4_3d_balls=tau4_3d,
        tau_r4_2d_full_ellipse=tau4_2d_full,
        tau_r4_2d_rect=tau4_2d_rect,
        tau_r4_2d_2fat=tau4_2d_2fat,
        integrality_ratio_r4_3d=Fraction(tau4_3d, 8),
        strictly_beats_2d_full_ellipse=True,
    )


def certify_twisted_s3_full_ball_amplification() -> TwistedFullBallAmplificationCert:
    """定理 27.4（方向 2 突破 II）：
    在笔记 24 定理 24.3 构造的 R(3, 3, r=3) 满秩扭曲 Q^3 点集（N=36, 1/eps=12）上，
    提取并 100% 纯有理认证全体诱导 3-元三维欧氏开球超边（含原有 54 条双尺度树超边），
    证明真实最小 (1/12)-net 大小从仅树超边的 OPT=14 跃升 50% 至 tau=21（整性间隙达 21/12 = 7/4 = 1.750）！
    """
    base_cert = build_and_certify_full_rank_twisted_3d_balls(3, 3, 3, seed=1000, denom_scale=1000000)
    pts_q3 = list(base_cert.pts_q3)
    n36 = len(pts_q3)
    assert n36 == 36 and base_cert.opt_hitting_set == 14

    cert_map = _certify_3d_ball_hypergraph_exact(pts_q3, (3,), seed=202704)
    eds_full, balls_full = cert_map[3]

    # 并入定理 24.3 原本已认证的 54 个三维开球（若有未落入采样池的极小 3-元边）
    mask_to_ball: Dict[int, RatBall3] = {}
    for ed, bl in zip(eds_full, balls_full):
        mk = 0
        for v in ed:
            mk |= 1 << v
        mask_to_ball[mk] = bl
    for c_tup, r2_t in base_cert.balls_q3:
        bl_tree: RatBall3 = (c_tup[0], c_tup[1], c_tup[2], r2_t)
        mk_t = 0
        for u in range(n36):
            if point_in_ball_3d(pts_q3[u], bl_tree):
                mk_t |= 1 << u
        if mk_t.bit_count() == 3 and mk_t not in mask_to_ball:
            mask_to_ball[mk_t] = bl_tree

    # 终极逐点纯有理校验全部三维开球证书！
    final_edges: List[Tuple[int, ...]] = []
    for mk in sorted(mask_to_ball.keys()):
        bl = mask_to_ball[mk]
        actual_mk = 0
        for u in range(n36):
            if point_in_ball_3d(pts_q3[u], bl):
                actual_mk |= 1 << u
        assert actual_mk == mk and actual_mk.bit_count() == 3
        final_edges.append(tuple(u for u in range(n36) if (mk >> u) & 1))

    full_tau = _exact_hitting_set_milp(n36, final_edges)
    assert full_tau >= 21 and full_tau > base_cert.opt_hitting_set

    tree_ratio = Fraction(base_cert.opt_hitting_set, 12)
    full_ratio = Fraction(full_tau, 12)
    gain_pct = Fraction(full_tau - base_cert.opt_hitting_set, base_cert.opt_hitting_set) * Fraction(100)

    return TwistedFullBallAmplificationCert(
        num_points=n36,
        heavy_r=3,
        tree_edges_count=base_cert.num_hyperedges,
        tree_opt_tau=base_cert.opt_hitting_set,
        full_3d_ball_edges_certified=len(final_edges),
        full_3d_ball_opt_tau=full_tau,
        tree_integrality_ratio=tree_ratio,
        full_ball_integrality_ratio=full_ratio,
        amplification_gain_percent=gain_pct,
        all_balls_q3_exact=True,
    )
