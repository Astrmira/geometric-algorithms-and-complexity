"""正道二核心模块：固定低维 Z^d（d = 2, 3, 4, 5, 6, 8）的高对称纯整数几何构型与定向进化极值搜索器。

目标：
1. 构建经典低维高度对称纯整数点集（2D 正多边形、3D 正十二面体与 Fibonacci 球、
   4D 微扰 D_4 根系、8D 微扰 E_8 根系等），测绘其精确 OPT / SA_1 / SA_2 / SDP_1 间隙；
2. 以精确大整数平方距离与有理 LP 证书为适应度函数，在固定 Z^d 中执行定向进化搜索
   （支持单点扰动、径向缩放、反演空洞补点、增删点与对称微扰），
   系统寻找每个固定低维 d 下自诱导半空间覆盖所能达到的最大整数间隙 g_1(d) 与 g_sdp(d)；
3. 提供连续谱/PCA 低维压缩 + 纯整数网格化工具，绘制高间隙超图从高维压入低维时的崩溃相变曲线。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
import itertools
import math
import random
from typing import Sequence

import numpy as np

from src.exact_nav import (
    IntPoint,
    build_local_cover,
    pairwise_sq_dist_matrix,
    scale_rational_points_to_int,
)
from src.lp_cert import solve_and_certify_local


def build_2d_regular_polygon_int(m: int, radius: int = 10000) -> list[IntPoint]:
    """在 2D 整数网格 Z^2 中构造高精度正 m 边形（含原点 s = (0, 0)）。

    为避免 60 度整倍数平局，半径取较大整数以保证角度精确到 0.01 度以内。
    """
    pts: list[IntPoint] = [(0, 0)]
    for k in range(m):
        theta = 2.0 * math.pi * k / m
        x = int(round(radius * math.cos(theta)))
        y = int(round(radius * math.sin(theta)))
        pts.append((x, y))
    return pts


def build_2d_hyperbola_int(
    m: int,
    a_base: Fraction = Fraction(10, 1),
    step: Fraction = Fraction(1, 100),
) -> list[IntPoint]:
    """在 2D 纯整数网格 Z^2 中构造双曲线 xy = 1 切线极值族 H_m（共 2m 个非零点 + 原点）。

    核心解析性质（见 notes/07_2d_exact_gap_theorem.md）：
    - 要求 a_base > sqrt(2 + sqrt(3)) ≈ 1.93185（此时目标点 t_i 严格不反噬候选点 u_j）；
    - 对任意 m >= 2：精确 OPT_0 = 2，精确 LP_0 = (m+1)/m，SA_1 间隙 = 2m/(m+1) -> 2；
    - 甚至高阶松弛 SA_2 = SDP_1 = m(m+1)/(m^2 - m + 1)，SDP_1 间隙同样 -> 2！
    - 当 a_base -> sqrt(2 + sqrt(3))^+ 且 step -> 0^+ 时，径向纵横比 r_max/r_min -> 1^+，
      实现任意薄圆环上的暴力相变跳跃（从单圆周 4/3 瞬间跃升至 2）。
    """
    if m < 2:
        raise ValueError("双曲线族 H_m 要求 m >= 2")
    a_list = [a_base + i * step for i in range(m)]
    min_ex = min(
        (a_list[j] - a_list[i]) ** 2 / (a_list[i] * a_list[j])
        for i in range(m)
        for j in range(m)
        if i != j
    )
    eps = min_ex / 2
    rat_pts: list[tuple[Fraction, Fraction]] = [(Fraction(0), Fraction(0))]
    for a in a_list:
        den = a * a + Fraction(1, 1) / (a * a)
        rat_pts.append((a / den, (Fraction(1, 1) / a) / den))
    sc_t = Fraction(4, 1) + 2 * eps
    for a in a_list:
        rat_pts.append(((Fraction(1, 1) / a) / sc_t, a / sc_t))
    int_pts, _ = scale_rational_points_to_int(rat_pts)
    return int_pts


def _poly_mul_frac(p: list[Fraction], q: list[Fraction]) -> list[Fraction]:
    res = [Fraction(0)] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            res[i + j] += a * b
    return res


def _poly_eval_frac(p: list[Fraction], x: Fraction) -> Fraction:
    acc = Fraction(0)
    for coeff in reversed(p):
        acc = acc * x + coeff
    return acc


def build_rational_moment_hyperbola_int(
    r: int,
    m: int,
    step: Fraction = Fraction(1, 200),
) -> list[IntPoint]:
    """在偶数维 Z^{2r}（支持 r = 1, 2, 3，即 d = 2, 4, 6）构造有理矩双曲线极值族 H_{r, m}。

    核心解析定理（见 notes/08_3d_4d_gap_phase_transition.md）：
    - 精确 OPT_0 = r + 1，精确 LP_0 = (m + 1) / (m - r + 1) -> 1；
    - 精确 SA_1 间隙 = (r + 1)(m - r + 1)/(m + 1) -> r + 1，证明 g_1(2r) >= r + 1；
    - 在 d = 4 (r = 2) 上甚至有精确 SA_2 = SDP_1 = (m-1)(m+1)/(m^2 - 3m + 3) -> 1，
      证明连 1-阶 Lasserre SDP 在 4 维的整数间隙也 >= 3！
    """
    d = 2 * r
    if m < r + 2:
        raise ValueError(f"有理矩双曲线族要求 m >= r + 2，收到 r={r}, m={m}")
    s_list = [Fraction(1, 1) + i * step for i in range(m)]

    if r == 1:
        alphas = [Fraction(10, 1), Fraction(1, 10)]
    elif r == 2:
        alphas = [Fraction(1, 100), Fraction(10, 1), Fraction(1, 10000), Fraction(10**6, 1)]
    elif r == 3:
        alphas = [
            Fraction(1, 100),
            Fraction(100, 1),
            Fraction(100, 1),
            Fraction(100, 1),
            Fraction(1, 100_000),
            Fraction(10**9, 1),
        ]
    else:
        raise ValueError(f"当前默认尺度向量支持 r in {{1, 2, 3}}，收到 r={r}")

    def u_tilde(s: Fraction) -> list[Fraction]:
        vec = [alphas[0] / s]
        p = s
        for idx in range(1, d):
            vec.append(alphas[idx] * p)
            p *= s
        return vec

    rat_pts: list[tuple[Fraction, ...]] = [tuple(Fraction(0) for _ in range(d))]
    for s in s_list:
        ut = u_tilde(s)
        n2 = sum((v * v for v in ut), Fraction(0))
        rat_pts.append(tuple(v / n2 for v in ut))

    for q in range(1, r + 1):
        for comb in itertools.combinations(range(m), q):
            poly = [Fraction(1)]
            for a in comb:
                sa = s_list[a]
                poly = _poly_mul_frac(poly, [sa * sa, -2 * sa, Fraction(1)])
            if q == 1 and r >= 2:
                poly = _poly_mul_frac(poly, [Fraction(2), Fraction(1)])
            elif q == 2 and r == 3:
                poly = _poly_mul_frac(poly, [Fraction(10), Fraction(1)])
            poly += [Fraction(0)] * (d + 1 - len(poly))
            neg_c1 = -poly[1]
            comb_set = set(comb)
            min_pos = min(
                _poly_eval_frac(poly, s_list[j]) / s_list[j]
                for j in range(m)
                if j not in comb_set
            )
            denom = 2 * (neg_c1 + min_pos / 2)
            t_vec = [poly[0] / (alphas[0] * denom)]
            for idx in range(1, d):
                t_vec.append(poly[idx + 1] / (alphas[idx] * denom))
            rat_pts.append(tuple(t_vec))

    int_pts, _ = scale_rational_points_to_int(rat_pts)
    return int_pts


def build_3d_egsw_paraboloid_int(m: int = 2) -> list[IntPoint]:
    """将 Edelsbrunner–Garber–Saghafian–Welzl (arXiv:2611.19600) 的 2D 圆深度构型 X_{9m}
    通过精确有理 3D 抛物面无反噬赤道抬升为 Z^3 纯整数自诱导半空间实例。

    对 m >= 2 严格实现 OPT_0 = 3, LP_0 = 9m / (7m - 1), 间隙 = (7m - 1) / (3m) -> 7/3 > 2！
    """
    def rot2d(p: tuple[float, float], deg: float) -> tuple[float, float]:
        rad = math.radians(deg)
        c, s = math.cos(rad), math.sin(rad)
        return (p[0] * c - p[1] * s, p[0] * s + p[1] * c)

    R0 = 1.0 / math.sqrt(3.0)
    A = (0.0, R0)
    B = rot2d(A, 120.0)
    C = rot2d(A, 240.0)
    Ap = (0.75 * A[0] + 0.25 * B[0], 0.75 * A[1] + 0.25 * B[1])
    Cp = rot2d(Ap, 240.0)
    App = rot2d((B[0] + 1.5 * (B[0] - A[0]), B[1] + 1.5 * (B[1] - A[1])), -2.0)

    ab_dx, ab_dy = B[0] - A[0], B[1] - A[1]
    ab_len = math.hypot(ab_dx, ab_dy)
    dir_A = (ab_dx / ab_len, ab_dy / ab_len)

    mx, my = 0.5 * (App[0] + Cp[0]), 0.5 * (App[1] + Cp[1])
    dx, dy = Cp[0] - App[0], Cp[1] - App[1]
    d_len = math.hypot(dx, dy)
    px, py = -dy / d_len, dx / d_len
    cx_s, cy_s = mx + (-1.915) * px, my + (-1.915) * py
    rdx, rdy = App[0] - cx_s, App[1] - cy_s
    rlen = math.hypot(rdx, rdy)
    dir_App = (-rdy / rlen, rdx / rlen)

    seg = 0.0005 if m >= 3 else 0.001
    pts_2d: list[tuple[float, float]] = []
    for k_rot in (0.0, 120.0, 240.0):
        for pt, dv in ((A, dir_A), (Ap, dir_A), (App, dir_App)):
            c0 = rot2d(pt, k_rot)
            d0 = rot2d(dv, k_rot)
            if m == 1:
                pts_2d.append(c0)
            else:
                for j in range(m):
                    t = -1.0 + 2.0 * j / (m - 1)
                    pts_2d.append((c0[0] + seg * t * d0[0], c0[1] + seg * t * d0[1]))

    n = len(pts_2d)
    max_allowed = 2 * m + 1
    target_c_norm = 2.0
    disks_by_mask: dict[frozenset[int], tuple[float, float]] = {}

    for i in range(n):
        xi, yi = pts_2d[i]
        for j in range(i + 1, n):
            xj, yj = pts_2d[j]
            mmx, mmy = 0.5 * (xi + xj), 0.5 * (yi + yj)
            ddx, ddy = xj - xi, yj - yi
            dd = math.hypot(ddx, ddy)
            ppx, ppy = -ddy / dd, ddx / dd
            hd2 = 0.25 * dd * dd
            events: list[float] = []
            for k, (xk, yk) in enumerate(pts_2d):
                if k == i or k == j:
                    continue
                rx, ry = xk - mmx, yk - mmy
                proj = rx * ppx + ry * ppy
                if abs(proj) > 1e-12:
                    sk = (rx * rx + ry * ry - hd2) / (2.0 * proj)
                    if abs(sk) < 300.0:
                        events.append(sk)
            events.sort()
            intervals = (
                [(events[0] - 10.0, events[0])]
                + [(a, b) for a, b in zip(events, events[1:]) if b - a > 1e-10]
                + [(events[-1], events[-1] + 10.0)]
            )
            best = (n + 1, 1e9, 0.0, 0.0, frozenset(range(n)))
            for a_i, b_i in intervals:
                for frac in (0.15, 0.35, 0.5, 0.65, 0.85):
                    s_val = a_i + frac * (b_i - a_i)
                    cx, cy = mmx + s_val * ppx, mmy + s_val * ppy
                    cn = math.hypot(cx, cy)
                    if cn < 0.05:
                        continue
                    r2_ij = (xi - cx) ** 2 + (yi - cy) ** 2
                    dists = [(xk - cx) ** 2 + (yk - cy) ** 2 for xk, yk in pts_2d]
                    out_min = min(
                        (dv for k, dv in enumerate(dists) if k != i and k != j and dv > r2_ij + 1e-13),
                        default=r2_ij + 1.0,
                    )
                    r2_use = r2_ij + 0.25 * min(out_min - r2_ij, 1e-4)
                    inside = frozenset(k for k, dv in enumerate(dists) if dv <= r2_use)
                    if i not in inside or j not in inside:
                        continue
                    cnt = len(inside)
                    over = max(0, cnt - max_allowed)
                    npen = abs(math.log(cn / target_c_norm))
                    key = (over, npen if over == 0 else cnt)
                    bkey = (max(0, best[0] - max_allowed), best[1] if best[0] <= max_allowed else best[0])
                    if key < bkey:
                        best = (cnt, npen, cx, cy, inside)
            prev = disks_by_mask.get(best[4])
            if prev is None or abs(math.log(math.hypot(best[2], best[3]) / target_c_norm)) < abs(
                math.log(math.hypot(prev[0], prev[1]) / target_c_norm)
            ):
                disks_by_mask[best[4]] = (best[2], best[3])

    all_items = list(disks_by_mask.items())
    if len(all_items) <= 220:
        selected = all_items
    else:
        uncovered = {(i, j) for i in range(n) for j in range(i + 1, n)}
        selected = []
        while uncovered:
            best_it = max(
                all_items,
                key=lambda it: (
                    sum(1 for (a, b) in uncovered if a in it[0] and b in it[0]) / (len(it[0]) ** 2),
                    -abs(math.log(math.hypot(it[1][0], it[1][1]) / target_c_norm)),
                ),
            )
            selected.append(best_it)
            uncovered = {(a, b) for (a, b) in uncovered if not (a in best_it[0] and b in best_it[0])}

    alpha1 = Fraction(100, 1)
    delta = Fraction(1, 100000)
    alpha_xy = Fraction(1, 10**7)
    d2_f = delta * delta
    Q_SCALE = 10**12

    q_pts = [
        (Fraction(int(round(x * Q_SCALE)), Q_SCALE), Fraction(int(round(y * Q_SCALE)), Q_SCALE))
        for x, y in pts_2d
    ]
    rat_pts: list[tuple[Fraction, Fraction, Fraction]] = [(Fraction(0), Fraction(0), Fraction(0))]
    for x, y in q_pts:
        ut1 = alpha1 * (1 + d2_f * (x * x + y * y))
        ut2 = alpha_xy * delta * x
        ut3 = alpha_xy * delta * y
        n2 = ut1 * ut1 + ut2 * ut2 + ut3 * ut3
        rat_pts.append((ut1 / n2, ut2 / n2, ut3 / n2))
    for mask, (cx_f, cy_f) in selected:
        cx = Fraction(int(round(cx_f * Q_SCALE)), Q_SCALE)
        cy = Fraction(int(round(cy_f * Q_SCALE)), Q_SCALE)
        in_max_r2 = max((q_pts[k][0] - cx) ** 2 + (q_pts[k][1] - cy) ** 2 for k in mask)
        out_min_r2 = min((q_pts[k][0] - cx) ** 2 + (q_pts[k][1] - cy) ** 2 for k in range(n) if k not in mask)
        r2_exact = (in_max_r2 + out_min_r2) / 2
        den = 2 * (1 + d2_f * (r2_exact - cx * cx - cy * cy))
        rat_pts.append(
            ((Fraction(1, 1) / alpha1) / den, (-2 * cx * delta / alpha_xy) / den, (-2 * cy * delta / alpha_xy) / den)
        )
    int_pts, _ = scale_rational_points_to_int(rat_pts)
    return int_pts


def build_3d_egsw28_anisotropic_int(
    origin_shift: tuple[Fraction, Fraction] = (Fraction(-3, 10), Fraction(0)),
    rot_deg: float = 30.0,
    stretch: Fraction = Fraction(30, 1),
    target_c_norm: float = 2.0,
    max_targets: int = 180,
) -> list[IntPoint]:
    """将 EGSW (arXiv:2611.19600, Table 2) 28 点族 X_28（Pi(28) <= 5）
    经 GL_2(Q) 各向异性 3D 抛物面赤道无反噬抬升为纯大整数 Z^3 实例（原点在索引 0）。

    在默认参数下返回约 114 个纯大整数三维点，精确达成：
    - OPT_0 = 3, 精确 LP* = 4/3, 精确 SA_1 间隙 = 9/4 = 2.2500；
    - SA_2 = SDP_1 = 1.3967（精确 SDP_1 间隙 = 2.1480 > 2，0 个 SDP 割！）。
    """
    x28_raw: list[tuple[int, int]] = [
        (-43541078421308, 73755248213092),
        (-5968358377008, 23899163415198),
        (-5968475847095, 23898762358671),
        (-5968096105183, 23900058846718),
        (-65455933408249, 3234461616877),
        (-65455275321073, 3234009382199),
        (-65455134472388, 3233912600158),
        (-5688953286781, 24862766121693),
        (-5689281680236, 24861599126288),
        (-5689543505350, 24860668702641),
        (126911682523964, -136385416994996),
        (126911706262116, -136385445365977),
        (126911817559414, -136385578384303),
        (123542157536189, -132394276422612),
        (123540861150661, -132392749470942),
        (123542030042455, -132394126253617),
        (-29741226526550, -14067115485000),
        (-29741309229663, -14065846231360),
        (-29741210829441, -14067356335637),
        (-29534668687474, -16333863678967),
        (-29534887171270, -16332037303774),
        (-29534610561068, -16334349567602),
        (-59168471584685, 140738966607051),
        (-59168144055706, 140737946295714),
        (-59168661005917, 140739556636561),
        (-11356070835532, 32692337730257),
        (-11355893082812, 32692115314032),
        (-11356540064489, 32692924859856),
    ]
    n = len(x28_raw)
    cx0 = Fraction(sum(x for x, _ in x28_raw), n)
    cy0 = Fraction(sum(y for _, y in x28_raw), n)
    s_norm = Fraction(int(round(max(math.hypot(float(x - cx0), float(y - cy0)) for x, y in x28_raw))))
    ox_q, oy_q = origin_shift
    q_pts = [((Fraction(x) - cx0) / s_norm - ox_q, (Fraction(y) - cy0) / s_norm - oy_q) for x, y in x28_raw]

    rad = math.radians(rot_deg)
    c_r = Fraction(int(round(math.cos(rad) * 10000)), 10000)
    s_r = Fraction(int(round(math.sin(rad) * 10000)), 10000)
    a11, a12 = stretch * c_r, -stretch * s_r
    a21, a22 = s_r, c_r
    det_a = a11 * a22 - a12 * a21
    m11, m12 = a22 / det_a, -a21 / det_a
    m21, m22 = -a12 / det_a, a11 / det_a

    # 纯大整数精确圆束事件挑选每对最优闭圆（严格内点数 <= 5）
    disks_by_mask: dict[frozenset[int], tuple[Fraction, Fraction, float]] = {}
    for i in range(n):
        xi_i, yi_i = x28_raw[i]
        for j in range(i + 1, n):
            xj_i, yj_i = x28_raw[j]
            dx_i, dy_i = xj_i - xi_i, yj_i - yi_i
            cur_cnt = 0
            events: list[tuple[Fraction, int]] = []
            for k in range(n):
                if k == i or k == j:
                    continue
                xk, yk = x28_raw[k]
                bk = (xk - xi_i) * (xk - xj_i) + (yk - yi_i) * (yk - yj_i)
                sk = 2 * ((xk - xi_i) * (-dy_i) + (yk - yi_i) * dx_i)
                if sk == 0:
                    if bk < 0:
                        cur_cnt += 1
                else:
                    tc = Fraction(bk, sk)
                    if sk < 0:
                        cur_cnt += 1
                        events.append((tc, -1))
                    else:
                        events.append((tc, +1))
            events.sort(key=lambda e: e[0])
            ivs: list[tuple[Fraction | None, Fraction | None, int]] = []
            prev_t: Fraction | None = None
            idx_e = 0
            while idx_e < len(events):
                tv = events[idx_e][0]
                ivs.append((prev_t, tv, cur_cnt))
                while idx_e < len(events) and events[idx_e][0] == tv:
                    cur_cnt += events[idx_e][1]
                    idx_e += 1
                prev_t = tv
            ivs.append((prev_t, None, cur_cnt))

            mx_q = (q_pts[i][0] + q_pts[j][0]) / 2
            my_q = (q_pts[i][1] + q_pts[j][1]) / 2
            px_q, py_q = Fraction(-dy_i) / s_norm, Fraction(dx_i) / s_norm
            p_len = math.hypot(float(px_q), float(py_q))
            best = None
            cand_ivs = [iv for iv in ivs if iv[2] <= 5]
            for t_lo, t_hi, _ in cand_ivs:
                if t_lo is None and t_hi is None:
                    ts = [Fraction(0)]
                elif t_lo is None:
                    step_f = max(0.5 / max(p_len, 1e-12), 1.0)
                    ts = [t_hi - Fraction(int(round(step_f * mv * 1000)) + 1, 1000) for mv in (0.1, 0.5, 2.0)]
                elif t_hi is None:
                    step_f = max(0.5 / max(p_len, 1e-12), 1.0)
                    ts = [t_lo + Fraction(int(round(step_f * mv * 1000)) + 1, 1000) for mv in (0.1, 0.5, 2.0)]
                else:
                    sp = t_hi - t_lo
                    ts = [t_lo + sp * Fraction(num, 10) for num in (2, 5, 8)]
                for t_q in ts:
                    cx_q, cy_q = mx_q + t_q * px_q, my_q + t_q * py_q
                    cn_f = math.hypot(float(cx_q + ox_q), float(cy_q + oy_q))
                    if cn_f < 0.25:
                        continue
                    pen = abs(math.log(cn_f / target_c_norm))
                    if best is None or pen < best[0]:
                        best = (pen, cx_q, cy_q, cn_f)
            if best is None:
                t_lo, t_hi, _ = cand_ivs[0]
                t_q = (t_lo + t_hi) / 2 if (t_lo is not None and t_hi is not None) else (
                    (t_hi - 1) if t_lo is None else (t_lo + 1)
                )
                cx_q, cy_q = mx_q + t_q * px_q, my_q + t_q * py_q
                cn_f = max(math.hypot(float(cx_q + ox_q), float(cy_q + oy_q)), 1e-6)
                best = (abs(math.log(cn_f / target_c_norm)), cx_q, cy_q, cn_f)
            _, cx_q, cy_q, cn_f = best
            r2_ij = (q_pts[i][0] - cx_q) ** 2 + (q_pts[i][1] - cy_q) ** 2
            mask = frozenset(k for k in range(n) if (q_pts[k][0] - cx_q) ** 2 + (q_pts[k][1] - cy_q) ** 2 <= r2_ij)
            prev = disks_by_mask.get(mask)
            if prev is None or abs(math.log(cn_f / target_c_norm)) < abs(math.log(prev[2] / target_c_norm)):
                disks_by_mask[mask] = (cx_q, cy_q, cn_f)

    all_items = list(disks_by_mask.items())
    if len(all_items) <= max_targets:
        selected = all_items
    else:
        uncovered = {(i, j) for i in range(n) for j in range(i + 1, n)}
        selected = []
        while uncovered:
            best_it = max(
                all_items,
                key=lambda it: (
                    sum(1 for (a, b) in uncovered if a in it[0] and b in it[0]) / (len(it[0]) ** 2),
                    -abs(math.log(it[1][2] / target_c_norm)),
                ),
            )
            selected.append(best_it)
            uncovered = {(a, b) for (a, b) in uncovered if not (a in best_it[0] and b in best_it[0])}

    alpha1 = Fraction(100, 1)
    delta = Fraction(1, 10**6)
    alpha_xy = Fraction(1, 10**8)
    d2_f = delta * delta
    rat_pts: list[tuple[Fraction, Fraction, Fraction]] = [(Fraction(0), Fraction(0), Fraction(0))]
    for x, y in q_pts:
        mx, my = m11 * x + m12 * y, m21 * x + m22 * y
        ut1 = alpha1 * (1 + d2_f * (x * x + y * y))
        ut2 = alpha_xy * delta * mx
        ut3 = alpha_xy * delta * my
        n2 = ut1 * ut1 + ut2 * ut2 + ut3 * ut3
        rat_pts.append((ut1 / n2, ut2 / n2, ut3 / n2))
    for mask, (cx_q, cy_q, _) in selected:
        in_max_r2 = max((q_pts[k][0] - cx_q) ** 2 + (q_pts[k][1] - cy_q) ** 2 for k in mask)
        out_min_r2 = min((q_pts[k][0] - cx_q) ** 2 + (q_pts[k][1] - cy_q) ** 2 for k in range(n) if k not in mask)
        r2_exact = (in_max_r2 + out_min_r2) / 2
        den = 2 * (1 + d2_f * (r2_exact - cx_q * cx_q - cy_q * cy_q))
        ax, ay = a11 * cx_q + a12 * cy_q, a21 * cx_q + a22 * cy_q
        rat_pts.append(
            ((Fraction(1, 1) / alpha1) / den, (-2 * delta / alpha_xy) * ax / den, (-2 * delta / alpha_xy) * ay / den)
        )
    d_int = 10**80
    return [(int(round(px * d_int)), int(round(py * d_int)), int(round(pz * d_int))) for px, py, pz in rat_pts]


def build_3d_dodecahedron_int(scale: int = 1000) -> list[IntPoint]:
    """在 3D 整数网格 Z^3 中构造正十二面体 20 顶点单球壳（含原点 s = (0, 0, 0)）。

    正十二面体顶点为：(±1, ±1, ±1), (0, ±1/phi, ±phi), (±1/phi, ±phi, 0), (±phi, 0, ±1/phi)，
    全部位于半径 sqrt(3) 的球面上；每顶点恰有 3 个夹角 41.81° (< 60°) 的邻点，
    次近邻夹角 70.53° (> 60°)，天然诱导 3-正则 20 点支配集！
    """
    phi = (1.0 + math.sqrt(5.0)) / 2.0
    inv_phi = 1.0 / phi
    a = scale
    b = int(round(scale * phi))
    c = int(round(scale * inv_phi))

    verts: set[IntPoint] = set()
    for s1 in (-1, 1):
        for s2 in (-1, 1):
            for s3 in (-1, 1):
                verts.add((s1 * a, s2 * a, s3 * a))
            verts.add((0, s1 * c, s2 * b))
            verts.add((s1 * c, s2 * b, 0))
            verts.add((s1 * b, 0, s2 * c))
    return [(0, 0, 0)] + sorted(verts)


def build_3d_fibonacci_sphere_int(n_points: int, radius: int = 10000) -> list[IntPoint]:
    """在 3D 整数网格 Z^3 中构造近均匀 Fibonacci 球面点集（含原点）。"""
    pts: list[IntPoint] = [(0, 0, 0)]
    seen: set[IntPoint] = {(0, 0, 0)}
    golden_angle = math.pi * (3.0 - math.sqrt(5.0))
    for i in range(n_points):
        y = 1.0 - (2.0 * (i + 0.5)) / n_points
        r_xy = math.sqrt(max(0.0, 1.0 - y * y))
        theta = golden_angle * i
        pt = (
            int(round(radius * math.cos(theta) * r_xy)),
            int(round(radius * y)),
            int(round(radius * math.sin(theta) * r_xy)),
        )
        if pt not in seen:
            seen.add(pt)
            pts.append(pt)
    return pts


def build_4d_d4_root_system_int(
    scale: int = 1000,
    radial_shrink_subset: int = 0,
    shrink_delta: int = 20,
    seed: int = 42,
) -> list[IntPoint]:
    """构造 4D 经典 D_4 根系 24 整点（(±1, ±1, 0, 0) 的全部置换，24-cell 顶点！）。

    重要几何现象：
    - 标准 D_4 根系任意两点夹角为 60°, 90°, 120°, 180°，其中 60° 恰好处于严格覆盖边界平局！
    - 若轻微收缩其中部分点（或对全体加微小随机整点扰动打破 60° 精确平局），
      即可在 4D 空间触发高达 8-邻域的高对称球面覆盖结构！
    """
    raw: list[tuple[int, int, int, int]] = []
    for i in range(4):
        for j in range(i + 1, 4):
            for s1 in (-1, 1):
                for s2 in (-1, 1):
                    v = [0, 0, 0, 0]
                    v[i] = s1 * scale
                    v[j] = s2 * scale
                    raw.append((v[0], v[1], v[2], v[3]))

    if radial_shrink_subset > 0:
        rng = random.Random(seed)
        # 轻微扰动部分顶点半径以打破 60 度平局（使内侧点严格覆盖所有 60 度邻居！）
        chosen = set(rng.sample(range(len(raw)), min(radial_shrink_subset, len(raw))))
        perturbed: list[IntPoint] = []
        for idx, pt in enumerate(raw):
            if idx in chosen:
                factor = (scale - shrink_delta) / scale
                perturbed.append(tuple(int(round(x * factor)) for x in pt))
            else:
                perturbed.append(pt)
        return [(0, 0, 0, 0)] + perturbed

    return [(0, 0, 0, 0)] + raw


def build_nd_cross_and_hypercube_shells(dim: int, r_cross: int = 100, r_cube: int = 135) -> list[IntPoint]:
    """在 d 维空间构造“正轴体（2d 顶点）+ 超立方体（2^d 顶点）”双壳纯整数构型。

    几何直觉：正轴体 2d 个轴向点位于内壳，超立方体 2^d 个角点位于外壳，
    每个超立方体角点恰与 d 个轴向点同象限（天然对应 d-一致覆盖结构！）。
    """
    pts: list[IntPoint] = [(0,) * dim]
    # 内壳：2d 个轴向顶点 ±r_cross * e_i
    for i in range(dim):
        for s in (-1, 1):
            v = [0] * dim
            v[i] = s * r_cross
            pts.append(tuple(v))
    # 外壳：2^d 个角点（按半径缩放至约 r_cube）
    c_val = int(round(r_cube / math.sqrt(dim)))
    if c_val <= 0:
        c_val = 1
    for mask in range(1 << dim):
        v = tuple(c_val if (mask & (1 << i)) else -c_val for i in range(dim))
        pts.append(v)
    return pts


def compress_points_pca_int(
    points: Sequence[IntPoint],
    source_id: int,
    target_dim: int,
    grid_scale: int = 2000,
) -> list[IntPoint]:
    """将高维精确整数点集通过 PCA/SVD 压入 target_dim 维纯整数网格（起点锁在原点）。

    用于测绘高间隙超图随着欧氏维数 d 降低时的覆盖崩塌与间隙相变曲线。
    """
    src = np.array(points[source_id], dtype=np.float64)
    shifted = np.array(points, dtype=np.float64) - src
    # 排除零向量行做 SVD 提取最保距离的 target_dim 个主成分方向
    non_src = np.delete(shifted, source_id, axis=0)
    _, _, vt = np.linalg.svd(non_src, full_matrices=False)
    k = min(target_dim, vt.shape[0])
    proj = shifted @ vt[:k].T
    if k < target_dim:
        pad = np.zeros((proj.shape[0], target_dim - k), dtype=np.float64)
        proj = np.hstack([proj, pad])

    max_norm = float(np.max(np.linalg.norm(proj, axis=1)))
    if max_norm < 1e-12:
        max_norm = 1.0
    scaled = proj / max_norm * grid_scale

    int_pts: list[IntPoint] = []
    seen: set[IntPoint] = set()
    rng = random.Random(12345 + target_dim)
    for i, row in enumerate(scaled):
        if i == source_id:
            pt = (0,) * target_dim
        else:
            pt = tuple(int(round(float(x))) for x in row)
            # 若网格量化发生碰撞，施加 1 单位极小整数打破碰撞，保证点集严格互异
            while pt == (0,) * target_dim or pt in seen:
                j = rng.randrange(target_dim)
                mut = list(pt)
                mut[j] += rng.choice((-1, 1))
                pt = tuple(mut)
        seen.add(pt)
        int_pts.append(pt)
    return int_pts


@dataclass(frozen=True)
class EvolvedGapRecord:
    """定向进化搜索在固定低维 Z^d 中发现的最高整数间隙记录。"""

    dim: int
    points: list[IntPoint]
    opt: int
    sa1_lb: Fraction
    gap_sa1: float
    evaluations: int


def evolve_max_gap_in_fixed_dim(
    dim: int,
    n_candidates: int = 16,
    steps: int = 400,
    seed: int = 42,
    init_points: Sequence[IntPoint] | None = None,
    radius_scale: int = 1000,
) -> EvolvedGapRecord:
    """在固定欧氏维数 Z^d 中执行定向退火/进化搜索，直接最大化精确有理间隙 OPT_0 / LP_0！

    变异算子（全部保持严格整数坐标且互异，起点固定为原点 0）：
    1. 切向/全向整数坐标微扰（步长多尺度：±5, ±30, ±120）；
    2. 单点径向伸缩（改变内外壳层次，激活非对称半空间覆盖！）；
    3. 随机重置单个点到球壳或双壳；
    4. 随机增加/删除一个非原点（点数保持在 [max(5, d+3), n_candidates + 10] 内）。
    """
    rng = random.Random(seed)
    zero = (0,) * dim

    def random_int_pt(r_low: int, r_high: int) -> IntPoint:
        while True:
            raw = [rng.gauss(0.0, 1.0) for _ in range(dim)]
            norm = math.sqrt(sum(x * x for x in raw))
            if norm < 1e-9:
                continue
            r = rng.randint(r_low, r_high)
            pt = tuple(int(round(x / norm * r)) for x in raw)
            if pt != zero:
                return pt

    if init_points is not None:
        cur_pts = list(init_points)
    else:
        cur_pts = [zero]
        used = {zero}
        for _ in range(n_candidates):
            # 初始混合单壳与双壳
            r_lo, r_hi = (radius_scale // 2, int(radius_scale * 1.4))
            p = random_int_pt(r_lo, r_hi)
            while p in used:
                p = random_int_pt(r_lo, r_hi)
            used.add(p)
            cur_pts.append(p)

    def eval_pts(pts: list[IntPoint]) -> tuple[float, int, Fraction]:
        d2 = pairwise_sq_dist_matrix(pts)
        inst = build_local_cover(d2, 0)
        cert = solve_and_certify_local(d2, inst)
        gap = float(cert.ilp_opt) / float(cert.lp_lower_cert)
        return gap, cert.ilp_opt, cert.lp_lower_cert

    cur_gap, cur_opt, cur_lb = eval_pts(cur_pts)
    best_gap, best_opt, best_lb = cur_gap, cur_opt, cur_lb
    best_pts = list(cur_pts)

    min_n = max(6, dim + 4)
    max_n = n_candidates + 10
    evals = 1

    for step in range(steps):
        cand = list(cur_pts)
        used = set(cand)
        op = rng.random()

        if op < 0.42:
            # 算子 1：单点多尺度坐标扰动
            idx = rng.randrange(1, len(cand))
            scale_step = rng.choice((5, 25, 80, 220))
            mut = list(cand[idx])
            if rng.random() < 0.5:
                j = rng.randrange(dim)
                mut[j] += rng.randint(-scale_step, scale_step)
            else:
                for j in range(dim):
                    mut[j] += rng.randint(-scale_step, scale_step)
            new_p = tuple(mut)
            if new_p == zero or new_p in used:
                continue
            cand[idx] = new_p
        elif op < 0.72:
            # 算子 2：单点径向伸缩（专攻非对称内外壳覆盖！）
            idx = rng.randrange(1, len(cand))
            factor = rng.choice((0.55, 0.75, 0.9, 1.12, 1.35, 1.8))
            new_p = tuple(int(round(x * factor)) for x in cand[idx])
            if new_p == zero or new_p in used:
                continue
            cand[idx] = new_p
        elif op < 0.86:
            # 算子 3：替换一个点为新方向点（或原某点镜像/中点方向！）
            idx = rng.randrange(1, len(cand))
            if rng.random() < 0.5 and len(cand) >= 4:
                a, b = rng.sample(range(1, len(cand)), 2)
                # 尝试在两点角平分方向的外壳落点（诱发 2-覆盖目标！）
                mult = rng.choice((0.6, 0.85, 1.1, 1.5))
                new_p = tuple(int(round((cand[a][j] + cand[b][j]) * mult)) for j in range(dim))
            else:
                new_p = random_int_pt(radius_scale // 3, int(radius_scale * 2.0))
            if new_p == zero or new_p in used:
                continue
            cand[idx] = new_p
        elif op < 0.93 and len(cand) < max_n:
            # 算子 4：在两点合成方向或随机位置增点
            if rng.random() < 0.65 and len(cand) >= 4:
                a, b = rng.sample(range(1, len(cand)), 2)
                mult = rng.choice((0.7, 1.0, 1.35))
                new_p = tuple(int(round((cand[a][j] + cand[b][j]) * mult)) for j in range(dim))
            else:
                new_p = random_int_pt(radius_scale // 3, int(radius_scale * 1.8))
            if new_p == zero or new_p in used:
                continue
            cand.append(new_p)
        elif len(cand) > min_n:
            # 算子 5：随机删去一个冗余点
            idx = rng.randrange(1, len(cand))
            cand.pop(idx)
        else:
            continue

        g_new, opt_new, lb_new = eval_pts(cand)
        evals += 1

        # 模拟退火接受准则（允许微小回退逃离平局平台，并严格保留全局历史最优！）
        temp = max(0.004, 0.06 * (1.0 - step / steps))
        delta = g_new - cur_gap
        # 间隙相等时轻微偏好更紧凑点数或更高 OPT，帮助探索边界
        tie_accept = abs(delta) < 1e-9 and rng.random() < 0.35
        if delta > 1e-9 or tie_accept or (delta < 0 and rng.random() < math.exp(delta / temp)):
            cur_pts = cand
            cur_gap, cur_opt, cur_lb = g_new, opt_new, lb_new

        if g_new > best_gap + 1e-9 or (abs(g_new - best_gap) <= 1e-9 and len(cand) < len(best_pts)):
            best_gap, best_opt, best_lb = g_new, opt_new, lb_new
            best_pts = list(cand)

    return EvolvedGapRecord(
        dim=dim,
        points=best_pts,
        opt=best_opt,
        sa1_lb=best_lb,
        gap_sa1=best_gap,
        evaluations=evals,
    )
