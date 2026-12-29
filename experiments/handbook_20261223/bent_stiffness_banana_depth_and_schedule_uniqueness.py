"""复核弯曲近似图的射影切刚度残差、凹链三角形深度积分、投影平方链与三相位可行性。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import prod

from optimal_gaussian_and_gram_shells import Box, equation, log, parameters

# 精化后的周期三前缀参数表（按新旧列序：倍率、切点尺度、区间尺度、三个回归系数及残差方差）。
RATES = [
    tuple(map(Q, line.split()))
    for line in (
        "2.282123587569 4.746982735514 1.4695843074268 0.3538359124595 0.1227577513115 0.0010966175738 0.3732790132681",
        "2.282205607647 4.7586878146063 1.4820884173884 0.3532445457345 0.1238360931256 0.0031044789391 0.3710227192413",
        "2.282175294922 4.7586381978754 1.4820762907996 0.3532486902070 0.1238317843366 0.0031053052982 0.3710211842571",
    )
]


def bent_projective_generators():
    """在带非零旗残差的近似点线图上直接核对 pgl_3 八个生成元的精确一阶残差公式。"""
    pts = [(Q(1, 2), Q(5, 4)), (Q(2, 1), Q(23, 7)), (Q(-3, 2), Q(-7, 5)), (Q(7, 3), Q(15, 4))]
    lines = [(Q(4, 3), Q(1, 2)), (Q(5, 4), Q(3, 5)), (Q(7, 5), Q(2, 7))]
    checked = 0
    for (xp, yp), (sr, br) in product(pts, lines):
        # 旗残差 r_{p,r} = y_p - s_r x_p - b_r（在近似图上非零）。
        res = yp - sr * xp - br
        assert res != 0
        # 满切空间未归一算子对 (dx, dy; ds, db) 的线性化输出为 dy - s_r dx - x_p ds - db。
        def d_op(dx, dy, ds, db):
            return dy - sr * dx - xp * ds - db

        # 四个仅依赖横坐标与平移/剪切的仿射生成元精确属于右核。
        aff_gens = [
            (Q(1), Q(0), Q(0), -sr),          # x 平移
            (Q(0), Q(1), Q(0), Q(1)),          # y 平移
            (Q(0), xp, Q(1), Q(0)),            # x 方向纵剪切
            (xp, Q(0), -sr, Q(0)),             # x 缩放
        ]
        for g in aff_gens:
            assert d_op(*g) == 0

        # 其余四个触及纵坐标/无穷远线的 pgl_3 生成元残差精确等于 r_{p,r}, -s_r r_{p,r}, x_p r_{p,r}, (y_p + b_r) r_{p,r}。
        assert d_op(Q(0), yp, sr, br) == res
        assert d_op(yp, Q(0), -sr * sr, -sr * br) == -sr * res
        assert d_op(xp * xp, xp * yp, br, Q(0)) == xp * res
        assert d_op(xp * yp, yp * yp, sr * br, br * br) == (yp + br) * res
        checked += 1
    return checked


def comb3(n):
    return n * (n - 1) * (n - 2) // 6 if n >= 3 else 0


def banana_depth_triangles():
    """在严格凹有理链上核对逐点闭三角形数 <= C(m,3) - C(m-d(z),3) 与面积求和恒等式。"""
    m = 8
    chain = [(Q(i), Q(i * (m - i), 3)) for i in range(m)]
    queries = [(Q(7, 2), Q(k, 2)) for k in range(1, 14)] + [(Q(5, 2), Q(4)), (Q(9, 2), Q(5))]
    queries.extend(chain)
    checked = 0
    for zx, zy in queries:
        # 计算包含 z 的闭顶点三角形个数。
        tri_cnt = 0
        for a, b, c in combinations(chain, 3):
            def cross(u, v, w):
                return (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0])

            c1 = cross(a, b, (zx, zy))
            c2 = cross(b, c, (zx, zy))
            c3 = cross(c, a, (zx, zy))
            if (c1 >= 0 and c2 >= 0 and c3 >= 0) or (c1 <= 0 and c2 <= 0 and c3 <= 0):
                tri_cnt += 1

        # 精确计算闭半平面 Tukey 深度 d_T(z)：过 z 与任一链点的方向两侧点数极小值。
        depth = m
        for px, py in chain:
            dx, dy = px - zx, py - zy
            if dx == 0 and dy == 0:
                continue
            for nx, ny in ((-dy, dx), (dy, -dx)):
                cnt = sum(1 for qx, qy in chain if nx * (qx - zx) + ny * (qy - zy) >= 0)
                depth = min(depth, cnt)
                # 微旋越过该点，检查严格半空间闭移。
                cnt_strict = sum(
                    1
                    for qx, qy in chain
                    if nx * (qx - zx) + ny * (qy - zy) > 0
                    or (nx * (qx - zx) + ny * (qy - zy) == 0 and dx * (qx - zx) + dy * (qy - zy) >= 0)
                )
                depth = min(depth, cnt_strict)
        assert tri_cnt <= comb3(m) - comb3(m - depth)
        assert 2 * tri_cnt <= m * m * depth
        checked += 1

    # 验证所有三元组有向凹高加权和精确等于 2 倍所有顶点三角形面积之和。
    sum_twice_area = Q(0)
    sum_concavity = Q(0)
    for i, j, k in combinations(range(m), 3):
        xa, ya = chain[i]
        xb, yb = chain[j]
        xc, yc = chain[k]
        # 三点正凹高 L_{(a,b,c)}(Y) = y_b - ((x_c - x_b) y_a + (x_b - x_a) y_c)/(x_c - x_a)
        l_abc = yb - ((xc - xb) * ya + (xb - xa) * yc) / (xc - xa)
        assert l_abc > 0
        twice_area = abs((xb - xa) * (yc - ya) - (xc - xa) * (yb - ya))
        assert (xc - xa) * l_abc == twice_area
        sum_concavity += (xc - xa) * l_abc
        sum_twice_area += twice_area
    assert sum_concavity == sum_twice_area
    return checked, sum_twice_area


def arch_weights():
    """检查非均匀横距下的内弦拱高与弦长加权估计。"""
    checked = 0
    for n in (16, 19, 23, 28):
        for sign in (1, -1):
            xs = [sign * Q(j**3 + j, n) for j in range(n)]
            xs.sort()
            ys = [-x**2 for x in xs]

            def twice(a, b, c):
                return (xs[c] - xs[a]) * (ys[b] - ys[a]) - (ys[c] - ys[a]) * (xs[b] - xs[a])

            k, l = n // 4 - 1, n - n // 4
            height = max(twice(k, b, l) for b in range(k+1, l)) / (xs[l] - xs[k])
            assert height > 0
            middle = [i for i in range(n) if 3*n <= 8*(i+1) <= 5*n]
            for a, b, c in product(range(k+1), middle, range(l, n)):
                lower = height * min(xs[b] - xs[k], xs[l] - xs[b])
                assert twice(a, b, c) >= lower >= height / 8
                checked += 1
    return checked


def steiner_and_menelaus():
    """实际求交并验证固定投影图中的递推、过渡、目标凹高和回路积。"""
    def cross(a, b):
        u, v, w = a
        p, q, r = b
        return (v*r-w*q, w*p-u*r, u*q-v*p)

    def finite(p):
        x, y, z = p
        return Q(x, z), Q(y, z), Q(1)

    def chart(p):
        x, y, z = p
        h = x + y/Q(17)
        return finite((h, y, z + h / 128))[:2]

    def lifted_height(triple, tau):
        (a, y), (b, v), (c, w) = sorted(chart(p) for p in triple)
        assert a < b < c
        y, v, w = y - tau*a*a, v - tau*b*b, w - tau*c*c
        return v - y - (w-y)*(b-a)/(c-a)

    p = (Q(-1) + Q(1, 4096), Q(-2), Q(1))
    for _ in range(5):
        u = p[0] + 1
        a = finite(cross(cross(p, (0, 1, 0)), (1, -1, 1)))
        b = finite(cross(cross(p, (1, 1, 0)), (1, 0, -1)))
        q = finite(cross(cross(a, b), (1, 0, 0)))
        v = q[1]
        assert q[0] == 0 and v * (2-u) == u*u
        assert 0 < u*u/2 < v < u*u
        c = finite(cross(cross(q, (1, -2, 0)), (3, 4, -1)))
        nxt = finite(cross(cross(c, (1, 3, 0)), (0, 1, 2)))
        assert nxt[:2] == (-1+v, -2)
        triples = [(p, (0, 1, 0), a), (p, (1, 1, 0), b), (a, b, q),
                   (q, (1, -2, 0), c), (c, (1, 3, 0), nxt),
                   (a, (-2,-1,1), (0,1,1)), (b, (1,-2,1), (1,2,1)),
                   (q, (0,-2,1), (0,2,1)), (c, (-1,1,1), (3,-2,1)),
                   (nxt, (-3,-2,1), (1,-2,1))]
        for triple in triples:
            assert lifted_height(triple, 0) == 0
            xs = sorted(chart(z)[0] for z in triple)
            assert lifted_height(triple, v) == v*(xs[1]-xs[0])*(xs[2]-xs[1]) > 0
        assert v/2 < lifted_height(((-1,-2,1), q, (1,2,1)), 0) < 2*v
        p = nxt
    u = v
    # 单零锚点 Menelaus 闭路：4 条核心行围绕四圈交于 p01, p12, p23, p30，各行含唯一零锚 a_i。
    anchors_x = [Q(1), Q(5), Q(2), Q(7)]
    # 真实高度 v_p 由某非零解给出：在 a_i 处为 0，即行 i 为 v(x) = alpha_i (x - a_i)。
    # 四线交点需满足 alpha_i (x_{i,i+1} - a_i) = alpha_{i+1} (x_{i,i+1} - a_{i+1})。
    alphas = [Q(3), Q(5, 2), Q(7, 4), Q(11, 6)]
    inter_x = []
    for i in range(4):
        j = (i + 1) % 4
        # 解 alpha_i (x - a_i) = alpha_j (x - a_j)
        x_ij = (alphas[i] * anchors_x[i] - alphas[j] * anchors_x[j]) / (alphas[i] - alphas[j])
        inter_x.append(x_ij)
    prod_ratio = Q(1)
    for i in range(4):
        j = (i + 1) % 4
        ratio = (inter_x[i] - anchors_x[i]) / (inter_x[i] - anchors_x[j])
        assert ratio == alphas[j] / alphas[i]
        prod_ratio *= ratio
    assert prod_ratio == 1
    return u.numerator.bit_length(), u.denominator.bit_length()


def schedule_compensation_and_certificate():
    """核对非平衡周期槽终端盒补偿恒等式，并以向外取整有理区间 Box 严格认证精化周期三参数表。"""
    # 测试非平衡周期 P=7 排程 [0, 1, 2, 0, 2, 1, 2]（频率 2/7, 2/7, 3/7）的终端盒对数和与有效尺度守恒。
    T = 70
    u_raw = [Q(19), Q(21), Q(30)]
    u_centered = [u - Q(sum(u_raw), 3) for u in u_raw]
    g_cnt = [Q(20), Q(20), Q(30)]
    chi = Q(3, 10)
    log_m = [Q(T, 3) - u_centered[j] + (g_cnt[j] - Q(sum(g_cnt), 3)) * chi for j in range(3)]
    assert all(x > 0 for x in log_m) and sum(log_m) == T
    eff = [log_m[j] + u_centered[j] - g_cnt[j] * chi for j in range(3)]
    assert eff[0] == eff[1] == eff[2] == Q(T, 3) - Q(sum(g_cnt), 3) * chi

    # 调用 1766 / 1811 的向外取整有理区间 Box 对 RATES 核对全部十二项前缀与末层不等式。
    beta = Box("1.94007526274942999305", "1.94007526274942999306")
    t = Box("0.5414", "0.5415")
    for _ in range(42):
        mid = Box((t.l + t.h) / 2)
        val = equation(beta, mid)
        if val.l > 0:
            t = Box(t.l, mid.h)
        elif val.h < 0:
            t = Box(mid.l, t.h)
        else:
            break
    assert equation(beta, Box(t.l)).h < 0 < equation(beta, Box(t.h)).l
    l_p, r_p, _, _, _, _, _, rho, alpha, noise = parameters(beta, t)
    w = (1 - rho).square() / 3
    f = 3 * (1 + 2 * rho)
    u0 = noise + f * alpha.square()
    p0 = log(u0) / 2 - log(w) / 4
    entropy = -l_p * log(l_p) - r_p * log(r_p)

    gamma, delta = Q(1, 10**12), Q(1, 10**10)
    cycle = prod(row[0] for row in RATES)
    assert Q("2.28216816312") ** 3 < cycle < Q("2.28216816314") ** 3
    end = Q("0.16") * (1 - 1 / cycle)
    assert end < Q("0.15")
    for i, (rate, scale, free, *coeff) in enumerate(RATES):
        v = coeff.pop()
        mu = [(1 - rho) * z + rho * sum(coeff) for z in coeff]
        u = v + sum(b * c for b, c in zip(coeff, mu))
        h = log(v) / 2 - log(w) / 4
        p = log(u) / 2 - log(w) / 4
        assert h.l > Q("0.16")
        history = [cycle / (cycle - 1)]
        for j in range(1, 3):
            history.append(history[-1] / RATES[(i - j) % 3][0])
        step = free + scale * (h - 3 * gamma)
        gaps = [sum(history) - scale * (p + 3 * gamma), step - rate, 3 * u - 4 * mu[i]]
        for j in range(3):
            cost = log(1 + u - 2 * mu[j]) / 2
            gaps.append(sum(history) - history[j] - free - scale * (cost + 3 * gamma))
        assert min(x.l for x in gaps) > 2 * delta
        assert 0 < free < 2 and Q("2.28") < rate < Q("2.29") and 1 < scale < 12 / Q("2.29")
        assert Q("1.4") < rate * RATES[(i + 1) % 3][1] / scale < 3
        if i == 0:
            assert Q("0.69") < end * scale < Q("0.70")
            assert Q("0.33") < (end * step).l <= (end * step).h < Q("0.34")
            sizes = [p0 / 3 - end * hist_t for hist_t in history]
            assert sizes[0].l > Q("0.10") and Q("0.24") < sizes[-1].l <= sizes[-1].h < Q("0.25")
    xi = 1 + 13 * beta / 12 + 3 * entropy / log(cycle)
    assert Q("3.8888650793441") < xi.l <= xi.h < Q("3.8888650793443")
    return 10**14 * xi.h.numerator // xi.h.denominator + 1


def main():
    if not __debug__:
        raise RuntimeError("请保留断言。")
    print("近似弯曲图射影切空间生成元精确残差核验", bent_projective_generators())
    n_q, area2 = banana_depth_triangles()
    print("凹链逐点三角形与半平面深度核验", n_q, "三元组凹高双面积恒等和", area2)
    print("非均匀横距下的弦长加权拱高核验", arch_weights())
    num_b, den_b = steiner_and_menelaus()
    print("投影求交平方链五轮分母位长", den_b, "分子位长", num_b, "及 Menelaus 回路积为 1")
    xi_val = schedule_compensation_and_certificate()
    print("三相位有理表，三重对数指数严格上界", f"{xi_val // 10**14}.{xi_val % 10**14:014d}")
    print("射影残差、凹链深度、实际平方链与三相位可行性的有限核验通过。")


if __name__ == "__main__":
    main()
