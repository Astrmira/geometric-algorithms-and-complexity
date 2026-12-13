"""用有理数和上弧严格包围区间核验 38ji 至 38jk 的链比较。"""

from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations
from math import isqrt


def root_bounds(x, bits):
    """二分母平方根下界、上界。"""
    assert x > 0
    a = isqrt((x.numerator << (2 * bits)) // x.denominator)
    return Q(a, 1 << bits), Q(a + 1, 1 << bits)


def interpolation(points):
    """返回通过三个点的抛物线系数，从二次项开始。"""
    (x, a), (y, b), (z, c) = points
    m = (b - a) / (y - x)
    h = ((c - b) / (z - y) - m) / (z - x)
    j = m - h * (x + y)
    return h, j, a - x * (j + x * h)


def chain(k, start, side, gap=36):
    """相邻增量在基圆上各三交，远近两端均留守卫。"""
    order = []
    for i in range(k + 1):
        order.extend([(i, j) for j in ('左一', '左二', '左锚')])
        if i < k:
            order.extend([(i, '出左'), (i, '首根')])
    for i in range(k, -1, -1):
        if i < k:
            order.extend([(i, '中根'), (i, '出右')])
        if i:
            order.append((i, '入左'))
    for i in range(k + 1):
        if i:
            order.append((i, '入右'))
        order.extend([(i, j) for j in ('右锚', '右一', '右二')])
        if i < k:
            order.append((i, '末根'))

    total = (len(order) + 1) * gap
    delta = Q(1, 1 << (6 * total))
    points = {}
    for position, name in enumerate(order):
        u = start + Q(1, 1 << (total - gap * position))
        points[name] = (2 * u / (1 + u**2), (1 - u**2) / (1 + u**2))
    assert all(a[0] < b[0] for a, b in zip(list(points.values()), list(points.values())[1:]))
    series = [(Q(1), Q(0), Q(0), Q(-1))]
    for i in range(k):
        a, b, d = interpolation([points[i, r] for r in ('首根', '中根', '末根')])
        m, l, c, j = series[-1]
        t = side * delta
        series.append((m - t * a, l - t * b, c + t, j - t * d))
    return points, series, 12 * total


def check(k, start, side):
    points, sites, bits = chain(k, start, side)
    theta = Q(1, 1 << 24)
    sqrt_theta = Q(1, 1 << 12)
    bound = Q(256)
    labels = range(k + 1)
    x = {key: pt[0] for key, pt in points.items()}
    first = [x[i, '左锚'] for i in labels]
    last = [x[i, '右锚'] for i in labels]
    width = [r - l for l, r in zip(first, last)]
    center = [-b / (2 * g) for g, b, c, j in sites]
    c = [side * v[2] for v in sites]
    peak_checks = pair_checks = band_checks = projection_checks = 0

    def score(i, z):
        g, l, _, j = sites[i]
        return (g * z + l) * z + j

    @lru_cache(None)
    def arc(i, z):
        d = sites[i][2] / 2
        low, high = root_bounds(d * d - score(i, z), bits)
        return low - d, high - d

    def perturbed_quadratic(i, y):
        """对照精确顶点近似二次式及其两个方向的支持带。"""
        l = first[i]
        z = y - l
        g, b, v, _ = sites[i]
        base = arc(i, l)
        lo, hi = (2 * value + v for value in base)
        assert lo > 0 and z > 0
        slope = sorted((-(2 * g * l + b) / lo, -(2 * g * l + b) / hi))
        bend = ((g + min(t**2 for t in slope)) / hi, (g + max(t**2 for t in slope)) / lo)
        assert slope[0] * slope[1] > 0
        low = base[0] + slope[0] * z - bend[1] * z**2
        high = base[1] + slope[1] * z - bend[0] * z**2
        shift = sqrt_theta * width[i] * (abs(l - center[i]) + width[i]) * z**2
        a, b = sorted((side * low, side * high))
        return a - 5 * shift / 4, b - 3 * shift / 4

    for i in labels:
        g, b, v, j = sites[i]
        assert abs(g - 1) < Q(1, 10000) and j < 0
        assert all(side * (z - center[i]) > 0 for z in x.values())
        for (owner, role), z in x.items():
            if owner != i or role.endswith('根'):
                continue
            if role in ('出左', '出右', '入左', '入右'):
                assert first[i] <= z <= first[i] + theta * width[i]
            assert Q(1, 2) < arc(i, z)[0]
            for w in labels:
                if i != w:
                    assert arc(i, z)[0] > arc(w, z)[1]
                    peak_checks += 1
    for u, v in combinations(labels, 2):
        marks = [x[u, '出左'], first[v], x[v, '入左'], x[u, '出右'], last[u], x[v, '入右']]
        assert all(a <= b for a, b in zip(marks, marks[1:]))
        assert c[u] < c[v]
        pair_checks += 1

    for left, right in combinations(labels, 2):
        if right == left + 1:
            continue
        a, b = x[right, '入左'], x[left, '出右']
        for i in range(left + 1, right):
            p, m = x[i, '出左'], x[i, '出右']
            n, q = x[i, '入左'], x[i, '入右']
            assert p < a < m < n < b < q

            def ratio(z):
                return (a - p) * (z - a) * (q - a) / ((b - p) * (b - z) * (q - b))

            lo = bound * ratio(m)
            hi = ratio(n) / bound
            assert hi > 1024 * lo
            for t in (lo, hi):
                own = arc(i, a)[0] + t * arc(i, b)[0]
                for w in labels:
                    if w != i:
                        assert own > arc(w, a)[1] + t * arc(w, b)[1]
                        projection_checks += 1
            for y in (first[left] + 4 * theta * width[left],
                      (first[left] + last[left]) / 2, last[left]):
                assert n < y < q and y - first[i] >= 2 * (n - first[i])
                band = perturbed_quadratic(i, y)
                for w in range(left, right + 1):
                    if w != i:
                        early = x[w, '出左'] if w < right else a
                        assert first[left] <= early <= a < n
                        for h in band:
                            assert score(w, y) - score(i, y) + (c[w] - c[i]) * h > 0
                            band_checks += 1
    return peak_checks, pair_checks, projection_checks, band_checks


if __name__ == '__main__':
    results = [check(4, start, side) for start, side in
               [(Q(1, 4), 1), (Q(-1, 4), -1), (Q(0), 1), (Q(-1, 1 << 69), -1)]]
    peaks, pairs, exposures, bands = map(sum, zip(*results))
    print(f'真实椭圆链 {len(results)} 组，严格独占比较 {peaks} 项，跨组次序 {pairs} 项。')
    print(f'全体两探针暴露 {exposures} 项，旧窗抛物线支撑 {bands} 项，全部通过。')
