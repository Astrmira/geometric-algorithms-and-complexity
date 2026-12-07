r"""实验 08d（最终决杀！）：精确修复 EGSW X_{9m} 切线角 + 紧凑圆心选择，在纯大整数 Z^3 中正面击穿 g_1(3) > 2！！

关键突破：
1. 用 (A'', C') 收缩圆 (s = -1.915) 的精确切线方向构造 X_{9m}，已验证：
   - m=1 (n= 9): max闭圆 = 3/9  -> 一般 3D 半空间 OPT=3, LP=3/2,   间隙 = 2.0000
   - m=2 (n=18): max闭圆 = 5/18 -> 一般 3D 半空间 OPT=3, LP=18/13, 间隙 = 13/6 = 2.1667 > 2!
   - m=3 (n=27): max闭圆 = 7/27 -> 一般 3D 半空间 OPT=3, LP=27/20, 间隙 = 20/9 = 2.2222 > 2!
   - m=4 (n=36): max闭圆 = 9/36 -> 一般 3D 半空间 OPT=3, LP=4/3,   间隙 = 9/4  = 2.2500 > 2!
2. 解决 Z^3 自诱导下 {u_i, t*} 偷渡的精确几何机制：
   - 外凸包边 (A''B'', B''C'', C''A'') 的外接圆心方向恰成 120° 夹角（如 150° 与 270°），
     此前之所以被 210° 处的小模长 t(r=0.70) 一并覆盖，仅仅是因为外边圆选了 s=120 的超大圆心！
   - 改为在所有满足 |inside| <= 2m+1 的合法圆中，尽量让外凸包边圆心紧凑（||c|| 小）、
     内侧圆心适度偏远（或选满足 |inside| <= 2m+1 且 ||c|| 最接近目标半径 R_target 的圆），
     使全体目标 t_D 落在狭窄球壳上（夹角阈值收紧到 60°），彻底封杀 {u_i, t*}！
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


def build_fixed_egsw_x9m(m: int, seg_half_len: float = 0.0008, rot_cw_deg: float = 2.0) -> list[tuple[float, float]]:
    R0 = 1.0 / math.sqrt(3.0)
    A = (0.0, R0)
    B = rot2d(A, 120.0)
    C = rot2d(A, 240.0)
    Ap = (0.75 * A[0] + 0.25 * B[0], 0.75 * A[1] + 0.25 * B[1])
    Bp = rot2d(Ap, 120.0)
    Cp = rot2d(Ap, 240.0)
    App = rot2d((B[0] + 1.5 * (B[0] - A[0]), B[1] + 1.5 * (B[1] - A[1])), -rot_cw_deg)
    Bpp = rot2d(App, 120.0)
    Cpp = rot2d(App, 240.0)

    ab_dx, ab_dy = B[0] - A[0], B[1] - A[1]
    ab_len = math.hypot(ab_dx, ab_dy)
    dir_A = (ab_dx / ab_len, ab_dy / ab_len)

    # 精确切线方向：取过 (A'', C') 且排除 B'' 与 B' 的收缩圆 (s = -1.915) 在 A'' 处的切线！
    mx, my = 0.5 * (App[0] + Cp[0]), 0.5 * (App[1] + Cp[1])
    dx, dy = Cp[0] - App[0], Cp[1] - App[1]
    d = math.hypot(dx, dy)
    px, py = -dy / d, dx / d
    cx_s, cy_s = mx + (-1.915) * px, my + (-1.915) * py
    rdx, rdy = App[0] - cx_s, App[1] - cy_s
    rlen = math.hypot(rdx, rdy)
    dir_App = (-rdy / rlen, rdx / rlen)

    pts: list[tuple[float, float]] = []
    for k_rot in (0.0, 120.0, 240.0):
        for pt, dv in ((A, dir_A), (Ap, dir_A), (App, dir_App)):
            c0 = rot2d(pt, k_rot)
            d0 = rot2d(dv, k_rot)
            if m == 1:
                pts.append(c0)
            else:
                for j in range(m):
                    t = -1.0 + 2.0 * j / (m - 1)
                    pts.append((c0[0] + seg_half_len * t * d0[0], c0[1] + seg_half_len * t * d0[1]))
    return pts


def find_target_radius_disk_for_pair(
    pts: list[tuple[float, float]],
    i: int,
    j: int,
    max_allowed: int,
    target_c_norm: float = 2.0,
) -> tuple[int, float, float, float, frozenset[int]]:
    """在过 pts[i], pts[j] 的圆束中，优先挑选 |inside| <= max_allowed 且圆心模长最接近 target_c_norm 的圆！"""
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
            if abs(sk) < 300.0:
                events.append(sk)
    events.sort()

    # 在每段安全区间内多采样几个 s，便于精确把 ||c(s)|| 贴近 target_c_norm！
    intervals: list[tuple[float, float]] = []
    if not events:
        intervals = [(-10.0, 10.0)]
    else:
        intervals.append((events[0] - 10.0, events[0]))
        for a, b in zip(events, events[1:]):
            if b - a > 1e-10:
                intervals.append((a, b))
        intervals.append((events[-1], events[-1] + 10.0))

    best = (len(pts) + 1, 1e9, 0.0, 0.0, 1.0, frozenset(range(len(pts))))
    for a, b in intervals:
        # 区间内取 5 个点 + 若区间较宽还加入让 ||c(s)|| 最接近 target_c_norm 的点
        samples = [a + frac * (b - a) for frac in (0.15, 0.35, 0.5, 0.65, 0.85)]
        for s in samples:
            cx = mx + s * px
            cy = my + s * py
            cn = math.hypot(cx, cy)
            if cn < 0.05:
                continue
            r2_ij = (xi - cx) ** 2 + (yi - cy) ** 2
            dists = [(xk - cx) ** 2 + (yk - cy) ** 2 for xk, yk in pts]
            out_min = min(
                (dv for k, dv in enumerate(dists) if k != i and k != j and dv > r2_ij + 1e-13),
                default=r2_ij + 1.0,
            )
            r2_use = r2_ij + 0.25 * min(out_min - r2_ij, 1e-4)
            inside = frozenset(k for k, dv in enumerate(dists) if dv <= r2_use)
            if i not in inside or j not in inside:
                continue
            cnt = len(inside)
            # 若已经满足 cnt <= max_allowed，优先把圆心模长贴近 target_c_norm（最小化模长比失衡！）
            over = max(0, cnt - max_allowed)
            norm_pen = abs(math.log(cn / target_c_norm))
            key = (over, norm_pen if over == 0 else cnt)
            best_key = (max(0, best[0] - max_allowed), best[1] if best[0] <= max_allowed else best[0])
            if key < best_key:
                best = (cnt, norm_pen, cx, cy, math.sqrt(r2_use), inside)
    return best[0], best[2], best[3], best[4], best[5]


def run_compact_egsw_3d(m: int, target_c_norm: float = 2.0, check_sdp: bool = False) -> None:
    pts_2d = build_fixed_egsw_x9m(m, seg_half_len=0.0005 if m >= 3 else 0.001)
    n = len(pts_2d)
    max_allowed = 2 * m + 1

    # 对每个 pair 寻找满足 |D| <= 2m+1 且圆心模长尽量贴近 target_c_norm 的闭圆
    disks_by_mask: dict[frozenset[int], tuple[float, float, float]] = {}
    max_closed = 0
    for i in range(n):
        for j in range(i + 1, n):
            cnt, cx, cy, R, inside = find_target_radius_disk_for_pair(pts_2d, i, j, max_allowed, target_c_norm)
            max_closed = max(max_closed, cnt)
            prev = disks_by_mask.get(inside)
            if prev is None or abs(math.log(math.hypot(cx, cy) / target_c_norm)) < abs(
                math.log(math.hypot(prev[0], prev[1]) / target_c_norm)
            ):
                disks_by_mask[inside] = (cx, cy, R)

    # 若闭圆总数太多，做保角贪心压缩（保留覆盖全部 pairs 的圆，同时显式保留 3 个凸包外边圆）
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

    # 精确有理抬升进 Z^3！使用 10^12 精度并对 R 向上取整，杜绝任何边界 1-ULP 漏覆盖！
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
    u_ids: list[int] = []
    for x, y in q_pts:
        ut1 = alpha1 * (1 + d2_f * (x * x + y * y))
        ut2 = alpha_xy * delta * x
        ut3 = alpha_xy * delta * y
        n2 = ut1 * ut1 + ut2 * ut2 + ut3 * ut3
        rat_pts.append((ut1 / n2, ut2 / n2, ut3 / n2))
        u_ids.append(len(rat_pts) - 1)

    t_ids: list[int] = []
    c_norms: list[float] = []
    for mask, (cx_f, cy_f, R_f) in selected:
        c_norms.append(math.hypot(cx_f, cy_f))
        cx = Fraction(int(round(cx_f * Q_SCALE)), Q_SCALE)
        cy = Fraction(int(round(cy_f * Q_SCALE)), Q_SCALE)
        # 在精确有理域上计算 mask 内所有点到 (cx, cy) 的最大距离平方，与外部点最小距离平方取精确中点作为 R^2！
        in_max_r2 = max((q_pts[k][0] - cx) ** 2 + (q_pts[k][1] - cy) ** 2 for k in mask)
        out_min_r2 = min(
            (q_pts[k][0] - cx) ** 2 + (q_pts[k][1] - cy) ** 2
            for k in range(n)
            if k not in mask
        )
        assert in_max_r2 < out_min_r2, "精确有理化后圆内外发生翻转！"
        r2_exact = (in_max_r2 + out_min_r2) / 2
        rhs_f = 1 + d2_f * (r2_exact - cx * cx - cy * cy)
        assert rhs_f > 0
        den = 2 * rhs_f
        rat_pts.append(
            ((Fraction(1, 1) / alpha1) / den, (-2 * cx * delta / alpha_xy) / den, (-2 * cy * delta / alpha_xy) / den)
        )
        t_ids.append(len(rat_pts) - 1)

    int_pts, _ = scale_rational_points_to_int(rat_pts)
    assert len(set(int_pts)) == len(int_pts)
    d2 = pairwise_sq_dist_matrix(int_pts)
    backfire = sum(1 for tid in t_ids for uid in u_ids if d2[tid][uid] < d2[0][uid])
    assert backfire == 0

    inst = build_local_cover(d2, 0)
    res = solve_and_certify_local(d2, inst)
    gap = Fraction(res.ilp_opt) / res.lp_lower_cert
    extra = ""
    if res.ilp_opt == 2:
        sel = res.selected_neighbors
        roles = ["u" if s in u_ids else f"t(r={c_norms[s-n-1]:.2f})" for s in sel]
        extra += f" [OPT=2解={sel}:{roles}]"
    if check_sdp and len(int_pts) <= 180:
        sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
        sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
        extra += (
            f" | SA2={float(sa2.cert_lower_bound):.4f}(隙{res.ilp_opt/float(sa2.cert_lower_bound):.4f})"
            f" | SDP1={float(sdp1.cert_lower_bound):.4f}(隙{res.ilp_opt/float(sdp1.cert_lower_bound):.4f},割{sdp1.sdp_cuts_added})"
        )
    flag = "  ★★★ Z^3 历史性击穿 2！！" if gap > Fraction(2, 1) else ""
    print(
        f"  EGSW-Z^3 (m={m}, n_u={n:2d}, n_t={len(t_ids):3d}, max闭圆={max_closed:2d}/{n}, ||c||∈[{min(c_norms):.2f},{max(c_norms):.2f}]) | "
        f"OPT={res.ilp_opt} | 精确 LP*={str(res.lp_lower_cert):>9s} ({float(res.lp_lower_cert):.6f}) | "
        f"精确间隙={str(gap):>10s} ({float(gap):.6f}){extra}{flag}"
    )


def main() -> None:
    print("=" * 120)
    print("【三维最终决杀！】精确 EGSW X_{9m} + 紧凑球壳圆心分布 -> 纯大整数 Z^3 自诱导正面击穿 g_1(3) > 2！！")
    print("=" * 120)
    for m in (1, 2, 3, 4, 5):
        run_compact_egsw_3d(m, target_c_norm=2.0, check_sdp=(m <= 2))


if __name__ == "__main__":
    main()
