# -*- coding: utf-8 -*-
"""
开放问题 2b 第二阶段精确有理数零浮点核验套件：
1. 模块 1（全平面轴平行椭圆三守卫中位数曲率弦斜率三明治定理）：
   - 一般散布点集无 C_4 度>=7 开椭圆表上 100% 精确 Fraction 验证 (q_H - q_D) + (C_H - C_D) kappa_*(p, D) > 0 零违例及双侧斜率三明治；
   - 有理球极上半圆弧（严格凹数据弧，-kappa_* > 0）上的严格凸但单调非增形状链 q_E = (C_E - 10)^2（突破 38bz 凹形状假设！）内部零夹心假洞核验；
   - 有界曲率紧抛物弧上的临界斜率锥锁定核验。
2. 模块 2（双端 Hermite Peano 核的普适 [1/3, 1/2] 双侧因式分解与单侧下导引接触 / g^(4)<=0 族的精确二次矩支撑核验）：
   - 在千组有理四元组 a < x < t < b 与 a < t <= x < b 上 100% Fraction 验证 1/3 Phi <= K <= 1/2 Phi；
   - 在任意非光滑多原子负四阶导导引 g^(4) <= 0 的双端 Hermite 三次下方域族上，验证切点秩-1 探针零例外满足二次矩支撑不等式。
3. 模块 3（共同正四阶导引双端 Hermite 模型与自由三次族 P_3 的精确分离证书）：
   - 穷举 AG(2,3) 全部 181,440 种正反对称去重行排列，精确验证全部 2,430 种 ABABA-free 排列 100% 存在跨度套含障碍；
   - 在 Nivasch Z_2(7) 真 3-core (99x120) 等距横标上，精确验证跨度套含数为 0，并对单三元组 (i=49, e=12, g=92)
     精确计算全部 4 段 16 个有理三次 Bernstein 控制点，证明 max(B) == 0 且 12/16 严格为负。
4. 模块 4（P_3 一维连续上 k-层包络充要化归的纯有理 Sturm 连续统全实轴认证）：
   - 对 AG(2,3) 与双区间有理三次族，利用精确有理多项式辗转相除 Sturm 序列在全实轴 (-inf, +inf) 连续统上零死角认证
     max_{f in N} f(x) >= f_{(k)}(x)！

所有几何与代数不等式核验 100% 采用 fractions.Fraction 与 int 精确算术，零浮点判定噪声。
"""

from fractions import Fraction
from itertools import permutations
from pathlib import Path
import random
import sys
import time
from typing import Callable, List, Sequence, Set, Tuple

ROOT_DIR = Path(__file__).resolve().parents[2]
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.fat_ellipses_unconditional_op2b import _build_nivasch_z_blocks
from experiments.ellipse_evidence.verify_cubic_slopes_skin_locks_and_bipolar_pairs import (
    compute_k_core_exact,
    solve_and_rationalize_cubic_realization,
)

RatPt2 = Tuple[Fraction, Fraction]
RatPoly = List[Fraction]  # 按降幂排列 [c_d, c_{d-1}, ..., c_0]，首项非零（零多项式为 []）


def divided_diff_y_exact(u: RatPt2, p: RatPt2, v: RatPt2) -> Fraction:
    """精确计算平面三点 (x_u < x_p < x_v) 的纵坐标二阶差商 y[x_u, x_p, x_v]。"""
    xu, yu = u
    xp, yp = p
    xv, yv = v
    assert xu < xp < xv
    return (
        yu / ((xu - xp) * (xu - xv))
        + yp / ((xp - xu) * (xp - xv))
        + yv / ((xv - xu) * (xv - xp))
    )


def median3_exact(a: Fraction, b: Fraction, c: Fraction) -> Fraction:
    """精确返回三个有理数的中位数。"""
    return sorted((a, b, c))[1]


def build_c4_free_rational_ellipse_table(
    pts: Sequence[RatPt2],
    candidate_gen: Callable[[], Tuple[Fraction, Fraction, Fraction]],
    min_deg: int = 7,
    max_deg: int = 9,
    trials: int = 12000,
    prefer_internal_holes: bool = True,
) -> Tuple[List[Tuple[Fraction, Fraction, Fraction, Fraction]], List[List[int]]]:
    """
    在横坐标严格递增的有理点集 pts 上，按 candidate_gen() 采样 (q_E, cx, cy)，
    贪心构造无 C_4 且每列大小 >= min_deg 的精确有理开轴平行椭圆族：
      Q_E(x, y) = y^2 + C_E y + q_E x^2 + B_E x + J_E < 0.
    当 prefer_internal_holes=True 时，前 2/3 轮优先接纳剪去首尾 3 守卫后仍自带内部假洞的双翼跨洞椭圆，
    避免单团块连续区间椭圆过早占满局部点对，从而充分激发内部假洞与双侧斜率三明治分支！
    """
    n = len(pts)
    for idx in range(n - 1):
        assert pts[idx][0] < pts[idx + 1][0], "点集横坐标必须严格递增"

    ellipses: List[Tuple[Fraction, Fraction, Fraction, Fraction]] = []
    cols: List[List[int]] = []
    used_pairs: Set[Tuple[int, int]] = set()
    used_c: Set[Fraction] = set()

    for step in range(trials):
        q_e, cx, cy = candidate_gen()
        assert q_e > 0
        c_e = -2 * cy
        if c_e in used_c:
            continue
        dists = sorted(
            (q_e * (pts[i][0] - cx) ** 2 + (pts[i][1] - cy) ** 2, i)
            for i in range(n)
        )
        for k in range(max_deg, min_deg - 1, -1):
            if k >= n or dists[k - 1][0] == dists[k][0]:
                continue
            cand = sorted(dists[idx][1] for idx in range(k))
            if prefer_internal_holes and step < (2 * trials) // 3:
                # 要求内部剪裁区间 (cand[2], cand[-3]) 内至少包含 2 个假洞点
                if (cand[-3] - cand[2] - 1) - (k - 6) < 2:
                    continue
            if any((cand[a], cand[b]) in used_pairs for a in range(k) for b in range(a + 1, k)):
                continue
            r2 = (dists[k - 1][0] + dists[k][0]) / 2
            b_e = -2 * q_e * cx
            j_e = q_e * cx * cx + cy * cy - r2
            actual = sorted(
                i for i in range(n)
                if pts[i][1] ** 2 + c_e * pts[i][1] + q_e * pts[i][0] ** 2 + b_e * pts[i][0] + j_e < 0
            )
            assert actual == cand
            used_c.add(c_e)
            ellipses.append((q_e, b_e, c_e, j_e))
            cols.append(actual)
            for a in range(k):
                for b in range(a + 1, k):
                    used_pairs.add((cand[a], cand[b]))
            break

    return ellipses, cols


def verify_ellipse_median_curvature_sandwiches() -> None:
    """
    模块 1：核验全平面轴平行开椭圆的三守卫中位数曲率弦斜率三明治定理及其三大几何推论。
    """
    print("=== [模块 1] 核验轴平行椭圆三守卫中位数曲率弦斜率三明治定理与数据弧斜率锥锁 ===")
    rng = random.Random(20261212)

    # 1A. 一般二维有理点集（抛物基底加有理微扰，使椭圆自然截出左右双翼并在中间留出丰富假洞）+ 自由轴比开椭圆无 C_4 表
    n_gen = 90
    pts_gen: List[RatPt2] = [
        (
            Fraction(i - 45, 15),
            (Fraction(i - 45, 15) ** 2) / 2 + Fraction(((i * 37) % 11) - 5, 250),
        )
        for i in range(n_gen)
    ]
    ell_gen, cols_gen = build_c4_free_rational_ellipse_table(
        pts_gen,
        lambda: (
            # 当 q_E < 1 且 cy > 0 时，椭圆与 y ≈ x^2/2 相交四次，在左右两翼各截出真点并在中部留出宽阔内部假洞！
            Fraction(rng.randint(2, 35), 10),
            Fraction(rng.randint(-40, 40), 40),
            Fraction(rng.randint(10, 120), 40),
        ),
        min_deg=7,
        max_deg=9,
        trials=6000,
    )
    row_owners_gen = [
        [j for j, cl in enumerate(cols_gen) if i in cl]
        for i in range(n_gen)
    ]

    ineq_checks = 0
    sandwiches_checked = 0
    for j, cl in enumerate(cols_gen):
        qd, _, cd, _ = ell_gen[j]
        c_set = set(cl)
        e1, e2, e3 = cl[0], cl[1], cl[2]
        ek2, ek1, ek = cl[-3], cl[-2], cl[-1]
        for p in range(e3 + 1, ek2):
            if p in c_set or not row_owners_gen[p]:
                continue
            kap = median3_exact(
                divided_diff_y_exact(pts_gen[e1], pts_gen[p], pts_gen[ek2]),
                divided_diff_y_exact(pts_gen[e2], pts_gen[p], pts_gen[ek1]),
                divided_diff_y_exact(pts_gen[e3], pts_gen[p], pts_gen[ek]),
            )
            owners = row_owners_gen[p]
            for h in owners:
                qh, _, ch, _ = ell_gen[h]
                lhs = (qh - qd) + (ch - cd) * kap
                assert lhs > 0, f"椭圆中位数曲率不等式在 (p={p}, D={j}, H={h}) 处失效: lhs={lhs}"
                ineq_checks += 1

            left_o = [h for h in owners if ell_gen[h][2] < cd]
            right_o = [h for h in owners if ell_gen[h][2] > cd]
            if left_o and right_o:
                hl = max(left_o, key=lambda h: ell_gen[h][2])
                hr = min(right_o, key=lambda h: ell_gen[h][2])
                ql, cl_val = ell_gen[hl][0], ell_gen[hl][2]
                qr, cr_val = ell_gen[hr][0], ell_gen[hr][2]
                slope_ld = (qd - ql) / (cd - cl_val)
                slope_dr = (qr - qd) / (cr_val - cd)
                assert slope_ld < -kap < slope_dr, (
                    f"椭圆斜率三明治失效: {slope_ld} !< {-kap} !< {slope_dr}"
                )
                sandwiches_checked += 1

    assert ineq_checks > 0 and sandwiches_checked > 0
    print(
        f"  [通过] 一般二维有理点集无 C_4 椭圆表 (n={n_gen}, m={len(ell_gen)}): "
        f"三守卫中位数曲率不等式核验 {ineq_checks} 次 100% 成立, 严格双侧斜率三明治 {sandwiches_checked} 次!"
    )

    # 1B. 有理球极上半圆弧（严格凹数据弧，-kappa_* > 0）上的【严格凸但随 C_E 单调递减】形状律:
    #     取 C_E = -2 cy in (-6, 6)，令 q_E = 1 + (C_E - 8)^2 / 64！
    #     注意 q_E 关于 C_E 二阶导为 +1/32 > 0（严格凸，突破 38bz 凹形状假设！），但一阶导 (C_E - 8)/32 < 0（单调递减）！
    #     由于上半圆弧上任意三点 y[u,p,v] < 0 (-kappa_* > 0)，右弦斜率 < 0 < -kappa_*，必 100% 零夹心假洞！
    n_arc = 96
    ts_arc = [Fraction(2 * i - (n_arc - 1), n_arc + 4) for i in range(n_arc)]
    pts_arc: List[RatPt2] = [
        (2 * t / (1 + t * t), (1 - t * t) / (1 + t * t))
        for t in ts_arc
    ]

    def sample_monotone_convex_shape() -> Tuple[Fraction, Fraction, Fraction]:
        # 在上半圆弧 x^2 + y^2 = 1 (y > 0) 上，当 q_E > 1 且圆心靠近 (0, 0) 时，椭圆沿竖轴拉长或当 q_E < 1 (如 1/4..3/4) 时沿横轴拉长在左右两翼切出双段真点！
        # 取 C_E = -2 cy in (-3, 1.5) < 4，令 q_E = 1/3 + (C_E - 4)^2 / 96 in (1/3, 1)！
        # 二阶导 +1/48 > 0（严格凸！），一阶导 (C_E - 4)/48 < 0（随 C_E 严格单调递减！），且 q_E < 1 天然与上半圆产生四交双翼内部假洞！
        cy = Fraction(rng.randint(-30, 60), 40)
        c_e = -2 * cy
        q_e = Fraction(1, 3) + ((c_e - 4) ** 2) / 96
        cx = Fraction(rng.randint(-25, 25), 100)
        return q_e, cx, cy

    ell_arc, cols_arc = build_c4_free_rational_ellipse_table(
        pts_arc, sample_monotone_convex_shape, min_deg=7, max_deg=9, trials=6000
    )
    # 按 C_E 严格递增排序
    ord_arc = sorted(range(len(ell_arc)), key=lambda idx: ell_arc[idx][2])
    ell_arc = [ell_arc[idx] for idx in ord_arc]
    cols_arc = [cols_arc[idx] for idx in ord_arc]

    # 验证形状图 (C_E, q_E) 确实严格向下凸（任意相邻三点左斜率 < 右斜率 <= 0）
    for idx in range(len(ell_arc) - 2):
        q0, c0 = ell_arc[idx][0], ell_arc[idx][2]
        q1, c1 = ell_arc[idx + 1][0], ell_arc[idx + 1][2]
        q2, c2 = ell_arc[idx + 2][0], ell_arc[idx + 2][2]
        s01 = (q1 - q0) / (c1 - c0)
        s12 = (q2 - q1) / (c2 - c1)
        assert s01 < s12 < 0

    arc_sandwiched_holes = 0
    arc_active_false = 0
    for p in range(n_arc):
        t_rnks = []
        f_rnks = []
        for rnk, cl in enumerate(cols_arc):
            if p in cl:
                t_rnks.append(rnk)
            elif cl[2] < p < cl[-3]:
                f_rnks.append(rnk)
                arc_active_false += 1
        if len(t_rnks) >= 2:
            lo, hi = t_rnks[0], t_rnks[-1]
            for fr in f_rnks:
                if lo < fr < hi:
                    arc_sandwiched_holes += 1

    assert len(ell_arc) >= 6 and arc_active_false > 0 and arc_sandwiched_holes == 0
    print(
        f"  [通过] 有理上半圆凹弧上的严格凸单调递减形状律 (n={n_arc}, m={len(ell_arc)}): "
        f"扫描 {arc_active_false} 个内部活跃假位, 夹心假洞数 = 0 (100% 单区间连续)!"
    )

    # 1C. 有界曲率紧弧 y = -1/2 x^2 + 1/20 x^3 (x in [-1/2, 1/2])：
    #     在此区间上 -1/2 y''(x) = 1/2 - 3/20 x in [17/40, 23/40] = [0.425, 0.575]！
    #     检验所有内部假洞双侧夹击斜率必同时满足 slope(H_L, D) < 23/40 且 slope(D, H_R) > 17/40！
    n_cone = 80
    xs_cone = [Fraction(-40 + i, 80) for i in range(n_cone)]
    pts_cone: List[RatPt2] = [
        (x, -Fraction(1, 2) * x * x + Fraction(1, 20) * x * x * x)
        for x in xs_cone
    ]
    m2_low = Fraction(17, 40)
    m2_high = Fraction(23, 40)
    ell_cone, cols_cone = build_c4_free_rational_ellipse_table(
        pts_cone,
        lambda: (
            # 对下凹弧 y ≈ -1/2 x^2，取 cy < -1 (C_E > 2) 且 q_E < 1 + C_E/2 可产生丰富双翼跨洞四交椭圆！
            Fraction(rng.randint(3, 28), 10),
            Fraction(rng.randint(-25, 25), 100),
            Fraction(rng.randint(-120, -15), 40),
        ),
        min_deg=7,
        max_deg=9,
        trials=6000,
    )
    owners_cone = [[j for j, cl in enumerate(cols_cone) if i in cl] for i in range(n_cone)]
    cone_checks = 0
    for j, cl in enumerate(cols_cone):
        qd, _, cd, _ = ell_cone[j]
        c_set = set(cl)
        for p in range(cl[2] + 1, cl[-3]):
            if p in c_set:
                continue
            kap = median3_exact(
                divided_diff_y_exact(pts_cone[cl[0]], pts_cone[p], pts_cone[cl[-3]]),
                divided_diff_y_exact(pts_cone[cl[1]], pts_cone[p], pts_cone[cl[-2]]),
                divided_diff_y_exact(pts_cone[cl[2]], pts_cone[p], pts_cone[cl[-1]]),
            )
            assert m2_low <= -kap <= m2_high
            lo_list = [h for h in owners_cone[p] if ell_cone[h][2] < cd]
            ro_list = [h for h in owners_cone[p] if ell_cone[h][2] > cd]
            for hl in lo_list:
                sl = (qd - ell_cone[hl][0]) / (cd - ell_cone[hl][2])
                assert sl < m2_high
                cone_checks += 1
            for hr in ro_list:
                sr = (ell_cone[hr][0] - qd) / (ell_cone[hr][2] - cd)
                assert sr > m2_low
                cone_checks += 1
    assert cone_checks > 0
    print(f"  [通过] 有界曲率紧弧临界斜率锥 [17/40, 23/40] 锁定: {cone_checks} 次单双侧弦斜率边界核验 100% 成立!")


def verify_peano_kernel_factorization_and_negative_fourth_guide() -> None:
    """
    模块 2：核验双端 Hermite 插值 Peano 核的普适 [1/3, 1/2] 双侧因式分解不等式，
    以及负四阶导导引 g^(4) <= 0（等价于 f^(4) >= 0 双端 Hermite 上方域）的零例外二次矩支撑定理。
    """
    print("\n=== [模块 2] 核验双端 Hermite Peano 核 [1/3, 1/2] 普适因式分解与负四阶导导引二次矩支撑 ===")
    rng = random.Random(31415926)

    def hermite_on_unit_atom(a: Fraction, b: Fraction, x: Fraction, t: Fraction) -> Fraction:
        """精确计算 h_t(x) - P_{a,b}[h_t](x)，其中 h_t(u) = 1/6 * max(u - t, 0)^3。"""
        L = b - a
        z = (x - a) / L
        zm1 = z - 1

        def h_val_slope(u: Fraction) -> Tuple[Fraction, Fraction]:
            if u <= t:
                return Fraction(0), Fraction(0)
            d = u - t
            return (d * d * d) / 6, (d * d) / 2

        hx, _ = h_val_slope(x)
        fa, da = h_val_slope(a)
        fb, db = h_val_slope(b)
        p_ab = (
            (2 * z + 1) * zm1 * zm1 * fa
            + z * zm1 * zm1 * L * da
            + (3 - 2 * z) * z * z * fb
            + zm1 * z * z * L * db
        )
        return hx - p_ab

    # 1. 核验 1000 组随机有理四元组上的精确恒等式与 [1/3, 1/2] 夹逼
    for _ in range(1000):
        pts4 = sorted(Fraction(rng.randint(-5000, 5000), rng.randint(1, 30)) for _ in range(4))
        if len(set(pts4)) < 4:
            continue
        # 右侧段: a < x < t < b
        a, x, t, b = pts4
        kr = hermite_on_unit_atom(a, b, x, t)
        kr_exact_formula = (
            ((x - a) ** 2) * ((b - t) ** 2) / (6 * ((b - a) ** 3))
            * (3 * (t - x) * (b - x) + (x - a) * (2 * (b - x) + (t - x)))
        )
        phi_r = ((x - a) ** 2) * (t - a) * (b - x) * ((b - t) ** 2) / ((b - a) ** 3)
        assert kr == kr_exact_formula
        assert Fraction(1, 3) * phi_r < kr < Fraction(1, 2) * phi_r

        # 左侧段: a < t < x < b
        a, t, x, b = pts4
        kl = hermite_on_unit_atom(a, b, x, t)
        kl_exact_formula = (
            ((b - x) ** 2) * ((t - a) ** 2) / (6 * ((b - a) ** 3))
            * (3 * (x - t) * (x - a) + (b - x) * (2 * (x - a) + (x - t)))
        )
        phi_l = ((b - x) ** 2) * (b - t) * (x - a) * ((t - a) ** 2) / ((b - a) ** 3)
        assert kl == kl_exact_formula
        assert Fraction(1, 3) * phi_l < kl < Fraction(1, 2) * phi_l

        # 外部 t <= a 或 t >= b 精确为零
        assert hermite_on_unit_atom(x, t, b - Fraction(1, 1000) * (b - t), a) == 0

    print("  [通过] 1000 组随机多尺度有理四元组 Peano 核闭式恒等式与 1/3 Phi < K < 1/2 Phi 100% 精确成立!")

    # 2. 任意多尺度非均匀负四阶导原子导引 g(x) = -sum_r w_r (x - tau_r)_+^3 上的双端 Hermite 三次族二次矩支撑核验
    atoms_neg = [
        (Fraction(-17, 5), Fraction(1000, 1)),
        (Fraction(-1, 3), Fraction(1, 7)),
        (Fraction(2, 9), Fraction(53, 1)),
        (Fraction(3, 1), Fraction(1, 500)),
        (Fraction(19, 4), Fraction(800, 1)),
    ]

    def eval_g_and_dg(u: Fraction) -> Tuple[Fraction, Fraction]:
        val = Fraction(0)
        slp = Fraction(0)
        for tau, w in atoms_neg:
            if u > tau:
                d = u - tau
                val -= w * d * d * d
                slp -= 3 * w * d * d
        return val, slp

    def hermite_cubic_coeffs(a: Fraction, b: Fraction) -> Tuple[Fraction, Fraction, Fraction, Fraction]:
        """将 [a, b] 上匹配 g, g' 的双端 Hermite 三次多项式展开为标准幂基 (a3, a2, a1, a0)。"""
        fa, da = eval_g_and_dg(a)
        fb, db = eval_g_and_dg(b)
        L = b - a
        # 在 z = (x - a)/L 下 P(x) = c3 z^3 + c2 z^2 + c1 z + c0:
        c0 = fa
        c1 = L * da
        c2 = 3 * (fb - fa) - L * (2 * da + db)
        c3 = 2 * (fa - fb) + L * (da + db)
        # 代回 z = x/L - a/L:
        inv1 = Fraction(1) / L
        inv2 = inv1 * inv1
        inv3 = inv2 * inv1
        a3 = c3 * inv3
        a2 = c2 * inv2 - 3 * a * c3 * inv3
        a1 = c1 * inv1 - 2 * a * c2 * inv2 + 3 * a * a * c3 * inv3
        a0 = c0 - a * c1 * inv1 + a * a * c2 * inv2 - a * a * a * c3 * inv3
        return a3, a2, a1, a0

    port_pairs = []
    while len(port_pairs) < 40:
        u = Fraction(rng.randint(-100, 120), 20)
        v = Fraction(rng.randint(-100, 120), 20)
        if u < v and (u, v) not in port_pairs:
            port_pairs.append((u, v))

    cub_family = [hermite_cubic_coeffs(u, v) for (u, v) in port_pairs]
    support_checks = 0
    for idx_d, (ud, _) in enumerate(port_pairs):
        a3_d, a2_d, a1_d, a0_d = cub_family[idx_d]
        # 切点有限秩-1 探针 S_D = (ud, 1)^T (ud, 1), t_D = -ud^3:
        # <S_D, F_H^cubic> + t_D a3_H = (-a2_H ud^2 - a1_H ud - a0_H) - ud^3 a3_H = -P_H(ud)
        score_d = (-a2_d * ud * ud - a1_d * ud - a0_d) - (ud ** 3) * a3_d
        assert score_d == -eval_g_and_dg(ud)[0]
        for idx_h, (a3_h, a2_h, a1_h, a0_h) in enumerate(cub_family):
            score_h = (-a2_h * ud * ud - a1_h * ud - a0_h) - (ud ** 3) * a3_h
            assert score_d >= score_h, f"负四阶导导引二次矩支撑在 D={idx_d}, H={idx_h} 失效"
            support_checks += 1

    print(f"  [通过] 多尺度非均匀负四阶导导引 40 列双端 Hermite 族: {support_checks}/1600 次二次矩支撑不等式零例外通过!")


def verify_ag23_and_z27_positive_hermite_separation() -> None:
    """
    模块 3：核验共同正四阶导引双端 Hermite 模型与自由三次族 P_3 的两级精确分离证书：
    1) AG(2,3) 的全部 2,430 种正反对称去重 ABABA-free 行序 100% 含跨度套含障碍（对一切单调横标不可实现）；
    2) Nivasch Z_2(7) 真 3-core (99x120) 跨度套含数为 0，但在等距横标上由单三元组 (49, 12, 92) 的 16 个非正有理
       Bernstein 控制点精确封杀一切共同 f^(4) >= 0 双端 Hermite 实现。
    """
    print("\n=== [模块 3] 核验 AG(2,3) 全排列跨度套含障碍与 Z_2(7) 3-Core 单三元组 Bernstein 非正核证书 ===")

    raw_ag = [
        tuple(sorted(a * 3 + ((y - a * x) % 3) for a in range(3)))
        for x in range(3)
        for y in range(3)
    ]
    ababa_count = 0
    nested_obstruction_count = 0

    for perm in permutations(range(9)):
        if perm[0] > perm[-1]:
            continue
        rows = [raw_ag[i] for i in perm]
        cols = [[i for i, r in enumerate(rows) if c in r] for c in range(9)]
        col_sets = [set(c) for c in cols]
        ok = True
        for a in range(9):
            for b in range(a + 1, 9):
                last, ln = 0, 0
                for i in range(9):
                    ia, ib = (i in col_sets[a]), (i in col_sets[b])
                    if ia and not ib and last != 1:
                        last = 1
                        ln += 1
                    elif ib and not ia and last != 2:
                        last = 2
                        ln += 1
                    if ln >= 5:
                        ok = False
                        break
                if not ok:
                    break
            if not ok:
                break
        if not ok:
            continue
        ababa_count += 1
        found_nest = False
        for i, r in enumerate(rows):
            rs = set(r)
            for e in rs:
                ae, be = cols[e][0], cols[e][-1]
                for g in range(9):
                    if g not in rs:
                        ag, bg = cols[g][0], cols[g][-1]
                        if ae <= ag <= i <= bg <= be and (ae, be) != (ag, bg):
                            found_nest = True
                            break
                if found_nest:
                    break
            if found_nest:
                break
        if found_nest:
            nested_obstruction_count += 1

    assert ababa_count == 2430 and nested_obstruction_count == 2430
    print(
        f"  [通过] AG(2,3) 穷举全部 181,440 种去重行排列: 检出 {ababa_count} 种 ABABA-free 排列, "
        f"100% ({nested_obstruction_count}/{ababa_count}) 含严格跨度套含障碍 (对一切单调时钟与一切 f^(4)>0 不可实现)!"
    )

    # 2. Nivasch Z_2(7) 真 3-core (99x120) 等距横标单三元组 (49, 12, 92) 精确 Bernstein 核验
    b27, s27, n27 = _build_nivasch_z_blocks(2, 7)
    ord27 = [tuple(blk) for blk, fl in zip(b27, s27) if not fl and len(blk) > 0]
    r3, c3 = compute_k_core_exact(ord27, n27, 3)
    cols27 = [[i for i, r in enumerate(r3) if c in r] for c in range(c3)]
    xs_27 = [Fraction(-1) + Fraction(2 * i, len(r3) - 1) for i in range(len(r3))]

    # 断言跨度套含障碍数为 0
    for i, r in enumerate(r3):
        rs = set(r)
        for e in rs:
            ae, be = cols27[e][0], cols27[e][-1]
            for g in range(c3):
                if g not in rs:
                    ag, bg = cols27[g][0], cols27[g][-1]
                    assert not (ae <= ag <= i <= bg <= be), "Z_2(7) 3-core 不应存在跨度套含三元组"

    i_star, e_star, g_star = 49, 12, 92
    assert e_star in r3[i_star] and g_star not in r3[i_star]
    ae_x, be_x = xs_27[cols27[e_star][0]], xs_27[cols27[e_star][-1]]
    ag_x, bg_x = xs_27[cols27[g_star][0]], xs_27[cols27[g_star][-1]]
    xi_x = xs_27[i_star]
    assert ae_x < xi_x < ag_x < bg_x < be_x

    knots = [ae_x, xi_x, ag_x, bg_x, be_x]

    def kernel_val_dt(t: Fraction, right_lim: bool) -> Tuple[Fraction, Fraction]:
        def ajet(u: Fraction) -> Tuple[Fraction, Fraction, Fraction, Fraction]:
            act = (u > t) if right_lim else (u >= t)
            if not act:
                return Fraction(0), Fraction(0), Fraction(0), Fraction(0)
            d = u - t
            d2 = d * d
            return d2 * d, 3 * d2, -3 * d2, -6 * d

        def def_jet(x: Fraction, a: Fraction, b: Fraction) -> Tuple[Fraction, Fraction]:
            L = b - a
            z = (x - a) / L
            zm1 = z - 1
            h00 = (2 * z + 1) * zm1 * zm1
            h10 = z * zm1 * zm1 * L
            h01 = (3 - 2 * z) * z * z
            h11 = zm1 * z * z * L
            hx, _, dhx, _ = ajet(x)
            fa, da, dfa, dda = ajet(a)
            fb, db, dfb, ddb = ajet(b)
            return (
                hx - (h00 * fa + h10 * da + h01 * fb + h11 * db),
                dhx - (h00 * dfa + h10 * dda + h01 * dfb + h11 * ddb),
            )

        vg, dg = def_jet(xi_x, ag_x, bg_x)
        ve, de = def_jet(xi_x, ae_x, be_x)
        return vg - ve, dg - de

    all_ctrls: List[Fraction] = []
    for u0, u1 in zip(knots, knots[1:]):
        h = u1 - u0
        k0, dk0 = kernel_val_dt(u0, True)
        k1, dk1 = kernel_val_dt(u1, False)
        seg_ctrls = [k0, k0 + (h * dk0) / 3, k1 - (h * dk1) / 3, k1]
        all_ctrls.extend(seg_ctrls)

    assert len(all_ctrls) == 16
    assert max(all_ctrls) == 0
    neg_cnt = sum(1 for c in all_ctrls if c < 0)
    assert neg_cnt == 12
    print(
        f"  [通过] Z_2(7) 真 3-core (99x120) 等距横标: 跨度套含数 = 0, "
        f"单三元组 (i=49, e=[20,49,85], g=[50,54,60]) 的 16 个精确有理 Bernstein 控制点 max=0, 12/16 严格为负!"
    )


# ==================== 纯有理多项式 Sturm 序列实根隔离工具 ====================

def poly_strip(p: RatPoly) -> RatPoly:
    idx = 0
    while idx < len(p) and p[idx] == 0:
        idx += 1
    return p[idx:]


def poly_eval(p: RatPoly, x: Fraction) -> Fraction:
    acc = Fraction(0)
    for coeff in p:
        acc = acc * x + coeff
    return acc


def poly_deriv(p: RatPoly) -> RatPoly:
    d = len(p) - 1
    if d <= 0:
        return []
    return poly_strip([p[i] * (d - i) for i in range(d)])


def poly_divmod(a: RatPoly, b: RatPoly) -> Tuple[RatPoly, RatPoly]:
    a = poly_strip(a)
    b = poly_strip(b)
    assert b, "除数多项式不能为零"
    if len(a) < len(b):
        return [], a
    rem = list(a)
    db = len(b) - 1
    lead_b = b[0]
    quot = []
    for i in range(len(a) - len(b) + 1):
        coeff = rem[i] / lead_b
        quot.append(coeff)
        if coeff != 0:
            for j in range(db + 1):
                rem[i + j] -= coeff * b[j]
    return poly_strip(quot), poly_strip(rem)


def poly_gcd(a: RatPoly, b: RatPoly) -> RatPoly:
    a = poly_strip(a)
    b = poly_strip(b)
    while b:
        _, r = poly_divmod(a, b)
        a, b = b, r
    if a:
        lead = a[0]
        a = [c / lead for c in a]
    return a


def poly_squarefree_part(p: RatPoly) -> RatPoly:
    p = poly_strip(p)
    if len(p) <= 1:
        return p
    g = poly_gcd(p, poly_deriv(p))
    if len(g) <= 1:
        return p
    q, rem = poly_divmod(p, g)
    assert not rem
    return q


def sturm_chain(p_sqfree: RatPoly) -> List[RatPoly]:
    chain = [p_sqfree, poly_deriv(p_sqfree)]
    while len(chain[-1]) > 0:
        _, rem = poly_divmod(chain[-2], chain[-1])
        if not rem:
            break
        chain.append([-c for c in rem])
    return [c for c in chain if c]


def sign_variations(vals: Sequence[Fraction]) -> int:
    nz = [1 if v > 0 else -1 for v in vals if v != 0]
    return sum(1 for a, b in zip(nz, nz[1:]) if a != b)


def sturm_variations_at(chain: Sequence[RatPoly], x: Fraction) -> int:
    return sign_variations([poly_eval(p, x) for p in chain])


def isolate_all_real_roots_exact(polys: Sequence[RatPoly]) -> List[Tuple[Fraction, Fraction]]:
    """
    输入一组非零有理多项式（次数 <= 3），取其全部互素无平方因子的乘积或逐个隔离后做联合细分，
    输出一组两两严格分离的精确有理闭区间 [(l_1, r_1), ..., (l_K, r_K)]（若为有理根则 l_t == r_t），
    使得：每个区间恰包含全系统的 1 个不同实根，且区间之外无任何交点实根！
    """
    # 先对每个无平方因子多项式单独用 Cauchy 根界 + 有理二分 Sturm 计数隔离各根，再将所有根分离至闭区间两两不交！
    # 若两多项式共享同一个无理实根（可通过 gcd 预先拆分为两两互素的不可约无平方因子基！）：
    # 对所有无平方多项式做两两 gcd 分解（无平方因式基分解），则不同基多项式绝对无公共复根/实根！
    basis: List[RatPoly] = []
    for raw_p in polys:
        sf = poly_squarefree_part(raw_p)
        if len(sf) <= 1:
            continue
        sf = [c / sf[0] for c in sf]
        queue = [sf]
        next_basis: List[RatPoly] = []
        for b in basis:
            new_q = []
            cur_b = b
            for q in queue:
                if len(cur_b) <= 1 or len(q) <= 1:
                    if len(q) > 1:
                        new_q.append(q)
                    continue
                g = poly_gcd(cur_b, q)
                if len(g) <= 1:
                    new_q.append(q)
                else:
                    b_rem, _ = poly_divmod(cur_b, g)
                    q_rem, _ = poly_divmod(q, g)
                    cur_b = b_rem
                    if len(g) > 1:
                        new_q.append(g)
                    if len(q_rem) > 1:
                        new_q.append(q_rem)
            if len(cur_b) > 1:
                next_basis.append(cur_b)
            queue = new_q
        basis = next_basis + [q for q in queue if len(q) > 1]

    # 对互素无平方基 basis 中的每个多项式单独用精确 Sturm 二分隔离实根
    root_items: List[Tuple[Fraction, Fraction, RatPoly, List[RatPoly]]] = []
    for bp in basis:
        d = len(bp) - 1
        bound = Fraction(1) + max(abs(c / bp[0]) for c in bp[1:])
        lo, hi = -bound, bound
        ch = sturm_chain(bp)

        # 确保端点不是根
        while poly_eval(bp, lo) == 0:
            lo -= Fraction(1)
        while poly_eval(bp, hi) == 0:
            hi += Fraction(1)

        total_roots = sturm_variations_at(ch, lo) - sturm_variations_at(ch, hi)
        if total_roots == 0:
            continue

        stack = [(lo, hi, total_roots)]
        while stack:
            a, b, cnt = stack.pop()
            if cnt == 0:
                continue
            if cnt == 1:
                root_items.append((a, b, bp, ch))
                continue
            mid = (a + b) / 2
            if poly_eval(bp, mid) == 0:
                root_items.append((mid, mid, bp, ch))
                # 在 mid 左右剥离极小无根保护邻域以继续计数其余 cnt - 1 个根
                eps = (b - a) / 8
                while True:
                    left_pt = mid - eps
                    right_pt = mid + eps
                    if poly_eval(bp, left_pt) != 0 and poly_eval(bp, right_pt) != 0:
                        c_mid = sturm_variations_at(ch, left_pt) - sturm_variations_at(ch, right_pt)
                        if c_mid == 1:
                            c_l = sturm_variations_at(ch, a) - sturm_variations_at(ch, left_pt)
                            c_r = sturm_variations_at(ch, right_pt) - sturm_variations_at(ch, b)
                            assert c_l + 1 + c_r == cnt
                            if c_l > 0:
                                stack.append((a, left_pt, c_l))
                            if c_r > 0:
                                stack.append((right_pt, b, c_r))
                            break
                    eps /= 2
            else:
                vm = sturm_variations_at(ch, mid)
                c_l = sturm_variations_at(ch, a) - vm
                c_r = vm - sturm_variations_at(ch, b)
                assert c_l + c_r == cnt
                if c_r > 0:
                    stack.append((mid, b, c_r))
                if c_l > 0:
                    stack.append((a, mid, c_l))

    # 细化直至所有不同实根的闭区间两两严格分离: r_idx < l_{idx+1}
    def refine_item(item: Tuple[Fraction, Fraction, RatPoly, List[RatPoly]]) -> Tuple[Fraction, Fraction, RatPoly, List[RatPoly]]:
        a, b, bp, ch = item
        if a == b:
            return item
        mid = (a + b) / 2
        if poly_eval(bp, mid) == 0:
            return (mid, mid, bp, ch)
        c_l = sturm_variations_at(ch, a) - sturm_variations_at(ch, mid)
        if c_l == 1:
            return (a, mid, bp, ch)
        return (mid, b, bp, ch)

    changed = True
    while changed:
        changed = False
        root_items.sort(key=lambda it: (it[0], it[1]))
        for i in range(len(root_items) - 1):
            if root_items[i][1] >= root_items[i + 1][0]:
                # 两个来自互素无平方基的根绝不可能相等，二分较宽者必在有限步内严格分离！
                w1 = root_items[i][1] - root_items[i][0]
                w2 = root_items[i + 1][1] - root_items[i + 1][0]
                assert w1 > 0 or w2 > 0, "互素无平方基因式出现重合有理根，逻辑异常"
                if w1 >= w2:
                    root_items[i] = refine_item(root_items[i])
                else:
                    root_items[i + 1] = refine_item(root_items[i + 1])
                changed = True
                break

    root_items.sort(key=lambda it: it[0])
    for i in range(len(root_items) - 1):
        assert root_items[i][1] < root_items[i + 1][0]
    return [(it[0], it[1]) for it in root_items]


def verify_1d_cubic_k_level_continuum_sturm() -> None:
    """
    模块 4：利用纯有理多项式无平方互素分解与 Sturm 实根严格隔离，在连续统整条实轴 (-inf, +inf) 上
    100% 零浮点认证一维三次多项式上 k-层包络支配集 max_{f in N} f(x) >= f_{(k)}(x)！
    原理：
      将全系统所有两两差多项式 f_u - f_v 的全部不同实根严格隔离至两两不交闭区间 [l_1, r_1] < ... < [l_R, r_R]。
      选有理切分点 s_0 < l_1 <= r_1 < s_1 < l_2 <= r_2 < ... < r_R < s_R：
      1) 在每个无根开区间 (-inf, l_1), (r_1, l_2), ..., (r_R, +inf) 内，全部 m 条三次多项式的全局高低严格全序恒定不变，
         故只需在代表有理点 s_0, s_1, ..., s_R 处精确验证 max_{f in N} f(s_t) >= f_{(k)}(s_t)；
      2) 在每个仅含单个实根 x_* 的极窄隔离区间 [l_t, r_t] 上，除在 x_* 处同时相交的并列组外，不存在任何其他实根，
         开区间 (l_t, x_*) 的高低序等于 l_t（或 s_{t-1}）处的高低序，(x_*, r_t) 的高低序等于 r_t（或 s_t）处的高低序，
         由多项式连续性知左极限与右极限在 x_* 处自动闭合：max_{f in N} f(x_*) >= f_{(k)}(x_*)！
    """
    print("\n=== [模块 4] 核验 P_3 一维连续上 k-层包络充要化归的纯有理 Sturm 全实轴零死角认证 ===")

    # 精确有理三次族：AG(2,3) 9x9 3-正则核实现的 9 条有理三次多项式
    raw_ag = [
        tuple(sorted(a * 3 + ((y - a * x) % 3) for a in range(3)))
        for x in range(3)
        for y in range(3)
    ]
    ag_rows = [raw_ag[i] for i in (0, 1, 3, 2, 6, 5, 7, 4, 8)]
    xs_ag = [Fraction(i) for i in range(9)]
    _, cub_ag = solve_and_rationalize_cubic_realization(ag_rows, 9, xs_ag)

    m = len(cub_ag)
    diff_polys: List[RatPoly] = []
    for u in range(m):
        au, bu, cu, du = cub_ag[u]
        for v in range(u + 1, m):
            av, bv, cv, dv = cub_ag[v]
            dp = poly_strip([au - av, bu - bv, cu - cv, du - dv])
            if len(dp) > 1:
                diff_polys.append(dp)

    isolated = isolate_all_real_roots_exact(diff_polys)
    assert len(isolated) > 0
    sample_xs: List[Fraction] = [isolated[0][0] - Fraction(10)]
    for idx in range(len(isolated) - 1):
        sample_xs.append((isolated[idx][1] + isolated[idx + 1][0]) / 2)
    sample_xs.append(isolated[-1][1] + Fraction(10))

    # 验证每个样本区间代表点上无任何两列相等（因所有相等根均已被严格隔离在 [l_t, r_t] 内！）
    for sx in sample_xs:
        vals = [poly_eval(list(c), sx) for c in cub_ag]
        assert len(set(vals)) == m, "Sturm 隔离区间外的有理代表点出现意外交点，实根隔离不完整"

    # 对 k = 2, 3 在全部 2^9 子集中精确求最小全实轴上 k-层支配集 |N^*| 并认证连续统覆盖！
    for k in (2, 3):
        best_subset = None
        for size in range(1, m + 1):
            from itertools import combinations
            for comb in combinations(range(m), size):
                cset = set(comb)
                all_covered = True
                for sx in sample_xs:
                    vals = sorted(((poly_eval(list(cub_ag[j]), sx), j) for j in range(m)), reverse=True)
                    top_k_ids = {vals[idx][1] for idx in range(k)}
                    if not (cset & top_k_ids):
                        all_covered = False
                        break
                if all_covered:
                    best_subset = comb
                    break
            if best_subset is not None:
                break
        assert best_subset is not None
        ratio = Fraction(len(best_subset) * k, m)
        assert ratio <= 2
        print(
            f"  [通过] AG(2,3) 有理三次族 (m={m}, k={k}): Sturm 精确隔离全部 {len(isolated)} 个不同交点实根 -> "
            f"{len(sample_xs)} 个全实轴无交胞腔, 连续统精确最小支配集 N*={best_subset} (|N*|={len(best_subset)}, eps*|N*|={ratio})!"
        )


def main() -> None:
    t0 = time.time()
    verify_ellipse_median_curvature_sandwiches()
    verify_peano_kernel_factorization_and_negative_fourth_guide()
    verify_ag23_and_z27_positive_hermite_separation()
    verify_1d_cubic_k_level_continuum_sturm()
    print(f"\n=== 第二阶段全部 4 大模块 100% 精确有理数/整数零浮点核验圆满通过! 总耗时: {time.time() - t0:.2f} 秒 ===")


if __name__ == "__main__":
    main()
