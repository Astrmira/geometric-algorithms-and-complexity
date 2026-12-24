"""精确核验 1239–1247 的径向截点、变换、候选平移与低维平面计数。"""
from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement, product
from random import Random


def solve(matrix, rhs):
    """通过消元独立求解原增广投影列对应的系数方程。"""
    dim = len(rhs)
    rows = [[Q(x) for x in row] + [Q(v)] for row, v in zip(matrix, rhs)]
    for i in range(dim):
        pivot = next((j for j in range(i, dim) if rows[j][i]), None)
        if pivot is None:
            return None
        rows[i], rows[pivot] = rows[pivot], rows[i]
        unit = rows[i][i]
        rows[i] = [x / unit for x in rows[i]]
        for j in range(dim):
            if j != i and rows[j][i]:
                rows[j] = [x - rows[j][i] * y for x, y in zip(rows[j], rows[i])]
    return [row[-1] for row in rows]


def check_chords():
    total = 0
    for a, b, z, w, v in product(range(2, 10), range(1, 8), range(-2, 3),
                                  range(-1, 2), range(-3, 4)):
        def cross(t):
            return (b * (z + t * w) + t * v) / Q(t + b)

        q = cross(a)
        for h in (Q(1, 2), Q(a, 3), Q(a) - Q(1, 4)):
            for e in (-h, h):
                assert cross(a + e) == q + e * b * (q - z) / (a * (a + e + b))
                total += 1
    for denominator in range(2, 21):
        slack = Q(1, denominator)
        for step in range(11):
            u = 1 + step * slack / 40
            assert (1 - slack) * u <= 1 <= 1 + slack / 4 <= (1 + slack) * u
    return total


def check_shifts():
    total = 0
    tables = list(combinations_with_replacement(range(-2, 3), 3))
    for left, right in product(tables, repeat=2):
        edges = [(i, j) for i, s in enumerate(left) for j, t in enumerate(right)
                 if s + t > 0]
        for bits in range(1, 1 << len(edges)):
            selected = [e for k, e in enumerate(edges) if bits >> k & 1]
            # 枚举所有可用的稠密子表，允许标量相同的行有不同的邻居。
            count = max(sum(s <= left[i] and s + right[j] > 0 for i, j in selected)
                        for s in left)
            assert 18 * count >= len(selected) ** 2
            total += 1
    return total


def check_sections():
    rng = Random(1243)
    counts = [0, 0, 0]
    for a in range(1, 9):
        for _ in range(100):
            # 用相对坐标构造标号，随后做可逆仿射变换再直接解交点。
            def vec(size):
                return [rng.randint(-8, 8) for _ in range(size)]

            center = [0] if a == 1 else [0] * (a - 1) + [rng.randint(1, 5)]
            anchors = [] if a == 1 else [[0] * a] + [
                [int(i == j) for j in range(a)] for i in range(a - 2)]
            x, y = vec(a), vec(a)
            x[a - 2] = -rng.randint(1, 9)
            y[a - 2] = rng.randint(1, 9)
            h, k = -x[a - 2], y[a - 2]
            s = Q(1 if a == 1 else x[-1], h)
            t = Q(1 if a == 1 else y[-1], k)
            factor = 1 if a == 1 else center[-1]
            z1, z2 = vec(2), vec(2)
            g = [vec(a), vec(a)]
            transform = [vec(a) for _ in range(a)]
            offset = vec(a)

            def change(z):
                return [offset[i] + z[i] + sum(z[j] * transform[i][j] for j in range(i))
                        for i in range(a)] + [1]

            def lift(z, delta):
                return [delta[i] + sum((z[j] - center[j]) * g[i][j] for j in range(a))
                        for i in range(2)]

            points = anchors + [x, y]
            matrix = list(zip(*(change(p) for p in points)))
            coeff = solve(matrix, change(center))
            if not s + t:
                assert coeff is None
                counts[0] += 1
                continue
            assert coeff is not None
            counts[1 + int(all(c > 0 for c in coeff))] += 1
            values = [lift(p, [0, 0]) for p in anchors] + [lift(x, z1), lift(y, z2)]
            for i in range(2):
                actual = sum(c * p[i] for c, p in zip(coeff, values))
                u, v = Q(z1[i], h), Q(z2[i], k)
                q = (u + v) / (s + t)
                assert actual == factor * q
                if s + t > 0:
                    for w in ((s - t) / 2, (2 * s - t) / 3):
                        alpha, beta = 1 / (s - w), 1 / (t + w)
                        assert min(alpha, beta) > 0
                        assert (beta * alpha * u + alpha * beta * v) / (alpha + beta) == q
                    for sign in (-1, 1):
                        e = sign * (s + t) / 4
                        z = Q(rng.randint(-5, 5), 7)
                        moved = (u + e * z + v) / (s + t + e)
                        assert moved - z == (s + t) * (q - z) / (s + t + e)
    assert all(counts)
    return tuple(counts)


def check_flats():
    points = list(product(range(3), repeat=2))
    lines = set()
    for p, q in combinations(points, 2):
        lines.add(frozenset(i for i, r in enumerate(points)
                            if (q[0] - p[0]) * (r[1] - p[1]) ==
                            (q[1] - p[1]) * (r[0] - p[0])))
    count = 0
    for mult in product(range(3), repeat=len(points)):
        n = sum(mult)
        pairs = n * n - sum(v * v for v in mult)
        remaining = sum((sum(mult[i] for i in line) - max(mult[i] for i in line)) ** 2
                        for line in lines)
        assert remaining <= pairs
        count += 1
    return count


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("弦的径向端点等式", check_chords(), "次，窄带覆盖不等式通过。")
    print("三行三列的正分母子表", check_shifts(), "份，单次平移计数通过。")
    print("三至十维的截点（奇异、含非正系数、全正系数组）", check_sections())
    print("带重数格点表的真子空间计数", check_flats(), "份。")


if __name__ == "__main__":
    main()
