"""笔记 1441 至 1446 的多项式、格点、弦高与有序比值的精确复算。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product
from math import factorial, gcd, prod


def check_samples():
    """按出现次数计数，重排后的每个样本只验证一次。"""
    total = checked = 0
    for d in range(2, 10):
        for n in (3, 5, 8, 11):
            for s in (1, 2, 3, 4, 6):
                base = 101 * s * (d + 1)
                pop = [base ** i for i in range(1, n + 1)]
                mass = 0
                for sample in combinations_with_replacement(pop, s):
                    occ = Counter(sample)
                    mass += factorial(s) // prod(factorial(a) for a in occ.values())
                    vals = sorted(occ, reverse=True)
                    for j, a in enumerate(vals[:d // 2]):
                        larger = vals[:j]

                        def value(t):
                            return (8 * s * t - a) * (t - 2 * a) * prod(
                                (t - b) ** 2 for b in larger
                            )

                        assert all((value(t) < 0) == (a == t) for t in pop)
                        assert sum(value(t) * k for t, k in occ.items()) < 0
                        checked += 1
                    total += 1
                assert mass == n ** s
    print("矩曲线抽样多重集、分离条件", total, checked)


def cross(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def hull(points):
    def chain(seq):
        out = []
        for p in seq:
            while len(out) >= 2 and cross(out[-2], out[-1], p) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]

    seq = sorted(points)
    return chain(seq) + chain(reversed(seq))


def inside(poly, point):
    return all(cross(a, b, point) >= 0 for a, b in zip(poly, poly[1:] + poly[:1]))


def check_lattice():
    areas = lines = 0
    square = list(product(range(-1, 2), repeat=2))
    for size in range(3, len(square) + 1):
        for sites in combinations(square, size):
            poly = hull(sites)
            if len(poly) < 3:
                continue
            twice = sum(cross((0, 0), p, q) for p, q in zip(poly, poly[1:] + poly[:1]))
            full = [x for x in square if inside(poly, x)]
            assert size <= 3 * twice and twice <= 2 * len(full)
            a, b, c = max(combinations(sites, 3), key=lambda t: abs(cross(*t)))
            det = abs(cross(a, b, c))
            assert 4 * det <= 8 * len(full)
            assert all(max(abs(cross(a, b, x)), abs(cross(a, x, c))) <= det for x in full)
            areas += 1

    for pts in (list(product(range(8), range(5))),
                [(x + 9 * y, y) for x, y in product(range(7), range(6))],
                list(product(range(4), repeat=3))):
        d = len(pts[0])
        for k in range(2, 9):
            mod = 1 << (k.bit_length() - 1)
            counts = [Counter(x[j] % mod for x in pts) for j in range(d)]
            residues = [min(range(mod), key=lambda r: row[r]) for row in counts]
            selected = {x for x in pts if any(t % mod == r for t, r in zip(x, residues))}
            assert len(selected) * k < 2 * d * len(pts)
            for a, b in combinations(pts, 2):
                delta = [v - u for u, v in zip(a, b)]
                length = gcd(*delta)
                if length + 1 < k:
                    continue
                sites = {tuple(u + t * (v // length) for u, v in zip(a, delta))
                         for t in range(length + 1)}
                assert sites <= set(pts) and selected & sites
                lines += 1
    print("非共线子集面积、格线段同余刺点", areas, lines)


def bin_of(z):
    assert z > 0
    idx = z.numerator.bit_length() - z.denominator.bit_length()
    return idx - (z < F(2) ** idx)


def check_levels():
    tests = mids = 0
    for d in range(1, 4):
        for r in range(1, 4):
            sites = list(product(range(-r, r + 1), repeat=d))
            for v in (0, 2, 7):
                raw = {x: F(2) ** (-sum((j + 1) * t * t - v * t
                                          for j, t in enumerate(x))) for x in sites}
                total = sum(raw.values())
                mu = {x: a / total for x, a in raw.items()}
                start = {x: -bin_of(p) for x, p in mu.items()}
                assert all(mu[x] <= F(2) ** (1 - start[x]) <= 2 * mu[x] for x in sites)
                for res in product(range(2), repeat=d):
                    part = [x for x in sites if tuple(t % 2 for t in x) == res]
                    z = max(part, key=mu.get)
                    cuts = Counter(start[x] for x in part)
                    images = set()
                    for x in part:
                        y = tuple((a + b) // 2 for a, b in zip(x, z))
                        assert mu[y] ** 2 >= mu[x] * mu[z] and y not in images
                        images.add(y)
                        mids += 1
                    count = 0
                    for j in range(start[z], max(cuts) + 16):
                        count += cuts[j]
                        assert count ** 2 <= 2 ** (j + start[z])
                        tests += 1
    print("奇偶类层和、不同格中点", tests, mids)


def check_chords():
    sets = bands = shifted = 0
    for xs in (list(range(9)), [0, 1, 2, 4, 32, 64, 65, 127, 128]):
        for ys in ([0, 1, 0, 5, 3, 0, 2, 4, 0], [x * x for x in xs],
                   [3, 3, -6, 77, 1, 2, 3, 0, -91]):
            pts = list(zip(xs, ys))
            for sz in range(3, len(pts) + 1):
                for chosen in combinations(pts, sz):
                    u, v = chosen[0], chosen[-1]
                    poly = hull(chosen)
                    if len(poly) <= 2:
                        continue
                    sets += 1

                    def base(x):
                        return u[1] + F((x - u[0]) * (v[1] - u[1]), v[0] - u[0])

                    for sign in (-1, 1):
                        upper = [(x, sign * (y - base(x))) for x, y in chosen
                                 if sign * (y - base(x)) > 0]
                        before = (0, 0)
                        for j in sorted({bin_of(h) for _, h in upper}):
                            step = F(2) ** j
                            live = [x for x, h in upper if h >= step]
                            a = F(2) ** bin_of(min(live) - u[0])
                            b = F(2) ** bin_of(v[0] - max(live))
                            assert a >= before[0] and b >= before[1]
                            before = (a, b)
                            left, right = u[0] + a, v[0] - b
                            assert left <= min(live) <= max(live) <= right
                            for x in (left, right):
                                for h in (step / 16, step / 4, step / 2):
                                    assert inside(poly, (x, base(x) + sign * h))
                            bands += 1
                            for x, h in upper:
                                if bin_of(h) != j:
                                    continue
                                m = 16 * h // step - 2
                                val = 16 * h / step - m
                                assert 14 <= m <= 29 and 2 <= val < 3
                                assert left <= x <= right
                                assert inside(poly, (x, base(x) + sign * step * val / 16))
                                shifted += 1
    print("非退化子集、弦高区间、竖移候选", sets, bands, shifted)


def check_frames():
    comparisons = 0
    for m in (2, 3):
        b = m + 2
        vals = [2 ** (12 * l) for l in range(b)]
        base = 2 ** 17 * vals[-1]
        a = F(1, 100000 * vals[-1])
        for proj in (False, True):
            for slope in map(F, (-1, F(-1, 2), 0, F(1, 2), 1)):
                areas, heights, spans = [], [], []
                for i, j, k, y in product(range(m), range(m), range(m if proj else 1), vals):
                    u = (-1, a * y / base ** (m * m * i)) if proj else (-base ** (m * i), a * y)
                    v = (F(1, base ** (1 + j + m * k)), 0)
                    left = u[0] + slope * u[1]
                    right = v[0] + slope * v[1]
                    assert left < 0 < right
                    span = right - left
                    det = abs(cross((0, 0), u, v))
                    heights.append(det / span)
                    spans.append(span)
                    if proj or i == 0:
                        areas.append(det)
                assert len(heights) == m ** (2 + int(proj)) * b
                assert len(areas) == m ** (1 + 2 * int(proj)) * b
                if proj:
                    assert max(spans) < 2 * min(spans)
                for seq in (areas, heights):
                    seq.sort()
                    for low, high in zip(seq, seq[1:]):
                        assert high > 16 * low
                        comparisons += 1
    print("混合进位构型的相邻尺度比较", comparisons)


def check_ratios():
    tests = 0
    for a, b in combinations([1, 2, 4, 13, 97, 211], 2):
        for shift in (1, F(1, 103), 7 ** 24):
            left = [shift * a ** j for j in range(6)]
            right = [F(b ** j, shift) for j in range(6)]
            r = [F(x, y) for x, y in zip(left, right)]
            for skip in range(6):
                keep = [j for j in range(6) if j != skip]
                first, last = keep[0], keep[-1]
                diameter = F(right[last], right[first]) / F(left[last], left[first])
                assert diameter == r[first] / r[last]
                for j in (2, 4):
                    growth = F(right[j], right[j - 1]) / F(left[j], left[j - 1])
                    assert first <= j - 1 < j <= last
                    assert 1 <= growth == r[j - 1] / r[j] <= diameter
                    tests += 1
    print("齐次列重标度、删去一行后的两处比值", tests)


if __name__ == "__main__":
    check_samples()
    check_lattice()
    check_levels()
    check_chords()
    check_frames()
    check_ratios()
