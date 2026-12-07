"""实验 07e：两大精确核验！

1. 【单圆周 S^1 终极审计】检验我们在推导单圆周证明时刚发现的潜在反例家族：
   在圆周 R / 6Z 上放非均匀 L = 3s + 1（如 31 点、40 点）或模拟退火任意非均匀点集，
   验证单圆周 S^1 的精确上确界究竟是 9/7 (1.285714) 还是能被 k=4 (如 40/31 = 1.2903) 甚至 4/3 打破！
2. 【全平面 g_1(2) = 2 定理双引擎检验】
   - 检验我们刚手推的“最大面积最小击中集 + Radon 4点无三覆盖引理 (k>=4)”和“空三角形引理 (k=3)”；
   - 检验二维双曲线族 H_m 的精确 SA_2 / SDP_1 闭式公式 m(m+1)/(m^2 - m + 1) 与最小径向尺度比！
"""

from __future__ import annotations

from fractions import Fraction
import math
import random
import sys
from pathlib import Path

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp
from scipy.sparse import csc_matrix

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix, scale_rational_points_to_int
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1


def eval_circle_angles(angles_mod6: list[float]) -> tuple[float, int, float]:
    """在周长为 6 的圆周 R / 6Z 上精确计算开区间距离 < 1 的支配集 OPT 与 LP。"""
    pts = sorted(a % 6.0 for a in angles_mod6)
    n = len(pts)
    rows, cols = [], []
    for i in range(n):
        ai = pts[i]
        for j in range(n):
            diff = abs(ai - pts[j])
            d = min(diff, 6.0 - diff)
            if d < 1.0 - 1e-12:
                rows.append(i)
                cols.append(j)
    A = csc_matrix((np.ones(len(rows)), (rows, cols)), shape=(n, n))
    c = np.ones(n)
    r_lp = linprog(c, A_ub=-A, b_ub=-np.ones(n), bounds=(0, None), method="highs")
    r_ilp = milp(
        c,
        integrality=np.ones(n, dtype=np.int8),
        bounds=Bounds(0, 1),
        constraints=LinearConstraint(A, lb=np.ones(n), ub=np.inf),
    )
    opt = int(round(r_ilp.fun))
    lp = float(r_lp.fun)
    return opt / lp, opt, lp


def audit_single_circle_nonuniform() -> None:
    print("=" * 100)
    print("【测试 1】单圆周 S^1 (R/6Z) 深度非均匀冲击：检验 9/7 在单圆周上是否真的不可破！")
    print("=" * 100)
    best_by_opt: dict[int, tuple[float, str]] = {}

    def rec(angles: list[float], label: str) -> None:
        g, opt, lp = eval_circle_angles(angles)
        prev = best_by_opt.get(opt)
        if prev is None or g > prev[0] + 1e-9:
            best_by_opt[opt] = (g, f"{label} | n={len(angles)}, OPT={opt}, LP={lp:.6f}")

    # 1. 所有正多边形 m = 3..45
    for m in range(3, 46):
        rec([6.0 * i / m for i in range(m)], f"正{m}边形")

    # 2. 专门冲击 L = 3s + 1 的交替大小间隔构型（如 31 点分成 10 大 21 小等）
    for s in (4, 5, 6, 7, 8, 9, 10, 11, 12):
        L = 3 * s + 1
        for n_big in (3, 4, 5, 6, 7, s):
            for big_w in (0.25, 0.35, 0.45, 0.55, 0.7, 0.9, 1.05):
                if n_big * big_w >= 5.9:
                    continue
                small_w = (6.0 - n_big * big_w) / (L - n_big)
                gaps = [small_w] * L
                for k in range(n_big):
                    idx = (k * L) // n_big
                    gaps[idx] = big_w
                angs = []
                cur = 0.0
                for gw in gaps:
                    angs.append(cur)
                    cur += gw
                rec(angs, f"非均匀交替(L={L},big={n_big}x{big_w})")

    # 3. 高强度单圆周模拟退火（专门锁定 OPT=3 与 OPT=4，n=7..35！）
    rng = random.Random(20261205)
    for target_opt in (3, 4):
        best_g = 0.0
        best_angs: list[float] = []
        for r_idx in range(15):
            n = rng.choice((7, 10, 13, 16, 19, 22, 25, 28, 31, 34))
            if r_idx % 2 == 0:
                angs = [6.0 * i / n + rng.uniform(-0.15, 0.15) for i in range(n)]
            else:
                angs = [rng.uniform(0.0, 6.0) for _ in range(n)]
            g, o, lp = eval_circle_angles(angs)
            sc = g + (10.0 if o == target_opt else -1.0 * abs(o - target_opt))
            if o == target_opt and g > best_g:
                best_g, best_angs = g, list(angs)
            for step in range(300):
                cand = list(angs)
                temp = max(0.001, 0.05 * (1.0 - step / 300))
                i = rng.randrange(len(cand))
                cand[i] = (cand[i] + rng.gauss(0.0, 0.25 * (0.1 + temp * 10))) % 6.0
                cg, co, clp = eval_circle_angles(cand)
                csc = cg + (10.0 if co == target_opt else -1.0 * abs(co - target_opt))
                if csc >= sc or rng.random() < math.exp((csc - sc) / temp):
                    angs, g, o, lp, sc = cand, cg, co, clp, csc
                    if o == target_opt and g > best_g:
                        best_g, best_angs = g, list(angs)
        rec(best_angs, f"单圆周退火(锁定OPT={target_opt})")

    for opt in sorted(best_by_opt):
        g, info = best_by_opt[opt]
        flag = "  ★★★ 突破 9/7！！" if g > 9.0 / 7.0 + 1e-6 else ""
        print(f"  OPT={opt} | 最高间隙 = {g:.6f} | {info}{flag}")


def audit_hyperbola_min_aspect_and_sdp1() -> None:
    print("\n" + "=" * 100)
    print("【测试 2】二维双曲线族 H_m 的精确 SA_2 / SDP_1 闭式检验 + 最小径向纵横比 r_max / r_min 探测")
    print("=" * 100)

    # 1. 验证闭式 SA_2 = SDP_1 = m(m+1)/(m^2 - m + 1)
    for m in (2, 3, 4, 5, 6, 7):
        a_base = Fraction(10, 1)
        step = Fraction(1, 100)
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
        d2 = pairwise_sq_dist_matrix(int_pts)
        inst = build_local_cover(d2, 0)
        sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
        sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
        pred = Fraction(m * (m + 1), m * m - m + 1)
        print(
            f"  H_{m}: 预测闭式 m(m+1)/(m^2-m+1) = {str(pred):>6s} ({float(pred):.6f}) | "
            f"实测 SA_2 = {float(sa2.cert_lower_bound):.6f} | "
            f"实测 SDP_1 = {float(sdp1.cert_lower_bound):.6f} (割数={sdp1.sdp_cuts_added})"
        )

    # 2. 探测多小的径向尺度比 r_max / r_min 就能实现 2 - 2/(m+1) -> 2！
    print("\n  【最小径向纵横比 r_max / r_min 扫描（固定 m = 10，目标精确间隙 = 20/11 = 1.818182）】")
    m = 10
    for a_num in (12, 14, 15, 16, 17, 18, 20, 25, 30, 50):
        a_base = Fraction(a_num, 10)
        step = Fraction(1, 500)
        a_list = [a_base + i * step for i in range(m)]
        min_ex = min(
            (a_list[j] - a_list[i]) ** 2 / (a_list[i] * a_list[j])
            for i in range(m)
            for j in range(m)
            if i != j
        )
        eps = min_ex / 2
        rat_pts = [(Fraction(0), Fraction(0))]
        for a in a_list:
            den = a * a + Fraction(1, 1) / (a * a)
            rat_pts.append((a / den, (Fraction(1, 1) / a) / den))
        sc_t = Fraction(4, 1) + 2 * eps
        for a in a_list:
            rat_pts.append(((Fraction(1, 1) / a) / sc_t, a / sc_t))
        int_pts, _ = scale_rational_points_to_int(rat_pts)
        d2 = pairwise_sq_dist_matrix(int_pts)
        inst = build_local_cover(d2, 0)
        res = solve_and_certify_local(d2, inst)
        r_vals = [math.hypot(float(p[0]), float(p[1])) for p in int_pts[1:]]
        aspect = max(r_vals) / min(r_vals)
        gap = Fraction(res.ilp_opt) / res.lp_lower_cert
        print(
            f"    a_base={float(a_base):4.1f} | r_max/r_min = {aspect:6.3f} | "
            f"OPT={res.ilp_opt} | LP={res.lp_lower_cert} | 间隙={gap} ({float(gap):.6f})"
        )


if __name__ == "__main__":
    audit_single_circle_nonuniform()
    audit_hyperbola_min_aspect_and_sdp1()
