"""以有理数检查笔记 282–284 的截段舍入、平移与单形体积比。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import ceil, floor
from random import Random

from verify_planar_slice_arrays import contains, hull, primitive
from verify_transverse_tables import det


def exponent(x):
    """返回正有理数的二进下取整指数，不使用近似对数。"""
    assert x > 0
    j = x.numerator.bit_length() - x.denominator.bit_length()
    j -= int(F(2) ** j > x)
    assert F(2) ** j <= x < F(2) ** (j + 1)
    return j


def homogeneous(x, y):
    d = x.denominator * y.denominator
    return primitive(x.numerator * y.denominator, y.numerator * x.denominator, d)


def clip_x(poly, height, level):
    """由真正的凸包边和水平高度截线求出上水平集的两个端点。"""
    val = [height(x, y) - level for x, y in poly]
    xvals = [p[0] for p, v in zip(poly, val) if v >= 0]
    for i, p in enumerate(poly):
        if val[i] * val[i - 1] < 0:
            xvals.append(p[0] + (poly[i - 1][0] - p[0]) * val[i] / (val[i] - val[i - 1]))
    if not xvals:
        return None
    return min(xvals), max(xvals)


def verify_profile(points, depth, totals):
    delta = F(1, 2**depth)
    body = hull(homogeneous(x, y) for x, y in points)
    poly = [(F(x, d), F(y, d)) for x, y, d in body]
    (alpha, yp), (beta, yq) = min(points), max(points)
    if beta - alpha <= 4 * delta:
        return

    def line(x):
        return yp + (x - alpha) * (yq - yp) / (beta - alpha)

    a, b = delta * ceil(alpha / delta), delta * floor(beta / delta)
    left, right = (round(line(x) * 64 / delta) * delta / 64 for x in (-1, 1))

    def approx(x):
        return (left * (1 - x) + right * (1 + x)) / 2

    for sign in (1, -1):
        def height(x, y):
            return sign * (y - line(x))

        intervals = {}
        prev = (F(0), F(0))
        for j in range(-depth, 2):
            level = F(2) ** j
            cut = clip_x(poly, height, level)
            if cut is None:
                break
            l, r = max(a, cut[0]), min(b, cut[1])
            if l > r:
                break
            d, e = (F(2) ** exponent(max(delta, x)) for x in (l - a, b - r))
            assert prev[0] <= d and prev[1] <= e
            prev = (d, e)
            totals["嵌套层"] += 1
            lo, hi = a + d, b - e
            if lo > hi:
                continue
            intervals[j] = (lo, hi)
            totals["严格扩展"] += int(lo < l or hi > r)
            for x, scale in product((lo, hi), (F(1, 16), F(1, 4))):
                y = approx(x) + sign * scale * level
                assert contains(body, homogeneous(x, y))
                totals["内接角点"] += 1
        for x, y in points:
            h = height(x, y)
            if not (alpha + 2 * delta < x < beta - 2 * delta and h > 2 * delta):
                continue
            j = exponent(h)
            m = floor(16 * h / (F(2) ** j)) - 2
            assert -depth <= j <= 1 and 14 <= m <= 29
            assert intervals[j][0] <= x <= intervals[j][1]
            hit = y - sign * m * F(2) ** j / 16
            residual = sign * (hit - approx(x)) / (F(2) ** j)
            assert F(1, 16) <= residual <= F(1, 4)
            assert contains(body, homogeneous(x, hit))
            totals["候选平移"] += 1
            totals["上侧" if sign > 0 else "下侧"] += 1
    totals["点表"] += 1


def check_volumes(rng, totals):
    """只用原输入四则运算，比较最大单形归一化前后的全部非零行列式。"""
    for dim in range(2, 6):
        for _ in range(12):
            pts = [tuple(rng.randrange(-8, 9) for _ in range(dim)) for _ in range(dim + 4)]
            pts.append(pts[0])
            cols = [(1, *p) for p in pts]
            sets = list(combinations(range(len(pts)), dim + 1))
            values = {i: det([cols[x] for x in i]) for i in sets}
            basis = max(sets, key=lambda i: abs(values[i]))
            den = values[basis]
            assert den
            norm = []
            for x in range(len(pts)):
                row = [den]
                for j in range(1, dim + 1):
                    row.append(det([cols[x if k == j else v] for k, v in enumerate(basis)]))
                assert max(map(abs, row)) <= abs(den)
                norm.append(row)
            for idx in sets:
                assert det([norm[x] for x in idx]) == den**dim * values[idx]
                totals["归一化行列式"] += 1
                totals["零行列式"] += int(not values[idx])


def check_chords(rng, totals):
    """以实际弦端点检验二进位移的符号、大小及凸包包含。"""
    for _ in range(512):
        gap = 2 ** rng.randrange(15, 40)
        aa, bb, cc = [rng.randrange(1, 55) for _ in range(3)]
        sign = rng.choice((-1, 1))

        def point(u):
            return F(u + aa, bb), sign * F(u * u + cc * u - aa, cc + bb)

        a, b, c, anchor = map(point, (-gap, 0, 2 * gap, 1))

        def diff(l, r):
            return l[1] + (r[1] - l[1]) * (anchor[0] - l[0]) / (r[0] - l[0]) - anchor[1]

        long, short = diff(a, c), diff(b, c)
        assert sign * long >= 256 * sign * short > 0
        j = exponent(abs(long))
        bit = max(max(abs(x.numerator), x.denominator).bit_length() for p in (a, b, c, anchor) for x in p)
        assert abs(j) <= 20 * bit
        q = homogeneous(anchor[0], anchor[1] + sign * F(2) ** j)
        assert contains(hull(homogeneous(*p) for p in (a, b, c)), q)
        totals["长短弦"] += 1


def main():
    rng = Random(282)
    totals = Counter()
    small = [(F(x, 2), F(y, 2)) for x, y in product(range(-2, 3), range(-1, 2))]
    for points in combinations(small, 4):
        verify_profile(points, 5, totals)
    for _ in range(192):
        pts = []
        for _ in range(25):
            d = rng.randrange(1, 201)
            pts.append((F(rng.randrange(-d, d + 1), d), F(rng.randrange(-d, d + 1), d)))
        verify_profile(pts, rng.randrange(4, 13), totals)
    for depth in (8, 16, 32, 64):
        pts = [(F(0), F(0)), (F(1), F(0))]
        for j in range(1, depth):
            pts.append((F(1, 2**j), F(1, 2 ** (j // 2))))
        verify_profile(pts, depth + 3, totals)
    check_volumes(rng, totals)
    check_chords(rng, totals)
    assert totals["上侧"] and totals["下侧"] and totals["严格扩展"]
    print("竖直平移、体积比及长短弦核验通过", dict(totals))


if __name__ == "__main__":
    main()
