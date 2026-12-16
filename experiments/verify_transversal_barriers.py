"""核对共同横截线的紧例与分层遮挡的抽样判据。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def check_tangents(q):
    """用同一个有理偏移把每次点线关联变成正长边。"""
    origin = -F(1, q + 1)
    level = F(1, 32 * q**4)
    base = level / 2
    width = level / (20 * (q + 1) * q**2)
    delta = width / (100 * q**5)
    rays = set()
    supports = Counter()
    for x, y in product(range(1, 2 * q**2 + 1), range(1, q + 1)):
        slope = (x - origin) / y
        rays.add(slope)
        assert origin + slope * level + width < 1
        lines = [(a, x - a * y) for a in range(1, q + 1)
                 if 1 <= x - a * y <= q**2]
        for a, b in lines:
            height = y - 2 * delta * a
            xp = height * a + b + delta * (1 + a**2)
            assert base < height < y + 1
            radius = width * (y + 1 - height) / (y + 1 - base)
            assert abs(xp - origin - slope * height) < radius
            for c, d in lines:
                slack = height * c + d + delta * (1 + c**2) - xp
                assert slack == delta * (c - a)**2
                assert c == a or slack > 0
            supports[a, b] += 1
    assert len(rays) == 2 * q**3
    ordered = sorted(rays)
    assert all((v - u) * base > 2 * width
               for u, v in zip(ordered, ordered[1:]))
    assert len(supports) == q**3 and set(supports.values()) == {q}
    return len(rays), sum(supports.values())


def hits(seg, x):
    left, right, slope, intercept = seg
    return slope * x + intercept if left <= x <= right else None


def witnesses(segments):
    """目标是横轴区间 [17,43]，标签是其上方的斜截段，两个端点分别立墙。"""
    table = []
    for i, seg in enumerate(segments):
        guards = []
        for x in seg[:2]:
            if not 17 <= x <= 43:
                continue
            z = hits(seg, x)
            assert z > 0
            row = frozenset(j for j, line in enumerate(segments)
                            if i != j and (u := hits(line, x)) is not None and 0 < u < z)
            guards.append(row)
        table.append(guards)
    return table


def peels(table, limit, reverse):
    remain = set(range(len(table)))
    order = []
    while True:
        for i in sorted(remain, reverse=reverse):
            if not table[i]:
                continue
            count = min(len(row & remain) for row in table[i])
            if count <= limit:
                order.append((i, count))
                remain.remove(i)
                break
        else:
            return order


def survives(segments, chosen):
    """直接比较横坐标上的高度，不用删除表来判断是否有墙。"""
    for i in chosen:
        for x in segments[i][:2]:
            if not 17 <= x <= 43:
                continue
            other = [hits(segments[j], x) for j in chosen if j != i]
            if all(z is None or z > hits(segments[i], x) for z in other):
                return False
    return True


def check_columns(segments, nested=False):
    n = len(segments)
    table = witnesses(segments)
    if nested:
        assert sum(any(not row for row in entry) for entry in table) == 1
        assert len(peels(table, 0, False)) == n
    masks = [frozenset(group) for k in range(n + 1)
             for group in combinations(range(n), k)]
    good = [group for group in masks if survives(segments, group)]
    if nested:
        assert good == [frozenset()]
    checks = 0
    for limit in range(4):
        direct = peels(table, limit, False)
        backward = peels(table, limit, True)
        assert {i for i, _ in direct} == {i for i, _ in backward}
        for order in [direct, backward]:
            for group in good:
                for i, _ in order:
                    if i in group:
                        assert all(guards & group for guards in table[i])
                        break
            for t in [F(1, 11), F(1, 3), F(1, 2), F(3, 4), F(1)]:
                prob = sum(t**len(group) * (1 - t)**(n - len(group)) for group in good)
                miss = (1 - t)**len(order)
                estimate = miss + sum(t * (1 - t)**j * (1 - (1 - t)**b)
                                      for j, (_, b) in enumerate(order))
                assert prob <= estimate <= miss + (1 - miss) * (1 - (1 - t)**limit)
                if nested and limit == 0:
                    assert prob == estimate
                checks += 1
    return len(masks), len(good), checks


def main():
    polys = edges = 0
    for q in range(2, 8):
        a, b = check_tangents(q)
        polys += a
        edges += b
    samples = free = bounds = 0
    rng = Random(254)
    for n in range(3, 10):
        stack = [(17 + i, 17 + 2 * n - i, 0, i + 1) for i in range(n)]
        for trial in range(21):
            if trial == 0:
                segs = stack
            else:
                ends = rng.sample(range(1, 60), 2 * n)
                segs = [(*sorted(ends[2 * i:2 * i + 2]), rng.randint(-2, 2),
                         140 + i + 10 * rng.randrange(30)) for i in range(n)]
                if any(len(values := [hits(seg, x) for seg in segs
                                      if hits(seg, x) is not None]) != len(set(values))
                       for x in ends):
                    continue
            a, b, c = check_columns(segs, trial == 0)
            samples += a
            free += b
            bounds += c
    assert 600 < free < samples // 2
    print(f"共同横截线核对 {polys:,} 只凸多边形、{edges:,} 条指定正长边")
    print(f"逐层遮挡核对 {samples:,} 份样本、{free:,} 次未切断及 {bounds:,} 项概率上界")


if __name__ == "__main__":
    main()
