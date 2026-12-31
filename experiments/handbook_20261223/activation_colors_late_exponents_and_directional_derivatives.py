"""核对逐行传播中的重色计数、稀疏子图的指数和按方向读取的代数恒等式。"""

from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import comb
from random import Random


def verify_colors(rows, tags):
    via = defaultdict(set)
    for row in rows:
        for x in rows[row]:
            via[x].add(tags[row])
    reach = defaultdict(set)
    for tag in set(tags.values()):
        for row in rows:
            if tags[row] == tag:
                reach[tag].update(rows[row])
    single, double = set(), set()
    repeat_count = unique_count = pair_count = 0
    for row, points in rows.items():
        selected = defaultdict(list)
        for x in points:
            for tag in via[x]:
                selected[tag].append(x)
        singletons = {}
        for tag, hits in selected.items():
            if len(hits) > 1:
                assert len(reach[tag] & points) >= 2
                single.add((row, tag))
                repeat_count += len(hits)
            else:
                singletons[tag] = hits[0]
                unique_count += 1
        for a, b in combinations(sorted(singletons), 2):
            if singletons[a] != singletons[b]:
                assert len((reach[a] | reach[b]) & points) >= 2
                pair_count += 1
                double.add((row, a, b))
    assert len(double) == pair_count
    assert repeat_count <= max(map(len, rows.values())) * len(single)
    assert repeat_count + unique_count == sum(len(via[x]) for pts in rows.values() for x in pts)
    return repeat_count, pair_count


def check_geometry():
    rng = Random(2319)
    tot_repeat = tot_pair = count = 0
    for a, b in product(range(2, 6), range(2, 5)):
        grid = {(s, t): {(x, s * x + t) for x in range(a)}
                for s in range(b) for t in range(a * b)}
        for size in (2, 4, a * b, len(grid)):
            for _ in range(3):
                rows = {k: v for k, v in grid.items() if rng.randrange(5) != 0}
                tags = {k: rng.randrange(size) for k in rows}
                r, p = verify_colors(rows, tags)
                tot_repeat += r
                tot_pair += p
                count += 1
    assert min(tot_repeat, tot_pair) > 0
    return count, tot_repeat, tot_pair


def check_exponents():
    # 所有指数按公分母整数化。两种坐标的费用差须在整个允许区间内为正。
    total = crossings = 0
    for m in range(6, 25):
        for b in range(m // 3 + 1, m + 1):
            for j in range(2 * m + b, 3 * m + 1):
                for g in range(m):
                    v_min = 2 * b + 2 * g
                    v_max = 2 * g + j - b - 2 * m
                    assert v_min > v_max
                    total += 1
                if j < 2 * m + 2 * b:
                    continue
                cost = j - 2 * m - 2 * b
                assert j + b - 3 * m - cost == 3 * b - m > 0
                assert j - 2 * m - 2 * cost >= 4 * b - m > 0
                crossings += 1
        # 当 b 恰为三分之一，第一种计数在最大图处可以取等号。
        if m % 3 == 0:
            b = m // 3
            assert 3 * m - 2 * m - 2 * b == 3 * m + b - 3 * m
    return total, crossings


def evaluate(poly, x, y):
    return sum(c * x**i * y**j for (i, j), c in poly.items())


def derivative(poly, axis):
    terms = {}
    for (i, j), coeff in poly.items():
        if axis == 0 and i:
            terms[i - 1, j] = coeff * i
        if axis == 1 and j:
            terms[i, j - 1] = coeff * j
    return terms


def check_derivatives():
    trials = directions = 0
    for deg, slope, m in product(range(2, 8), range(-3, 4), (4, 9, 15)):
        # P=(Y-sX)^d+2^(-120d)，在原点的低阶导数全部退化。
        poly = {(i, deg - i): comb(deg, i) * (-slope)**i for i in range(deg + 1)}
        poly[0, 0] = F(1, 2**(120 * deg))
        assert evaluate(poly, 0, 0) > 0
        for _ in range(deg - 1):
            poly = derivative(poly, 1)
        a = evaluate(derivative(poly, 0), 0, 0)
        b = evaluate(derivative(poly, 1), 0, 0)
        norm = max(abs(a), abs(b))
        assert norm > 0
        bad = []
        for k in range(-3 * m, 3 * m + 1):
            c = F(k, m)
            if abs(a + c * b) < F(norm, 20 * m):
                bad.append(c)
                continue
            # 把斜率和截距同时扰动，再对该一次式精确取根。
            d = F(1, 2**100)
            root = -b * d / (a + (c + d) * b)
            assert evaluate(poly, root, (c + d) * root + d) == 0
            assert abs(root) < F(1, 2**90)
            directions += 1
        assert bad == [slope]
        trials += 1
    return trials, directions


if __name__ == "__main__":
    print("网格分组次数、重色项数、互异位置颜色对数", check_geometry())
    print("插值图指数核对数、增长种子表费用核对数", check_exponents())
    print("偏导退化组数、改动直线后保留的方向数", check_derivatives())
