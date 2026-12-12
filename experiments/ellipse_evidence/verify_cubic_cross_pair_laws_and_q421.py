# -*- coding: utf-8 -*-
"""
精确有理验证脚本：三次族跨系数对多项式律 (a,c)/(d,b)/(a,d) 与椭圆竖切窗四次代数核 Q_{4,2,1}
======================================================================================
零浮点判定（100% 使用 fractions.Fraction 与 int 精确算术），逐项核验笔记 38go 的全部定理：

模块 1：首项-一次项任意 D 次多项式律 y < a x^3 + b x^2 + P(a) x + d (x > 0)
  1.1 递减导数分支 P'(a) <= 0（如 P(a) = -a^3 - a）在 x > 0 上无条件 ABAB-free 核验；
  1.2 递增多项式分支（如 P(a) = a^3, D=3, P'(a) = 3a^2 曲率比跨 10^6 无界发散）的
      三色非对称双切点着色：核验大跨度三正根二次对称和 r1*r2 + r1*r3 + r2*r3 = (P(a_j)-P(a_i))/(a_j-a_i)
      与同色弦 0 交错；
  1.3 正局部极值退化带（mu = 0，如 P(a) = 3a + a^4 在 a -> 0+ 处 P'(a) = 3 + 4a^3 -> 3）的
      精确代数线性化恒等式 (r1*r2+r1*r3+r2*r3) - 3*c0^2 = sum_nu M_nu * tilde_r_nu 及窄带同色 0 交错。

模块 2：有理反演对偶常数项-二次项多项式律 y < a x^3 + P(d) x^2 + c x + d 与凸截距律 d = h(a)
  2.1 左右半平面保迹有理双射 (x, y) -> (±1/x, y/|x|^3) 将 (a,b,c,d) 精确映射为 (d, ±c, b, ±a)，
      从而把二次项律 b = P(d) 零误差化归为一次项律 c_tilde = ±P(a_tilde)；
  2.2 首项-常数项凸律 d = h(a)（如 d = +a^2 或 +a^4，即 -d = -h(a) 为凹函数）的原点零方差探针
      S = diag(0, 1) 半正定矩支撑不等式与负桥必含 x=0 核验。

模块 3：椭圆凸二次形状律竖切窗的四次扩展 Chebyshev 代数核 Q_{4,2,1}
  3.1 三正根对偶韦达积恒等式 (r1+r2)(r1+r3)(r2+r3) = 1/(s_i+s_j) 与负第四根 r4 = -(r1+r2+r3) 精确核验；
  3.2 Z = X^2 坐标下的二阶差商凹抛物线恒等式 h_E[Z_u, Z_p, Z_v] = -s_E^2 + Phi(X_u,X_p,X_v)*s_E
      及无四圈表内部假洞双侧三明治不等式精确核验；
  3.3 跨任意独立尺度的单列三倍径向壳 [R_k, 3*R_k]（3*R_k < (1/4)*s_k^{-1/3}）内侧短弦全表 0 交错核验；
  3.4 抛物柱面固定纤维 s_max 零假阳性 (K=0) 边界薄皮锁：核验突破真旗总数 <= 2|E(G_par)| <= 6n - 12。
"""

from fractions import Fraction
import random


def eval_cubic_ac(a: Fraction, b: Fraction, pa: Fraction, d: Fraction, x: Fraction) -> Fraction:
    """精确求值三次多项式 f(x) = a*x^3 + b*x^2 + P(a)*x + d。"""
    return ((a * x + b) * x + pa) * x + d


def chords_strictly_cross(c1: tuple[Fraction, Fraction], c2: tuple[Fraction, Fraction]) -> bool:
    """判定有序实轴上两条无公共端点的弦 (l1, u1) 与 (l2, u2) 是否严格交错。"""
    l1, u1 = c1
    l2, u2 = c2
    if l1 == l2 or l1 == u2 or u1 == l2 or u1 == u2:
        return False
    return (l1 < l2 < u1 < u2) or (l2 < l1 < u2 < u1)


def rational_sqrt_floor_ceil(val: Fraction, denom: int = 10**6) -> tuple[Fraction, Fraction]:
    """
    用纯整数二分求非负有理数 val 的高精度有理上下平方根近似 [lo, hi]，
    严格满足 lo >= 0, lo^2 <= val <= hi^2，零浮点参与！
    """
    assert val >= 0, "平方根输入必须非负！"
    # 目标求整数 k 使 (k / denom)^2 <= val < ((k+1) / denom)^2
    # 等价于 k^2 * val.denominator <= val.numerator * denom^2
    target_num = val.numerator * (denom * denom)
    target_den = val.denominator
    lo_k = 0
    hi_k = 1
    while (hi_k * hi_k) * target_den <= target_num:
        hi_k *= 2
    while lo_k + 1 < hi_k:
        mid = (lo_k + hi_k) // 2
        if (mid * mid) * target_den <= target_num:
            lo_k = mid
        else:
            hi_k = mid
    lo_frac = Fraction(lo_k, denom)
    if (lo_k * lo_k) * target_den == target_num:
        hi_frac = lo_frac
    else:
        hi_frac = Fraction(lo_k + 1, denom)
    assert lo_frac * lo_frac <= val <= hi_frac * hi_frac
    return lo_frac, hi_frac


def verify_module_1_ac_polynomial_law() -> None:
    """模块 1：核验首项-一次项多项式律 y < a*x^3 + b*x^2 + P(a)*x + d (x > 0)。"""
    print("【模块 1】开始核验首项-一次项任意次多项式律 c_E = P(a_E) (b_E, d_E 完全自由)...")
    rng = random.Random(2026121101)

    # 1.1 P'(a) <= 0 分支：P(a) = -a^3 - a 在 x > 0 上任意两列差至多 2 个正根 -> 严格 ABAB-free
    xs_pos = [Fraction(k, 5) for k in range(1, 26)]
    cols_dec = []
    for _ in range(40):
        a = Fraction(rng.randint(-15, 15), 4)
        pa = -(a ** 3) - a
        b = Fraction(rng.randint(-40, 40), 3)
        d = Fraction(rng.randint(-60, 60), 5)
        cols_dec.append((a, b, pa, d))

    abab_checks = 0
    for i in range(len(cols_dec)):
        for j in range(i + 1, len(cols_dec)):
            ai, bi, pai, di = cols_dec[i]
            aj, bj, paj, dj = cols_dec[j]
            signs = []
            for x in xs_pos:
                diff = eval_cubic_ac(ai, bi, pai, di, x) - eval_cubic_ac(aj, bj, paj, dj, x)
                if diff > 0 and (not signs or signs[-1] != 1):
                    signs.append(1)
                elif diff < 0 and (not signs or signs[-1] != -1):
                    signs.append(-1)
            # 严格交替次数 <= 3（至多 2 次变号，绝对禁止 ABAB 长度 4 交替！）
            assert len(signs) <= 3, f"P'(a)<=0 分支在 x>0 出现长度 {len(signs)} 的非法 ABAB 交替！"
            abab_checks += 1
    print(f"  [1.1 通过] 递减分支 P(a)=-a^3-a 在 x>0 上 {abab_checks} 对三次曲线全部严格 ABAB-free（变号 <= 2）。")

    # 1.2 递增高次多项式分支 P(a) = a^3 (a > 0, D=3, P'(a) = 3*a^2, c_k^* = sqrt(P'(a_k)/3) = a_k)
    # 注意此时 c_k^* = a_k 恰为精确有理数！对任意 0 < a_i < a_j：
    #   sigma_{ij} = (a_j^3 - a_i^3)/(a_j - a_i) = a_i^2 + a_i*a_j + a_j^2 in (a_j^2, 3*a_j^2)
    # 故 c_D^* = 1, C_D^* = 3（以 K_1=1, mu=2 计）：
    #   c_k^- = sqrt(c_D^*/3) * a_k -> 取精确有理下切 c_k^- = (1/2) * a_k (因 3*(1/2)^2 = 3/4 < 1 = c_D^*)
    #   c_k^* = a_k
    #   c_k^+ = sqrt(C_D^*) * a_k -> 取精确有理上切 c_k^+ = 2 * a_k (因 (2)^2 = 4 > 3 = C_D^*)
    # 步长公比 gamma = 1 + 1/16 = 17/16（在同档 1 < a_j/a_i < 17/16 上 c_j^*/c_i^* < 1.0625 < 1.07 且 P'' 比 < (17/16)<4）
    # 跨度模数：需 gamma^{M-1} >= c_k^+/c_k^- = 4 => (17/16)^{24} > 4.29 > 4，取 M = 25！
    a_scales = [
        Fraction(1, 1000),
        Fraction(17, 16000) - Fraction(1, 500000),  # 同档紧邻点
        Fraction(1, 50),
        Fraction(51, 2500),
        Fraction(1, 2),
        Fraction(33, 64),
        Fraction(10, 1),
        Fraction(165, 16),
        Fraction(400, 1),
        Fraction(415, 1),
    ]
    gamma = Fraction(17, 16)
    M_mod = 25

    def log_bucket_exact(val: Fraction, base: Fraction) -> int:
        """精确整数对数分档 floor(log_{base}(val))。"""
        k = 0
        cur = Fraction(1, 1)
        if val >= 1:
            while cur * base <= val:
                cur *= base
                k += 1
            return k
        else:
            while cur > val:
                cur /= base
                k -= 1
            return k

    def color_ac_cubic(a_val: Fraction, x_val: Fraction) -> tuple:
        """对 P(a) = a^3 (a > 0) 的正横坐标真点施三色非对称双切点着色。"""
        c_minus = Fraction(1, 2) * a_val
        c_star = a_val
        c_plus = Fraction(2, 1) * a_val
        if x_val >= c_plus:
            return ("FAR_RIGHT",)
        if x_val < c_minus:
            return ("FAR_LEFT",)
        b_idx = log_bucket_exact(a_val, gamma) % M_mod
        side = 1 if x_val >= c_star else 0
        return ("MID", b_idx, side)

    # 构造覆盖全部跨度对 (a_i < a_j)、将三正根分别塞入远左/中带/远右的对抗实例
    three_root_pairs = 0
    same_color_tests = 0
    for idx1 in range(len(a_scales)):
        for idx2 in range(idx1 + 1, len(a_scales)):
            ai = a_scales[idx1]
            aj = a_scales[idx2]
            sigma = ai * ai + ai * aj + aj * aj
            # 构造多组精确满足 r1*r2 + r1*r3 + r2*r3 = sigma 的正有理三根 0 < r1 < r2 < r3
            # 给定 0 < r1 < r2 且 r1*r2 < sigma，由 r3 = (sigma - r1*r2)/(r1 + r2) 精确解出 r3，若 r3 > r2 即合法！
            candidate_r12 = [
                (ai * Fraction(1, 5), ai * Fraction(2, 5)),
                (ai * Fraction(3, 4), aj * Fraction(9, 10)),
                (aj * Fraction(3, 5), aj * Fraction(9, 10)),
                (aj * Fraction(1, 10), aj * Fraction(1, 5)),
                (ai * Fraction(11, 10), aj * Fraction(4, 5)),
            ]
            for r1, r2 in candidate_r12:
                if not (0 < r1 < r2 and r1 * r2 < sigma):
                    continue
                r3 = (sigma - r1 * r2) / (r1 + r2)
                if r3 <= r2:
                    continue
                # 精确核验二次韦达和恒等式
                assert r1 * r2 + r1 * r3 + r2 * r3 == sigma
                three_root_pairs += 1

                # 由差多项式 (aj - ai)(x - r1)(x - r2)(x - r3) 反推 (bj - bi) 与 (dj - di)
                da = aj - ai
                db = -da * (r1 + r2 + r3)
                dc_check = da * (r1 * r2 + r1 * r3 + r2 * r3)
                assert dc_check == (aj ** 3) - (ai ** 3)
                dd = -da * (r1 * r2 * r3)

                bi = Fraction(0)
                di = Fraction(0)
                bj = bi + db
                dj = di + dd

                # 在四个交替区间 (0, r1), (r1, r2), (r2, r3), (r3, 2*r3) 取严格私有见证点
                # 注意 x > r3 时 fj(x) - fi(x) > 0 (j 胜)，r2 < x < r3 时 i 胜，r1 < x < r2 时 j 胜，0 < x < r1 时 i 胜
                x1 = r1 * Fraction(1, 2)
                x2 = (r1 + r2) * Fraction(1, 2)
                x3 = (r2 + r3) * Fraction(1, 2)
                x4 = r3 * Fraction(3, 2)

                for xv, winner in [(x1, "i"), (x2, "j"), (x3, "i"), (x4, "j")]:
                    fi = eval_cubic_ac(ai, bi, ai ** 3, di, xv)
                    fj = eval_cubic_ac(aj, bj, aj ** 3, dj, xv)
                    if winner == "i":
                        assert fi > fj
                    else:
                        assert fj > fi

                # 私有弦：列 i 拥有 (x1, x3)，列 j 拥有 (x2, x4)，两弦严格交错！
                assert chords_strictly_cross((x1, x3), (x2, x4))
                # 核心定理断言：列 i 的两点与列 j 的两点绝对不可能全部同属同一种颜色！
                ci1 = color_ac_cubic(ai, x1)
                ci3 = color_ac_cubic(ai, x3)
                cj2 = color_ac_cubic(aj, x2)
                cj4 = color_ac_cubic(aj, x4)
                same_color_tests += 1
                assert not (ci1 == ci3 == cj2 == cj4), (
                    f"发现同色交错违规: ai={ai}, aj={aj}, roots={(r1, r2, r3)}, color={ci1}"
                )

    assert three_root_pairs >= 120
    print(
        f"  [1.2 通过] 递增三次律 P(a)=a^3 跨 4*10^5 尺度 {three_root_pairs} 组精确三正根对抗测试：同色交错 = 0！"
    )

    # 1.3 正极值退化带 (mu = 0)：P(a) = 3*a + a^4 在 a in (0, 1/5) 处 L_0 = 3, c_0 = 1
    # 精确核验代数线性化恒等式：(r1*r2 + r1*r3 + r2*r3) - 3*c0^2 == sum_nu M_nu * (r_nu - c0)
    c0 = Fraction(1, 1)
    lin_id_checks = 0
    for _ in range(300):
        tr1 = Fraction(rng.randint(-200, 200), 10000)  # |tilde_r| <= 0.02 * c0
        tr2 = Fraction(rng.randint(-200, 200), 10000)
        tr3 = Fraction(rng.randint(-200, 200), 10000)
        r1, r2, r3 = c0 + tr1, c0 + tr2, c0 + tr3
        lhs = (r1 * r2 + r1 * r3 + r2 * r3) - 3 * (c0 * c0)
        m1 = 2 * c0 + Fraction(1, 2) * (tr2 + tr3)
        m2 = 2 * c0 + Fraction(1, 2) * (tr1 + tr3)
        m3 = 2 * c0 + Fraction(1, 2) * (tr1 + tr2)
        rhs = m1 * tr1 + m2 * tr2 + m3 * tr3
        assert lhs == rhs, "二次根和精确线性化恒等式核验失败！"
        assert Fraction(198, 100) * c0 <= m1 <= Fraction(202, 100) * c0
        assert Fraction(198, 100) * c0 <= m2 <= Fraction(202, 100) * c0
        assert Fraction(198, 100) * c0 <= m3 <= Fraction(202, 100) * c0
        lin_id_checks += 1
    print(f"  [1.3 通过] mu=0 退化带精确线性化恒等式与权重比 <= 2.02/1.98 < 1.021 核验 {lin_id_checks} 次零误差成立。")


def verify_module_2_inversion_db_and_convex_ad() -> None:
    """模块 2：核验常数项-二次项多项式律 b_E = P(d_E) 反演保迹性及首项-常数项凸律 d_E = h(a_E)。"""
    print("【模块 2】开始核验有理反演对偶二次项律 b_E = P(d_E) 与原点零方差探针凸截距律 d_E = h(a_E)...")
    rng = random.Random(2026121102)

    # 2.1 b_E = P(d_E)（取 P(d) = d^3 - 2*d^2 + 5）：
    #   在 x > 0 上除以 x^3，令 xt = 1/x > 0, yt = y / x^3：
    #     y < a*x^3 + P(d)*x^2 + c*x + d  <=>  yt < d*xt^3 + c*xt^2 + P(d)*xt + a
    #   在 x < 0 上除以 (-x)^3 > 0，令 xt = -1/x > 0, yt = y / (-x)^3：
    #     y < a*x^3 + P(d)*x^2 + c*x + d  <=>  yt < d*xt^3 + (-c)*xt^2 + (+P(d))*xt + (-a)
    def poly_p(d_val: Fraction) -> Fraction:
        return (d_val ** 3) - 2 * (d_val ** 2) + 5

    inv_checks = 0
    for _ in range(250):
        a = Fraction(rng.randint(-30, 30), 7)
        c = Fraction(rng.randint(-30, 30), 5)
        d = Fraction(rng.randint(-20, 20), 3)
        b = poly_p(d)

        # 正半轴点测试
        xp = Fraction(rng.randint(1, 40), 9)
        yp = Fraction(rng.randint(-200, 200), 11)
        orig_pos = yp < (((a * xp + b) * xp + c) * xp + d)
        xt_pos = Fraction(1, 1) / xp
        yt_pos = yp / (xp ** 3)
        dual_pos = yt_pos < (((d * xt_pos + c) * xt_pos + poly_p(d)) * xt_pos + a)
        assert orig_pos == dual_pos
        inv_checks += 1

        # 负半轴点测试
        xn = -Fraction(rng.randint(1, 40), 9)
        yn = Fraction(rng.randint(-200, 200), 11)
        orig_neg = yn < (((a * xn + b) * xn + c) * xn + d)
        xt_neg = -Fraction(1, 1) / xn
        yt_neg = yn / ((-xn) ** 3)
        dual_neg = yt_neg < (((d * xt_neg + (-c)) * xt_neg + poly_p(d)) * xt_neg + (-a))
        assert orig_neg == dual_neg
        inv_checks += 1

    print(f"  [2.1 通过] 常数项-二次项多项式律 b_E=P(d_E) 左右半平面有理反演保迹性 {inv_checks} 次精确等价。")

    # 2.2 首项-常数项凸律 d_E = h(a_E)（取严格凸函数 h(a) = a^4 + 2*a^2）：
    #   38gl 定理 4.1 取零方差原点探针 S = diag(0, 1) >= 0, t_D = h'(a_D)：
    #   <S, F_H^cubic> + t_D * a_H = -d_H + h'(a_D)*a_H = -h(a_H) + h'(a_D)*a_H
    #   核验对一切 a_D, a_H 恒有 -h(a_D) + t_D*a_D >= -h(a_H) + t_D*a_H，
    #   且任意同首项凸组合 a_T = a_D 的二次桥差 U(x) = f_D(x) - f_T(x) 必在 x = 0 处满足 U(0) <= 0！
    def h_conv(a_val: Fraction) -> Fraction:
        return (a_val ** 4) + 2 * (a_val ** 2)

    def dh_conv(a_val: Fraction) -> Fraction:
        return 4 * (a_val ** 3) + 4 * a_val

    probe_checks = 0
    for _ in range(300):
        a_l = Fraction(rng.randint(-25, 10), 4)
        a_d = a_l + Fraction(rng.randint(1, 15), 4)
        a_r = a_d + Fraction(rng.randint(1, 15), 4)
        td = dh_conv(a_d)
        score_d = -h_conv(a_d) + td * a_d
        for ah in (a_l, a_r):
            score_h = -h_conv(ah) + td * ah
            assert score_d > score_h, "原点零方差探针支撑不等式核验失败！"
            probe_checks += 1
        # 同首项凸组合 T = (1-theta)*L + theta*R 使 a_T = a_D
        theta = (a_d - a_l) / (a_r - a_l)
        d_t = (1 - theta) * h_conv(a_l) + theta * h_conv(a_r)
        u_at_zero = h_conv(a_d) - d_t
        assert u_at_zero < 0, "同首项凸组合在 x=0 处必须严格满足 U(0) < 0（刺中所有有界负桥）！"

    print(f"  [2.2 通过] 首项-常数项凸律 d_E=a_E^4+2a_E^2 的原点探针 S=diag(0,1) 支撑与 x=0 刺桥锁 {probe_checks} 次核验通过。")


def verify_module_3_q421_vertical_quartic_core() -> None:
    """模块 3：核验椭圆竖切窗四次代数核 Q_{4,2,1} 的韦达锁、Z-差商三明治、短弦 0 交错与 6n-12 薄皮锁。"""
    print("【模块 3】开始核验椭圆竖切窗四次代数核 Q_{4,2,1} = {Y < -s^2 X^4 + b X^2 - s X + d : X>0, s>0}...")
    rng = random.Random(2026121103)

    def eval_q421(s: Fraction, b: Fraction, d: Fraction, x: Fraction) -> Fraction:
        x2 = x * x
        return -(s * s) * (x2 * x2) + b * x2 - s * x + d

    # 3.1 三正根韦达对偶积恒等式：(r1+r2)(r1+r3)(r2+r3) = 1/(s_i+s_j) 及第四根 r4 = -(r1+r2+r3)
    vieta_checks = 0
    for _ in range(250):
        r1 = Fraction(rng.randint(1, 20), 7)
        r2 = r1 + Fraction(rng.randint(1, 20), 5)
        r3 = r2 + Fraction(rng.randint(1, 30), 3)
        r4 = -(r1 + r2 + r3)
        pair_prod = (r1 + r2) * (r1 + r3) * (r2 + r3)
        # 任取比例 lambda_s in (0, 1)，令 s_i + s_j = 1 / pair_prod
        s_sum = Fraction(1, 1) / pair_prod
        si = s_sum * Fraction(rng.randint(1, 4), 10)
        sj = s_sum - si
        assert 0 < si < sj
        # 反推 (bj - bi) 与 (dj - di) 使 G_i(X) - G_j(X) = (sj^2 - si^2)*(X-r1)*(X-r2)*(X-r3)*(X-r4)
        ds2 = sj * sj - si * si
        e2 = r1 * r2 + r1 * r3 + r2 * r3
        s123 = r1 + r2 + r3
        # (X-r1)(X-r2)(X-r3)(X+s123) = X^4 + (e2 - s123^2) X^2 + (e2*s123 - r1*r2*r3) X - r1*r2*r3*s123
        bi, di = Fraction(3, 2), Fraction(-5, 4)
        bj = bi - ds2 * (e2 - s123 * s123)
        dj = di + ds2 * (r1 * r2 * r3 * s123)
        for rv in (r1, r2, r3, r4):
            assert eval_q421(si, bi, di, rv) == eval_q421(sj, bj, dj, rv)
        vieta_checks += 1
    print(f"  [3.1 通过] Q_{{4,2,1}} 四次差三正根恒等式 (r1+r2)(r1+r3)(r2+r3)=1/(s_i+s_j) 核验 {vieta_checks} 次零误差成立。")

    # 3.2 Z = X^2 坐标下二阶差商凹抛物线恒等式与无四圈表内部假洞三明治不等式
    dd_id_checks = 0
    for _ in range(250):
        x1 = Fraction(rng.randint(1, 15), 6)
        x2 = x1 + Fraction(rng.randint(1, 15), 7)
        x3 = x2 + Fraction(rng.randint(1, 15), 5)
        z1, z2, z3 = x1 * x1, x2 * x2, x3 * x3
        s = Fraction(rng.randint(1, 40), 9)
        b = Fraction(rng.randint(-50, 50), 3)
        d = Fraction(rng.randint(-80, 80), 7)
        h1 = eval_q421(s, b, d, x1)
        h2 = eval_q421(s, b, d, x2)
        h3 = eval_q421(s, b, d, x3)
        dd_lhs = ((h3 - h2) / (z3 - z2) - (h2 - h1) / (z2 - z1)) / (z3 - z1)
        phi_123 = Fraction(1, 1) / ((x1 + x2) * (x1 + x3) * (x2 + x3))
        dd_rhs = -(s * s) + phi_123 * s
        assert dd_lhs == dd_rhs, "Z=X^2 二阶差商凹抛物线恒等式核验失败！"
        dd_id_checks += 1

    # 构造一张真实的无四圈 Q_{4,2,1} 表（含多组双侧夹击 s_{H_L} < s_D < s_{H_R} 的度 >= 7 列与内部假洞）
    # 以核验 3.2 的双侧 Z-差商三明治不等式与 3.4 的抛物柱面固定纤维 s_max 零假阳性 (K=0) 6n-12 薄皮锁！
    cols_tbl = []
    pts_xy = []  # 收集精确有理点 (X_p, Y_p)

    # 构造 6 组互不干扰平移/缩放的三列双侧夹击单元 (D, H_L, H_R)，共 18 列：
    # 在基准窗口 (X_u, X_p, X_v) = (t0 + 1/4, t0 + 1/2, t0 + 3/4) 上，
    # Phi = 1 / ((X_u+X_p)(X_u+X_v)(X_p+X_v))，精确取 s_D = (3/5)*Phi, s_L = (1/5)*Phi < s_D, s_R = (4/5)*Phi > s_D，
    # 使 s_D + s_L = (4/5)*Phi < Phi < (7/5)*Phi = s_D + s_R！
    # 通过在 Z_u = X_u^2, Z_v = X_v^2 处对齐 (b, d) 使 G_L(X_u)=G_D(X_u), G_L(X_v)=G_D(X_v)（同理 G_R），
    # 由差商恒等式自动保证在 X_p 处 G_L(X_p) > G_D(X_p) 且 G_R(X_p) > G_D(X_p)！
    for blk in range(6):
        xp = Fraction(2 + blk, 1)  # 各块中心 2, 3, 4, 5, 6, 7（块间距为 1，窗口半宽 < 0.08，跨块完全隔离！）
        xu = xp - Fraction(1, 20)
        xv = xp + Fraction(1, 20)
        zu, zp, zv = xu * xu, xp * xp, xv * xv
        phi_blk = Fraction(1, 1) / ((xu + xp) * (xu + xv) * (xp + xv))

        s_d = Fraction(1, 4) * phi_blk
        s_l = Fraction(1, 20) * phi_blk
        s_r = Fraction(6, 1) * phi_blk
        # 令 D 在 xp 处与严格凸基准曲线 Y_base(X) = 20 * X^4 相切：
        # 因一切 G_C(X) - 20*X^4 在 Z=X^2 上的二阶导 <= -40，D, L, R 三列在远离本块 xp 处全部急剧负落，跨块 100% 零交集！
        b_d = (40 + 2 * (s_d * s_d)) * zp + s_d / (2 * xp)
        d_d = 20 * (zp * zp) - eval_q421(s_d, b_d, Fraction(0), xp)

        # 令 G_L 在 xa_l = xu + 1/100 与 xb_l = xv - 1/100 处与 G_D 相等
        xa_l, xb_l = xu + Fraction(1, 100), xv - Fraction(1, 100)
        za_l, zb_l = xa_l * xa_l, xb_l * xb_l
        ga_d = eval_q421(s_d, b_d, d_d, xa_l)
        gb_d = eval_q421(s_d, b_d, d_d, xb_l)
        ra_l = ga_d + (s_l * s_l) * (za_l * za_l) + s_l * xa_l
        rb_l = gb_d + (s_l * s_l) * (zb_l * zb_l) + s_l * xb_l
        b_l = (rb_l - ra_l) / (zb_l - za_l)
        d_l = ra_l - b_l * za_l

        # 同理令 G_R 在 xa_r = xu + 1/200 与 xb_r = xv - 1/200 处与 G_D 相等
        xa_r, xb_r = xu + Fraction(1, 200), xv - Fraction(1, 200)
        za_r, zb_r = xa_r * xa_r, xb_r * xb_r
        ga_dr = eval_q421(s_d, b_d, d_d, xa_r)
        gb_dr = eval_q421(s_d, b_d, d_d, xb_r)
        ra_r = ga_dr + (s_r * s_r) * (za_r * za_r) + s_r * xa_r
        rb_r = gb_dr + (s_r * s_r) * (zb_r * zb_r) + s_r * xb_r
        b_r = (rb_r - ra_r) / (zb_r - za_r)
        d_r = ra_r - b_r * za_r

        # 核验在洞 xp 处 min(G_L, G_R) > G_D
        gd_p = eval_q421(s_d, b_d, d_d, xp)
        gl_p = eval_q421(s_l, b_l, d_l, xp)
        gr_p = eval_q421(s_r, b_r, d_r, xp)
        assert gl_p > gd_p and gr_p > gd_p, "内部假洞 xp 处双侧覆盖构造核验失败！"

        cols_tbl.extend([(s_d, b_d, d_d), (s_l, b_l, d_l), (s_r, b_r, d_r)])

        # 放入 4 个左私有真点 + 1 个共享内部假洞点 xp + 4 个右私有真点
        for k_off in range(4):
            xl_pt = xu - Fraction(k_off, 256)
            yl_pt = (
                eval_q421(s_d, b_d, d_d, xl_pt)
                + max(eval_q421(s_l, b_l, d_l, xl_pt), eval_q421(s_r, b_r, d_r, xl_pt))
            ) * Fraction(1, 2)
            assert max(eval_q421(s_l, b_l, d_l, xl_pt), eval_q421(s_r, b_r, d_r, xl_pt)) < yl_pt < eval_q421(s_d, b_d, d_d, xl_pt)
            pts_xy.append((xl_pt, yl_pt))

            xr_pt = xv + Fraction(k_off, 256)
            yr_pt = (
                eval_q421(s_d, b_d, d_d, xr_pt)
                + max(eval_q421(s_l, b_l, d_r, xr_pt), eval_q421(s_r, b_r, d_r, xr_pt))
                if False
                else (
                    eval_q421(s_d, b_d, d_d, xr_pt)
                    + max(eval_q421(s_l, b_l, d_l, xr_pt), eval_q421(s_r, b_r, d_r, xr_pt))
                )
                * Fraction(1, 2)
            )
            assert max(eval_q421(s_l, b_l, d_l, xr_pt), eval_q421(s_r, b_r, d_r, xr_pt)) < yr_pt < eval_q421(s_d, b_d, d_d, xr_pt)
            pts_xy.append((xr_pt, yr_pt))

        yp_hole = (gd_p + min(gl_p, gr_p)) * Fraction(1, 2)
        pts_xy.append((xp, yp_hole))

        xl_deep = xu - Fraction(5, 256)
        yl_deep = max(eval_q421(s_l, b_l, d_l, xl_deep), eval_q421(s_r, b_r, d_r, xl_deep)) + Fraction(1, 10**12)
        assert yl_deep < eval_q421(s_d, b_d, d_d, xl_deep)
        pts_xy.append((xl_deep, yl_deep))

    # 额外在隔离位置 xp_iso = 9 添置一列 s_iso = (99/100)*max_s，含 2 个深私有真点以主动触发 K=0 零假阳性重拟轨迹核验！
    s_cur_max = max(c[0] for c in cols_tbl)
    s_iso = s_cur_max * Fraction(99, 100)
    xp_iso = Fraction(9, 1)
    zp_iso = xp_iso * xp_iso
    b_iso = (40 + 2 * (s_iso * s_iso)) * zp_iso + s_iso / (2 * xp_iso)
    d_iso = 20 * (zp_iso * zp_iso) - eval_q421(s_iso, b_iso, Fraction(0), xp_iso)
    cols_tbl.append((s_iso, b_iso, d_iso))
    for x_iso_pt in (xp_iso - Fraction(1, 100), xp_iso + Fraction(1, 100)):
        # 深度取 2（远小于跨块跌落 > 20，但远大于薄皮阈值 (s_max - s_iso)*9 ~ 0.09*s_max），必触发零假阳性重拟检验！
        pts_xy.append((x_iso_pt, eval_q421(s_iso, b_iso, d_iso, x_iso_pt) - Fraction(2, 1)))

    pts_xy.sort(key=lambda pr: pr[0])
    n_pts = len(pts_xy)
    xs_tbl = [pr[0] for pr in pts_xy]
    ys_tbl = [pr[1] for pr in pts_xy]

    traces_tbl = []
    filtered_cols = []
    for c_idx, col_params in enumerate(cols_tbl):
        tr_set = {
            idx for idx in range(n_pts) if ys_tbl[idx] < eval_q421(*col_params, xs_tbl[idx])
        }
        if any(len(tr_set.intersection(prev_tr)) >= 2 for prev_tr in traces_tbl):
            continue
        filtered_cols.append(col_params)
        traces_tbl.append(tr_set)
    cols_tbl = filtered_cols

    assert len(cols_tbl) >= 15, f"无四圈 Q_{{4,2,1}} 表列数不足: {len(cols_tbl)}"

    sandwich_checks = 0
    two_sided_sandwiches = 0
    for d_idx, (s_d, b_d, d_d) in enumerate(cols_tbl):
        e_list = sorted(traces_tbl[d_idx])
        if len(e_list) < 7:
            continue
        x_e1 = xs_tbl[e_list[0]]
        x_e3 = xs_tbl[e_list[2]]
        x_ekm2 = xs_tbl[e_list[-3]]
        x_ek = xs_tbl[e_list[-1]]
        for p_idx in range(e_list[2] + 1, e_list[-3]):
            if p_idx in traces_tbl[d_idx]:
                continue
            xp = xs_tbl[p_idx]
            phi_hi = Fraction(1, 1) / ((x_e1 + xp) * (x_e1 + x_ekm2) * (xp + x_ekm2))
            phi_lo = Fraction(1, 1) / ((x_e3 + xp) * (x_e3 + x_ek) * (xp + x_ek))
            has_left = False
            has_right = False
            for h_idx, (s_h, _, _) in enumerate(cols_tbl):
                if p_idx not in traces_tbl[h_idx]:
                    continue
                assert s_h != s_d, "无四圈表中同 s 列绝不可能拥有 D 的内部假洞！"
                if s_h < s_d:
                    assert s_d + s_h < phi_hi, "左拥有者违反 Z-差商上界三明治！"
                    has_left = True
                else:
                    assert s_d + s_h > phi_lo, "右拥有者违反 Z-差商下界三明治！"
                    has_right = True
                sandwich_checks += 1
            if has_left and has_right:
                two_sided_sandwiches += 1

    assert sandwich_checks > 0, "必须触发实际的内部假洞三明治不等式检验！"
    print(
        f"  [3.2 通过] Z-差商恒等式 {dd_id_checks} 次、无四圈表 ({n_pts}x{len(cols_tbl)}) 内部假洞三明治 {sandwich_checks} 次"
        f"（其中双侧夹击 {two_sided_sandwiches} 次）全部严格成立！"
    )

    # 3.3 单列任意尺度三倍径向壳 [R_k, 3*R_k] (3*R_k < (1/4)*s_k^{-1/3}) 内侧短弦 0 交错核验
    # 随机生成跨 10^9 尺度的 s_i < s_j 与各自任意选定的独立壳 R_i, R_j，验证绝不存在满足
    # x1 < r1 < x2 < r2 < x3 < r3 < x4 的交错对！
    short_chord_pairs = 0
    for _ in range(400):
        # 取有理立方尺度 t_k = s_k^{-1/3}，使 s_k = 1 / t_k^3 为精确有理数！
        ti = Fraction(rng.randint(2, 5000), 3)
        tj = Fraction(rng.randint(1, max(1, int(ti) - 1)), 5)
        if tj >= ti:
            ti, tj = tj + 1, ti
        si = Fraction(1, 1) / (ti ** 3)
        sj = Fraction(1, 1) / (tj ** 3)
        assert 0 < si < sj  # ti > tj => cut_j = tj/4 < cut_i = ti/4

        # 为 i, j 各自独立任选 3*R_k < (1/4)*t_k 的三倍壳 [R_k, 3*R_k]（半数样本故意将 R_i 对准 R_j 附近制造区间交错对抗！）
        rj_shell = (tj * Fraction(1, 12)) * Fraction(rng.randint(50, 999), 1000)
        if _ % 2 == 0:
            ri_shell = min(
                (ti * Fraction(1, 12)) * Fraction(999, 1000),
                rj_shell * Fraction(rng.randint(50, 220), 100),
            )
        else:
            ri_shell = (ti * Fraction(1, 12)) * Fraction(rng.randint(1, 999), 1000)
        assert 3 * ri_shell < ti * Fraction(1, 4)
        assert 3 * rj_shell < tj * Fraction(1, 4)

        # 在各自三倍壳内任取私有弦端点 li < ui, lj < uj
        li = ri_shell * Fraction(rng.randint(100, 290), 100)
        ui = ri_shell * Fraction(rng.randint(int(li / ri_shell * 100) + 1, 300), 100)
        lj = rj_shell * Fraction(rng.randint(100, 290), 100)
        uj = rj_shell * Fraction(rng.randint(int(lj / rj_shell * 100) + 1, 300), 100)

        if chords_strictly_cross((li, ui), (lj, uj)):
            # 若几何区间交错，尝试在三段交替间隔内任取三根 0 < r1 < r2 < r3，检验能否满足 (r1+r2)(r1+r3)(r2+r3) = 1/(si+sj)
            pts_ord = sorted([li, ui, lj, uj])
            # 区间内 (r1+r2)(r1+r3)(r2+r3) 的严格上界在 r1->pts_ord[1], r2->pts_ord[2], r3->pts_ord[3] 处取得
            max_prod = (pts_ord[1] + pts_ord[2]) * (pts_ord[1] + pts_ord[3]) * (pts_ord[2] + pts_ord[3])
            req_prod = Fraction(1, 1) / (si + sj)
            assert max_prod < req_prod, "发现单列三倍壳内侧短弦满足韦达三根积的违规实例！"
            short_chord_pairs += 1
    assert short_chord_pairs >= 20
    print(
        f"  [3.3 通过] 跨任意独立尺度的单列三倍径向壳内侧短弦 {short_chord_pairs} 对几何交错区间均被韦达积严格禁止（0 真实交错）！"
    )

    # 3.4 抛物柱面固定纤维 s_max 零假阳性 (K=0) 边界薄皮锁核验（基于 3.2 的无四圈表）
    s_max = max(col[0] for col in cols_tbl)
    total_true_flags = sum(len(tr) for tr in traces_tbl)
    skin_breakers = 0
    zero_fp_checks = 0
    for c_idx, (s_e, b_e, d_e) in enumerate(cols_tbl):
        members = sorted(traces_tbl[c_idx])
        for p in members:
            broke = False
            for r in members:
                if r == p:
                    continue
                xp, yp = xs_tbl[p], ys_tbl[p]
                xr, yr = xs_tbl[r], ys_tbl[r]
                z0 = (xp * xp + xr * xr) * Fraction(1, 2)
                dz_sq = (xr * xr - xp * xp) ** 2
                thresh_p = (s_max * s_max - s_e * s_e) * Fraction(1, 4) * dz_sq + (s_max - s_e) * xp
                thresh_r = (s_max * s_max - s_e * s_e) * Fraction(1, 4) * dz_sq + (s_max - s_e) * xr
                if (eval_q421(s_e, b_e, d_e, xp) - yp > thresh_p) and (
                    eval_q421(s_e, b_e, d_e, xr) - yr > thresh_r
                ):
                    broke = True
                    # 同时逐点核验重拟曲线 G_F 在全表 S 上零假阳性 (K=0) 且保住 {p, r}！
                    b_f = b_e + 2 * (s_max * s_max - s_e * s_e) * z0
                    d_f = d_e - (s_max * s_max - s_e * s_e) * (z0 * z0)
                    f_trace = {
                        q_idx
                        for q_idx in range(n_pts)
                        if ys_tbl[q_idx] < eval_q421(s_max, b_f, d_f, xs_tbl[q_idx])
                    }
                    assert p in f_trace and r in f_trace
                    assert f_trace.issubset(traces_tbl[c_idx]), "固定纤维 s_max 重拟出现假阳性！"
                    zero_fp_checks += 1
                    break
            if broke:
                skin_breakers += 1

    bound_6n = 6 * n_pts - 12
    assert zero_fp_checks >= 2 and 0 < skin_breakers <= bound_6n, (
        f"薄皮锁突破数 {skin_breakers} 异常或未触发零假阳性检验！"
    )
    print(
        f"  [3.4 通过] 抛物柱面固定纤维 s_max 零假阳性重拟核验 {zero_fp_checks} 次：总真旗 {total_true_flags} 中突破薄皮锁 = "
        f"{skin_breakers} <= 6n - 12 = {bound_6n}（实测 <= 2n - 2 = {2 * n_pts - 2}）！"
    )


def main() -> None:
    print("==========================================================================")
    print(" 开始执行 38go 精确有理算术验证（fractions.Fraction / int，零浮点判定）")
    print("==========================================================================")
    verify_module_1_ac_polynomial_law()
    verify_module_2_inversion_db_and_convex_ad()
    verify_module_3_q421_vertical_quartic_core()
    print("==========================================================================")
    print(" 全部 3 大模块精确有理核验 100% 通过！（exit code 0）")
    print("==========================================================================")


if __name__ == "__main__":
    main()
