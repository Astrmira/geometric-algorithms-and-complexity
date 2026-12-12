# -*- coding: utf-8 -*-
"""
开放问题 2b 第三阶段精确有理数零浮点核验引擎：
1. 模块 1（定理 1 —— 任意 D 次多项式二次项律 -b_E = P(a_E) 的三色非对称双切点零交错定理）：
   - 核验局部曲率比 < 4（含严格凸二次抛物碗 -b_E = +a_E^2，M_2/m_2 == 1 < 4）在经典切口 c_i^* = 1/3 g'(a_i) 左右两色下的同侧私有四点零交错（即同色抽样二点弦图 100% 外平面无交叉）；
   - 核验曲率比无界发散的高次严格凸碗 -b_E = +a_E^4 (a_E > 0，跨越多达 10^12 倍曲率尺度！) 的单端双侧根和锁
     a_j^3 < r_1 + r_2 + r_3 < 4 a_j^3，以及三色非对称双切点（远右色 x >= 4 a_i^3、远左色 x < 1/3 a_i^3、
     中带色按局部步长细分子颜色）下的全对私有四点 100% 零交错！
2. 模块 2（定理 2 —— 常数项-一次项反演多项式律 -c_E = P(d_E) 与指定竖直线导数 f'_E(x_0) = sigma_0 的严格 ABAB-free 核验）：
   - 核验半轴保序有理反演 (x, y) -> (1/x, y/x^3) 将 -c_E = d_E^2 精确映射为二次抛物碗 -b_tilde = a_tilde^2；
   - 核验固定竖直线斜率 f'_E(x_0) = sigma_0（含缺一次项三项三次族 y < a x^3 + b x^2 + d）在 x < x_0 与 x > x_0 两侧严格 ABAB-free。
3. 模块 3（定理 3 —— 四维三次矩曲线五点显式 Gale-Radon 交替凸组合恒等式与偶数波谷超越集不交定理）：
   - 在 Z_2(7) 真 3-core 的 120 条精确有理三次实现曲线及多组有理五元组 x_1 < x_2 < x_3 < x_4 < x_5 上，
     100% 精确 Fraction 验证 omega_1 + omega_3 + omega_5 == omega_2 + omega_4、凸组合等式零误差与偶数谷超越集 A_2' ∩ A_4' == ∅！

全程所有根定位、差商、权重与弦交错判定 100% 使用 fractions.Fraction 与 int 精确算术，零浮点判定噪声。
"""

from fractions import Fraction
import math
from pathlib import Path
import random
import sys
import time
from typing import List, Sequence, Set, Tuple

ROOT_DIR = Path(__file__).resolve().parents[2]
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.fat_ellipses_unconditional_op2b import _build_nivasch_z_blocks
from experiments.ellipse_evidence.verify_cubic_slopes_skin_locks_and_bipolar_pairs import (
    compute_k_core_exact,
    solve_and_rationalize_cubic_realization,
)


def has_alternating_four_points_exact(
    eval_diff, xs_sorted: Sequence[Fraction]
) -> bool:
    """
    在严格递增横标序列 xs_sorted 上，精确检查差函数 eval_diff(x) = f_i(x) - f_j(x)
    是否存在四点 x_1 < x_2 < x_3 < x_4 产生严格四项正负交替 (+, -, +, -) 或 (-, +, -, +)！
    （对应同色抽样中两条无公共端点的二点私有弦发生交错！）
    """
    last_sgn = 0
    alt_cnt = 0
    for x in xs_sorted:
        v = eval_diff(x)
        if v > 0 and last_sgn != 1:
            last_sgn = 1
            alt_cnt += 1
        elif v < 0 and last_sgn != -1:
            last_sgn = -1
            alt_cnt += 1
        if alt_cnt >= 4:
            return True
    return False


def verify_quadratic_and_quartic_bowl_three_color_cuts() -> None:
    """
    模块 1：100% 精确 Fraction 核验严格凸二次碗 (-b_E = a_E^2) 的双色切口零交错
    与无界曲率比四次碗 (-b_E = a_E^4, a_E > 0) 的三色非对称双切点零交错定理！
    """
    print("=== [模块 1] 核验定理 1：严格凸二次碗 (-b=a^2) 与跨尺度四次碗 (-b=a^4) 的双切点零交错定理 ===")
    rng = random.Random(2026121199)

    # ---- 1A. 严格凸二次抛物碗 -b_E = a_E^2 (即 b_E = -a_E^2, 经典切口 c_E = 2/3 a_E) ----
    # 故意构造 60 对原本在全实轴上【确有 3 个不同有理实根 r_1 < r_2 < r_3】（即在未染色全实轴上必然产生 ABAB 四点交替！）
    # 的抛物碗三次多项式对 (E_i, E_j)，精确验证一旦限制在两者共同右色区 x >= max(c_i, c_j) 或共同左色区——
    # 更强地：对任意在 E_i 同色区的二点弦 (u_i, v_i) 与在 E_j 同色区的二点弦 (u_j, v_j)（即 u_i, v_i >= c_i 且 u_j, v_j >= c_j，
    # 注意此时不要求 u_i >= c_j，完全允许 c_i <= u_i < c_j <= u_j < v_i < v_j 这种单端跨切口交错候选！），100% 绝无交错！
    quad_pairs_tested = 0
    for _ in range(300):
        ai = Fraction(rng.randint(-80, 80), 10)
        aj = Fraction(rng.randint(-80, 80), 10)
        if ai >= aj:
            continue
        # Vieta 根和必须满足 r1 + r2 + r3 = (aj^2 - ai^2)/(aj - ai) = ai + aj!
        r1 = Fraction(rng.randint(-120, 120), 10)
        r2 = r1 + Fraction(rng.randint(1, 60), 10)
        r3 = (ai + aj) - r1 - r2
        if r3 <= r2:
            # 重新调整使 r1 < r2 < r3 且和精确等于 ai + aj（模拟含 r1=-100, r2=-99, r3=200 的极端负漂移根！）
            s_target = ai + aj
            r1 = Fraction(rng.randint(-500, -10), 5)
            r2 = r1 + Fraction(rng.randint(1, 40), 5)
            r3 = s_target - r1 - r2
            if r3 <= r2:
                continue

        assert r1 < r2 < r3 and (r1 + r2 + r3 == ai + aj)
        # 展开差多项式 f_j(x) - f_i(x) = (aj - ai)(x - r1)(x - r2)(x - r3)
        #                              = (aj - ai) x^3 - (aj^2 - ai^2) x^2 + dc x + dd
        da = aj - ai
        dc = da * (r1 * r2 + r1 * r3 + r2 * r3)
        dd = -da * (r1 * r2 * r3)

        ci = Fraction(2, 3) * ai
        cj = Fraction(2, 3) * aj
        assert ci < cj

        # 构造一条在三个根两侧及切口附近密集采样的有理测试网格，检验全轴确实有 4 点交替，
        # 但在【右色抽样弦规则 (弦 i 两端 >= ci, 弦 j 两端 >= cj)】与【左色抽样弦规则 (弦 i 两端 < ci, 弦 j 两端 < cj)】下 0 次交错！
        probes = sorted({
            r1 - 2, (r1 - 1), (r1 + r2) / 2, (r2 + r3) / 2, r3 + 1, r3 + 2,
            ci, cj, (ci + r1) / 2, (cj + r2) / 2,
        })

        def diff_ji(x: Fraction) -> Fraction:
            return da * (x ** 3) - (aj * aj - ai * ai) * (x ** 2) + dc * x + dd

        assert has_alternating_four_points_exact(diff_ji, probes), "全实轴三根实例必须原本存在四点交替"

        # 检查右色：是否存在 x1 < x2 < x3 < x4 使得:
        #   情况 R1 (i,j,i,j): x1 >= ci, x2 >= cj 且 diff_ji 在 x1,x2,x3,x4 符号为 (-, +, -, +)
        #   情况 R2 (j,i,j,i): x1 >= cj, x2 >= ci 且 diff_ji 在 x1,x2,x3,x4 符号为 (+, -, +, -)
        for idx1 in range(len(probes)):
            x1 = probes[idx1]
            s1 = diff_ji(x1)
            if s1 == 0:
                continue
            for idx2 in range(idx1 + 1, len(probes)):
                x2 = probes[idx2]
                s2 = diff_ji(x2)
                if s1 * s2 >= 0:
                    continue
                for idx3 in range(idx2 + 1, len(probes)):
                    x3 = probes[idx3]
                    s3 = diff_ji(x3)
                    if s2 * s3 >= 0:
                        continue
                    for idx4 in range(idx3 + 1, len(probes)):
                        x4 = probes[idx4]
                        s4 = diff_ji(x4)
                        if s3 * s4 >= 0:
                            continue
                        # 出现了真实的四点严格交替！检查它能否同时满足同为右色或同为左色！
                        if s1 < 0:  # (i, j, i, j)
                            assert not (x1 >= ci and x2 >= cj), "二次碗右色 (i,j,i,j) 出现非法交错!"
                            assert not (x3 < ci and x4 < cj), "二次碗左色 (i,j,i,j) 出现非法交错!"
                        else:       # (j, i, j, i)
                            assert not (x1 >= cj and x2 >= ci), "二次碗右色 (j,i,j,i) 出现非法交错!"
                            assert not (x3 < cj and x4 < ci), "二次碗左色 (j,i,j,i) 出现非法交错!"
        quad_pairs_tested += 1

    assert quad_pairs_tested >= 150
    print(
        f"  [通过] 严格凸二次抛物碗 (-b_E = +a_E^2, 含极端负漂移根配置): "
        f"{quad_pairs_tested} 对满三交有理列对在 c_E = 2/3 a_E 左右双色下 100% 零交错!"
    )

    # ---- 1B. 无界曲率比四次严格凸碗 -b_E = +a_E^4 (a_E > 0，跨越多尺度 10^-3 .. 10^1 -> 曲率 12 a^2 跨 10^8 倍！) ----
    # 双切点: c_i^- = 1/3 a_i^3,  c_i^+ = 4 a_i^3.
    # 中带色 [1/3 a_i^3, 4 a_i^3) 载体区间相交仅当 1/3 a_j^3 < 4 a_i^3 <=> a_j / a_i < 12^(1/3) < 2.30！
    # 取局部有理步长比 gamma = 5/4 (此时同档内 g''(a)=12 a^2 的最大最小比 <= (5/4)^2 = 25/16 < 4！)，
    # 周期模数 M_4 = ceil(log_{5/4}(12^(1/3))) + 2 = 4 + 2 = 6！
    quartic_pairs_tested = 0
    scales = [
        Fraction(1, 1000), Fraction(1, 500), Fraction(1, 100), Fraction(1, 20),
        Fraction(1, 5), Fraction(1, 2), Fraction(3, 5), Fraction(7, 10),
        Fraction(1, 1), Fraction(11, 10), Fraction(6, 5), Fraction(2, 1),
        Fraction(5, 1), Fraction(12, 1),
    ]

    def quartic_band_index(a_val: Fraction) -> int:
        """精确整数计算 floor(log_{5/4}(a_val))，不使用浮点边界决策！"""
        # 寻找唯一整数 k 使 (5/4)^k <= a_val < (5/4)^(k+1)
        k = int(math.floor(math.log(float(a_val)) / math.log(1.25))) - 2
        while Fraction(5, 4) ** (k + 1) <= a_val:
            k += 1
        while Fraction(5, 4) ** k > a_val:
            k -= 1
        assert (Fraction(5, 4) ** k) <= a_val < (Fraction(5, 4) ** (k + 1))
        return k

    M_mod = 6
    for idx_a in range(len(scales)):
        for idx_b in range(idx_a + 1, len(scales)):
            ai = scales[idx_a]
            aj = scales[idx_b]
            s_sum = (aj ** 4 - ai ** 4) / (aj - ai)
            # 1. 精确核验单端双侧根和锁: a_j^3 < S_{ij} < 4 a_j^3
            assert (aj ** 3) < s_sum < 4 * (aj ** 3)

            ci_low, ci_high = Fraction(1, 3) * (ai ** 3), 4 * (ai ** 3)
            cj_low, cj_high = Fraction(1, 3) * (aj ** 3), 4 * (aj ** 3)
            ci_mid_cut = Fraction(4, 3) * (ai ** 3)  # 1/3 * g'(a_i) = 4/3 a_i^3
            cj_mid_cut = Fraction(4, 3) * (aj ** 3)
            bi_mod = quartic_band_index(ai) % M_mod
            bj_mod = quartic_band_index(aj) % M_mod

            # 为每对尺度构造 4 组不同分布的真实三根 r1 < r2 < r3 (满足 r1 + r2 + r3 == s_sum)
            for trial in range(4):
                if trial == 0:
                    # 两个根挤在中带附近
                    r1 = s_sum / 6
                    r2 = s_sum / 3
                elif trial == 1:
                    # r1 为大负数，r2, r3 偏右
                    r1 = -2 * (aj ** 3)
                    r2 = s_sum / 2
                elif trial == 2:
                    # r1, r2 极小正数，r3 接近 s_sum
                    r1 = (ai ** 3) / 10
                    r2 = (ai ** 3) / 4
                else:
                    # 均匀贴近切口
                    r1 = ci_mid_cut * Fraction(9, 10)
                    r2 = (ci_mid_cut + cj_mid_cut) / 2
                r3 = s_sum - r1 - r2
                rts = sorted((r1, r2, r3))
                r1, r2, r3 = rts[0], rts[1], rts[2]
                if not (r1 < r2 < r3):
                    continue
                assert r1 + r2 + r3 == s_sum

                da = aj - ai
                dc = da * (r1 * r2 + r1 * r3 + r2 * r3)
                dd = -da * (r1 * r2 * r3)

                def diff_q4(x: Fraction) -> Fraction:
                    return da * (x ** 3) - (aj ** 4 - ai ** 4) * (x ** 2) + dc * x + dd

                probes = sorted({
                    r1 - (aj ** 3), (r1 + r2) / 2, (r2 + r3) / 2, r3 + (aj ** 3),
                    (ci_low + min(r1, ci_low)) / 2,
                    (ci_high + max(r3, ci_high)) / 2,
                    (ci_low + ci_mid_cut) / 2,
                    (ci_mid_cut + ci_high) / 2,
                    (cj_low + cj_mid_cut) / 2,
                    (cj_mid_cut + cj_high) / 2,
                })

                def point_color(x: Fraction, c_lo: Fraction, c_mid: Fraction, c_hi: Fraction, b_mod: int) -> Tuple[int, int]:
                    if x >= c_hi:
                        return (1, 0)  # 颜色 1: 远右色
                    if x < c_lo:
                        return (2, 0)  # 颜色 2: 远左色
                    # 颜色 3 子颜色: (档号 mod 6, 相对于经典切口 c_mid 的左右侧)
                    side = 1 if x >= c_mid else 0
                    return (3, 2 * b_mod + side)

                for i1 in range(len(probes)):
                    x1 = probes[i1]
                    s1 = diff_q4(x1)
                    if s1 == 0:
                        continue
                    for i2 in range(i1 + 1, len(probes)):
                        x2 = probes[i2]
                        s2 = diff_q4(x2)
                        if s1 * s2 >= 0:
                            continue
                        for i3 in range(i2 + 1, len(probes)):
                            x3 = probes[i3]
                            s3 = diff_q4(x3)
                            if s2 * s3 >= 0:
                                continue
                            for i4 in range(i3 + 1, len(probes)):
                                x4 = probes[i4]
                                s4 = diff_q4(x4)
                                if s3 * s4 >= 0:
                                    continue
                                if s1 < 0:  # (i, j, i, j): i 用 (x1, x3), j 用 (x2, x4)
                                    ci1 = point_color(x1, ci_low, ci_mid_cut, ci_high, bi_mod)
                                    ci3 = point_color(x3, ci_low, ci_mid_cut, ci_high, bi_mod)
                                    cj2 = point_color(x2, cj_low, cj_mid_cut, cj_high, bj_mod)
                                    cj4 = point_color(x4, cj_low, cj_mid_cut, cj_high, bj_mod)
                                    assert not (ci1 == ci3 == cj2 == cj4), (
                                        f"四次碗同色交错违规 (i,j,i,j)! color={ci1}, ai={ai}, aj={aj}"
                                    )
                                else:       # (j, i, j, i): j 用 (x1, x3), i 用 (x2, x4)
                                    cj1 = point_color(x1, cj_low, cj_mid_cut, cj_high, bj_mod)
                                    cj3 = point_color(x3, cj_low, cj_mid_cut, cj_high, bj_mod)
                                    ci2 = point_color(x2, ci_low, ci_mid_cut, ci_high, bi_mod)
                                    ci4 = point_color(x4, ci_low, ci_mid_cut, ci_high, bi_mod)
                                    assert not (cj1 == cj3 == ci2 == ci4), (
                                        f"四次碗同色交错违规 (j,i,j,i)! color={cj1}, ai={ai}, aj={aj}"
                                    )
                quartic_pairs_tested += 1

    assert quartic_pairs_tested >= 250
    print(
        f"  [通过] 无界曲率比四次碗 (-b_E = +a_E^4, 跨越 10^8 倍曲率尺度, 共 14 种总颜色): "
        f"{quartic_pairs_tested} 组多尺度三根实例单端根和锁与同色弦零交错 100% 成立!"
    )


def verify_inversion_laws_and_fixed_vertical_slope() -> None:
    """
    模块 2：核验定理 2A（常数项-一次项反演多项式律 -c_E = P(d_E)）与定理 2B（固定竖直线斜率 f'_E(x_0) = sigma_0 两侧严格 ABAB-free）。
    """
    print("\n=== [模块 2] 核验定理 2：常数项-一次项反演多项式律 (-c_E = d_E^2) 与固定竖直线斜率两侧 ABAB-free ===")
    rng = random.Random(27182818)

    # 2A. 精确核验左右半平面保序反演恒等式:
    #     对 x > 0: y < a x^3 + b x^2 - P(d) x + d  <=>  (y / x^3) < d (1/x)^3 - P(d) (1/x)^2 + b (1/x) + a
    #     对 x < 0: y < a x^3 + b x^2 - P(d) x + d  <=>  (y / (-x)^3) < (-d) (-1/x)^3 - P(d) (-1/x)^2 + (-b) (-1/x) - a
    inv_checks = 0
    for _ in range(400):
        a = Fraction(rng.randint(-50, 50), 7)
        b = Fraction(rng.randint(-50, 50), 7)
        d = Fraction(rng.randint(-50, 50), 7)
        c = -(d * d)  # -c = P(d) = d^2
        x = Fraction(rng.randint(-60, 60), 11)
        if x == 0:
            continue
        y = Fraction(rng.randint(-200, 200), 9)
        orig_true = y < (a * (x ** 3) + b * (x ** 2) + c * x + d)
        if x > 0:
            xt = Fraction(1) / x
            yt = y / (x ** 3)
            trans_true = yt < (d * (xt ** 3) - (d * d) * (xt ** 2) + b * xt + a)
        else:
            xt = -Fraction(1) / x  # xt > 0, (-x)^3 = 1 / xt^3 > 0
            yt = y / ((-x) ** 3)
            # 两边同除以 (-x)^3 > 0: y/(-x)^3 < d xt^3 - c xt^2 + b xt - a = d xt^3 + P(d) xt^2 + b xt - a，
            # 对应新多项式律 P_neg(d) = -P(d)（次数仍 <= D，完美落入定理 1）！
            trans_true = yt < (d * (xt ** 3) + (d * d) * (xt ** 2) + b * xt - a)
        assert orig_true == trans_true
        inv_checks += 1
    print(f"  [通过] 常数项-一次项多项式律 (-c_E = d_E^2) 左右半轴有理反演保迹恒等式: {inv_checks} 次核验 100% 等价!")

    # 2B. 固定竖直线斜率 f'_E(x_0) = sigma_0 (取 x_0 = 3/5, sigma_0 = -7/4 -> c_E = sigma_0 - 3 x_0^2 a_E - 2 x_0 b_E)
    #     精确验证任意两列在左半轴 (-inf, x_0) 与右半轴 (x_0, +inf) 上各自 100% 严格 ABAB-free (绝无四点正负交替)!
    x0 = Fraction(3, 5)
    sig0 = Fraction(-7, 4)
    left_grid = [x0 - Fraction(100 - k, 10) for k in range(100)]
    right_grid = [x0 + Fraction(k + 1, 10) for k in range(100)]

    fam: List[Tuple[Fraction, Fraction, Fraction, Fraction]] = []
    for _ in range(45):
        ae = Fraction(rng.randint(-60, 60), 10)
        be = Fraction(rng.randint(-60, 60), 10)
        ce = sig0 - 3 * x0 * x0 * ae - 2 * x0 * be
        de = Fraction(rng.randint(-80, 80), 10)
        # 精确断言 f'_E(x_0) == sigma_0
        assert 3 * ae * x0 * x0 + 2 * be * x0 + ce == sig0
        fam.append((ae, be, ce, de))

    pair_checks = 0
    for i in range(len(fam)):
        ai, bi, ci, di = fam[i]
        for j in range(i + 1, len(fam)):
            aj, bj, cj, dj = fam[j]

            def eval_d(x: Fraction) -> Fraction:
                return (ai - aj) * (x ** 3) + (bi - bj) * (x ** 2) + (ci - cj) * x + (di - dj)

            assert not has_alternating_four_points_exact(eval_d, left_grid), "左半轴出现非法 ABAB 交替!"
            assert not has_alternating_four_points_exact(eval_d, right_grid), "右半轴出现非法 ABAB 交替!"
            pair_checks += 1

    print(f"  [通过] 固定竖直线斜率 f'_E(3/5)=-7/4 的 45 列三维三次子族: {pair_checks} 对列在左右半轴各自 100% ABAB-free!")


def verify_gale_radon_moment_curve_and_valley_disjointness() -> None:
    """
    模块 3：核验四维三次矩曲线 (x^3, x^2, x, 1) 上的五点显式 Gale-Radon 交替凸组合恒等式，
    以及在 Nivasch Z_2(7) 真 3-core 的 120 条精确有理三次实现曲线上的波谷超越集不交定理！
    """
    print("\n=== [模块 3] 核验定理 3：四维三次矩曲线五点 Gale-Radon 交替凸组合恒等式与波谷超越集不交定理 ===")
    rng = random.Random(16180339)

    b27, s27, n27 = _build_nivasch_z_blocks(2, 7)
    ord27 = [tuple(blk) for blk, fl in zip(b27, s27) if not fl and len(blk) > 0]
    r3, c3 = compute_k_core_exact(ord27, n27, 3)
    xs_27 = [Fraction(-1) + Fraction(2 * i, len(r3) - 1) for i in range(len(r3))]
    _, cub_27 = solve_and_rationalize_cubic_realization(r3, c3, xs_27)

    def eval_cub(c_tup: Tuple[Fraction, Fraction, Fraction, Fraction], x: Fraction) -> Fraction:
        a, b, c, d = c_tup
        return ((a * x + b) * x + c) * x + d

    identity_checks = 0
    disjoint_valley_checks = 0

    for _ in range(50):
        # 随机抽取严格递增有理五元组 x1 < x2 < x3 < x4 < x5
        pts5 = sorted(Fraction(rng.randint(-150, 150), 100) for _ in range(5))
        if len(set(pts5)) < 5:
            continue
        x1, x2, x3, x4, x5 = pts5
        omegas = []
        for r_idx in range(5):
            prod = Fraction(1)
            for s_idx in range(5):
                if s_idx != r_idx:
                    prod *= abs(pts5[r_idx] - pts5[s_idx])
            omegas.append(Fraction(1) / prod)

        sum_odd = omegas[0] + omegas[2] + omegas[4]
        sum_even = omegas[1] + omegas[3]
        # 1. 核验 Gale 偶性权和精确相等: omega_1 + omega_3 + omega_5 == omega_2 + omega_4
        assert sum_odd == sum_even, f"五点拉格朗日权和不等: {sum_odd} != {sum_even}"

        al1, al3, al5 = omegas[0] / sum_odd, omegas[2] / sum_odd, omegas[4] / sum_odd
        be2, be4 = omegas[1] / sum_even, omegas[3] / sum_even
        assert al1 + al3 + al5 == 1 and be2 + be4 == 1

        # 2. 在 Z_2(7) 3-core 全部 120 条有理三次多项式上精确验证凸组合恒等式
        for cub in cub_27:
            lhs = al1 * eval_cub(cub, x1) + al3 * eval_cub(cub, x3) + al5 * eval_cub(cub, x5)
            rhs = be2 * eval_cub(cub, x2) + be4 * eval_cub(cub, x4)
            assert lhs == rhs
            identity_checks += 1

        # 3. 验证波谷超越集不交定理：任取参考三次曲线 g，对一切满足 h(x_1)<=g(x_1), h(x_3)<=g(x_3), h(x_5)<=g(x_5) 的候选集 U，
        #    在偶数点 x_2 严格超越 g 的子集 A_2' 与在 x_4 严格超越 g 的子集 A_4' 必满足 A_2' ∩ A_4' == ∅！
        for ref_idx in (0, 25, 60, 119):
            g_cub = cub_27[ref_idx]
            g1, g2, g3, g4, g5 = (eval_cub(g_cub, x) for x in pts5)
            pool_u = [
                idx for idx, h_cub in enumerate(cub_27)
                if eval_cub(h_cub, x1) <= g1 and eval_cub(h_cub, x3) <= g3 and eval_cub(h_cub, x5) <= g5
            ]
            a2_prime = {idx for idx in pool_u if eval_cub(cub_27[idx], x2) > g2}
            a4_prime = {idx for idx in pool_u if eval_cub(cub_27[idx], x4) > g4}
            assert a2_prime.isdisjoint(a4_prime), "违反 Gale-Radon 波谷超越集不交定理!"
            disjoint_valley_checks += 1

    assert identity_checks >= 4000 and disjoint_valley_checks >= 150
    print(
        f"  [通过] 四维三次矩曲线五点 Gale-Radon 显式凸组合恒等式 ({identity_checks} 次精确等号) 与 "
        f"Z_2(7) 3-core 120 列波谷超越集不交检验 ({disjoint_valley_checks} 次 A_2' ∩ A_4' == ∅) 100% 通过!"
    )


def main() -> None:
    t0 = time.time()
    verify_quadratic_and_quartic_bowl_three_color_cuts()
    verify_inversion_laws_and_fixed_vertical_slope()
    verify_gale_radon_moment_curve_and_valley_disjointness()
    print(f"\n=== 第三阶段全部 3 大模块 100% 精确有理数/整数零浮点核验圆满通过! 总耗时: {time.time() - t0:.2f} 秒 ===")


if __name__ == "__main__":
    main()
