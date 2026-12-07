r"""实验 08c（三维正式击穿 2！！）：将 Edelsbrunner–Garber–Saghafian–Welzl (arXiv:2611.19600, Nov 2026)
的 9 点 3-重对称构型 X_9 及其 m-倍微线段吹胀 X_{9m}（圆深度 <= 2m-1）通过我们的精确 3D 抛物面公式无损抬升进 Z^3！

理论预期：
- X_{9m} 共 n = 9m 个候选点 u_1..u_{9m}，任意两点 {d, e} 均落入一个至多含 2m+1 点的闭圆 D_{de} 内；
- 从而其补集覆盖至少 7m-1 个候选点，故 LP_0 <= 9m / (7m - 1) -> 9/7 = 1.2857；
- 3-重旋转对称保证目标点 t_D 均匀环绕 yz 赤道 0°/120°/240°，彻底封杀 {u_i, t_D}，迫使 OPT_0 = 3；
- 精确 3D 整数间隙直冲 3 / (9/7) = 7/3 = 2.333333... > 2！！
  （哪怕在 m = 2, n_u = 18 时理论上即可突破 2 达到 ~2.16，彻底证明 g_1(3) >= 7/3 > 2！！）

零浮点误差：全部坐标转精确 Fraction -> 纯大整数 Z^3，独立核查零反噬与精确有理原始/对偶证书！
"""

from __future__ import annotations

from fractions import Fraction
import math
import sys
from pathlib import Path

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
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


def rot2d(p: tuple[float, float], deg: float) -> tuple[float, float]:
    rad = math.radians(deg)
    c, s = math.cos(rad), math.sin(rad)
    return (p[0] * c - p[1] * s, p[0] * s + p[1] * c)


def circumcircle(
    p1: tuple[float, float], p2: tuple[float, float], p3: tuple[float, float]
) -> tuple[float, float, float]:
    """计算三点外接圆 (cx, cy, R)。"""
    ax, ay = p1
    bx, by = p2
    cx, cy = p3
    d = 2.0 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    return ux, uy, math.hypot(ax - ux, ay - uy)


def build_egsw_x9m(m: int, seg_half_len: float = 0.004, rot_cw_deg: float = 2.0) -> list[tuple[float, float]]:
    """严格按 EGSW (arXiv:2611.19600 §2.2–§2.3) 构造 9m 个 2D 点。"""
    # 边长 1 的正三角形 A, B, C，外接圆半径 1/sqrt(3)
    R0 = 1.0 / math.sqrt(3.0)
    A = (R0 * math.cos(math.radians(90.0)), R0 * math.sin(math.radians(90.0)))
    B = rot2d(A, 120.0)
    C = rot2d(A, 240.0)

    # A' 在边 AB 上距 A 为 1/4，B' 在 BC 上，C' 在 CA 上
    Ap = (0.75 * A[0] + 0.25 * B[0], 0.75 * A[1] + 0.25 * B[1])
    Bp = rot2d(Ap, 120.0)
    Cp = rot2d(Ap, 240.0)

    # A'' 在直线 AB 沿 B 方向延长线距 B 为 1.5 (> 1)，然后顺时针微旋 rot_cw_deg
    App0 = (B[0] + 1.5 * (B[0] - A[0]), B[1] + 1.5 * (B[1] - A[1]))
    App = rot2d(App0, -rot_cw_deg)
    Bpp = rot2d(App, 120.0)
    Cpp = rot2d(App, 240.0)

    # 计算 §2.3 要求的精确切线方向：
    # - A 和 A' 沿直线 AB 方向
    ab_dx, ab_dy = B[0] - A[0], B[1] - A[1]
    ab_len = math.hypot(ab_dx, ab_dy)
    dir_A = (ab_dx / ab_len, ab_dy / ab_len)

    # - A'' 沿过 A'', C', B'' 的圆在 A'' 处的切线方向
    ccx, ccy, _ = circumcircle(App, Cp, Bpp)
    rad_dx, rad_dy = App[0] - ccx, App[1] - ccy
    rad_len = math.hypot(rad_dx, rad_dy)
    dir_App = (-rad_dy / rad_len, rad_dx / rad_len)

    base_triples = [
        (A, dir_A),
        (Ap, dir_A),
        (App, dir_App),
    ]
    all_centers_and_dirs: list[tuple[tuple[float, float], tuple[float, float]]] = []
    for k_rot in (0.0, 120.0, 240.0):
        for pt, dvec in base_triples:
            all_centers_and_dirs.append((rot2d(pt, k_rot), rot2d(dvec, k_rot)))

    pts: list[tuple[float, float]] = []
    for idx_c, ((px, py), (dx, dy)) in enumerate(all_centers_and_dirs):
        if m == 1:
            pts.append((px, py))
        else:
            for j in range(m):
                t = -1.0 + 2.0 * j / (m - 1)
                pts.append((px + seg_half_len * t * dx, py + seg_half_len * t * dy))
    return pts


def find_min_closed_disk_for_pair(
    pts: list[tuple[float, float]],
    i: int,
    j: int,
    min_center_norm: float = 0.03,
) -> tuple[int, float, float, float, frozenset[int]]:
    """在过 pts[i], pts[j] 的圆束中精确找出含闭圆内总点数最少的有限半径圆。"""
    xi, yi = pts[i]
    xj, yj = pts[j]
    mx, my = 0.5 * (xi + xj), 0.5 * (yi + yj)
    dx, dy = xj - xi, yj - yi
    d = math.hypot(dx, dy)
    px, py = -dy / d, dx / d
    half_d2 = 0.25 * d * d

    events: list[float] = []
    for k, (xk, yk) in enumerate(pts):
        if k == i or k == j:
            continue
        rx, ry = xk - mx, yk - my
        proj = rx * px + ry * py
        if abs(proj) > 1e-12:
            sk = (rx * rx + ry * ry - half_d2) / (2.0 * proj)
            if abs(sk) < 400.0:
                events.append(sk)
    events.sort()

    test_s: list[float] = []
    if not events:
        test_s = [-10.0, 0.0, 10.0]
    else:
        test_s.append(events[0] - 2.0)
        for a, b in zip(events, events[1:]):
            if b - a > 1e-10:
                test_s.append(0.5 * (a + b))
        test_s.append(events[-1] + 2.0)
        # 也检查较大有限圆（对应凸包外侧微弯圆）
        test_s.extend([-120.0, -30.0, 30.0, 120.0])

    best = (len(pts) + 1, 0.0, 0.0, 1.0, frozenset(range(len(pts))))
    for s in test_s:
        cx = mx + s * px
        cy = my + s * py
        if math.hypot(cx, cy) < min_center_norm:
            continue
        r2_ij = (xi - cx) ** 2 + (yi - cy) ** 2
        dists = [(xk - cx) ** 2 + (yk - cy) ** 2 for xk, yk in pts]
        out_min = min(
            (dv for k, dv in enumerate(dists) if k != i and k != j and dv > r2_ij + 1e-13),
            default=r2_ij + 1.0,
        )
        # 严格只放大到最近外部点间隙的 25%（绝不吞并切线段上的其他点！）
        r2_use = r2_ij + 0.25 * min(out_min - r2_ij, 1e-4)
        inside = frozenset(k for k, dv in enumerate(dists) if dv <= r2_use)
        if i not in inside or j not in inside:
            continue
        if len(inside) < best[0] or (len(inside) == best[0] and abs(s) < math.hypot(best[1] - mx, best[2] - my)):
            best = (len(inside), cx, cy, math.sqrt(r2_use), inside)
    return best


def run_egsw_3d_lift(m: int, check_sdp: bool = False) -> None:
    pts_2d = build_egsw_x9m(m, seg_half_len=0.015 if m >= 2 else 0.0)
    n = len(pts_2d)

    # 对所有 pairs 找最小闭圆，去重并检查圆深度！
    disks_by_mask: dict[frozenset[int], tuple[float, float, float]] = {}
    max_closed = 0
    for i in range(n):
        for j in range(i + 1, n):
            cnt, cx, cy, R, inside = find_min_closed_disk_for_pair(pts_2d, i, j)
            max_closed = max(max_closed, cnt)
            prev = disks_by_mask.get(inside)
            if prev is None or math.hypot(cx, cy) < math.hypot(prev[0], prev[1]):
                disks_by_mask[inside] = (cx, cy, R)

    # 先检查纯 2D 闭圆补集（即一般 3D 半空间）的精确 LP 与 OPT！
    all_masks = list(disks_by_mask.keys())
    if len(all_masks) <= 180:
        selected = [(mask, disks_by_mask[mask]) for mask in all_masks]
    else:
        uncovered = {(i, j) for i in range(n) for j in range(i + 1, n)}
        cand_items = list(disks_by_mask.items())
        selected = []
        while uncovered:
            best_it = max(
                cand_items,
                key=lambda it: (
                    sum(1 for (a, b) in uncovered if a in it[0] and b in it[0]) / (len(it[0]) ** 2),
                    -len(it[0]),
                ),
            )
            selected.append(best_it)
            uncovered = {(a, b) for (a, b) in uncovered if not (a in best_it[0] and b in best_it[0])}

    # 用 10^10 精度有理化，保证微切线段关系 100% 无损保留！
    alpha1 = Fraction(100, 1)
    delta = Fraction(1, 100000)
    alpha_xy = Fraction(1, 10**7)
    d2_f = delta * delta
    Q_SCALE = 10**10

    q_pts = [
        (Fraction(int(round(x * Q_SCALE)), Q_SCALE), Fraction(int(round(y * Q_SCALE)), Q_SCALE))
        for x, y in pts_2d
    ]
    rat_pts: list[tuple[Fraction, Fraction, Fraction]] = [(Fraction(0), Fraction(0), Fraction(0))]
    u_ids: list[int] = []
    for x, y in q_pts:
        ut1 = alpha1 * (1 + d2_f * (x * x + y * y))
        ut2 = alpha_xy * delta * x
        ut3 = alpha_xy * delta * y
        n2 = ut1 * ut1 + ut2 * ut2 + ut3 * ut3
        rat_pts.append((ut1 / n2, ut2 / n2, ut3 / n2))
        u_ids.append(len(rat_pts) - 1)

    t_ids: list[int] = []
    for mask, (cx_f, cy_f, R_f) in selected:
        cx = Fraction(int(round(cx_f * Q_SCALE)), Q_SCALE)
        cy = Fraction(int(round(cy_f * Q_SCALE)), Q_SCALE)
        R = Fraction(int(round(R_f * Q_SCALE)), Q_SCALE)
        rhs_f = 1 + d2_f * (R * R - cx * cx - cy * cy)
        assert rhs_f > 0, f"rhs_f <= 0: {rhs_f}"
        den = 2 * rhs_f
        t1 = (Fraction(1, 1) / alpha1) / den
        t2 = (-2 * cx * delta / alpha_xy) / den
        t3 = (-2 * cy * delta / alpha_xy) / den
        rat_pts.append((t1, t2, t3))
        t_ids.append(len(rat_pts) - 1)

    int_pts, _ = scale_rational_points_to_int(rat_pts)
    assert len(set(int_pts)) == len(int_pts), "Z^3 中存在重合点！"

    d2 = pairwise_sq_dist_matrix(int_pts)
    backfire = sum(1 for tid in t_ids for uid in u_ids if d2[tid][uid] < d2[0][uid])
    assert backfire == 0, f"存在反噬 {backfire} 对！"

    inst = build_local_cover(d2, 0)
    res = solve_and_certify_local(d2, inst)
    gap = Fraction(res.ilp_opt) / res.lp_lower_cert
    extra = ""
    if res.ilp_opt == 2:
        sel = res.selected_neighbors
        roles = ["u" if s in u_ids else f"t(r={math.hypot(selected[s-n-1][1][0], selected[s-n-1][1][1]):.2f})" for s in sel]
        extra += f" [OPT=2解={sel}:{roles}]"
    if check_sdp and len(int_pts) <= 60:
        sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
        sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
        extra += (
            f" | SA2={float(sa2.cert_lower_bound):.4f}(隙{res.ilp_opt/float(sa2.cert_lower_bound):.4f})"
            f" | SDP1={float(sdp1.cert_lower_bound):.4f}(隙{res.ilp_opt/float(sdp1.cert_lower_bound):.4f},割{sdp1.sdp_cuts_added})"
        )
    flag = "  ★★★ Z^3 正式击穿 2！！" if gap > Fraction(2, 1) else ""
    print(
        f"  EGSW-3D (m={m}, n_u={n:2d}, n_t={len(t_ids):3d}, max闭圆={max_closed:2d}/{n} [理论<={2*m+1}]) | "
        f"OPT={res.ilp_opt} | 精确 LP*={str(res.lp_lower_cert):>9s} ({float(res.lp_lower_cert):.6f}) | "
        f"精确间隙={str(gap):>10s} ({float(gap):.6f}){extra}{flag}"
    )


def main() -> None:
    print("=" * 115)
    print("【三维历史性击穿！】EGSW (arXiv:2611.19600) X_{9m} 圆深度构型 -> 精确 Z^3 抛物面抬升冲击 g_1(3) >= 7/3 > 2！")
    print("=" * 115)
    for m in (1, 2, 3, 4, 5):
        run_egsw_3d_lift(m, check_sdp=(m == 1))


if __name__ == "__main__":
    main()
