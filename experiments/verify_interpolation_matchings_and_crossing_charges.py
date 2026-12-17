"""用分数检验距离窗口、时间差、元组误差、重复点对与折线交叉计数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random

from verify_projected_crossing_and_band_charges import binary_bin


def slope(u, v):
    return (u[1] - v[1]) / (u[0] - v[0])


def error(u, z, v):
    assert u[0] < z[0] < v[0]
    return abs(z[1] - u[1] - (z[0] - u[0]) * slope(u, v))


def check_quantiles(stats):
    xs = sorted([Q(0), Q(1)] + [Q(sign * i, 4) * Q(2) ** p for p in (-32, -12, 0, 4, 20)
                                for sign in (-1, 1) for i in range(8, 24)])
    marks = xs[::4]
    for a in range(len(xs)):
        for b in range(a + 4, len(xs)):
            assert any(xs[a] <= z <= xs[b] for z in marks)
            stats["秩区间"] += 1
    for u, v in combinations(xs, 2):
        if u == v:
            continue
        d = v - u
        left, right = min(marks, key=lambda z: abs(u - z)), min(marks, key=lambda z: abs(v - z))
        if 16 * max(abs(left - u), abs(right - v)) > d:
            continue
        assert abs(binary_bin(right - left) - binary_bin(d)) <= 1
        half = (right - left) / 4
        assert left - half <= u < v <= right + half
        assert right - left + 2 * half <= 2 * d
        stats["公共距离与窗口"] += 1


def check_time_bands(rng, stats):
    """先前行号从零起算，检查半开时间块的两个端点。"""
    for t in (1, 2, 3, 7, 10):
        count = 97
        heights = [Q(2) ** ((i - 65) // 3) for i in range(count)]
        history = defaultdict(list)
        occupancy = Counter()
        for i in range(count):
            for u in rng.sample(range(41), rng.randrange(15, 32)):
                times = history[u]
                if len(times) >= t:
                    gap = i - times[-t]
                    w = 2 ** binary_bin(Q(gap))
                    block = i // w
                    occupancy[u, w, block] += 1
                    assert occupancy[u, w, block] <= t
                    start = max(0, (block - 2) * w)
                    assert all(heights[j] >= heights[start] for j in times[-t:])
                    assert start <= times[-t] <= i - w and i - times[-t] < 2 * w
                    stats["先前使用时间差"] += 1
                times.append(i)
        for w in (1, 2, 4, 8, 16, 32):
            for b in range((count - 1) // w + 1):
                if (b + 3) * w >= count:
                    continue
                assert heights[(b + 1) * w - 1] <= heights[(b + 3 - 2) * w]
                stats["时间块衔接"] += 1


def check_robust_triples(stats):
    for q in range(4, 15):
        xs = [Q(i, q) for i in range(q + 1)]
        for exponent in (-42, -1, 0, 28):
            h = Q(2) ** exponent
            low = h / (100 * q * q)
            pts = [(x, 7 * x - 5 + h * x * x / 200) for x in xs]
            for triple in combinations(pts, 3):
                e = error(*triple)
                assert low / 16 < e <= h / 50
                for signs in product((-1, 1), repeat=3):
                    alt = [(x, y + s * low / 65) for (x, y), s in zip(triple, signs)]
                    assert low / 32 <= error(*alt) <= h / 40
                    stats["三点误差扰动"] += 1
                stats["真实三点偏差"] += 1


def check_quadratic(stats):
    for k in (3, 7, 16, 29):
        for delta in (Q(1, 11), Q(1, 2**33)):
            used = set()
            for h in range(2 * k, 1, -1):
                first, middle, last = set(), set(), set()
                upper = delta * Q(8) ** -h / 2
                for i in range(1, k + 1):
                    j = h - i
                    if not 1 <= j <= k:
                        continue
                    a, b = Q(8) ** -i, delta * Q(8) ** -j
                    u, z, v = (Q(0), a), (Q(1, 2), a / 2), (1 + b, Q(0))
                    e = error(u, z, v)
                    assert e == a * b / (2 * (1 + b))
                    assert upper / 2 <= e <= upper
                    assert max(abs(slope(u, z) - slope(u, v)), abs(slope(z, v) - slope(u, v))) <= 2 * e
                    assert u not in first and z not in middle and v not in last
                    first.add(u)
                    middle.add(z)
                    last.add(v)
                    used.add((i, j))
                    stats["平方级构造"] += 1
                if h > 2:
                    assert delta * Q(8) ** -(h - 1) / 4 == 4 * upper
            assert len(used) == k * k


def check_charges(rng, stats):
    for k in range(2, 8):
        rows = []
        labels = {}
        for a in range(-k, k + 1):
            for b in range(-k, k + 1):
                row = []
                for x in range(-k, k + 1):
                    key = (x, a * x + b)
                    if key not in labels:
                        labels[key] = (Q(x), Q(key[1]) + Q(rng.randrange(-5, 6), 100000))
                    row.append(key)
                rows.append((row, Q(a), Q(1, 100)))
        for j in range(5):
            row = []
            for x in range(-k, k + 1):
                key = (x, 1000 + j)
                labels[key] = (Q(x), Q(50) + Q((1 if x % 2 == 0 else -1) * (j + 1)) / 10000)
                row.append(key)
            rows.append((row, Q(0), Q(1, 100)))
        opposite = defaultdict(set)
        for i, (row, a, radius) in enumerate(rows):
            for u, v in combinations(row, 2):
                assert abs(slope(labels[u], labels[v]) - a) <= radius
            for j, (other, b, other_radius) in enumerate(rows[:i]):
                common = set(row) & set(other)
                assert len(common) <= 1
                diffs = [labels[u][1] - labels[v][1] for u, v in zip(row, other)]
                hits = diffs.count(0) + sum(x * y < 0 for x, y in zip(diffs, diffs[1:]))
                if common:
                    assert abs(a - b) - radius - other_radius > 2 * max(radius, other_radius)
                    assert hits == 1
                    stats["共用标号的行对"] += 1
                if abs(a - b) > radius + other_radius:
                    assert hits <= 1
                    stats["方向区间不交的行对"] += 1
                else:
                    assert radius == other_radius
                    assert opposite[j].isdisjoint(row)
                    opposite[j].update(row)
                    assert hits <= 2 * len(row)
                    stats["方向区间重叠的行对"] += 1
                    if hits > 1:
                        stats["多次相交的行对"] += 1
        assert sum(len(v) for v in opposite.values()) <= len(labels) * len(rows)
        for w in range(1, 9):
            selected = rng.sample(range(len(rows)), w)
            deleted = set().union(*(set(rows[i][0]) for i in selected))
            loss = sum(len(set(row) & deleted) for row, _, _ in rows)
            assert loss <= w * (2 * k + 1 + len(rows))
            stats["抽行关联损失"] += 1


if __name__ == "__main__":
    random_source = Random(380)
    totals = Counter()
    check_quantiles(totals)
    check_time_bands(random_source, totals)
    check_robust_triples(totals)
    check_quadratic(totals)
    check_charges(random_source, totals)
    assert totals["多次相交的行对"] > 0
    for title in sorted(totals):
        print(title, totals[title])
    print("有序行、误差匹配与交叉计数的有限有理数核验通过")
