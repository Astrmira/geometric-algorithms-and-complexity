"""用精确有理数核对分组余量、窄格计数、坐标变换和逐行消元。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import prod


def exponents():
    # 在不同朝向同时核算重复组、不同组、插值三项的指数余量。
    checks = 0
    for a, b in product((Q(j, 40) for j in range(15, 41)), repeat=2):
        n, r, e = 2*a+b, a+2*b, 2*a+2*b
        assert n+b == r+a == e == (n+r)*Q(2, 3)
        d, eps = Q(1, 48), Q(1, 1200)
        for groups in (2*n/3-d, n-a):
            assert groups+2*eps < n
            assert 2*a+2*b > groups+2*eps and 2*b > 3*eps
        assert 3*(2*n/3-d)+4*eps < 2*n
        assert max(0, n-a-b)+2*eps < 2*a
        loss = Q(1, 16)
        assert (loss+Q(3, 100))/2 < loss
        assert loss+Q(3, 100) < min(a, b)
        checks += 1
    assert Q(2, 3)*(1+2*Q(3, 8))-3*Q(3, 8) == Q(1, 24)
    return checks


def boxes(m, a, d):
    # 整数网格归一化到斜率与横距间隔均为 1/m。用整数存深度的分子。
    points = defaultdict(set)
    rows = defaultdict(set)
    flags = Counter()
    point_copies, row_copies = Counter(), Counter()
    for x, s, b in product(range(m), range(m), range(m*m)):
        y = x*s+b
        x0, s0 = x//a*a, s//d*d
        c0 = (y-s0*x)//(a*d)*(a*d)
        key = (x0, s0, c0)
        p, i = (x, y), (s, b)
        points[key].add(p)
        rows[key].add(i)
        flags[key] += 1
        # 变换后的纵坐标、横坐标、斜率、截距分母依次是 ad、a、d、ad。
        assert y-s0*x-c0 == (x-x0)*(s-s0)+b+(s-s0)*x0-c0
        assert y-s*x-b == -b-x*s+y
    assert sum(flags.values()) == m**4
    for k in flags:
        x0, s0, c0 = k
        point_copies.update(points[k])
        row_copies.update(rows[k])
        assert len(points[k]) <= a*a*d
        assert len(rows[k]) <= 2*a*d*d
        assert flags[k] <= a*a*d*d
        assert all(0 <= y-s0*x-c0 < a*d for x, y in points[k])
        assert all(abs(b+(s-s0)*x0-c0) <= a*d for s, b in rows[k])
    assert max(point_copies.values()) <= (m+d-1)//d
    assert max(row_copies.values()) <= 2*((m+a-1)//a)
    assert sum(flags[k]*len(points[k]) for k in flags) <= m**4*a*a*d
    return len(flags), sum(flags.values())


def translated_coefficients():
    # 检查归一化后沿点束限制所恢复的每一项，包括最高项消失的方向。
    count = 0
    for degree in range(1, 7):
        nodes = [Q(j, 7) for j in range(-3, 4)]
        for i in range(degree+1):
            coeff = [Q((j+1)*(-1)**j) if j != i else Q(1) for j in range(degree+1)]
            for xset in combinations(nodes, degree+1):
                # 平移后的齐次多项式在 (t,-xt) 上取值最大的 t 次数为 degree。
                vals = [sum(c*(-x)**j for j, c in enumerate(coeff)) for x in xset]
                for z in (Q(-1), Q(0), Q(3, 2)):
                    rec = sum(v*prod((z-y)/(x-y) for y in xset if y != x)
                              for x, v in zip(xset, vals))
                    assert rec == sum(c*(-z)**j for j, c in enumerate(coeff))
                count += 1
    return count


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("分组与放大的指数对", exponents())
    cases = [boxes(m, a, d) for m in (4, 7, 9) for a, d in product((2, 3, m), repeat=2)]
    print("平衡或非平衡切分", len(cases), "块", sum(t for t, _ in cases),
          "旗", sum(v for _, v in cases))
    print("行上平移与插值", translated_coefficients())


if __name__ == "__main__":
    main()
