"""核验同格的两个读数、不同末端配对及射影维数门槛。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import product

from mixed_displacement_endpoints import TOL, endpoints, extend, parameters, samples
from two_strip_displacement_smoothing import entropy


def check_cell(seed):
    """两份调整量允许相关，且条件熵和边缘不必相等。"""
    weights = {}
    for a, y, t, u in product((-3, 0, 1), (-1, 0, 2), (-2, 0, 1), (-1, 0, 3)):
        k = (a * y + t * u + seed * (a + 3 * y - t + 2 * u)) % 13
        if k > seed % 7:
            weights[a, y, t, u] = k
    total = sum(weights.values())
    law = {}
    for (a, y, t, u), k in weights.items():
        b, c, d = a + y, a + 2 * y, u - t
        # 小写字母 w 和 m 分别表示两个新移位，x 表示 A+U。
        law[a, y, t, u, b, c, y+t, y+u, d, b+u, c+u, b+d, c+d, a+u] = Q(k, total)

    def h(keys):
        ids = ["aytubcwmdervzx".index(k) for k in keys]
        return entropy(law, lambda row: tuple(row[i] for i in ids))

    f, j = h("aytu"), h("ay")
    p = f - max(h("ayt"), h("ayu"))
    cap = max(h("t"), h("u"))
    kappa = max(h("w"), h("m"))
    b = max(h("bw") - h("w"), h("bm") - h("m"))
    c = h("cw") - h("w")
    assert h("e") >= h("a") + p - kappa - TOL
    assert h("r") + j + p <= h("c") + cap + b + kappa + TOL
    assert h("ed") >= h("a") + 2*p + h("d") - 2*kappa - TOL
    assert h("btu") <= h("b") + 2*cap + h("v") - h("e") + TOL
    mid = h("xyd") + h("v")
    low = f + h("a") + 2*p + h("d") - 2*kappa - h("b") - 2*cap + h("e")
    high = h("r") + cap + h("c") + h("d") + b + 3*kappa - f + h("y") - p
    assert low <= mid + TOL and mid <= high + TOL
    assert 2*h("a") + 3*(j - h("y")) <= (
        3*b + 2*c + 4*(cap - p) + 8*(kappa - p) + 2*(kappa - h("y")) + TOL
    )


def flip(law):
    return {(c, b): p for (b, c), p in law.items()}


def check_path(orig, left, seed):
    """第一侧共用时第二侧可换边缘，虽有同名端点仍按条件独立重抽。"""
    right = Counter()
    for (b, c), p in orig.items():
        for t in (0, 1):
            right[b, c + t * (seed + b + 1)] += p * Q(t + 1, 3)
    a, u, v, alpha, beta = parameters(orig)
    _, _, v1, alpha1, beta1 = parameters(right)
    a2, _, _, alpha2, beta2 = parameters(left)
    start = extend(orig, orig, 1)
    other = extend(orig, left, 1)
    _, h, f = endpoints(start)
    h0 = endpoints(other)[1]
    for pair, law in ((start, orig), (other, left)):
        last = extend(flip(extend(pair, law, 0)), orig, 0)
        w, hh, e = endpoints(last)
        assert abs(w - v) < TOL
        hp = endpoints(extend(last, orig, 1))[1]
        assert 2*a + 2*hh <= hp + 3*w + 2*alpha + 2*alpha1 + beta1 + 4*e + TOL
        assert 2*a + 2*hh <= 4*w + 3*alpha + 2*alpha1 + beta1 + 5*e + TOL
        assert 4*hh <= 11*v - u - 6*a + 18*alpha + 3*beta + 13*e + TOL
    m = max(u, v)
    w, c = a - m, m - u + alpha
    chi = max(0, alpha2 - c, beta1 - c, a - a2, h - h0)
    r1, r2 = c - alpha1, c - beta2
    assert h <= m - 3*w + 12*c + 6.5*f - max(0, r1 - chi/2) + TOL
    assert 4*h <= 4*m - 14*w + 121*c + 41*chi - 21*r2 + TOL
    return abs(v1 - v) > TOL


def coefficients():
    """在形式变量的基向量上核对全部关键系数。"""
    for i in range(12):
        m, w, s, l, d, height, chi, delta, z, f, loss, r2 = (
            Q(i == j) for j in range(12)
        )
        a = m + w
        j = a + s
        c = l - w - s
        zeta = 2*s - l
        g = j - l
        joint = 2*(a - s + loss) + 3*(j - 2*s) - 4*chi - 8*(zeta + delta) - 2*(2*s - d)
        assert joint - 5*g == 2*loss - 15*zeta - 2*(l - d) - 4*chi - 8*delta
        # 两次延长后分别使用两种终止方式。
        last = 2*m - a + 3*c + Q(5, 2)*(f + 2*c) - z
        assert last - 2*w + 4*c + 4*f == m - 3*w + 12*c + Q(13, 2)*f - z
        e0, e1 = 2*c + chi, 3*c + chi - r2
        end4 = 10*m - 6*a + 21*c + 13*(e1 + c)
        assert end4 + 4*(-2*w + 2*chi + 2*c + chi + 2*e0 + 2*e1) == (
            4*m - 14*w + 121*c + 41*chi - 21*r2
        )
        base = 2*l - m + 3*w - 29*c
        budget = 12*s - 5*l - 2*(w + height) - base
        assert 4*(2*l - 4*c) - (4*m - 14*w + 121*c) == 4*base + 2*w - 21*c
        r1 = z + chi/2
        lower2 = (joint - 5*g - 3*r1)/2
        assert 4*loss - 4*base - 2*w + 21*c + 41*chi - 21*lower2 == (
            -17*loss - 4*base - 2*w + 21*c + Q(395, 4)*chi + 84*delta
            + Q(63, 2)*z + Q(315, 2)*zeta + 21*(l - d)
        )
        gap = 4*(21*base + 2*w - 21*c) - 395*budget - 630*zeta
        assert gap == 16210*w + 790*height + 7975*s - 10412*l - 479*m
    ratio = (Q(10412) + 2*479 - Q(7975, 2))/16210
    fee = Q(790, 16210)
    assert (ratio, 1 - fee) == (Q(2953, 6484), Q(1542, 1621))
    exponent = 1/(4 + 2*ratio)
    assert exponent == Q(3242, 15921)
    assert exponent - Q(2332, 11453) == Q(2854, 182343213)
    cross = (Q(2125, 4664) - ratio)/(Q(248, 4664) - fee)
    assert cross == Q(1427, 33552) < Q(3, 64)
    print("射影整数像的维数指数", exponent, "高度指数", 1 - fee, "交点", cross)


def main():
    for seed in range(26):
        check_cell(seed)
    laws = list(samples((-1, 0, 2)))
    count = 0
    for i, law in enumerate(laws):
        for j in range(3):
            count += check_path(law, laws[(5*i + 7*j) % len(laws)], j)
    assert count
    print("同格联合律核验 26 组，两条路径核验", len(laws)*3, "组，其中末端熵不同", count, "组")
    coefficients()


if __name__ == "__main__":
    main()
