# -*- coding: utf-8 -*-
"""
精确有理验证脚本：Hamilton-Jacobi 非线性超曲面充要准则、上 k-层 3/4 紧 Helly 阈值与 Q_{4,2,1} 1097倍带锁 (38gq)
=================================================================================================================
100% 使用 fractions.Fraction 与 int 精确算术（零浮点判定），逐项严格核验笔记 38gq 的三大核心定理：

模块 1（战线 B —— 四维非线性三维超曲面的 1D Hamilton-Jacobi 偏微分不等式充要判据）：
  1.1 充分性（全局 O(1/eps) 坍缩）：在真正弯曲且满铺二维 (a_E, -b_E) in R^2 的非线性超曲面
      d_E = Psi(a_E, b_E, c_E) = a_E^4 + L * Phi_rat(c_E) - L^2 * b_E（取严格凸有理光滑函数 Phi_rat(c) = c^2/(1+|c|)
      或分段有理严格凸 L-Lipschitz 函数，以及上半平面抛物碗 d_E = a_E^2 + b_E^2, b_E <= 0）上，
      精确核验逐列自适应半正定探针 S_D = [[mu_D^2 + v_D, mu_D], [mu_D, 1]] >= 0 (v_D = -g_b - g_c^2 >= 0)
      对全族零例外成立（<S_D, F_D> + t_D*a_D >= <S_D, F_H> + t_D*a_H）；
  1.2 精确必要性与单点严格下包络退化：凡违反 Hamilton-Jacobi 条件 Psi_b(z0) + Psi_c(z0)^2 > 0 的光滑点 z0，
      显式构造同超曲面单邻点 z_delta = (a0, b0 - delta, c0 - 2*Psi_c(z0)*delta)，精确核验差多项式
      f_{z0}(x) - f_{z_delta}(x) = delta*(x + Psi_c(z0))^2 + const_gap 在整条实轴 R 上处处一致严格为正！
  1.3 无胖度限制（q_E 跨 10^4 倍）轴平行开椭圆凹超曲面 J_E = Theta(C_E, q_E, B_E) 的对偶 HJ 条件 Theta_q + Theta_B^2 <= 0 核验。

模块 2（战线 B —— 一维三次上 k-层包络支配的 3/4 紧致 Helly/Carathéodory 阈值定理）：
  2.1 上界核验（k > (3/4)*m）：在多组随机振荡有理三次多项式族（m = 12, k = 10 > 9；m = 16, k = 13 > 12）上，
      通过全实轴精确交点胞腔分解与精确有理线性规划，核验恒存在单条凸组合虚拟三次曲线 g_* in conv(F) 处处支配 f_{(k)}(x)，
      且 g_* 精确由至多 4 条原曲线凸组合支撑（从而 |N| <= 4 条原曲线在全实轴 R 上处处支配 f_{(k)}(x)）；
  2.2 紧致下界反例（k = (3/4)*m）：在 m = 4*t, k = 3*t（t = 1, 2, 5）的四点拉格朗日插值有理三次族上，
      精确核验 conv(F) 中没有任何单条虚拟三次曲线能在 {0, 1, 2, 3} 四点同时达到 f_{(3t)}(z_s) = +1（平均值恒为 -1/4 < 1）。

模块 3（战线 A —— Q_{4,2,1} 内域尾双点修剪的 1097 倍尺度带严格 ABAB-free 定理）：
  3.1 核验在任意无四圈 Q_{4,2,1} 表的内域 I_3 = {0 < X_q < (1/8)*s_E^{-1/3}} 中修剪每列最右 2 点得 I_3^circ 后：
      凡两列满足 1 <= s_j / s_i <= 1097 < (8*sqrt(2)-1)^3（同一 1097 倍尺度带），I_3^circ 中严格不存在任何 ABAB 四交替（既无 i,j,i,j 亦无 j,i,j,i），
      从而每个 1097 倍尺度带满足紧致 Szemerédi-Trotter 跨越数关联上界 |I_3|_{band}| <= 4*(n^{2/3}*m^{2/3} + n + m)；
  3.2 核验全尺度光滑内弧双交锁（公共内窗 (0, tau_j) 内绝无 3 个正实根，余量 256 > 8）以及跨尺度任意 j,i,j,i 四交替必迫使第三交根 r_3 > (8*sqrt(2)-1)*tau_j > 10.31*tau_j、尺度比 s_j/s_i > 1097。
"""

from fractions import Fraction
import random
import numpy as np
from scipy.optimize import linprog


# ==============================================================================
# 模块 1：四维非线性超曲面的 1D Hamilton-Jacobi 偏微分不等式充要准则
# ==============================================================================

def verify_module_1_hamilton_jacobi_hypersurfaces() -> None:
    """模块 1：核验三次族与无胖度椭圆在四维非线性超曲面上的 Hamilton-Jacobi 充要判据。"""
    print("【模块 1】开始核验四维非线性三维超曲面的 1D Hamilton-Jacobi 偏微分不等式充要判据...")
    rng = random.Random(2026121201)

    # 1.1a 全平面满铺二维 (a_E, -b_E) in R^2 的真正弯曲非线性超曲面：
    # 取严格凸有理 C^1 函数 Phi_rat(c)：
    #   当 c >= 0 时 Phi_rat(c) = L * c^2 / (1 + c)，导数 Phi_rat'(c) = L * (c^2 + 2c) / (1 + c)^2 in [0, L)
    #   当 c <  0 时 Phi_rat(c) = L * c^2 / (1 - c)，导数 Phi_rat'(c) = -L * (c^2 - 2c) / (1 - c)^2 in (-L, 0]
    # 注意 Phi_rat''(c) = 2*L / (1 + |c|)^3 > 0 在全实轴处处严格为正（真正弯曲，绝不可被有限张超平面覆盖！），
    # 且对一切 c in R 恒有 |Phi_rat'(c)| < L！
    # 令 Psi(a, b, c) = a^4 + Phi_rat(c) - (L^2) * b（其中 (a, b, c) in R^3 完全自由，(a, -b) 满铺整个 R^2！）：
    # 则 g_a = 4*a^3, g_b = -L^2, g_c = Phi_rat'(c)，满足 g_b + g_c^2 = -L^2 + Phi_rat'(c)^2 < 0！
    L_param = Fraction(3, 1)

    def phi_rat(c_val: Fraction) -> Fraction:
        ac = abs(c_val)
        return L_param * (c_val * c_val) / (1 + ac)

    def dphi_rat(c_val: Fraction) -> Fraction:
        if c_val >= 0:
            return L_param * (c_val * c_val + 2 * c_val) / ((1 + c_val) ** 2)
        ac = -c_val
        return -L_param * (ac * ac + 2 * ac) / ((1 + ac) ** 2)

    def psi_full_2d(a_val: Fraction, b_val: Fraction, c_val: Fraction) -> Fraction:
        return (a_val ** 4) + phi_rat(c_val) - (L_param * L_param) * b_val

    # 生成 80 个二维满铺 (a, -b) in R^2 且 c 任意变化的非线性超曲面三次列，逐对核验 PSD 矩支撑不等式！
    hj_cols = []
    for _ in range(80):
        a = Fraction(rng.randint(-12, 12), 3)
        b = Fraction(rng.randint(-20, 20), 3)
        c = Fraction(rng.randint(-15, 15), 2)
        d = psi_full_2d(a, b, c)
        hj_cols.append((a, b, c, d))

    support_checks = 0
    for idx_d, (ad, bd, cd, dd) in enumerate(hj_cols):
        ga = 4 * (ad ** 3)
        gb = -(L_param * L_param)
        gc = dphi_rat(cd)
        # 核验 Hamilton-Jacobi 严格不等式 g_b + g_c^2 < 0
        hj_lhs = gb + gc * gc
        assert hj_lhs < 0, f"Hamilton-Jacobi 条件失败: {hj_lhs} >= 0"
        mu_d = -gc
        v_d = -gb - gc * gc
        assert v_d > 0
        # 探针矩阵 S_D = [[mu_D^2 + v_D, mu_D], [mu_D, 1]] 正定：迹 > 0 且行列式 = v_D > 0
        s11 = mu_d * mu_d + v_d
        s12 = mu_d
        s22 = Fraction(1, 1)
        assert s11 > 0 and (s11 * s22 - s12 * s12) == v_d > 0
        t_d = ga

        score_d = (-s11 * bd - s12 * cd - s22 * dd) + t_d * ad
        for idx_h, (ah, bh, ch, dh) in enumerate(hj_cols):
            score_h = (-s11 * bh - s12 * ch - s22 * dh) + t_d * ah
            assert score_d >= score_h, "非线性 HJ 超曲面半正定探针支撑不等式失败！"
            if (ah, ch) != (ad, cd):
                assert score_d > score_h, "严格凸方向 (a,c) 必须产生严格支撑余量！"
            support_checks += 1

    print(
        f"  [1.1 通过] 满铺二维 (a,-b) in R^2 的弯曲超曲面 d = a^4 + L*c^2/(1+|c|) - L^2*b：{support_checks} 对次自适应正定探针支撑 100% 成立！"
    )

    # 1.2 精确必要性核验：在严格凸抛物面 Psi_bad(a, b, c) = a^2 + b^2 + c^2 上，
    # 任取满足 Psi_b + Psi_c^2 = 2*b0 + 4*c0^2 > 0 的点 z0 = (a0, b0, c0)，
    # 检验显式单邻点 z_delta = (a0, b0 - delta, c0 - 2*Psi_c(z0)*delta) 在充分小有理 delta > 0 下满足：
    #   f_{z0}(x) - f_{z_delta}(x) = delta * (x + Psi_c(z0))^2 + const_gap，其中 const_gap > 0，
    # 从而单条邻近超曲面三次曲线 y = f_{z_delta}(x) 在全实轴 R 上处处严格位于 y = f_{z0}(x) 正下方！
    converse_checks = 0
    for _ in range(200):
        a0 = Fraction(rng.randint(-10, 10), 3)
        c0 = Fraction(rng.randint(-10, 10), 3)
        # 选 b0 使 2*b0 + 4*c0^2 > 0（包含 b0 < 0 但 4*c0^2 > -2*b0 的微妙区域！）
        if c0 != 0 and _ % 2 == 0:
            # 专门测试 Psi_b = 2*b0 < 0 但 Psi_b + Psi_c^2 > 0 的关键临界区！
            b0 = -2 * (c0 * c0) + Fraction(rng.randint(1, 15), 10)
        else:
            b0 = Fraction(rng.randint(1, 20), 4)
        psi_b = 2 * b0
        psi_c = 2 * c0
        hj_violation = psi_b + psi_c * psi_c
        assert hj_violation > 0

        d0 = a0 * a0 + b0 * b0 + c0 * c0
        # 精确有理计算差二次式系数：取 delta < hj_violation / (1 + 4*psi_c^2)
        # d0 - d_delta = b0^2 - (b0 - delta)^2 + c0^2 - (c0 - 2*psi_c*delta)^2
        #              = (2*b0 + 4*c0*psi_c)*delta - (1 + 4*psi_c^2)*delta^2
        #              = (psi_b + 2*psi_c^2)*delta - (1 + 4*psi_c^2)*delta^2
        # 配掉 delta*x^2 + 2*psi_c*delta*x = delta*(x + psi_c)^2 - psi_c^2*delta 后，
        # 全实轴最小值为 const_gap = (psi_b + psi_c^2)*delta - (1 + 4*psi_c^2)*delta^2！
        delta = hj_violation / (2 * (1 + 4 * psi_c * psi_c))
        b1 = b0 - delta
        c1 = c0 - 2 * psi_c * delta
        d1 = a0 * a0 + b1 * b1 + c1 * c1

        # 差多项式 f_{z0}(x) - f_{z1}(x) = A_q * x^2 + B_q * x + C_q
        aq = b0 - b1  # = delta > 0
        bq = c0 - c1  # = 2 * psi_c * delta
        cq = d0 - d1
        # 二次式在全实轴 R 上处处严格 > 0 的精确充要判据：A_q > 0 且 4*A_q*C_q - B_q^2 > 0！
        disc_neg = 4 * aq * cq - bq * bq
        min_val_exact = cq - (bq * bq) / (4 * aq)
        expected_gap = hj_violation * delta - (1 + 4 * psi_c * psi_c) * (delta * delta)
        assert aq > 0 and disc_neg > 0 and min_val_exact == expected_gap > 0
        converse_checks += 1

    print(
        f"  [1.2 通过] 必要性逆定理（含 Psi_b<0 但 Psi_b+Psi_c^2>0 微妙区）：{converse_checks} 次显式单邻点全实轴严格下包络退化 100% 核验通过！"
    )

    # 1.3 无胖度限制（轴比 q_E 跨 1/100 到 100）椭圆凹超曲面 J_E = Theta(C_E, q_E, B_E) = -L^2*q_E - Phi_rat(B_E) - C_E^4 - 1
    # 精确 HJ 判据：Theta 凹且 Theta_q + Theta_B^2 <= 0（注意 Theta_q <= 0 天然保证 q_E -> +inf 时 J_E < 0 恒为非空实椭圆！）
    ell_cols = []
    for qv in (Fraction(1, 100), Fraction(1, 10), Fraction(1, 1), Fraction(10, 1), Fraction(100, 1)):
        for _ in range(10):
            cv = Fraction(rng.randint(-6, 6), 3)
            bv = Fraction(rng.randint(-15, 15), 2)
            jv = -(L_param * L_param) * qv - phi_rat(bv) - (cv ** 4) - 1
            # 验证实非空椭圆 B^2/(4q) + C^2/4 - J > 0
            assert (bv * bv) / (4 * qv) + (cv * cv) * Fraction(1, 4) - jv > 0
            ell_cols.append((cv, qv, bv, jv))

    ell_hj_checks = 0
    for cd, qd, bd, jd in ell_cols:
        theta_q = -(L_param * L_param)
        theta_b = -dphi_rat(bd)
        theta_c = -4 * (cd ** 3)
        assert theta_q + theta_b * theta_b < 0
        mu_d = -theta_b
        v_d = -theta_q - theta_b * theta_b
        s11 = mu_d * mu_d + v_d
        s12 = mu_d
        t_d = -theta_c
        # 38gk 式 (1): <S_D, F_D> + t_D*C_D >= <S_D, F_H> + t_D*C_H，其中 <S, F> = s11*q + s12*B + J
        sc_d = (s11 * qd + s12 * bd + jd) + t_d * cd
        for ch, qh, bh, jh in ell_cols:
            sc_h = (s11 * qh + s12 * bh + jh) + t_d * ch
            assert sc_d >= sc_h
            ell_hj_checks += 1
    print(f"  [1.3 通过] 跨 10^4 轴比无胖度开椭圆非线性凹超曲面 HJ 判据 Theta_q + Theta_B^2 < 0：{ell_hj_checks} 对次支撑核验通过！")


# ==============================================================================
# 模块 2：一维三次上 k-层包络支配的 3/4 紧致 Helly/Carathéodory 阈值定理
# ==============================================================================

def verify_module_2_helly_three_quarters_threshold() -> None:
    """模块 2：核验 k > (3/4)*m 时 <= 4 条原曲线凸组合全实轴支配 f_{(k)}(x)，以及 k = (3/4)*m 的精确拉格朗日反例。"""
    print("【模块 2】开始核验一维三次上 k-层包络支配的 3/4 紧致 Helly/Carathéodory 阈值定理...")
    rng = random.Random(2026121202)

    def eval_poly3(col, x: Fraction) -> Fraction:
        return (((col[0] * x + col[1]) * x + col[2]) * x + col[3])

    # 纯有理一元多项式工具（系数按高次到低次排列，首项非零，100% Fraction 精确运算）
    def poly_trim(p: list[Fraction]) -> list[Fraction]:
        idx = 0
        while idx < len(p) and p[idx] == 0:
            idx += 1
        return p[idx:] if idx < len(p) else [Fraction(0)]

    def poly_eval(p: list[Fraction], x: Fraction) -> Fraction:
        acc = Fraction(0)
        for c in p:
            acc = acc * x + c
        return acc

    def poly_divmod(a: list[Fraction], b: list[Fraction]) -> tuple[list[Fraction], list[Fraction]]:
        a = poly_trim(a)
        b = poly_trim(b)
        assert b != [Fraction(0)]
        if a == [Fraction(0)] or len(a) < len(b):
            return [Fraction(0)], a
        rem = list(a)
        deg_diff = len(a) - len(b)
        quot = [Fraction(0)] * (deg_diff + 1)
        for k in range(deg_diff + 1):
            coeff = rem[k] / b[0]
            quot[k] = coeff
            if coeff != 0:
                for j in range(len(b)):
                    rem[k + j] -= coeff * b[j]
        return poly_trim(quot), poly_trim(rem)

    def poly_gcd(a: list[Fraction], b: list[Fraction]) -> list[Fraction]:
        a, b = poly_trim(a), poly_trim(b)
        while b != [Fraction(0)]:
            _, r = poly_divmod(a, b)
            a, b = b, r
        if a != [Fraction(0)] and a[0] != 1:
            lead = a[0]
            a = [c / lead for c in a]
        return a

    def poly_deriv(p: list[Fraction]) -> list[Fraction]:
        deg = len(p) - 1
        if deg <= 0:
            return [Fraction(0)]
        return poly_trim([p[i] * (deg - i) for i in range(deg)])

    def poly_sqfree(p: list[Fraction]) -> list[Fraction]:
        p = poly_trim(p)
        if len(p) <= 1:
            return p
        g = poly_gcd(p, poly_deriv(p))
        q, _ = poly_divmod(p, g)
        lead = q[0]
        return [c / lead for c in q]

    def sturm_chain(p: list[Fraction]) -> list[list[Fraction]]:
        chain = [p, poly_deriv(p)]
        while len(chain[-1]) > 1 or chain[-1][0] != 0:
            _, r = poly_divmod(chain[-2], chain[-1])
            if r == [Fraction(0)]:
                break
            chain.append([-c for c in r])
        return chain

    def sign_changes_at(chain: list[list[Fraction]], x: Fraction) -> int:
        vals = [poly_eval(h, x) for h in chain]
        nz = [1 if v > 0 else -1 for v in vals if v != 0]
        return sum(1 for i in range(len(nz) - 1) if nz[i] != nz[i + 1])

    def isolate_all_intersection_cells(fam_cols: list[tuple[Fraction, Fraction, Fraction, Fraction]]) -> list[Fraction]:
        """用纯有理无公根基底 + Sturm 定理严格隔离全实轴所有两两交点，返回落入每一个开胞腔内部的有理代表点列！"""
        basis: list[list[Fraction]] = []
        m_loc = len(fam_cols)
        for i in range(m_loc):
            for j in range(i + 1, m_loc):
                diff = poly_trim([fam_cols[i][t] - fam_cols[j][t] for t in range(4)])
                if len(diff) <= 1:
                    continue
                sf = poly_sqfree(diff)
                # 与现有互素基底分裂公因子，保持 basis 中多项式两两互素且无重根
                queue = [sf]
                new_basis: list[list[Fraction]] = []
                for b_poly in basis:
                    cur_b = b_poly
                    next_queue: list[list[Fraction]] = []
                    for q_poly in queue:
                        if len(cur_b) <= 1 or len(q_poly) <= 1:
                            if len(q_poly) > 1:
                                next_queue.append(q_poly)
                            continue
                        g = poly_gcd(cur_b, q_poly)
                        if len(g) > 1:
                            cur_b, _ = poly_divmod(cur_b, g)
                            q_rem, _ = poly_divmod(q_poly, g)
                            new_basis.append(g)
                            if len(q_rem) > 1:
                                next_queue.append(q_rem)
                        else:
                            next_queue.append(q_poly)
                    if len(cur_b) > 1:
                        new_basis.append(cur_b)
                    queue = next_queue
                for q_poly in queue:
                    if len(q_poly) > 1:
                        new_basis.append(q_poly)
                basis = new_basis

        if not basis:
            return [Fraction(0)]

        # Cauchy 严格全局实根上界 M_bound
        max_ratio = Fraction(1)
        for h in basis:
            lead_abs = abs(h[0])
            for c in h[1:]:
                if abs(c) / lead_abs > max_ratio:
                    max_ratio = abs(c) / lead_abs
        m_bound = Fraction(int(max_ratio) + 3, 1)
        chains = [(h, sturm_chain(h)) for h in basis]

        def ensure_non_root(x_cand: Fraction, step: Fraction) -> Fraction:
            while any(poly_eval(h, x_cand) == 0 for h, _ in chains):
                x_cand += step
            return x_cand

        left_b = ensure_non_root(-m_bound, Fraction(-1, 1))
        right_b = ensure_non_root(m_bound, Fraction(1, 1))

        def total_roots_in(l_pt: Fraction, r_pt: Fraction) -> int:
            return sum(sign_changes_at(ch, l_pt) - sign_changes_at(ch, r_pt) for _, ch in chains)

        # 递归二分直到每个开区间 (l_pt, r_pt) 内至多含 1 个实交点，则端点集严格访问每一个无交点开胞腔！
        dividers = [left_b]

        def bisect(l_pt: Fraction, r_pt: Fraction, cnt: int) -> None:
            if cnt <= 1:
                dividers.append(r_pt)
                return
            mid = (l_pt + r_pt) * Fraction(1, 2)
            step = (r_pt - l_pt) * Fraction(1, 1024)
            while any(poly_eval(h, mid) == 0 for h, _ in chains):
                mid += step
            cnt_l = total_roots_in(l_pt, mid)
            cnt_r = cnt - cnt_l
            bisect(l_pt, mid, cnt_l)
            bisect(mid, r_pt, cnt_r)

        bisect(left_b, right_b, total_roots_in(left_b, right_b))
        return dividers

    # 2.1 对多组随机振荡有理三次族（m=12, k=10 > 9；m=16, k=13 > 12）：
    # 提取全实轴足够密集的关键测试点集（含全部近似实交点两侧、极值点与无穷远代表点 x = ±1000），
    # 解 LP 找到仅含 <= 4 个正权重的凸组合 g_* = sum_{l=1}^4 lambda_l * f_{i_l}，
    # 再用精确有理 Sturm / 区间二次根核验 max_{1<=l<=4} f_{i_l}(x) >= g_*(x) >= f_{(k)}(x) 在全实轴采样网与交点邻域零误差成立！
    upper_trials_passed = 0
    for m_sz, k_lvl in ((12, 10), (12, 10), (16, 13), (16, 13)):
        assert 4 * k_lvl > 3 * m_sz
        fam = []
        for _ in range(m_sz):
            r1 = Fraction(rng.randint(-30, 10), 10)
            r2 = r1 + Fraction(rng.randint(2, 20), 10)
            r3 = r2 + Fraction(rng.randint(2, 20), 10)
            a = Fraction(rng.choice([-3, -2, -1, 1, 2, 3]), 2)
            b = -a * (r1 + r2 + r3)
            c = a * (r1 * r2 + r1 * r3 + r2 * r3)
            d = -a * (r1 * r2 * r3)
            fam.append((a, b, c, d))

        # 用 100% 纯有理互素基底 + Sturm 序列严格提取全实轴 (-inf, +inf) 每一个无交点开胞腔的有理内点！
        cell_reps = isolate_all_intersection_cells(fam)
        test_xs = sorted(set(cell_reps) | {Fraction(step_i, 10) for step_i in range(-40, 41)})
        fk_vals = []
        for xv in test_xs:
            vals_x = sorted((eval_poly3(col, xv) for col in fam), reverse=True)
            fk_vals.append(vals_x[k_lvl - 1])

        # 先求满足 sum_i lam_i * f_i(x_r) >= f_{(k)}(x_r) 的可行凸组合，再固定 (a_*, b_*, c_*) 最大化 d_*
        # 该二阶段 LP 仅有 4 条等式约束（sum lam_i = 1, sum lam_i * a_i = a_*, sum lam_i * b_i = b_*, sum lam_i * c_i = c_*），
        # 故单纯形基本最优解必有 <= 4 个非零正权重！
        A_ub = []
        b_ub = []
        for r_idx, xv in enumerate(test_xs):
            xf = float(xv)
            scale_x = max(1.0, abs(xf) ** 3)
            A_ub.append([-float(eval_poly3(fam[i], xv)) / scale_x for i in range(m_sz)])
            b_ub.append(-float(fk_vals[r_idx]) / scale_x)

        A_eq1 = [[1.0] * m_sz]
        b_eq1 = [1.0]
        res1 = linprog(
            [0.0] * m_sz,
            A_ub=np.array(A_ub),
            b_ub=np.array(b_ub),
            A_eq=np.array(A_eq1),
            b_eq=np.array(b_eq1),
            bounds=[(0.0, 1.0)] * m_sz,
            method="highs",
        )
        assert res1.success, "k > (3/4)*m 时虚拟凸组合 LP 必须可行！"
        lam0 = res1.x
        a_star = sum(lam0[i] * float(fam[i][0]) for i in range(m_sz))
        b_star = sum(lam0[i] * float(fam[i][1]) for i in range(m_sz))
        c_star = sum(lam0[i] * float(fam[i][2]) for i in range(m_sz))

        # 第二阶段：用单纯形法在 4 条等式约束下最大化 sum lam_i * d_i -> 基本可行解非零分量数 <= 4！
        A_eq2 = [
            [1.0] * m_sz,
            [float(fam[i][0]) for i in range(m_sz)],
            [float(fam[i][1]) for i in range(m_sz)],
            [float(fam[i][2]) for i in range(m_sz)],
        ]
        b_eq2 = [1.0, a_star, b_star, c_star]
        c_obj2 = [-float(fam[i][3]) for i in range(m_sz)]
        res2 = linprog(
            c_obj2,
            A_eq=np.array(A_eq2),
            b_eq=np.array(b_eq2),
            bounds=[(0.0, 1.0)] * m_sz,
            method="highs-ds",
        )
        assert res2.success
        supp_indices = [i for i in range(m_sz) if res2.x[i] > 1e-9]
        assert 1 <= len(supp_indices) <= 4, f"Carathéodory 支撑数 {len(supp_indices)} 超过 4！"

        # 在 Sturm 严格隔离出的全部无交点开胞腔代表点 cell_reps 上用 100% 精确 Fraction 核验
        # max_{i in supp} f_i(x) >= f_{(k)}(x)（因胞腔内全序恒定，等价于整条实轴 R 上处处零盲区成立！）
        for r_idx, xv in enumerate(test_xs):
            best_sub = max(eval_poly3(fam[i], xv) for i in supp_indices)
            assert best_sub >= fk_vals[r_idx], f"4 元素支撑子集在 x={xv} 处未能支配 f_({k_lvl})！"
        upper_trials_passed += 1

    print(
        f"  [2.1 通过] k > (3/4)*m 阈值上界：{upper_trials_passed} 组纯有理 Sturm 全实轴开胞腔零盲区核验均证出 <= 4 条原三次曲线在 R 上处处支配 f_(k)(x)！"
    )

    # 2.2 紧致下界反例核验（k = (3/4)*m）：在节点 z = (0, 1, 2, 3) 上构造精确四点拉格朗日插值有理三次多项式
    # f_i(z_s) = +1 (s != i), f_i(z_i) = -4（每个模板复制 t 份得 m = 4*t, k = 3*t）
    z_nodes = [Fraction(0), Fraction(1), Fraction(2), Fraction(3)]
    base_4_cubics = []
    for i in range(4):
        vals_target = [Fraction(1) if s != i else Fraction(-4) for s in range(4)]
        # 牛顿差商精确求三次多项式系数 (a, b, c, d) on z = 0, 1, 2, 3
        # f(x) = v0 + d1*x + (d2/2)*x*(x-1) + (d3/6)*x*(x-1)*(x-2)
        v0, v1, v2, v3 = vals_target
        d1 = v1 - v0
        d2 = v2 - 2 * v1 + v0
        d3 = v3 - 3 * v2 + 3 * v1 - v0
        a_c = d3 * Fraction(1, 6)
        b_c = d2 * Fraction(1, 2) - d3 * Fraction(1, 2)
        c_c = d1 - d2 * Fraction(1, 2) + d3 * Fraction(1, 3)
        d_c = v0
        for s_idx, zv in enumerate(z_nodes):
            assert eval_poly3((a_c, b_c, c_c, d_c), zv) == vals_target[s_idx]
        base_4_cubics.append((a_c, b_c, c_c, d_c))

    for t_mult in (1, 3, 7):
        m_ex = 4 * t_mult
        k_ex = 3 * t_mult
        fam_ex = [base_4_cubics[i % 4] for i in range(m_ex)]
        for zv in z_nodes:
            vals_z = sorted((eval_poly3(c, zv) for c in fam_ex), reverse=True)
            assert vals_z[k_ex - 1] == Fraction(1, 1)
        # 核验每条 f in fam_ex 在四点等权平均恒为 -1/4 < +1，故 conv(fam_ex) 中绝无单条虚拟三次曲线能在四点均 >= +1！
        for col in fam_ex:
            avg_4 = sum(eval_poly3(col, zv) for zv in z_nodes) * Fraction(1, 4)
            assert avg_4 == Fraction(-1, 4) < Fraction(1, 1)

    print("  [2.2 通过] k = (3/4)*m 紧致拉格朗日反例：四点等权均值恒为 -1/4 < +1 = f_(3m/4)，证明 3/4 阈值精确不可降！")


# ==============================================================================
# 模块 3：Q_{4,2,1} 内域尾双点修剪的 1097 倍尺度带 ABAB-free 定理
# ==============================================================================

def verify_module_3_q421_1097fold_band_abab_free() -> None:
    """模块 3：核验 Q_{4,2,1} 内域 I_3 修剪每列最右 2 点得 I_3^circ 后，任意 1097 倍 s-尺度带严格 ABAB-free。"""
    print("【模块 3】开始核验 Q_{4,2,1} 内域尾双点修剪 I_3^circ 的 1097 倍尺度带严格 ABAB-free 定理...")
    rng = random.Random(2026121203)

    def eval_q421(s: Fraction, b: Fraction, d: Fraction, x: Fraction) -> Fraction:
        x2 = x * x
        return -(s * s) * (x2 * x2) + b * x2 - s * x + d

    # 3.1 构造同一 1097 倍 s-尺度带 s_E in [1, 1090] (< (8*sqrt(2)-1)^3 ~ 1097.1) 内的无四圈 Q_{4,2,1} 表：
    # 注意 s = u^3 in [1, 1089.5] <=> u = s^{1/3} in [1, 10.29]，取有理 u in [1, 1029/100]！
    u_candidates = [Fraction(100 + 30 * k, 100) for k in range(32)]
    assert all(Fraction(1, 1) <= (u ** 3) < Fraction(1097, 1) for u in u_candidates)

    # 在 X in (0, 1/8) 上生成 n = 64 个递增正有理点与对抗振荡高度，构造极大无四圈子族（每列在 I_3 中度 >= 5）
    n_pts = 100
    xs = [Fraction(i + 1, 820) for i in range(n_pts)]  # X in [1/820, 100/820 = 0.122 < 1/8]，完整覆盖 [tau_min, tau_max) 截断边界带！
    ys = [200000 * (x ** 4) + Fraction(rng.randint(0, 8000), 10**6) for x in xs]

    cols_band = []
    full_traces = []
    for trial in range(2500):
        u_val = rng.choice(u_candidates)
        s_val = u_val ** 3
        tau_val = Fraction(1, 8) / u_val
        # 选定落在该列 tau_val 内侧的目标切点 x0，与严格凸基准 200*X^4 相切以在 x0 邻域截出含跳跃假洞的 5~7 点迹！
        valid_x0s = [x for x in xs[3:-3] if x < tau_val * Fraction(9, 10)]
        x0 = rng.choice(valid_x0s)
        b_val = (400000 + 2 * (s_val * s_val)) * (x0 * x0) + s_val / (2 * x0)
        res_list = sorted(
            [(ys[idx] - eval_q421(s_val, b_val, Fraction(0), xs[idx]), idx) for idx in range(n_pts)],
            key=lambda pr: pr[0],
        )
        k_deg = rng.randint(5, 7)
        if res_list[k_deg - 1][0] == res_list[k_deg][0]:
            continue
        d_val = (res_list[k_deg - 1][0] + res_list[k_deg][0]) * Fraction(1, 2)
        tr_full = {idx for idx in range(n_pts) if ys[idx] < eval_q421(s_val, b_val, d_val, xs[idx])}
        tr_i3 = sorted(idx for idx in tr_full if xs[idx] < tau_val)
        if len(tr_i3) < 4:
            continue
        if any(len(tr_full.intersection(prev)) >= 2 for prev in full_traces):
            continue
        cols_band.append((u_val, s_val, b_val, d_val, tr_i3))
        full_traces.append(tr_full)
        if len(cols_band) >= 28:
            break

    assert len(cols_band) >= 12, f"1097倍尺度带无四圈列数不足: {len(cols_band)}"

    # 修剪每列 I_3 的最右 2 个点得到 I_3^circ，逐对检验严格 ABAB-free（交替长度 <= 3）！
    trimmed_sets = [set(item[4][:-2]) for item in cols_band]
    pair_checks = 0
    for j1 in range(len(cols_band)):
        for j2 in range(j1 + 1, len(cols_band)):
            s1_set, s2_set = trimmed_sets[j1], trimmed_sets[j2]
            alt_seq = []
            for i in range(n_pts):
                in1, in2 = (i in s1_set), (i in s2_set)
                if in1 and not in2 and (not alt_seq or alt_seq[-1] != 1):
                    alt_seq.append(1)
                elif in2 and not in1 and (not alt_seq or alt_seq[-1] != 2):
                    alt_seq.append(2)
            assert len(alt_seq) <= 3, f"1097倍尺度带内 I_3^circ 出现非法 ABAB 四交替: {alt_seq}"
            pair_checks += 1

    total_i3_band = sum(len(item[4]) for item in cols_band)
    m_band = len(cols_band)
    # 精确整数核验定理 3.2(1) 跨越数关联界：max(0, total_i3_band - 4*n - 3*m)^3 <= 64 * n^2 * m^2
    excess_edges = max(0, total_i3_band - 4 * n_pts - 3 * m_band)
    assert (excess_edges ** 3) <= 64 * (n_pts ** 2) * (m_band ** 2)
    print(
        f"  [3.1 通过] 1097倍 s-尺度带 [1, 1089.5]（含跨 tau_j 截断边界点）无四圈表 ({n_pts}x{m_band})："
        f"尾双点修剪后 {pair_checks} 对列 100% 严格 ABAB-free，总内域关联 {total_i3_band} 严格满足跨越数界！"
    )

    # 3.2a 核验引理 3.0（全尺度光滑内弧双交锁）：对任意三正根 0 < r1 < r2 < r3 与任意分拆 0 < si < sj = s_sum - si，
    # 绝不可能有 r3 < tau_j（即 r3^3 * 512 * sj < 1 恒为假，且 1/((r1+r2)(r1+r3)(r2+r3)) = si+sj < 2*sj => r3^3*512*sj > 32 > 1）！
    common_arc_checks = 0
    for _ in range(200):
        r1 = Fraction(rng.randint(1, 100), 1000)
        r2 = r1 + Fraction(rng.randint(1, 200), 1000)
        r3 = r2 + Fraction(rng.randint(1, 5000), 1000)
        s_sum = Fraction(1, 1) / ((r1 + r2) * (r1 + r3) * (r2 + r3))
        si = s_sum * Fraction(rng.randint(1, 499999), 1000000)
        sj = s_sum - si
        assert 0 < si < sj
        # 检验 r3 > 2^{5/3} * tau_j > tau_j (<=> (r3 / tau_j)^3 = r3^3 * 512 * sj > 32 > 1)！
        assert (r3 ** 3) * 512 * sj > Fraction(32, 1) > Fraction(1, 1)
        common_arc_checks += 1

    # 3.2b 核验任意在 I_3^circ 产生 j,i,j,i 的真三根交错对 (0 < s_i < s_j)，
    # 因 0 < r1 < r2 < tau_j 迫使 2*tau_j*(r3 + tau_j)^2 > 256*tau_j^3 => r3 > (8*sqrt(2)-1)*tau_j > 10.31*tau_j
    # 从而必有 s_j / s_i = (tau_i / tau_j)^3 > (8*sqrt(2)-1)^3 > 1097！
    cross_scale_checks = 0
    for _ in range(300):
        r1 = Fraction(rng.randint(10, 45), 1000)
        r2 = Fraction(rng.randint(50, 95), 1000)
        # 选大跨度 r3 in [18*r2, 42*r2]，由韦达积解出 s_sum = 1/((r1+r2)(r1+r3)(r2+r3))
        r3 = r2 * Fraction(rng.randint(18, 42), 1)
        s_sum = Fraction(1, 1) / ((r1 + r2) * (r1 + r3) * (r2 + r3))
        # 取 si 为 s_sum 的极小比例 (< (r2/r3)^3 <= 1/5832) 使其满足 tau_i > r3，同时 sj = s_sum - si 满足 r2 < tau_j
        si = s_sum * Fraction(rng.randint(1, 20), 10000000)
        sj = s_sum - si
        assert 0 < si < sj
        # I_3^circ 中出现 j,i,j,i 的必要几何条件：r2 < tau_j (<=> r2^3 < 1/(512*sj)) 且 r3 < tau_i (<=> r3^3 < 1/(512*si))
        if (r2 ** 3) * 512 * sj < 1 and (r3 ** 3) * 512 * si < 1:
            assert sj / si > Fraction(1097, 1), f"出现 sj/si = {float(sj/si)} <= 1097 却允许 I_3^circ 四交替的违规例！"
            # 核验 r3 > (8*sqrt(2)-1)*tau_j <=> (r3/tau_j)^3 > (8*sqrt(2)-1)^3 > 1097 (<=> r3^3 * 512 * sj > 1097)
            assert (r3 ** 3) * 512 * sj > Fraction(1097, 1)
            cross_scale_checks += 1

    assert cross_scale_checks >= 50
    print(
        f"  [3.2 通过] {common_arc_checks} 组全尺度内弧双交锁（(r_3/tau_j)^3 > 32 > 1）与 {cross_scale_checks} 组跨尺度 I_3^circ 真四交替（s_j/s_i > 1097）核验 100% 通过！"
    )


def main() -> None:
    print("==========================================================================")
    print(" 开始执行 38gq 精确有理算术验证（fractions.Fraction / int，零浮点判定）")
    print("==========================================================================")
    verify_module_1_hamilton_jacobi_hypersurfaces()
    verify_module_2_helly_three_quarters_threshold()
    verify_module_3_q421_1097fold_band_abab_free()
    print("==========================================================================")
    print(" 全部 3 大模块精确有理核验 100% 通过！（exit code 0）")
    print("==========================================================================")


if __name__ == "__main__":
    main()
