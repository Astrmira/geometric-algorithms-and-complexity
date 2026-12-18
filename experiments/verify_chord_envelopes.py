"""复核笔记 510 的真换线、相邻长短弦和两套二进网格。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations
from random import Random


def cell(x, level, shifted):
    """用准确的向下取整处理负端点和负层号。"""
    shift = Q(1 - 2 * (level % 2), 3) if shifted else 0
    return (x / Q(2) ** level - shift) // 1


def group(a, b):
    gap = b - a
    assert gap > 0
    top = gap.numerator.bit_length() - gap.denominator.bit_length() + 2
    while Q(2) ** top < 4 * gap:
        top += 1
    assert 4 * gap <= Q(2) ** top < 8 * gap
    shifted = cell(a, top, False) != cell(b, top, False)
    assert cell(a, top, shifted) == cell(b, top, shifted)
    while cell(a, top - 1, shifted) == cell(b, top - 1, shifted):
        top -= 1
    assert Q(2) ** (top - 10) < gap / 100
    return shifted, top, cell(a, top, shifted), cell(a, top - 10, shifted), cell(b, top - 10, shifted)


def matchings(points):
    if not points:
        yield []
        return
    for i in range(1, len(points)):
        for tail in matchings(points[1:i] + points[i + 1:]):
            yield [(points[0], points[i]), *tail]


def check(intervals, bound=1, radius=None):
    """独立枚举所有支撑交点，用左右开区间的真实胜者恢复包络。"""
    data = [(Q(a), Q(b)) for a, b in intervals]
    assert all(a < b for a, b in data)
    assert len({t for p in data for t in p}) == 2 * len(data)
    if radius is not None:
        assert max(abs(z) for p in data for z in p) <= radius and bound == 7
    else:
        assert bound == 1

    def height(x):
        return x * x if radius is None else x * x + x**4 / radius**2

    width = [b - a for a, b in data]
    lines = []
    cuts = {z for a, b in data for z in (a, (a + b) / 2, b)}
    for a, b in data:
        m = (height(b) - height(a)) / (b - a)
        lines.append((m, height(a) - m * a))

    def value(j, x):
        m, t = lines[j]
        return m * x + t

    pair_events = set()
    for j, (a, b) in enumerate(data):
        m, t = lines[j]
        for k in range(j):
            c, d = data[k]
            s, u = lines[k]
            if s == m:
                continue
            x = (u - t) / (m - s)
            if max(a, c) < x < min(b, d):
                pair_events.add(x)
    marks = sorted(cuts | pair_events)
    winners = []
    for left, right in zip(marks, marks[1:]):
        x = (left + right) / 2
        active = [(value(j, x), j) for j, (a, b) in enumerate(data) if a < x < b]
        winners.append(min(active)[1] if active else None)

    switches = []
    for x, k, j in zip(marks[1:], winners, winners[1:]):
        if j is None or k is None or j == k:
            continue
        if value(k, x) == value(j, x):
            assert data[j][0] < data[k][0] < x < data[j][1] < data[k][1]
            switches.append((x, k, j))
    counter = Counter(点表=1, 真换线=len(switches))
    threshold = 256 * bound**2
    groups = set()
    centers = set()
    for (y, k, j), (x, h, i) in zip(switches, switches[1:]):
        if j != h or any(y <= z <= x for z in cuts):
            continue
        if not (width[k] > threshold * width[j] and width[j] > threshold * width[i]):
            continue
        if any(2 * x >= sum(data[l]) for l in (k, j, i)):
            continue
        for z, label in [(y, k), (y, j), (x, j), (x, i)]:
            a, b = data[label]
            excess = value(label, z) - height(z)
            assert (z - a) * (b - z) <= excess <= bound * (z - a) * (b - z)
        a = data[j][0]
        c = data[k][0]
        d = y - a
        assert 128 * (y - c) <= d and threshold * (x - a) <= bound * width[i]
        assert data[i][1] > y + 128 * d
        key = group(a, c)
        assert key not in groups
        groups.add(key)
        counter["内部记录"] += 1
        counter["中心复用"] += int(j in centers)
        centers.add(j)
    return counter


def repeated(depth):
    """同一条弦可以反复赢回，构造相隔很远的真实进入时刻。"""
    result = [(Q(0), Q(1))]
    for j in reversed(range(depth)):
        size = Q(1, 2 ** (19 * 3**j))
        start = size**2 / 16
        result.extend([(-size / 4, 3 * size / 4), (start, start + 2**18 + j)])
    return result


def long_run(n):
    """按指定换线时刻从右端点反求左端点，生成同一开区间内的长串。"""
    data = [(Q(0), Q(1024**n))]
    for j in range(1, n):
        t = Q(j, 1024 ** (n + 1))
        a, b = data[-1]
        r = Q(1024 ** (n - j))
        data.append((t - (t - a) * (b - t) / (r - t), r))
    return data


def main():
    stats = Counter()
    rng = Random(510)
    points = [Q(rng.randrange(-50, 51)) + Q(j, 10**5) for j in range(75)]
    points += [Q(2) ** j for j in range(-50, 51, 2)]
    bins = {}
    for a, b in combinations(sorted(set(points)), 2):
        bins.setdefault(group(a, b), []).append((a, b))
        stats["端点对"] += 1
    for pairs in bins.values():
        gap = min(b - a for a, b in pairs)
        for coords in zip(*pairs):
            assert 100 * (max(coords) - min(coords)) <= gap
        stats["多对同组"] += int(len(pairs) > 1)
    assert stats["多对同组"] > 0

    numbers = sorted(x for pair in repeated(2) for x in pair)
    for example in matchings(numbers):
        stats += check(example)
    for _ in range(96):
        coords = rng.sample(range(-5000, 5001), 24)
        data = [sorted(coords[j:j + 2]) for j in range(0, 24, 2)]
        stats += check(data, 7, Q(5000))
        stats += check([(-b, -a) for a, b in data])
    for depth in range(2, 6):
        for bound, radius in [(1, None), (7, Q(2**20))]:
            outcome = check(repeated(depth), bound, radius)
            assert outcome["中心复用"] >= depth - 1
            stats += outcome
    for n in (3, 5, 9, 16):
        outcome = check(long_run(n))
        assert outcome["内部记录"] == n - 2
        stats += outcome
    print("抛物线与四次曲线复核通过", dict(stats))


if __name__ == "__main__":
    main()
