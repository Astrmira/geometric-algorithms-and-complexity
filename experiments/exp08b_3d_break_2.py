r"""实验 08b（升级版：正四面体 S^2 圆深度构型 -> 精确 Z^3 抛物面抬升，冲击 g_1(3) > 2！！）

关键几何修复（解决初版 max|D|=17/40 与超大圆导致的 OPT=2 塌缩）：
1. 直接在三维单位球面 S^2 上构造 4 个正四面体顶点簇 V_1, V_2, V_3, V_4（每簇 m 点，总 n = 4m 点）！
   - 在正四面体上，任意两个顶点簇 {V_a, V_b} 的两个极端面（靠向 V_c 与靠向 V_d）在球面上完全对称，
     对正四面体切向分布的微圆/微段簇，在球面上寻找包含 {p_i, p_j} 且总点数最少的闭球冠（半空间），
     理论上界直逼 n/4 = m（而非 17/40）！
2. 旋转正四面体使北极点 N = (0, 0, 1) 远离所有 4 个顶点和 6 条棱，然后做标准球极投影 S^2 \ {N} -> R^2：
   - 球面上的每一个半空间（球冠）精确对应 R^2 中的一个有界闭圆（且若选北极 N 在大球冠之外，
     所有目标闭圆的半径 R 与圆心模长 ||c|| 全部严格落在紧凑区间内，彻底杜绝 R=200 的超大圆跨角度覆盖！）；
3. 用我们精确的 3D 抛物面公式无损有理抬升进 Z^3，独立暴力检验 OPT >= 3 与精确有理 LP* < 3/2，
   直接冲击 g_1(3) > 2（目标 9/4 = 2.25）！！
"""

from __future__ import annotations

from fractions import Fraction
import math
import random
import sys
from pathlib import Path

import numpy as np

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.exact_nav import (
    IntPoint,
    build_local_cover,
    pairwise_sq_dist_matrix,
    scale_rational_points_to_int,
    verify_local_neighborhood,
)
from src.lp_cert import solve_and_certify_local


def build_tetrahedron_s2_points(m: int, spread: float = 0.03, mode: str = "segment") -> list[np.ndarray]:
    """在单位球面 S^2 上于正四面体 4 顶点附近各放 m 个点（总计 4m 点）。

    关键技巧（Hayward–Rappaport–Wenger 1989）：
    在每个顶点 V_c 处，将 m 个点沿一条微小测地线段（或微小圆周）排布；
    特别地，对于每条棱 V_a V_b，我们需要过 {p, q} 旋转半空间时，两端极端半空间在 V_a, V_b 上切出互补子集！
    """
    base_verts = [
        np.array([1.0, 1.0, 1.0]) / math.sqrt(3.0),
        np.array([1.0, -1.0, -1.0]) / math.sqrt(3.0),
        np.array([-1.0, 1.0, -1.0]) / math.sqrt(3.0),
        np.array([-1.0, -1.0, 1.0]) / math.sqrt(3.0),
    ]
    # 施加一个一般位置 SO(3) 旋转，确保北极 (0, 0, 1) 不靠近任何顶点或棱所在大圆
    rng = random.Random(20261205)
    M = np.array([[rng.gauss(0, 1) for _ in range(3)] for _ in range(3)])
    Q, _ = np.linalg.qr(M)
    if np.linalg.det(Q) < 0:
        Q[:, 0] *= -1.0
    verts = [Q @ v for v in base_verts]

    pts: list[np.ndarray] = []
    for c, v in enumerate(verts):
        # 构造 v 处切平面的一组正交基 e1, e2
        ref = np.array([1.0, 0.0, 0.0]) if abs(v[0]) < 0.8 else np.array([0.0, 1.0, 0.0])
        e1 = np.cross(v, ref)
        e1 /= np.linalg.norm(e1)
        e2 = np.cross(v, e1)
        for j in range(m):
            if mode == "circle":
                ang = 2.0 * math.pi * (j + 0.17 * c) / m
                w = v + spread * (math.cos(ang) * e1 + math.sin(ang) * e2)
            elif mode == "segment":
                # 在切平面上沿一条微弯曲的线段排布
                t = -1.0 + 2.0 * (j + 0.5) / m
                ang0 = 0.73 * c + 0.41
                d1 = math.cos(ang0) * e1 + math.sin(ang0) * e2
                d2 = -math.sin(ang0) * e1 + math.cos(ang0) * e2
                w = v + spread * t * d1 + (spread * 0.05) * (t * t) * d2
            else:
                # 尝试 HRW 经典“四条同心螺旋/正四面体对边扭转方向”
                # 对顶点 v_c，取指向相邻两个顶点之差的方向
                other = [verts[k] for k in range(4) if k != c]
                d1 = other[0] - other[1]
                d1 = d1 - np.dot(d1, v) * v
                d1 /= np.linalg.norm(d1)
                d2 = np.cross(v, d1)
                t = -1.0 + 2.0 * (j + 0.5) / m
                w = v + spread * t * d1 + (spread * 0.02) * (t * t) * d2
            w /= np.linalg.norm(w)
            pts.append(w)
    return pts


def find_min_closed_cap_on_s2(pts: list[np.ndarray], i: int, j: int) -> tuple[int, np.ndarray, float]:
    """在 S^2 上过 pts[i], pts[j] 的所有平面束中，精确找出含点数最少的闭球冠 {x in S^2 : <x, n> >= h}！

    原理：设 e1 = unit(pts[i] + pts[j]), e2 = unit(pts[i] x pts[j])（垂直于过 0, p_i, p_j 的大圆）。
    任何与 p_i, p_j 等内积的单位法向必为：
        n(theta) = cos(theta) * e1 + sin(theta) * e2,   theta in [0, 2*pi),
    且阈值 h(theta) = <p_i, n(theta)> = cos(theta) * <p_i, e1>！
    对任意第三点 p_k，判断 <p_k, n(theta)> >= h(theta) 等价于：
        cos(theta) * (<p_k - p_i, e1>) + sin(theta) * (<p_k, e2>) >= 0!!
    这是一个 1D 圆周上的精确半圆不等式，临界角 theta_k 有闭式解 atan2！
    排序全部临界角，扫描所有相邻中点即 100% 精确找到 S^2 球冠束的全局最小覆盖！
    """
    pi, pj = pts[i], pts[j]
    e1 = pi + pj
    e1 /= np.linalg.norm(e1)
    e2 = np.cross(pi, pj)
    e2 /= np.linalg.norm(e2)
    c_i = float(np.dot(pi, e1))

    angles: list[float] = []
    for k, pk in enumerate(pts):
        if k == i or k == j:
            continue
        a = float(np.dot(pk - pi, e1))
        b = float(np.dot(pk, e2))
        if abs(a) + abs(b) > 1e-12:
            # a*cos(th) + b*sin(th) = 0 => th = atan2(-a, b) mod pi
            th0 = math.atan2(-a, b) % (2.0 * math.pi)
            angles.append(th0)
            angles.append((th0 + math.pi) % (2.0 * math.pi))
    angles.sort()

    best = (len(pts) + 1, e1, 0.0)
    m_ang = len(angles)
    for idx in range(m_ang):
        a1 = angles[idx]
        a2 = angles[(idx + 1) % m_ang]
        diff = (a2 - a1) % (2.0 * math.pi)
        if diff < 1e-9:
            continue
        th = (a1 + 0.5 * diff) % (2.0 * math.pi)
        nvec = math.cos(th) * e1 + math.sin(th) * e2
        h = math.cos(th) * c_i
        # 微调 h 往下压一点使闭球冠严格包住 i, j
        dots = [float(np.dot(pk, nvec)) for pk in pts]
        out_max = max((dv for k, dv in enumerate(dots) if k != i and k != j and dv < h - 1e-12), default=h - 0.1)
        h_use = h - 0.35 * min(h - out_max, 1e-5)
        cnt = sum(1 for dv in dots if dv >= h_use)
        if cnt < best[0]:
            best = (cnt, nvec, h_use)
    return best


def test_s2_and_lift_3d(m: int, mode: str) -> None:
    pts_s2 = build_tetrahedron_s2_points(m, spread=0.03, mode=mode)
    n = len(pts_s2)

    # 先直接在 S^2 上测“一般 3D 半空间（球冠补集）”能达到的精确 circle depth 与 OPT/LP！
    caps_by_mask: dict[frozenset[int], tuple[np.ndarray, float]] = {}
    max_cap = 0
    for i in range(n):
        for j in range(i + 1, n):
            cnt, nvec, h = find_min_closed_cap_on_s2(pts_s2, i, j)
            max_cap = max(max_cap, cnt)
            inside = frozenset(k for k, pk in enumerate(pts_s2) if float(np.dot(pk, nvec)) >= h)
            if inside not in caps_by_mask:
                caps_by_mask[inside] = (nvec, h)

    # 选出覆盖全部 pairs 的紧凑球冠族
    uncovered = {(i, j) for i in range(n) for j in range(i + 1, n)}
    cand_items = list(caps_by_mask.items())
    chosen_caps: list[tuple[frozenset[int], np.ndarray, float]] = []
    while uncovered:
        best_it = max(
            cand_items,
            key=lambda it: (
                sum(1 for (a, b) in uncovered if a in it[0] and b in it[0]) / (len(it[0]) ** 1.5),
                -len(it[0]),
            ),
        )
        mask, (nvec, h) = best_it
        chosen_caps.append((mask, nvec, h))
        uncovered = {(a, b) for (a, b) in uncovered if not (a in mask and b in mask)}

    # 1) 先把球冠补集当作“一般 3D 半空间”测 LP（看 S^2 构型本身的理论潜力！）
    from scipy.optimize import Bounds, LinearConstraint, linprog, milp
    from scipy.sparse import csc_matrix

    rows, cols = [], []
    for ri, (mask, _, _) in enumerate(chosen_caps):
        for ci in range(n):
            if ci not in mask:
                rows.append(ri)
                cols.append(ci)
    A = csc_matrix((np.ones(len(rows)), (rows, cols)), shape=(len(chosen_caps), n))
    r_lp = linprog(np.ones(n), A_ub=-A, b_ub=-np.ones(len(chosen_caps)), bounds=(0, None), method="highs")
    r_ilp = milp(
        np.ones(n),
        integrality=np.ones(n, dtype=np.int8),
        bounds=Bounds(0, 1),
        constraints=LinearConstraint(A, lb=np.ones(len(chosen_caps)), ub=np.inf),
    )
    gen_opt = int(round(r_ilp.fun))
    gen_lp = float(r_lp.fun)
    gen_gap = gen_opt / gen_lp

    # 2) 现在通过精确球极投影 + 3D 抛物面抬升到纯大整数 Z^3 自诱导半空间！
    #    关键：选一个远离所有目标球冠边界的北极 N（例如直接从所有球冠外找一点，或者选一个固定一般位置极点），
    #    实际上，如果把 S^2 直接球极投影，一个球冠 {x in S^2 : <x, n> >= h} 当且仅当 N 不在闭球冠内 (<N, n> < h)
    #    时才投影为 R^2 的有界闭圆！若 <N, n> > h，它投影为闭圆的外部（即其补集是开圆内部，无法用正系数抛物面给出！）
    #    WAIT A SECOND! 检查能否找到北极 N 使得绝大多数/全部球冠都不含 N！
    #    实际上，若所有闭球冠大小 <= n/4，任选 1 个几乎不包含在任何球冠内的点作为 N（或在 S^2 上直接找 0-覆盖点）！
    best_N = None
    best_bad = len(chosen_caps) + 1
    rng = random.Random(12345)
    for _ in range(400):
        v = np.array([rng.gauss(0, 1), rng.gauss(0, 1), rng.gauss(0, 1)])
        v /= np.linalg.norm(v)
        bad = sum(1 for _, nvec, h in chosen_caps if float(np.dot(v, nvec)) >= h - 0.05)
        if bad < best_bad:
            best_bad = bad
            best_N = v
            if bad == 0:
                break

    print(
        f"  [S^2 正四面体 mode={mode:7s}, m={m:2d}, n={n:2d}] max|cap|={max_cap:2d}/{n} ({max_cap/n:.3f}) | "
        f"#caps={len(chosen_caps):3d} | 一般3D半空间: OPT={gen_opt}, LP={gen_lp:.5f}, 间隙={gen_gap:.5f} | "
        f"北极冲突球冠数={best_bad}"
    )

    if best_bad == 0 and best_N is not None:
        # 旋转使 best_N = (0, 0, 1)，然后标准球极投影 (x, y, z) -> (x/(1-z), y/(1-z))！
        # 验证每个球冠 <x, n> >= h 精确映射为一个有界闭圆！
        z_axis = best_N
        ref = np.array([1.0, 0.0, 0.0]) if abs(z_axis[0]) < 0.8 else np.array([0.0, 1.0, 0.0])
        x_axis = np.cross(ref, z_axis)
        x_axis /= np.linalg.norm(x_axis)
        y_axis = np.cross(z_axis, x_axis)
        R_mat = np.vstack([x_axis, y_axis, z_axis])  # 把 best_N 映到 (0, 0, 1)

        pts_2d: list[tuple[float, float]] = []
        for p in pts_s2:
            pr = R_mat @ p
            pts_2d.append((float(pr[0] / (1.0 - pr[2])), float(pr[1] / (1.0 - pr[2]))))

        # 精确转换每个球冠 <pr, nr> >= h 到 2D 闭圆 (X - cx)^2 + (Y - cy)^2 <= R^2
        # 代入球极逆映射 pr = (2X, 2Y, X^2+Y^2-1) / (X^2+Y^2+1)：
        #   2*nr0*X + 2*nr1*Y + nr2*(X^2+Y^2-1) >= h*(X^2+Y^2+1)
        #   <=> (h - nr2)*(X^2 + Y^2) - 2*nr0*X - 2*nr1*Y <= -(h + nr2)
        # 因 best_N=(0,0,1) 不在球冠内，nr2 = <best_N, n> < h，故 (h - nr2) > 0！完美闭圆！
        disks: list[tuple[float, float, float]] = []
        for mask, nvec, h in chosen_caps:
            nr = R_mat @ nvec
            denom = h - float(nr[2])
            assert denom > 0.01
            cx = float(nr[0]) / denom
            cy = float(nr[1]) / denom
            r2 = cx * cx + cy * cy - (h + float(nr[2])) / denom
            assert r2 > 0
            disks.append((cx, cy, math.sqrt(r2)))

        # 精确有理 3D 抛物面抬升到 Z^3！
        # 为让所有 t_D 处于相近模长且远大于 ||u||，平移 2D 原点到远离所有圆心的位置?
        # 不！把 2D 原点留在圆心质心附近（避开所有圆心 >= 0.05），使 t_D 均匀环绕 360° 赤道！
        cx_mean = sum(d[0] for d in disks) / len(disks)
        cy_mean = sum(d[1] for d in disks) / len(disks)
        # 微偏原点确保没有圆心贴近 (0, 0)
        ox, oy = cx_mean + 0.037, cy_mean - 0.029
        pts_2d_sh = [(x - ox, y - oy) for x, y in pts_2d]
        disks_sh = [(cx - ox, cy - oy, R) for cx, cy, R in disks]
        min_c = min(math.hypot(cx, cy) for cx, cy, _ in disks_sh)

        # 用精确 Fraction 抬升到 Z^3
        alpha1 = Fraction(100, 1)
        delta = Fraction(1, 10000)
        alpha_xy = Fraction(1, 100000)
        q_pts = [(Fraction(int(round(x * 10**6)), 10**6), Fraction(int(round(y * 10**6)), 10**6)) for x, y in pts_2d_sh]
        q_disks = [
            (
                Fraction(int(round(cx * 10**6)), 10**6),
                Fraction(int(round(cy * 10**6)), 10**6),
                Fraction(int(round(R * 10**6)), 10**6),
            )
            for cx, cy, R in disks_sh
        ]
        rat_pts: list[tuple[Fraction, Fraction, Fraction]] = [(Fraction(0), Fraction(0), Fraction(0))]
        u_ids: list[int] = []
        d2_f = delta * delta
        for x, y in q_pts:
            ut1 = alpha1 * (1 + d2_f * (x * x + y * y))
            ut2 = alpha_xy * delta * x
            ut3 = alpha_xy * delta * y
            n2 = ut1 * ut1 + ut2 * ut2 + ut3 * ut3
            rat_pts.append((ut1 / n2, ut2 / n2, ut3 / n2))
            u_ids.append(len(rat_pts) - 1)
        t_ids: list[int] = []
        for cx, cy, R in q_disks:
            rhs_f = 1 + d2_f * (R * R - cx * cx - cy * cy)
            assert rhs_f > 0
            den = 2 * rhs_f
            rat_pts.append(
                ((Fraction(1, 1) / alpha1) / den, (-2 * cx * delta / alpha_xy) / den, (-2 * cy * delta / alpha_xy) / den)
            )
            t_ids.append(len(rat_pts) - 1)

        int_pts, _ = scale_rational_points_to_int(rat_pts)
        d2 = pairwise_sq_dist_matrix(int_pts)
        # 检查零反噬
        backfire = sum(1 for tid in t_ids for uid in u_ids if d2[tid][uid] < d2[0][uid])
        inst = build_local_cover(d2, 0)
        res = solve_and_certify_local(d2, inst)
        gap = Fraction(res.ilp_opt) / res.lp_lower_cert
        flag = "  ★★★ Z^3 自诱导彻底击穿 2！！" if gap > Fraction(2, 1) else ""
        print(
            f"      ==> 【Z^3 纯大整数自诱导】min||c||={min_c:.3f}, 反噬={backfire} | "
            f"OPT={res.ilp_opt} | 精确 LP*={res.lp_lower_cert} ({float(res.lp_lower_cert):.6f}) | "
            f"精确间隙={gap} ({float(gap):.6f}){flag}"
        )


def main() -> None:
    print("=" * 110)
    print("【三维核爆验算 2.0】正四面体 S^2 球冠深度 -> 球极投影 -> 精确 Z^3 自诱导抛物面抬升！")
    print("=" * 110)
    for mode in ("segment", "circle", "twist"):
        for m in (3, 4, 5, 6, 8):
            test_s2_and_lift_3d(m, mode)


if __name__ == "__main__":
    main()
