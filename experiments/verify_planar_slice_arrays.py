"""用整数核对笔记 277 的平面截点、删行删列和锚点条件。"""

from collections import Counter
from itertools import combinations, product
from math import gcd, lcm
from random import Random


def primitive(x, y, d):
    """齐次坐标统一取正分母的本原表示。"""
    assert d > 0
    g = gcd(x, y, d)
    return x // g, y // g, d // g


def crossing(a, b):
    """输入首坐标均为到截面的正距离，两个点所在侧相反。"""
    h, x, y = a
    k, u, v = b
    return primitive(k * x + h * u, k * y + h * v, h + k)


def turn(a, b, c):
    x, y, t = a
    u, v, s = b
    w, z, r = c
    return x * (v * r - s * z) + y * (s * w - u * r) + t * (u * z - v * w)


def hull(points):
    """以独立的整数通分坐标排序，删去共线段内部的点。"""
    points = set(points)
    if len(points) <= 1:
        return list(points)
    d = lcm(*(p[2] for p in points))
    seq = sorted(points, key=lambda p: (p[0] * (d // p[2]), p[1] * (d // p[2])))

    def chain(order):
        result = []
        for p in order:
            while len(result) > 1 and turn(result[-2], result[-1], p) <= 0:
                result.pop()
            result.append(p)
        return result[:-1]

    return chain(seq) + chain(reversed(seq))


def contains(poly, p):
    if len(poly) <= 1:
        return p in poly
    if len(poly) == 2:
        a, b = poly
        return turn(a, b, p) == 0 and all(
            (p[j] * a[2] - a[j] * p[2]) * (p[j] * b[2] - b[j] * p[2]) <= 0
            for j in (0, 1)
        )
    return all(turn(a, b, p) >= 0 for a, b in zip(poly, poly[1:] + poly[:1]))


def verify_table(left, right, counts, *, all_rectangles=True):
    rows, cols = range(len(left)), range(len(right))
    table = {(i, j): crossing(left[i], right[j]) for i, j in product(rows, cols)}
    mult = Counter(table.values())
    boundary = hull(table.values())
    corners = set(boundary)
    bound = max(1, 2 * (len(left) + len(right)) - 4)
    assert len(corners) <= bound
    drop_row = [hull(v for (h, _), v in table.items() if i != h) for i in rows]
    drop_col = [hull(v for (_, h), v in table.items() if j != h) for j in cols]
    necessary = 0
    for (i, j), p in table.items():
        a = contains(drop_row[i], p)
        b = contains(drop_col[j], p)
        assert (not (a or b)) == (p in corners and mult[p] == 1)
        necessary += int(not (a or b))
        counts["表项"] += 1
        counts["仅可删行"] += int(a and not b)
        counts["仅可删列"] += int(b and not a)
        counts["重合表项"] += int(mult[p] > 1)
    counts["两侧均不可删"] += necessary
    counts["阵列"] += 1
    assert necessary <= bound
    if len(rows) == len(cols) == 3:
        assert necessary <= 8
        counts["三行三列"] += 1
    if all_rectangles:
        for (i, h), (j, k) in product(combinations(rows, 2), combinations(cols, 2)):
            a, b = left[i], right[j]
            c, d = left[h], right[k]
            pairs = ((a, b), (c, d), (a, d), (c, b))
            joins = []
            for u, v in pairs:
                joins.append((
                    (v[0] * u[1] + u[0] * v[1]),
                    (v[0] * u[2] + u[0] * v[2]),
                    u[0] + v[0],
                ))
            z = tuple(c[0] * d[0] * x + a[0] * b[0] * y for x, y in zip(*joins[:2]))
            w = tuple(c[0] * b[0] * x + a[0] * d[0] * y for x, y in zip(*joins[2:]))
            assert z == w
            mid = primitive(*z)
            assert contains(hull([table[i, j], table[h, k]]), mid)
            assert contains(hull([table[i, k], table[h, j]]), mid)
            counts["交叉组合"] += 1


def verify_pivot(rng, counts):
    """固定其余行列，独立回算可用锚点的半空间，检查整块见证。"""
    left = [randpoint(rng, 8) for _ in range(5)]
    right = [randpoint(rng, 8) for _ in range(7)]
    refs, columns = left[:3], right[:3]
    for b in right[3:]:
        poly = hull(crossing(a, v) for a, v in product(refs, columns + [b]))
        if len(poly) < 3:
            continue
        tests = []
        for a, d in zip(poly, poly[1:] + poly[:1]):
            x, y, q = a
            u, v, r = d
            h, w, z = b
            f, g, k = y * r - q * v, q * u - x * r, x * v - y * u
            tests.append((f * w + g * z + k, f * h, g * h, k * h))

        def inside(p):
            return all(sum(c * v for c, v in zip(row, (*p, 1))) >= 0 for row in tests)

        for p in left:
            assert inside(p) == contains(poly, crossing(p, b))
            counts["半空间对照"] += 1
        candidates = [p for p in left if inside(p)]
        assert len(candidates) >= 3
        weights = [rng.randrange(1, 7) for _ in candidates]
        total = sum(weights)
        hs, xs, ys = (sum(v * w for v, w in zip(col, weights)) for col in zip(*candidates))
        h, x, y = b
        hit = primitive(h * xs + hs * x, h * ys + hs * y, hs + total * h)
        assert contains(poly, hit)
        counts["凸组合"] += 1


def randpoint(rng, scale):
    return rng.randint(1, 11), rng.randint(-scale, scale), rng.randint(-scale, scale)


def main():
    rng = Random(277)
    counts = Counter()
    small = [(1, 0, 0), (2, 1, 0), (3, -1, 0), (1, 0, 2), (3, 1, -1)]
    for left in product(small, repeat=2):
        for right in product(small, repeat=3):
            verify_table(left, right, counts)
    triples = list(product(small[:4], repeat=3))
    for left, right in product(triples, repeat=2):
        verify_table(left, right, counts)
    for k in range(320):
        left, right = (
            [randpoint(rng, 13) for _ in range(rng.randint(2, 8))] for _ in range(2)
        )
        if k % 4 == 0:
            left = [(h, x, 0) for h, x, _ in left]
            right = [(h, x, 0) for h, x, _ in right]
        verify_table(left, right, counts)
        verify_pivot(rng, counts)
    for k in range(5):
        left = [randpoint(rng, 37) for _ in range(32)]
        right = [randpoint(rng, 37) for _ in range(32)]
        if k == 0:
            left = [(1, i, i**2) for i in range(32)]
            right = [(1, 0, 0)] * 32
        verify_table(left, right, counts, all_rectangles=False)
    for n in range(128, 2001):
        assert 16 * ((n + 127) // 128) * 4 <= n
    assert 128 * 2 == 16**2
    print("平面截点阵列核验通过。")
    for name, count in counts.items():
        print(f"{name}共 {count} 项。")


if __name__ == "__main__":
    main()
