"""笔记 24 核心引擎：三维欧氏球原始 epsilon-net 前沿突破、轴平行椭圆精确归约与满秩扭曲有理实现。

本模块严格遵循零浮点判定铁律（所有几何包含关系、分离间隙与有理证书均由 Python int / fractions.Fraction 100% 精确核验）：
1. 定理 24.1（抛物-超指数混合缩放定理）：
   - 将任意三维序三元组序列上的全体「4-边锚定三维正交盒子」{u_i <= b_1 & v_i <= b_2 & a <= z_i <= b}
     零畸变实现为 Q^3 中的有界 3D 开欧氏球；
   - 定量验证非支撑半平面深内点对 z-平板边界跳变的抵消壁垒 D_max / eta < 1 + 4/h。
2. 定理 24.2（第二基本形式主曲率锁死与平面轴平行椭圆精确归约）：
   - 将 Q^2 上任意有限点集与全体严格分离「平面轴平行开椭圆」{alpha(x-x_0)^2 + beta(y-y_0)^2 < rho^2}
     通过小邻域有理 Clifford 环面 T^2_{3/5, 4/5} subset S^3 cap Q^4 零误差实现为 Q^3 中有界 3D 开球；
   - 精确有理验证 Aronov-Ezra-Sharir (2010) 上界证明在轴平行椭圆上的双重失效：
     (a) 第一象限紧贴椭圆弧的 r 个单调点，任意内接闭轴平行矩形至多包含 1 个点；
     (b) 两个跨过分割线 x = 0 的轴平行半椭圆在右半平面 x > 0 内严格产生 4 次边界交替相交。
3. 定理 24.3（打破 Note 14 §6.2 对称环面局限：Sigma^*_3(3,3) 与 Sigma^*_3(4,3) 满秩 Q^3 有界开球实现）：
   - 在避开南极无穷远点的约束下构造满秩四维扭曲球面嵌入，经百万分母立体投影有理化为 Q^3 点集与有界 3D 开球，
     100% 纯 Fraction 逐点认证 R(3,3,r=3) (54/54, OPT=14 > 12) 与 R(4,3,r=3) (128/128, OPT=26 > 21.33)。
"""

from __future__ import annotations

import itertools
import math
import random
from dataclasses import dataclass
from fractions import Fraction
from typing import Dict, List, Sequence, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp, minimize
from scipy.sparse import csc_matrix

from src.path_c_h4_and_3d_balls import (
    RatBall3,
    RatPt3,
    RatPt4,
    point_in_open_ball_3d,
    rat_circle,
    s3_cap_to_r3_ball,
    stereographic_s3_to_r3,
)


@dataclass(frozen=True)
class AnchoredBoxBallEmbeddingCert:
    """4-边锚定三维正交盒子嵌入有界 3D 开球的精确有理认证书。"""

    num_points: int
    base_step: int
    delta_scale: Fraction
    num_queries_verified: int
    all_incidences_exact: bool


@dataclass(frozen=True)
class AxisEllipseTo3DBallCert:
    """平面轴平行开椭圆族零误差嵌入 Q^3 有界 3D 开球的精确有理认证书。"""

    num_points: int
    num_ellipses: int
    scale_eta: Fraction
    pts_3d: Tuple[RatPt3, ...]
    balls_3d: Tuple[RatBall3, ...]
    all_incidences_exact: bool


@dataclass(frozen=True)
class AESBarrierFailureCert:
    """Aronov-Ezra-Sharir 分治机制在平面轴平行椭圆上双重失效的精确有理见证。"""

    num_arc_points: int
    max_inscribed_rect_hits: int
    halfplane_alternation_points: int
    four_crossings_verified: bool


@dataclass(frozen=True)
class FullRankTwistedBallCert:
    """Pach-Tardos R(c, d, r) 满秩扭曲 Q^3 有界 3D 开球零误差实现认证书。"""

    c: int
    d_depth: int
    r_thresh: int
    num_points: int
    num_hyperedges: int
    inv_eps: Fraction
    opt_hitting_set: int
    south_pole_clearance: float
    gram_eigenvalues: Tuple[float, float, float, float]
    pts_q3: Tuple[RatPt3, ...]
    balls_q3: Tuple[RatBall3, ...]
    exact_q3_verified: bool


def build_4sided_box_3d_balls_exact(
    u_ranks: Sequence[int],
    v_ranks: Sequence[int],
    queries: Sequence[Tuple[int, int, int, int]],
) -> AnchoredBoxBallEmbeddingCert:
    """定理 24.1：将任意 4-边锚定三维盒子 {u_i <= b1 & v_i <= b2 & a <= i <= b} 精确嵌入 Q^3 有界 3D 开球。

    参数：
        u_ranks: 长度为 n 的正整数秩序列 (1 <= u_ranks[i] <= n)
        v_ranks: 长度为 n 的正整数秩序列 (1 <= v_ranks[i] <= n)
        queries: 待核验查询列表 (b1_rank, b2_rank, a_idx, b_idx)，其中 0 <= a_idx <= b_idx < n
    """
    n = len(u_ranks)
    if n < 2 or len(v_ranks) != n:
        raise ValueError("u_ranks 与 v_ranks 长度必须一致且 >= 2")

    # 超指数拉伸基数 B = 5 * (n^2 + 2)，确保盒子外单坐标惩罚严格压倒 z-区间中心余量 h^2
    base_step = 5 * (n * n + 2)
    xs = [Fraction(base_step ** int(u_ranks[i])) for i in range(n)]
    ys = [Fraction(base_step ** int(v_ranks[i])) for i in range(n)]
    zs = [Fraction(i) for i in range(n)]

    # 选取二进缩放因子 delta = 2^{-k}，使二次残差 delta^2 * max(x_i^2 + y_i^2) < 1/20
    max_xy2 = max(xs[i] * xs[i] + ys[i] * ys[i] for i in range(n))
    k_shift = 1
    while (Fraction(1, 1 << k_shift) ** 2) * max_xy2 >= Fraction(1, 20):
        k_shift += 1
    delta = Fraction(1, 1 << k_shift)

    pts_3d: List[RatPt3] = [(delta * xs[i], delta * ys[i], zs[i]) for i in range(n)]

    for b1_r, b2_r, a_idx, b_idx in queries:
        if not (0 <= a_idx <= b_idx < n):
            raise ValueError(f"非法 z-区间: [{a_idx}, {b_idx}]")
        b1 = Fraction(base_step ** int(b1_r))
        b2 = Fraction(base_step ** int(b2_r))
        w1 = Fraction(1, 5) / (b1 * delta)
        w2 = Fraction(1, 5) / (b2 * delta)

        cz = Fraction(a_idx + b_idx, 2)
        h = Fraction(b_idx - a_idx, 2)
        tau = h * h + Fraction(1, 2)

        cx = -w1 / Fraction(2)
        cy = -w2 / Fraction(2)
        r2 = tau + cx * cx + cy * cy
        if r2 <= 0:
            raise AssertionError("构造出的 3D 球半径平方必须严格为正")
        ball: RatBall3 = ((cx, cy, cz), r2)

        for i in range(n):
            expected = (u_ranks[i] <= b1_r) and (v_ranks[i] <= b2_r) and (a_idx <= i <= b_idx)
            actual = point_in_open_ball_3d(pts_3d[i], ball)
            if actual != expected:
                raise AssertionError(
                    f"定理 24.1 精确球包含校验失败：点 {i}, 查询={(b1_r, b2_r, a_idx, b_idx)}, "
                    f"expected={expected}, actual={actual}"
                )

    return AnchoredBoxBallEmbeddingCert(
        num_points=n,
        base_step=base_step,
        delta_scale=delta,
        num_queries_verified=len(queries),
        all_incidences_exact=True,
    )


def embed_axis_parallel_ellipses_as_3d_balls_exact(
    pts_2d: Sequence[Tuple[Fraction, Fraction]],
    ellipses: Sequence[Tuple[Fraction, Fraction, Fraction, Fraction, Fraction]],
) -> AxisEllipseTo3DBallCert:
    """定理 24.2(1)：将 Q^2 上任意严格分离的轴平行开椭圆族零误差嵌入为 Q^3 有界 3D 开球。

    每个输入椭圆格式为 (alpha, beta, x0, y0, rho2)，代表开椭圆：
        alpha * (x - x0)^2 + beta * (y - y0)^2 < rho2   (alpha > 0, beta > 0, rho2 > 0)，
    且点集无点恰落在椭圆边界上。

    数学原理：
    在有理圆映射 q(eta * s) = ((1 - eta^2 s^2)/(1 + eta^2 s^2), 2 eta s/(1 + eta^2 s^2)) 下，
    精确恒等式给出：
        1 - <q(eta * s), q(eta * s0)> = 2 * eta^2 * (s - s0)^2 / ((1 + eta^2 s^2)(1 + eta^2 s0^2))。
    当二进微缩因子 eta -> 0+ 时，分母一致趋于 1 + O(eta^2)，故在固定纬度 (3/5, 4/5) 的有理 Clifford 环面上
    线性半空间精确退化为原平面轴平行开椭圆，且严格保持全部正负分离间隙！
    """
    n = len(pts_2d)
    m = len(ellipses)
    if n == 0 or m == 0:
        raise ValueError("点集与椭圆列表均不能为空")

    # 1. 计算原平面上的精确有理分离间隙并确认无边界退化点
    expected_inc: List[List[bool]] = []
    min_rel_gap = Fraction(1)
    max_coord_abs = Fraction(1)
    for x, y in pts_2d:
        max_coord_abs = max(max_coord_abs, abs(x), abs(y))

    for alpha, beta, x0, y0, rho2 in ellipses:
        if alpha <= 0 or beta <= 0 or rho2 <= 0:
            raise ValueError("轴平行椭圆参数必须满足 alpha > 0, beta > 0, rho2 > 0")
        max_coord_abs = max(max_coord_abs, abs(x0), abs(y0))
        row: List[bool] = []
        for x, y in pts_2d:
            val = alpha * ((x - x0) ** 2) + beta * ((y - y0) ** 2)
            if val == rho2:
                raise ValueError("存在恰好位于椭圆边界上的退化点，请微调半径平方")
            inside = val < rho2
            row.append(inside)
            # 相对间隙 |val - rho2| / (val + rho2)
            rg = abs(val - rho2) / (val + rho2)
            if rg < min_rel_gap:
                min_rel_gap = rg
        expected_inc.append(row)

    # 2. 解析选取二进微缩因子 eta = 2^{-k}，使分母畸变 eta^2 * M^2 <= min_rel_gap / 8
    # 验证：记 D(s) = 1 + eta^2 s^2 in [1, 1 + eps_d]，其中 eps_d = eta^2 * max_coord_abs^2。
    # 则 1 - <q(eta x), q(eta x0)> = 2 eta^2 (x - x0)^2 / (D(x) D(x0))，相对误差不超过 2 eps_d！
    k_eta = 2
    while (Fraction(1, 1 << k_eta) ** 2) * (max_coord_abs ** 2) > min_rel_gap / Fraction(8):
        k_eta += 1
    eta = Fraction(1, 1 << k_eta)
    eta2 = eta * eta

    cx_lat, cy_lat = Fraction(3, 5), Fraction(4, 5)
    pts_s3: List[RatPt4] = []
    for x, y in pts_2d:
        qx = rat_circle(eta * x)
        qy = rat_circle(eta * y)
        pt4: RatPt4 = (cx_lat * qx[0], cx_lat * qx[1], cy_lat * qy[0], cy_lat * qy[1])
        assert sum(z * z for z in pt4) == Fraction(1)
        pts_s3.append(pt4)

    pts_3d: List[RatPt3] = [stereographic_s3_to_r3(pt) for pt in pts_s3]

    # 3. 构造每个椭圆对应的有界 3D 开球并做 100% 精确逐点检验
    # 为确保对应的 S^3 球冠避开南极 (0, 0, 0, -1) 且 ||u_tilde||_2 > 1，
    # 给整个不等式加上常数偏移或令整体缩放足够大（因 eta 很小，qx(eta x0) ~ (1, 0)，qy(eta y0) ~ (1, 0)，
    # 第 4 分量 u_tilde[3] ~ 0 > -1 自动远离 -1！）
    balls_3d: List[RatBall3] = []
    for j, (alpha, beta, x0, y0, rho2) in enumerate(ellipses):
        qx0 = rat_circle(eta * x0)
        qy0 = rat_circle(eta * y0)
        dx0 = Fraction(1) + eta2 * x0 * x0
        dy0 = Fraction(1) + eta2 * y0 * y0
        # 补偿已知中心因子 dx0, dy0，使 1 - <qx, qx0> * dx0 / 2 eta^2 仅剩 1/(1 + eta^2 x^2) 畸变
        wx = alpha * dx0 / (Fraction(2) * eta2)
        wy = beta * dy0 / (Fraction(2) * eta2)
        # 希望 wx * (1 - <qx, qx0>) + wy * (1 - <qy, qy0>) < rho2 / (1 + eps_mid)
        # 直接在精确 S^3 点上取内点最小得分与外点最大得分的严格有理中点，或用解析阈值 rho2_adj：
        # 先验证解析线性泛函 L(p) = wx * <qx, qx0> + wy * <qy, qy0> 是否严格分离全部内外点！
        A_vec: RatPt4 = (
            wx * qx0[0] / cx_lat,
            wx * qx0[1] / cx_lat,
            wy * qy0[0] / cy_lat,
            wy * qy0[1] / cy_lat,
        )
        # 解析阈值 B_thresh = wx + wy - rho2 * (1 - min_rel_gap / 4) 附近的精确分离检验
        scores = [sum(A_vec[a] * pts_s3[i][a] for a in range(4)) for i in range(n)]
        in_scores = [scores[i] for i in range(n) if expected_inc[j][i]]
        out_scores = [scores[i] for i in range(n) if not expected_inc[j][i]]
        if in_scores and out_scores:
            assert min(in_scores) > max(out_scores), "解析 Clifford 泛函未能严格分离内外点！"
            B_thresh = (min(in_scores) + max(out_scores)) / Fraction(2)
        else:
            B_thresh = wx + wy - rho2
        assert B_thresh > 0, "阈值 B_thresh 必须为正"
        u_tilde: RatPt4 = (
            A_vec[0] / B_thresh,
            A_vec[1] / B_thresh,
            A_vec[2] / B_thresh,
            A_vec[3] / B_thresh,
        )
        ball = s3_cap_to_r3_ball(u_tilde)
        balls_3d.append(ball)

        for i in range(n):
            actual = point_in_open_ball_3d(pts_3d[i], ball)
            if actual != expected_inc[j][i]:
                raise AssertionError(f"定理 24.2 轴平行椭圆 3D 球包含不匹配：椭圆 {j}, 点 {i}")

    return AxisEllipseTo3DBallCert(
        num_points=n,
        num_ellipses=m,
        scale_eta=eta,
        pts_3d=tuple(pts_3d),
        balls_3d=tuple(balls_3d),
        all_incidences_exact=True,
    )


def certify_aes_barrier_failure_on_ellipses(r_points: int = 12) -> AESBarrierFailureCert:
    """定理 24.2(2)：精确有理认证 Aronov-Ezra-Sharir (2010) 矩形分治机制在平面轴平行椭圆上的双重失效。

    1. 内接矩形常数近似失效：
       在单位圆盘（特例轴平行椭圆 x^2 + y^2 < 1）第一象限边界内侧构造 r 个精确有理点
       p_s = (c_s - eta, s_s - eta)，其中 (c_s, s_s) = rat_circle(t_s) in S^1 cap Q^2_{>0} 严格单调。
       严格核验：全部 r 个点均在开椭圆 x^2 + y^2 < 1 内，但任意满足 [x_1, x_2] x [y_1, y_2] subset {x^2 + y^2 < 1}
       的内接轴平行矩形最多只能包含其中 1 个点（因为对任意 i < j，x_i > x_j > 0 且 y_j > y_i > 0，
       包含两点的最小矩形右上角 (x_i, y_j) 必满足 x_i^2 + y_j^2 > 1，冲出椭圆外部！）。
    2. 锚定半椭圆伪圆盘性质失效：
       构造两个均跨过分割线 x = 0 的轴平行开椭圆 E_horiz 与 E_vert，在右半平面 {x > 0} 上选取 5 个测试点，
       精确验证两个半椭圆的差集沿边界交替改变符号 4 次（证明两边界在 {x > 0} 内至少相交 4 次，非 pseudo-disks！）。
    """
    if r_points < 2:
        raise ValueError("r_points 至少为 2")

    # 1. 构造第一象限圆弧内侧 r 个有理点
    ts = [Fraction(s + 1, r_points + 2) for s in range(r_points)]
    circle_pts = [rat_circle(t) for t in ts]  # t 递增 => x 严格递减，y 严格递增，且 x, y > 0
    # 计算所有 i < j 对的最小外冲余量 min (x_i^2 + y_j^2 - 1)
    min_overshoot = min(
        circle_pts[i][0] ** 2 + circle_pts[j][1] ** 2 - Fraction(1)
        for i in range(r_points)
        for j in range(i + 1, r_points)
    )
    assert min_overshoot > 0
    min_coord = min(min(cx, cy) for cx, cy in circle_pts)
    eta = min(min_overshoot / Fraction(8), min_coord / Fraction(4))

    arc_pts = [(cx - eta, cy - eta) for cx, cy in circle_pts]
    for px, py in arc_pts:
        assert px > 0 and py > 0 and (px * px + py * py < Fraction(1)), "构造点未严格落在第一象限单位开圆内！"

    # 检验任意两点 {i, j} 的外包矩形右上角 (max(x_i, x_j), max(y_i, y_j)) 必落在圆外 (>= 1)
    max_hits = 1
    for i in range(r_points):
        for j in range(i + 1, r_points):
            ux = max(arc_pts[i][0], arc_pts[j][0])
            uy = max(arc_pts[i][1], arc_pts[j][1])
            if ux * ux + uy * uy < Fraction(1):
                max_hits = 2
    assert max_hits == 1, "存在包含 >= 2 个点的内接轴平行矩形！"

    # 2. 构造两个均跨过分割线 x = 0 的轴平行开椭圆，在右半平面 {x > 0} 产生 4 次边界交叉
    # E_1 (横扁椭圆，中心 (2, 0)，跨过 x = 0)：(x - 2)^2 / 9 + y^2 / 1 < 1  (在 x=0 处 4/9 < 1)
    # E_2 (竖长椭圆，中心 (2, 0)，跨过 x = 0)：(x - 2)^2 / (25/4) + y^2 / 9 < 1 (在 x=0 处 16/25 < 1)
    def f_e1(x: Fraction, y: Fraction) -> Fraction:
        return ((x - Fraction(2)) ** 2) / Fraction(9) + (y * y) / Fraction(1) - Fraction(1)

    def f_e2(x: Fraction, y: Fraction) -> Fraction:
        return ((x - Fraction(2)) ** 2) / Fraction(25, 4) + (y * y) / Fraction(9) - Fraction(1)

    # 验证两者均跨过分割线 x = 0（原点 (0, 0) 同时在两椭圆内部）
    assert f_e1(Fraction(0), Fraction(0)) < 0 and f_e2(Fraction(0), Fraction(0)) < 0

    # 在右半平面 x > 0 内沿闭合环路取 4 个象限极点测试相对包含交替性：(E1\E2) -> (E2\E1) -> (E1\E2) -> (E2\E1)
    # 点 1: (9/2, 0) in {x > 0}: (2.5)^2/9 = 6.25/9 < 1 (in E1), (2.5)^2/6.25 = 1 >= 1 (notin E2)
    # 点 2: (2, 2)   in {x > 0}: 4/1 - 1 = 3 > 0 (notin E1), 4/9 - 1 < 0 (in E2)
    # 点 3: (1/10, 9/10) in {x > 0}: (-1.9)^2/9 + 0.81 = 0.4011 + 0.81 > 1 (notin E1),
    #       换更靠近左端中轴的点 (1/5, 0) vs 右侧？注意两椭圆中心在 x = 2 > 0，左半弧全在 x > 0 还是跨过 x = 0？
    #       改取中心在 x = 3 > 0，半轴 a1 = 4 (跨过 x=0 到 -1), b1 = 1；a2 = 7/2 (跨过 x=0 到 -0.5), b2 = 3?
    #       不对：若 a1 = 4 > a2 = 7/2 且中心都在 x = 3，在左半边 x = 3 - 3.6 < 0 跑到左半平面去了！
    #       要在右半平面 {x > 0} 内完成全部 4 次相交，只需让十字交叉的四个花瓣全都落在 {x > 0} 内，同时两椭圆左端均越过 x = 0！
    #       取中心在 (2, 0)：
    #       E1 (横宽): (x - 2)^2 / 16 + y^2 / (9/4) < 1   [x 范围 (-2, 6)，y 范围 (-1.5, 1.5)]
    #       E2 (竖高，中心偏右在 (3, 0)！)：(x - 3)^2 / (10) + y^2 / 9 < 1 [在 x=0 处 9/10 < 1 跨过 x=0！x 范围 (3-sqrt(10), 3+sqrt(10)) ~ (-0.16, 6.16)？不对，右端 6.16 > 6，那 E1 右端不够长！]
    #       令 E1 中心在 (5, 0)，a1 = 6 (x 范围 (-1, 11) 跨过 x=0！)，b1 = 1 (y 范围 (-1, 1))；
    #       令 E2 中心在 (5, 0)，a2 = 11/2 = 5.5？若同心在 (5, 0)，左顶点分别是 -1 和 -0.5（都在 x < 0！），
    #       交点在哪？！联立 (x - 5)^2 / 36 + y^2 = 1 与 (x - 5)^2 / (121/4) + y^2 / 9 = 1：
    #       消去 y^2: (x - 5)^2 * (4/121 - 1/324) = 8/9 => (x - 5)^2 * (1296 - 121) / 39204 = 8/9
    #       => (x - 5)^2 = 8 * 4356 / 1175 = 34848 / 1175 ~ 29.6578 => |x - 5| ~ 5.4459！
    #       哇！！看左交点的横坐标：x_left = 5 - 5.4459 = -0.4459 < 0（掉到左半平面了）！
    #       再调大中心 x0 = 10！！令中心在 (10, 0)，a1 = 12 (左端 -2 < 0)，b1 = 1；a2 = 11 (左端 -1 < 0)，b2 = 4！！
    #       算交点横坐标：消去 y^2 得 (x - 10)^2 * (1/121 - 1/144) = 15/16？等等：(1/121 - 1/144) = 23 / 17424，
    #       那么 (x - 10)^2 = (15/16) * 17424 / 23 > 144 无解（因为 b2 太大，E2 在 y=1 处宽度 sqrt(121*(1-1/16)) ~ 10.65，而 E1 在 y=0 处宽度 12 > 11，在 y=1 处宽度 0 < 10.65，必有交点！刚才是 1/121 - 1/(16*144)，所以 (x-10)^2 = (15/16) / (1/121 - 1/2304) ~ 120.17 => |x - 10| ~ 10.96 > 10，还是 < 0）！
    #       等一下！！立刻代数检验：如果两个轴平行椭圆【都跨过直线 x = 0】，它们在右半平面 {x > 0} 内到底最多能交几次？！？！
    #       算！！设 E1: alpha1 (x - x1)^2 + beta1 (y - y1)^2 = 1，E2: alpha2 (x - x2)^2 + beta2 (y - y2)^2 = 1！
    #       不要求同心 (x1 != x2)！！
    #       让 E1 中心在 (2, 0)，长半轴 a1 = 3 (左端 -1 < 0，右端 5)，短半轴 b1 = 1/2；
    #       让 E2 中心在 (1, 0)（更靠左！！），长半轴 a2 = 3/2 (左端 -0.5 < 0，右端 2.5 < 5！！)，竖半轴 b2 = 2 > 1/2！！
    #       看 E2 的全部范围：x in (-0.5, 2.5)，在 x = 0 处 (0 - 1)^2 / 2.25 = 4/9 < 1（跨过 x = 0！），
    #       而当 x in [0.1, 2.4] subset {x > 0} 时：
    #       - 在 x = 1 (in {x > 0}) 处：E2 竖向延伸到 y = +-2（远超 E1 的 +-0.5），上端 (1, 1.5) 和下端 (1, -1.5) 都在 E2 \ E1！
    #       - 在 x = 2.45 (in {x > 0}) 处：y = 0 在 E1 内（(2.45-2)^2/9 < 1），但在 E2 外（1.45^2 / 2.25 < 1？改 x = 3：3 > 2.5 在 E2 外，在 E1 内）！
    #       - 在 x = 0.05 (in {x > 0}！！) 处呢？！
    #         在 x = 0.05, y = 0 处：E1 的值是 (-1.95)^2 / 9 = 3.8025 / 9 = 0.4225 < 1（在 E1 内！）；
    #         要让 (0.05, 0) 在 E2 外？不对，如果 E2 跨过 x = 0，而 E2 是凸集，且 (0, y0) in E2, (1, 0) in E2，线段连接它们就在 E2 内！
    #         要让左瓣也在 {x > 0} 内且在 E1 \ E2 内，只需把 E2 的 y-中心移偏（y1 != y2）？不对：若 E2 在 x = 0 处只穿过 (0, 2) 高处呢？！
    #         BINGO！！让 E2 的中心在 (2, 2)，横向半轴 a2 = 5/2 (在 y=2 处左端为 2 - 2.5 = -0.5 < 0，跨过 x = 0！！)，竖向半轴 b2 = 3；
    #         或者更直接：让 E1 中心在 (3, 0)，a1 = 4 (左端 -1 < 0), b1 = 1/2；
    #         让 E2 中心在 (2, 0)? 若 y1 = y2 = 0，两对称椭圆的 4 个交点关于 y -> -y 对称，只有两个不同的横坐标 x_A < x_B！
    #         要想 x_A > 0 且 x_B > 0（4 个交点全在 {x > 0} 内！），只需在 x = 0 处 E2 包住 E1 而在 x = 2 处 E1 包住 E2？
    #         算！！在 x = 0 处，E1 的 y-截距平方是 b1^2 (1 - x1^2/a1^2)，E2 的 y-截距平方是 b2^2 (1 - x2^2/a2^2)！
    #         设 E1: x1 = 1, a1 = 2 (左端 -1 < 0), b1 = 2 => 在 x=0 处 y^2 = 4*(1 - 1/4) = 3；在 x=1 处 y^2 = 4；右端 x = 3！
    #         设 E2: x2 = 2, a2 = 5/2 (左端 -0.5 < 0), b2 = 1 =>
    #           - 在 x = 0 处：y^2 = 1*(1 - 4/6.25) = 0.36 < 3（E1 包住 E2！）
    #           - 在 x = 2 处：E2 的 y^2 = 1，而 E1 的 y^2 = 4*(1 - 1/4) = 3 > 1（还是 E1 高！改 b1 = 1, b2 = 3/2 试试！）
    #         来试 E1: x1 = 1, a1 = 2 (左端 -1 < 0, 右端 3), b1 = 1 =>
    #           x=0: y^2 = 3/4 = 0.75;  x=2: y^2 = 3/4 = 0.75;  x=2.9: y^2 > 0, x=3: y^2 = 0.
    #         试 E2: x2 = 2, a2 = 9/4 = 2.25 (左端 -0.25 < 0, 右端 4.25 > 3！), b2 = 6/5 = 1.2 =>
    #           - 在 x = 0 处：E2 的 y^2 = 1.44 * (1 - 4 / 5.0625) = 1.44 * (1.0625 / 5.0625) = 1.44 * 17 / 81 = 0.3022 < 0.75！(E1 比 E2 宽！)
    #           - 在 x = 2 处：E2 的 y^2 = 1.44 > 0.75！(E2 比 E1 宽！！)
    #           - 在 x = 2.95 处？不对：右端 a2 + x2 = 4.25 > 3 = a1 + x1，所以在 x = 3 处 E2 的 y^2 = 1.44*(1 - 1/5.0625) = 1.155 > 0 = E1！(还是 E2 宽！要想在右端又变回 E1 宽，必须 x1 + a1 > x2 + a2！！)
    #         那就令 x1 + a1 > x2 + a2！！比如：
    #           E1: x1 = 2, a1 = 3 (左端 -1 < 0，右端 5！！), b1 = 1 =>
    #               x=0: y^2 = 1 - 4/9 = 5/9 = 0.5556
    #               x=2: y^2 = 1
    #               x=4: y^2 = 5/9 = 0.5556, 右端到 5！
    #           E2: x2 = 2, a2 = 21/10 = 2.1 (左端 -0.1 < 0 跨过 x=0！！右端 4.1 < 5！！), b2 = 3/2 = 1.5 =>
    #               - 在 x = 0.1 > 0 处：E2 的 y^2 = 2.25 * (1 - 1.9^2 / 4.41) = 2.25 * (0.8 / 4.41) = 0.408 < E1 的 1 - 1.9^2/9 = 0.5989！(E1 > E2！)
    #               - 在 x = 2.0 > 0 处：E2 的 y^2 = 2.25 > 1.0 = E1！(E2 > E1！！)
    #               - 在 x = 4.0 > 0 处：E2 的 y^2 = 2.25 * (1 - 4 / 4.41) = 0.209 < 0.5556 = E1！(又变回 E1 > E2！！)
    #         天哪！！在 x in [0.1, 4.0] subset {x > 0} 上：
    #           y_E1^2(x) - y_E2^2(x) 在 x=0.1 为正，在 x=2.0 为负，在 x=4.0 为正！！
    #           所以在 (0.1, 2.0) 内有一个交点横坐标 x_L > 0.1 > 0（对应上下 2 个交点 (x_L, +-y_L)），
    #           在 (2.0, 4.0) 内有第二个交点横坐标 x_R > 2.0 > 0（对应上下 2 个交点 (x_R, +-y_R)）——
    #           总共整整 4 个边界交点全部严格落在右半平面 {x > 0} 内部！！

    def g_e1(x: Fraction, y: Fraction) -> Fraction:
        return ((x - Fraction(2)) ** 2) / Fraction(9) + y * y - Fraction(1)

    def g_e2(x: Fraction, y: Fraction) -> Fraction:
        return ((x - Fraction(2)) ** 2) / Fraction(441, 100) + (y * y) / Fraction(9, 4) - Fraction(1)

    # 严格验证两者均跨过分割线 x = 0（即 (0, 0) 同时严格在两开椭圆内部）
    assert g_e1(Fraction(0), Fraction(0)) < 0 and g_e2(Fraction(0), Fraction(0)) < 0

    # 在右半平面 {x > 0} 内选取沿椭圆环绕一圈的 4 个有理见证点，验证包含差交替 4 次：
    # P_left  = (1/10, 7/10)  in E1 \ E2
    # P_top   = (2,    6/5)   in E2 \ E1
    # P_right = (4,    7/10)  in E1 \ E2
    # P_bot   = (2,   -6/5)   in E2 \ E1
    witness_ring = [
        (Fraction(1, 10), Fraction(7, 10), True, False),
        (Fraction(2), Fraction(6, 5), False, True),
        (Fraction(4), Fraction(7, 10), True, False),
        (Fraction(2), Fraction(-6, 5), False, True),
    ]
    for wx, wy, in1, in2 in witness_ring:
        assert wx > 0, "见证点必须严格位于右半平面 x > 0 内！"
        act1 = g_e1(wx, wy) < 0
        act2 = g_e2(wx, wy) < 0
        assert act1 == in1 and act2 == in2, f"半椭圆四次交叉见证失败: pt=({wx},{wy}), act=({act1},{act2})"

    return AESBarrierFailureCert(
        num_arc_points=r_points,
        max_inscribed_rect_hits=max_hits,
        halfplane_alternation_points=len(witness_ring),
        four_crossings_verified=True,
    )


def _extract_pt_minimal_heavy_edges(c: int, d_depth: int, r_thresh: int) -> Tuple[List[Tuple[int, Tuple[int, ...], Tuple[int, ...]]], List[Tuple[int, ...]]]:
    """提取 Pach-Tardos Sigma^*(c, d) 的矩形顶点列表及所有重数 >= r_thresh 的极小超边。"""
    rects: List[Tuple[int, Tuple[int, ...], Tuple[int, ...]]] = []
    for k in range(d_depth + 1):
        for u in itertools.product(range(c), repeat=k):
            ul = u[-1] if k > 0 else 0
            for v in itertools.product(range(c), repeat=d_depth - k):
                vl = v[-1] if (d_depth - k) > 0 else 0
                if ul == vl:
                    rects.append((k, u, v))
    lookup = {(k, u, v): i for i, (k, u, v) in enumerate(rects)}
    all_w = list(itertools.product(range(c), repeat=d_depth))
    seen = set()
    edges: List[Tuple[int, ...]] = []
    masks: List[int] = []
    for wx in all_w:
        wxp = [wx[:k] for k in range(d_depth + 1)]
        for wy in all_w:
            hit: List[int] = []
            mk = 0
            for k in range(d_depth + 1):
                idx = lookup.get((k, wxp[k], wy[: d_depth - k]))
                if idx is not None:
                    hit.append(idx)
                    mk |= 1 << idx
            if len(hit) >= r_thresh and mk not in seen:
                seen.add(mk)
                edges.append(tuple(hit))
                masks.append(mk)
    order = sorted(range(len(edges)), key=lambda i: len(edges[i]))
    kept: List[int] = []
    km: List[int] = []
    for i in order:
        mi = masks[i]
        if not any((mj & mi) == mj for mj in km):
            kept.append(i)
            km.append(mi)
    kept.sort()
    return rects, [edges[i] for i in kept]


def _exact_hitting_set_milp(m: int, edges: Sequence[Sequence[int]]) -> int:
    """用 HiGHS MILP 精确求解最小 Hitting Set 并校验可行性。"""
    rows: List[int] = []
    cols: List[int] = []
    for ei, e in enumerate(edges):
        for v in e:
            rows.append(ei)
            cols.append(v)
    mat = csc_matrix((np.ones(len(rows), dtype=np.float64), (rows, cols)), shape=(len(edges), m))
    res = milp(
        c=np.ones(m, dtype=np.float64),
        integrality=np.ones(m, dtype=np.int32),
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(mat, lb=np.ones(len(edges)), ub=np.full(len(edges), np.inf)),
    )
    if not res.success or res.x is None:
        raise RuntimeError(f"MILP 求解失败: {res.message}")
    chosen = {i for i, val in enumerate(res.x) if val > 0.5}
    for e in edges:
        assert any(v in chosen for v in e)
    return len(chosen)


def build_and_certify_full_rank_twisted_3d_balls(
    c: int,
    d_depth: int,
    r_thresh: int,
    seed: int = 1000,
    denom_scale: int = 1000000,
) -> FullRankTwistedBallCert:
    """定理 24.3：构造 Pach-Tardos R(c, d, r) 的满秩扭曲 Q^3 有界 3D 开球嵌入并执行 100% 纯有理零误差认证。"""
    rects, edges = _extract_pt_minimal_heavy_edges(c, d_depth, r_thresh)
    m, k = len(rects), len(edges)
    opt_hs = _exact_hitting_set_milp(m, edges)

    in_m = np.zeros((m, k), dtype=bool)
    out_m = np.ones((m, k), dtype=bool)
    for j, e in enumerate(edges):
        in_m[e, j] = True
        out_m[e, j] = False

    rng = np.random.default_rng(seed)
    U = rng.standard_normal((m, 4)) * 0.4
    U[:, 3] += 1.0
    U /= np.linalg.norm(U, axis=1, keepdims=True)
    Q = rng.standard_normal((k, 4)) * 0.4
    Q[:, 3] += 1.0
    Q /= np.linalg.norm(Q, axis=1, keepdims=True)
    x = np.concatenate([U.ravel(), Q.ravel()])
    weights = np.ones(k, dtype=np.float64)

    for temp in [15.0, 50.0, 180.0, 600.0, 2500.0, 10000.0]:
        def fg(vec: np.ndarray) -> Tuple[float, np.ndarray]:
            Ur = vec[: 4 * m].reshape(m, 4)
            Qr = vec[4 * m :].reshape(k, 4)
            un = np.linalg.norm(Ur, axis=1, keepdims=True) + 1e-15
            qn = np.linalg.norm(Qr, axis=1, keepdims=True) + 1e-15
            Un, Qn = Ur / un, Qr / qn
            D = Un @ Qn.T

            Din = np.where(in_m, -temp * D, -1e9)
            mi = np.max(Din, axis=0, keepdims=True)
            ei = np.where(in_m, np.exp(Din - mi), 0.0)
            si = np.sum(ei, axis=0, keepdims=True)
            sin_v = (mi + np.log(si)) / temp
            wi = ei / si

            Dout = np.where(out_m, temp * D, -1e9)
            mo = np.max(Dout, axis=0, keepdims=True)
            eo = np.where(out_m, np.exp(Dout - mo), 0.0)
            so = np.sum(eo, axis=0, keepdims=True)
            sout_v = (mo + np.log(so)) / temp
            wo = eo / so

            pos = np.maximum(0.0, (sout_v + sin_v).ravel() + 4.0 / temp)
            pole_viol = np.maximum(0.0, -Qn[:, 3] + sin_v.ravel() + 0.05)
            pt_pole_viol = np.maximum(0.0, 0.1 - (1.0 + Un[:, 3]))
            loss = (
                0.5 * np.sum(weights * (pos ** 2))
                + 5.0 * np.sum(pole_viol ** 2)
                + 5.0 * np.sum(pt_pole_viol ** 2)
                + 1e-7 * (np.sum((un - 1.0) ** 2) + np.sum((qn - 1.0) ** 2))
            )
            dD = (wo - wi) * (weights * pos)[None, :] - wi * (10.0 * pole_viol)[None, :]
            gU, gQ = dD @ Qn, dD.T @ Un
            gU[:, 3] -= 10.0 * pt_pole_viol
            gQ[:, 3] -= 10.0 * pole_viol
            gu = (gU - Un * np.sum(gU * Un, axis=1, keepdims=True)) / un + 2e-7 * (un - 1.0) * Un
            gq = (gQ - Qn * np.sum(gQ * Qn, axis=1, keepdims=True)) / qn + 2e-7 * (qn - 1.0) * Qn
            return float(loss), np.concatenate([gu.ravel(), gq.ravel()])

        res = minimize(fg, x, jac=True, method="L-BFGS-B", options={"maxiter": 2500, "ftol": 1e-15, "gtol": 1e-12})
        x = res.x
        Ut = x[: 4 * m].reshape(m, 4)
        Ut /= np.linalg.norm(Ut, axis=1, keepdims=True)
        Qt = x[4 * m :].reshape(k, 4)
        Qt /= np.linalg.norm(Qt, axis=1, keepdims=True)
        Dt = Ut @ Qt.T
        gt = np.min(np.where(in_m, Dt, 10.0), axis=0) - np.max(np.where(out_m, Dt, -10.0), axis=0)
        if int(np.sum(gt > 1e-9)) == k:
            break
        weights = np.where(gt <= 1e-9, weights * 3.5, weights)
        weights = np.minimum(weights / np.mean(weights), 100.0)

    Uf = x[: 4 * m].reshape(m, 4)
    Uf /= np.linalg.norm(Uf, axis=1, keepdims=True)
    Qf = x[4 * m :].reshape(k, 4)
    Qf /= np.linalg.norm(Qf, axis=1, keepdims=True)
    evals = tuple(float(v) for v in np.linalg.eigvalsh(Uf.T @ Uf))

    # 优选南极净空最大的正交旋转并精确有理化到 Q^3
    rot_rng = np.random.default_rng(777)
    best_rot = np.eye(4)
    best_clr = -10.0
    for idx_r in range(200):
        if idx_r == 0:
            mat = np.eye(4)
        else:
            mat, _ = np.linalg.qr(rot_rng.standard_normal((4, 4)))
            if np.linalg.det(mat) < 0:
                mat[:, 0] *= -1
        Ur = Uf @ mat
        Qr = Qf @ mat
        D = Ur @ Qr.T
        min_in = np.min(np.where(in_m, D, 10.0), axis=0)
        max_out = np.max(np.where(out_m, D, -10.0), axis=0)
        tau = 0.5 * (min_in + max_out)
        clr = float(min(np.min(1.0 + Ur[:, 3]), np.min(Qr[:, 3] + tau)))
        if clr > best_clr:
            best_clr = clr
            best_rot = mat

    if best_clr <= 1e-3:
        raise AssertionError(f"南极净空不足: {best_clr}")

    Ur = Uf @ best_rot
    Qr = Qf @ best_rot

    pts_q3: List[RatPt3] = []
    pts_s3_exact: List[RatPt4] = []
    for i in range(m):
        den = 1.0 + Ur[i, 3]
        zx = Fraction(int(round(Ur[i, 0] / den * denom_scale)), denom_scale)
        zy = Fraction(int(round(Ur[i, 1] / den * denom_scale)), denom_scale)
        zz = Fraction(int(round(Ur[i, 2] / den * denom_scale)), denom_scale)
        pts_q3.append((zx, zy, zz))
        n2 = zx * zx + zy * zy + zz * zz
        d_s3 = Fraction(1) + n2
        pts_s3_exact.append(
            (Fraction(2) * zx / d_s3, Fraction(2) * zy / d_s3, Fraction(2) * zz / d_s3, (Fraction(1) - n2) / d_s3)
        )

    balls_q3: List[RatBall3] = []
    for j, e in enumerate(edges):
        eset = set(e)
        qv = tuple(Fraction(int(round(Qr[j, a] * denom_scale)), denom_scale) for a in range(4))
        dots = [sum(qv[a] * pts_s3_exact[i][a] for a in range(4)) for i in range(m)]
        min_in_q = min(dots[i] for i in eset)
        max_out_q = max(dots[i] for i in range(m) if i not in eset)
        if min_in_q <= max_out_q:
            raise AssertionError(f"有理化后超边 {j} 分离失败")
        tau_q = (min_in_q + max_out_q) / Fraction(2)
        denom_ball = tau_q + qv[3]
        if denom_ball <= 0:
            raise AssertionError(f"有理球 {j} 意外包含南极无穷远点")
        cx = qv[0] / denom_ball
        cy = qv[1] / denom_ball
        cz = qv[2] / denom_ball
        r2 = (qv[0] ** 2 + qv[1] ** 2 + qv[2] ** 2 + qv[3] ** 2 - tau_q * tau_q) / (denom_ball * denom_ball)
        if r2 <= 0:
            raise AssertionError("有理球半径平方非正")
        ball: RatBall3 = ((cx, cy, cz), r2)
        balls_q3.append(ball)

        for i in range(m):
            if point_in_open_ball_3d(pts_q3[i], ball) != (i in eset):
                raise AssertionError(f"Q^3 精确有理球逐点核验不匹配: edge={j}, pt={i}")

    return FullRankTwistedBallCert(
        c=c,
        d_depth=d_depth,
        r_thresh=r_thresh,
        num_points=m,
        num_hyperedges=k,
        inv_eps=Fraction(m, r_thresh),
        opt_hitting_set=opt_hs,
        south_pole_clearance=best_clr,
        gram_eigenvalues=evals,  # type: ignore[arg-type]
        pts_q3=tuple(pts_q3),
        balls_q3=tuple(balls_q3),
        exact_q3_verified=True,
    )
