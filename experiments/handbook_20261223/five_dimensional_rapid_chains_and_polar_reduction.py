"""复核相邻位置的 Plücker 恒等式、射影比、Cramer 展开和有序跨度，保留五标号与三次域的有理实例。"""

from fractions import Fraction as Q
from itertools import combinations
from random import Random


def det4(cols):
    """4x4 有理列向量行列式。"""
    a = [[Q(cols[c][r]) for c in range(4)] for r in range(4)]
    sign = 1
    for col in range(4):
        piv = next((r for r in range(col, 4) if a[r][col] != 0), None)
        if piv is None:
            return Q(0)
        if piv != col:
            a[col], a[piv] = a[piv], a[col]
            sign = -sign
        pv = a[col][col]
        for r in range(col + 1, 4):
            if a[r][col] != 0:
                fac = a[r][col] / pv
                for c in range(col, 4):
                    a[r][c] -= fac * a[col][c]
    ans = Q(sign)
    for i in range(4):
        ans *= a[i][i]
    return ans


def plucker_and_pencil_watershed():
    """核对六点 Grassmann-Plücker 恒等式及去 C_i\\{0} 时指定系数对消的有限实例。"""
    rng = Random(2029)
    checked = 0
    for _ in range(40):
        vecs = [[Q(rng.randint(-9, 9), rng.randint(1, 5)) for _ in range(4)] for _ in range(6)]
        # j*=2 固定 (0, 1) 的三项 Plücker 恒等式：
        t1 = det4([vecs[0], vecs[1], vecs[2], vecs[3]]) * det4([vecs[0], vecs[1], vecs[4], vecs[5]])
        t2 = det4([vecs[0], vecs[1], vecs[2], vecs[4]]) * det4([vecs[0], vecs[1], vecs[3], vecs[5]])
        t3 = det4([vecs[0], vecs[1], vecs[2], vecs[5]]) * det4([vecs[0], vecs[1], vecs[3], vecs[4]])
        assert t1 - t2 + t3 == 0
        # j*=3 固定 (4, 5) 的对偶三项 Plücker 恒等式：
        u1 = det4([vecs[0], vecs[1], vecs[4], vecs[5]]) * det4([vecs[2], vecs[3], vecs[4], vecs[5]])
        u2 = det4([vecs[0], vecs[2], vecs[4], vecs[5]]) * det4([vecs[1], vecs[3], vecs[4], vecs[5]])
        u3 = det4([vecs[0], vecs[3], vecs[4], vecs[5]]) * det4([vecs[1], vecs[2], vecs[4], vecs[5]])
        assert u1 - u2 + u3 == 0
        checked += 1

    # 系数对消示例。固定第二列点 x2(y2) = (1, 1, y2, Z2)，变化斜率 s 对应锚 a_s = (1, 0, -10, Z1_s)。
    y2 = Q(3)
    z2 = Q(1, 2**20)
    collapsed_vals = []
    raw_vals = []
    for s in range(1, 6):
        # H_{s,b}(1, U, W) = W - s U - (y2 - s)
        z1_s = Q(2) ** (40 + 15 * s)
        h_as = Q(-10) - s * Q(0) - (y2 - s)  # -10 - y2 + s != 0
        l1_small = Q(1, 2**200)
        kappa = (h_as - l1_small) / z1_s
        # 在 x2 = (1, 1, y2, z2) 处读数 g_{s,b}(x2) = 0 - kappa * z2 = -kappa * z2：
        g_x2 = abs(-kappa * z2)
        raw_vals.append(g_x2)
        # 按指定非零系数归一化 |g_x2| / |kappa| 后，一切斜率依赖项 (z1_s, h_as) 精确约去，恒等于 z2！
        collapsed_vals.append(g_x2 / abs(kappa))
    # 本例中归一化以前相距至少二的十四次方倍，按指定系数归一化后都等于同一个值。
    for i in range(len(raw_vals) - 1):
        assert raw_vals[i] >= (2**14) * raw_vals[i + 1]
    assert all(v == z2 for v in collapsed_vals)
    return checked, len(collapsed_vals)


def segre_and_hereditary_subtuples():
    """核对 Segre 二次曲面幺模平移翻倍恒等式、极坐标四阶行列式分解与跳步子序列区间包含闭性。"""
    # Segre 二次曲面 v(xi, eta) = (1, xi, eta, xi*eta)^T 在平移 (a, b) 前后 4x4 行列式严格不变。
    a_val, b_val = Q(3, 5), Q(-4, 7)
    xis = [a_val + Q(1, 2**10), a_val + Q(1, 2**30), a_val + Q(1, 2**60), a_val + Q(1, 2**95)]
    etas = [b_val + Q(1, 2**8), b_val + Q(3, 2**8), b_val + Q(5, 2**8), b_val + Q(9, 2**8)]
    orig_cols = [[Q(1), xis[k], etas[k], xis[k] * etas[k]] for k in range(4)]
    shift_cols = [
        [Q(1), xis[k] - a_val, etas[k] - b_val, (xis[k] - a_val) * (etas[k] - b_val)]
        for k in range(4)
    ]
    d_orig = abs(det4(orig_cols))
    d_shift = abs(det4(shift_cols))
    assert d_orig == d_shift
    # 主导项精确等于 delta_0 * delta_1 * |(eps_1 - eps_0)(eps_3 - eps_2)|，使尺度 V=8 翻倍为 2*8=16（对比 g(v_1)=delta_1*eps_1 仅含 1 倍 8）！
    dom = (xis[0] - a_val) * (xis[1] - a_val) * abs((etas[1] - etas[0]) * (etas[3] - etas[2]))
    assert Q(99, 100) * dom <= d_shift <= Q(101, 100) * dom

    # 子序列遗传区间包含核验：对任意急降水平序列 l_0 < l_1 < ... < l_8，任意长度 >=5 子列均满足步区间与水平区间收缩包含。
    e_val = 50
    levels = [100]
    for step in (6000, 5500, 7000, 6200, 8000, 7500, 9000, 8500):
        levels.append(levels[-1] + step)
    q_len = len(levels)
    subtuple_checks = 0
    for sub in combinations(range(q_len), 5):
        for r_idx in range(4):
            orig_j = sub[r_idx]
            t_orig = levels[orig_j + 1] - levels[orig_j]
            s_orig = levels[-1] - levels[orig_j + 1]
            t_new = levels[sub[r_idx + 1]] - levels[sub[r_idx]]
            s_new = levels[sub[-1]] - levels[sub[r_idx + 1]]
            assert t_new - e_val * (1 + s_new) >= t_orig - e_val * (1 + s_orig)
            assert t_new + s_new + e_val <= t_orig + s_orig + e_val
            # 条件 (4) 水平区间 [l - E, l + E(1 + S_tot)] 同样收缩（因 S'_tot = l'_{q0} - l'_r <= l_q - l_r）。
            assert levels[sub[-1]] - levels[sub[r_idx]] <= levels[-1] - levels[orig_j]
            subtuple_checks += 1
    return subtuple_checks


def span_theorem_and_polar():
    """验证极坐标四阶降三阶恒等式，并在小规模全序集上检验半开跨度不交族上界 <= (K-2) M^(1+1/(K-2))。"""
    # 在正交基 (e1, e2, e3, e4) 下 v_r = c_r e_4 + rho_r eta_r (eta_r in span(e1,e2,e3)), v_K = e_4：
    etas = [[Q(1, 2), Q(2, 3), Q(1, 5)], [Q(-1, 3), Q(1, 4), Q(3, 2)], [Q(2, 5), Q(-3, 4), Q(1, 3)]]
    rhos = [Q(1, 10), Q(1, 1000), Q(1, 100000)]
    cs = [Q(9, 10), Q(99, 100), Q(999, 1000)]
    cols4 = [[rhos[r] * etas[r][0], rhos[r] * etas[r][1], rhos[r] * etas[r][2], cs[r]] for r in range(3)] + [
        [Q(0), Q(0), Q(0), Q(1)]
    ]
    det3_eta = (
        etas[0][0] * (etas[1][1] * etas[2][2] - etas[1][2] * etas[2][1])
        - etas[0][1] * (etas[1][0] * etas[2][2] - etas[1][2] * etas[2][0])
        + etas[0][2] * (etas[1][0] * etas[2][1] - etas[1][1] * etas[2][0])
    )
    assert abs(det4(cols4)) == rhos[0] * rhos[1] * rhos[2] * abs(det3_eta)

    # 贪心构造 K=4 全序集 {1..M} 上满足 r=1, 2 半开跨度 [z_{r+1}, z_4) 两两不交的极大递增 4 元组族。
    m_val = 24
    used_r1 = {x: [] for x in range(1, m_val + 1)}
    used_r2 = {x: [] for x in range(1, m_val + 1)}
    fam = []
    for span in range(2, m_val):
        for z1 in range(1, m_val):
            for z2 in range(z1 + 1, m_val):
                z4 = z2 + span
                if z4 > m_val:
                    break
                if any(not (z4 <= a or z2 >= b) for a, b in used_r1[z1]):
                    continue
                for z3 in range(z2 + 1, z4):
                    if any(not (z4 <= a or z3 >= b) for a, b in used_r2[z2]):
                        continue
                    fam.append((z1, z2, z3, z4))
                    used_r1[z1].append((z2, z4))
                    used_r2[z2].append((z3, z4))
                    break
    # 四列跨度界的平方为四倍容量的三次方。
    assert len(fam) > m_val and len(fam) * len(fam) <= 4 * (m_val**3)
    return len(fam)


def five_label_quadratic_and_ring_hom():
    """用精确 Fraction 核验 q=5 的 S^2 行四维幺模解耦表，以及全实三次域环同态消去尾三阶行列式。"""
    # 全正元幺模矩阵 B4 = L4 * U4 in SL_4(Z)，det(B4) == 1。
    b4 = [
        [1, 1, 1, 1],
        [1, 2, 2, 2],
        [1, 2, 3, 3],
        [1, 2, 3, 4],
    ]
    assert det4(b4) == 1

    def mul_b4(vec):
        return [sum(b4[r][c] * vec[c] for c in range(4)) for r in range(4)]

    # S=3 => 4*S + 1 = 13 个点，S^2 = 9 条 5 标号急降行（j*=2 核心代数子式核验）。
    s_sz = 3
    # 前两列用一组编号，后两列用另一组编号：
    p_a = [(Q(1), Q(5) + Q(k + 1, 2**90)) for k in range(s_sz)]
    p_b = [(Q(2), Q(7) + Q(k + 1, 2**96)) for k in range(s_sz)]
    l2_exps = [20 + 4 * m for m in range(s_sz)]
    l3_exps = [52 + 4 * m for m in range(s_sz)]
    p_c = [(Q(3), Q(9) + Q(1, 2 ** l2_exps[m]) - 2 * Q(1, 2 ** l3_exps[m])) for m in range(s_sz)]
    p_d = [(Q(4), Q(11) + 2 * Q(1, 2 ** l2_exps[m]) - 3 * Q(1, 2 ** l3_exps[m])) for m in range(s_sz)]

    v_hub = mul_b4([Q(1), Q(0), Q(0), Q(0)])
    checked_minors = 0
    for k in range(s_sz):
        for m in range(s_sz):
            # 直线 W = A U + B 在 U=3,4 处残差指定为 2^{-130-k-3m}, 2^{-170-k-3m}：
            r4 = Q(1, 2 ** (130 + k + 3 * m))
            r5 = Q(1, 2 ** (170 + k + 3 * m))
            w3_line = p_c[m][1] - r4
            w4_line = p_d[m][1] - r5
            slope_a = w4_line - w3_line
            inter_b = w3_line - 3 * slope_a
            # 验证在 p_a[k] (U=1) 和 p_b[k] (U=2) 处的残差精确解耦为 2^{-l2(m)} 和 2^{-l3(m)} 主导！
            res_a = p_a[k][1] - (slope_a * 1 + inter_b)
            res_b = p_b[k][1] - (slope_a * 2 + inter_b)
            target_a = Q(1, 2 ** l2_exps[m])
            target_b = Q(1, 2 ** l3_exps[m])
            assert Q(1, 2) <= res_a / target_a <= Q(2)
            assert Q(1, 2) <= res_b / target_b <= Q(2)

            # 组装 5 个四维向量 (v_0, v_1, v_2, v_3, v_4)（d_1(x) = 1/gamma_x，d_2=d_3=d_4=1）并核对全部 5 个 4x4 子式！
            gammas = [Q(1), Q(1, 2**220), Q(1, 2**450), Q(1, 2**680), Q(1, 2**920)]
            pts4 = [p_a[k], p_b[k], p_c[m], p_d[m]]
            vecs = [v_hub] + [mul_b4([gammas[idx + 1], Q(1), pts4[idx][0], pts4[idx][1]]) for idx in range(4)]
            d1_w = [Q(1) / g for g in gammas]
            row_res = [Q(1, 2**8), res_a, res_b, r4, r5]
            for sub4 in combinations(range(5), 4):
                # 归一第 1 列乘 d1_w[sub4[0]]，子式主元应匹配第 2 个槽位 sub4[1] 的残差（至多相差平面横距因子 1 或 2）。
                c0 = [d1_w[sub4[0]] * x for x in vecs[sub4[0]]]
                val = abs(det4([c0, vecs[sub4[1]], vecs[sub4[2]], vecs[sub4[3]]]))
                ratio = val / row_res[sub4[1]]
                assert Q(1, 2) * Q(9, 10) <= ratio <= Q(2) * Q(11, 10)
                checked_minors += 1

    # 全实三次域 Q(theta)（theta^3 + theta^2 - 2*theta - 1 = 0, theta = 2 cos(2*pi/7)）伽罗瓦自同构 sigma(theta) = theta^2 - 2：
    # 在 Z[theta] 基底 (1, theta, theta^2) 下精确验证环同态微扰使后三列 3x3 行列式恒等于 0！
    def mul_zt(u, v):
        # u, v 为 (a0, a1, a2) 代表 a0 + a1*theta + a2*theta^2，利用 theta^3 = 1 + 2*theta - theta^2, theta^4 = -1 - theta + 3*theta^2
        p = [Q(0)] * 5
        for i in range(3):
            for j in range(3):
                p[i + j] += u[i] * v[j]
        # 约化 p[4]*theta^4 与 p[3]*theta^3
        p[0] += -p[4]
        p[1] += -p[4]
        p[2] += 3 * p[4]
        p[0] += p[3]
        p[1] += 2 * p[3]
        p[2] += -p[3]
        return (p[0], p[1], p[2])

    def add_zt(u, v, sgn=1):
        return (u[0] + sgn * v[0], u[1] + sgn * v[1], u[2] + sgn * v[2])

    def sigma_zt(u):
        # sigma(1)=(1,0,0), sigma(theta)=(-2,0,1), sigma(theta^2) = (-2+theta^2)^2 = 4 - 4*theta^2 + (-1-theta+3*theta^2) = (3, -1, -1)
        s1 = (Q(1), Q(0), Q(0))
        st = (Q(-2), Q(0), Q(1))
        st2 = (Q(3), Q(-1), Q(-1))
        return (
            u[0] * s1[0] + u[1] * st[0] + u[2] * st2[0],
            u[0] * s1[1] + u[1] * st[1] + u[2] * st2[1],
            u[0] * s1[2] + u[1] * st[2] + u[2] * st2[2],
        )

    # 后三列横坐标 x1=1, x2=theta, x3=theta^2：对任意 y0, s in Z[theta]，共线点 y_k = y0 + s*x_k 叠加 eps_k = sigma(y_k) * sigma(dx_opp)/dx_opp 后，
    # (x3 - x2)*eps_1 - (x3 - x1)*eps_2 + (x2 - x1)*eps_3 === sigma((x3-x2)y1 - (x3-x1)y2 + (x2-x1)y3) === sigma(0) === 0！
    x1, x2, x3 = (Q(1), Q(0), Q(0)), (Q(0), Q(1), Q(0)), (Q(0), Q(0), Q(1))
    dx23, dx13, dx12 = add_zt(x3, x2, -1), add_zt(x3, x1, -1), add_zt(x2, x1, -1)
    ring_zeros = 0
    for c0 in (-1, 0, 2):
        for c1 in (-1, 1):
            y0 = (Q(c0), Q(1), Q(-1))
            sl = (Q(1), Q(c1), Q(2))
            y1 = add_zt(y0, mul_zt(sl, x1))
            y2 = add_zt(y0, mul_zt(sl, x2))
            y3 = add_zt(y0, mul_zt(sl, x3))
            # 乘清分母后的三阶行列式扰动和等于 sigma(dx23)*sigma(y1) - sigma(dx13)*sigma(y2) + sigma(dx12)*sigma(y3)
            term1 = mul_zt(sigma_zt(dx23), sigma_zt(y1))
            term2 = mul_zt(sigma_zt(dx13), sigma_zt(y2))
            term3 = mul_zt(sigma_zt(dx12), sigma_zt(y3))
            total = add_zt(add_zt(term1, term2, -1), term3, 1)
            assert total == (Q(0), Q(0), Q(0))
            ring_zeros += 1
    return checked_minors, ring_zeros


def adjacent_ratios_and_cofactors():
    """固定列分处两侧时检查三项关系，再分别核验两种枢轴的比及全部 Cramer 系数。"""
    n = 9
    v = {i: [Q(i**j) for j in range(4)] for i in range(1, n + 1)}

    def minor(*slots):
        return det4([v[i] for i in slots])

    count = 0
    for items in combinations(range(1, n + 1), 6):
        for pos in range(3):
            w, x, y, z = items[pos:pos + 4]

            def pair(i, j):
                return minor(*items[:pos], i, j, *items[pos + 4:])

            assert pair(w, x) * pair(y, z) == pair(w, y) * pair(x, z) - pair(w, z) * pair(x, y)
            count += 1

    scales = {i: Q(2 * i + 1, 3 * i + 2) for i in v}
    for pivot in (2, 3):
        for r in range(pivot + 1, n - 4 + pivot):
            if pivot == 2:
                tests = [(1, 2, r, n), (1, r + 1, n - 1, n), (1, 2, n - 1, n), (1, r, r + 1, n)]
            else:
                tests = [(1, 2, 3, r), (1, 2, r + 1, n), (1, 2, 3, n), (1, 2, r, r + 1)]
            assert all(len(set(idx)) == 4 for idx in tests)
            raw = corrected = model = Q(1)
            for j, idx in enumerate(tests):
                sign = 1 if j < 2 else -1
                raw *= minor(*idx) ** sign
                corrected *= det4([[t * scales[i] for t in v[i]] for i in idx]) ** sign
                value = Q(1, 2 ** idx[pivot - 1])
                for a, x in enumerate(idx, 1):
                    if a not in (pivot, pivot + 1):
                        value /= a + 7 * x
                model *= value ** sign
            assert raw == corrected and model == Q(1, 2)
    for idx in combinations(range(1, n), 4):
        det = minor(*idx)
        coeff = [minor(*idx[:a], n, *idx[a + 1:]) / det for a in range(4)]
        assert all(sum(coeff[i] * v[x][j] for i, x in enumerate(idx)) == v[n][j] for j in range(4))
    return count


def main():
    if not __debug__:
        raise RuntimeError("请保留断言。")
    print("三个相邻位置的恒等式数", adjacent_ratios_and_cofactors())
    n_pl, n_pen = plucker_and_pencil_watershed()
    print("六点 Plücker 恒等式", n_pl, "指定系数对消斜率数", n_pen)
    print("Segre 二次曲面翻倍与跳步子序列区间包含闭性核验", segre_and_hereditary_subtuples())
    print("极坐标四阶分解与跨度不交族贪心实例规模", span_theorem_and_polar())
    n_m, n_rz = five_label_quadratic_and_ring_hom()
    print("五标号有理实例的四阶子式数", n_m, "三次域中恒等式取零次数", n_rz)
    print("秩四表的行列式、归一化与跨度实例核验通过。")


if __name__ == "__main__":
    main()
