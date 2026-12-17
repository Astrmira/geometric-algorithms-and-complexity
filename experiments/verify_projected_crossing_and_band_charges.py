"""笔记 358–362 的平面交点、分解计费和截面缩放的有理数核验。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, permutations
from math import comb, factorial
from random import Random


def value(line, x):
    return line[0] * x + line[1]


def distance(first, second):
    return max(abs(first[1] - second[1]), abs(sum(first) - sum(second)))


def binary_bin(h):
    assert h > 0
    p, q = h.numerator, h.denominator
    estimate = p.bit_length() - q.bit_length()
    return estimate - int(h < Q(2) ** estimate)


def balanced_cut(ids, lengths):
    """在有并列边权时，每次只合并两个分支。"""
    parts = {i: frozenset([i]) for i in ids}
    children = {}
    edges = sorted((lengths[i, j], i, j) for i, j in combinations(sorted(ids), 2))
    for _, u, v in edges:
        first, second = parts[u], parts[v]
        if first == second:
            continue
        joined = first | second
        children[joined] = (first, second)
        for i in joined:
            parts[i] = joined
    cut = ids
    while 3 * len(cut) > 2 * len(ids):
        cut = max(children[cut], key=len)
    assert len(ids) <= 3 * len(cut) <= 2 * len(ids)
    lam = min(lengths[i, j] for i in cut for j in ids - cut)
    return cut, lam


def make_table(rng, iteration):
    """小高度的线互相穿插，大高度的行反复覆盖相同标号。"""
    count = 7 + iteration % 4
    exponents = [-12, -10, -9, -5, -4, 0, 1, 3, 9, 18]
    rows = []
    for j in range(count):
        if iteration % 5 == 0:
            height = Q(2) ** (j // 2)
            line = (Q(j % 3), Q(-(j % 3), 2))
        else:
            height = Q(2) ** exponents[j]
            line = (Q(rng.randrange(-4, 5), 2), Q(rng.randrange(-4, 5), 4))
        rows.append((height, line))
    points = [(Q(i, 8), Q(0)) for i in range(9)]
    for i, (h, line) in enumerate(rows):
        for j, (_, other) in enumerate(rows):
            if i >= j or line[0] == other[0]:
                continue
            x = (line[1] - other[1]) / (other[0] - line[0])
            if 0 <= x <= 1:
                points.append((x, value(line, x) + rng.choice((-1, 0, 1)) * h / 100))
        for _ in range(3):
            x = Q(rng.randrange(33), 32)
            points.append((x, value(line, x)))
    return rows, points


def check_table(rows, points, delta, totals):
    m = len(rows)
    h, lines = zip(*rows)
    eligible = [
        {u for u, (x, y) in enumerate(points) if abs(value(line, x) - y) <= height / 100}
        for height, line in rows
    ]
    reps = defaultdict(list)
    assigned = {}
    pair_masks = {}
    for i, j in combinations(range(m), 2):
        if lines[i][0] == lines[j][0]:
            pair_masks[i, j] = 0
            totals["平行或重合线对"] += 1
            continue
        xij = (lines[i][1] - lines[j][1]) / (lines[j][0] - lines[i][0])
        pair_masks[i, j] = sum(1 << u for u, (x, _) in enumerate(points) if abs(x - xij) <= delta)
    for i, row in enumerate(eligible):
        for u in row:
            for j in reps[u]:
                if abs(lines[i][0] - lines[j][0]) <= h[i] / delta:
                    assigned[i, u] = j
                    break
            else:
                for j in reps[u]:
                    assert pair_masks[j, i] & (1 << u)
                    totals["分离交点"] += 1
                reps[u].append(i)
                assigned[i, u] = i
            c = assigned[i, u]
            assert u in eligible[c] and c <= i
            assert distance(lines[i], lines[c]) <= 2 * h[i] / delta
    counts = Counter()
    for subset in range(1 << m):
        hit = 0
        for (i, j), mask in pair_masks.items():
            if subset & (1 << i) and subset & (1 << j):
                hit |= mask
        twice = sum(sum((subset >> j) & 1 for j in group) >= 2 for group in reps.values())
        assert twice <= hit.bit_count()
        counts[subset.bit_count()] += twice
        totals["直线子族"] += 1
    d = 2
    while d <= m:
        s = min(m, (4 * m + d - 1) // d)
        at_least = sum(len(group) >= d for group in reps.values())
        assert 2 * counts[s] >= at_least * comb(m, s)
        d *= 2

    f = Q(2) / delta
    centers = frozenset(assigned.values())
    lengths = {
        (i, j): max(h[i], h[j], distance(lines[i], lines[j]))
        for i in centers for j in centers if i != j
    }
    charged = set()
    groups = defaultdict(list)
    paths = Counter()
    visited = set()

    def visit(ids, active, path):
        for i in active:
            assert (i, len(path)) not in visited
            visited.add((i, len(path)))
            paths[i] += 1
        if len(ids) == 1:
            c = next(iter(ids))
            for i, labels in active.items():
                for u in labels:
                    assert assigned[i, u] == c
                    groups["叶", path, u, c].append((i, lines[c], h[c] / 100))
            return
        cut, lam = balanced_cut(ids, lengths)
        totals["二叉分割"] += 1
        center = lines[min(cut)]
        for c in cut:
            assert h[c] <= lam
            assert distance(lines[c], center) <= (len(ids) - 1) * lam
        first, second = {}, {}
        for i, labels in active.items():
            part = {u for u in labels if assigned[i, u] in cut}
            if not part:
                second[i] = labels
            elif part == labels:
                first[i] = labels
            else:
                assert lam <= 2 * h[i] * f
                second[i] = labels - part
                width = (len(ids) + 1) * lam
                for u in part:
                    c = assigned[i, u]
                    if h[i] < 16 * width:
                        key = ("小", path, u, c, binary_bin(h[i]))
                        groups[key].append((i, lines[i], h[i] / 100))
                    else:
                        groups["大", path, u, c].append((i, center, width))
        visit(cut, first, path + "0")
        visit(ids - cut, second, path + "1")

    visit(centers, dict(enumerate(eligible)), "")
    for key, entries in groups.items():
        u = key[2]
        x, y = points[u]
        for i, line, width in entries:
            assert (i, u) not in charged
            assert abs(value(line, x) - y) <= width
            charged.add((i, u))
            totals[key[0] + "类出现"] += 1
        for (j, _, _), (i, _, width) in combinations(sorted(entries), 2):
            assert j < i and u in eligible[j] and h[j] >= 16 * width
            totals[key[0] + "类配对"] += 1
    assert charged == set(assigned)
    for kind in ("小", "大", "叶"):
        sizes = [len(entries) for key, entries in groups.items() if key[0] == kind]
        assert (sum(sizes) - len(sizes)) ** 2 <= 2 * len(sizes) * sum(comb(z, 2) for z in sizes)
    assert all(3 ** (steps - 1) <= len(centers) * 2 ** (steps - 1) for steps in paths.values())
    totals["有序行表"] += 1


def check_grid():
    """穷举交点落在网格端点、内区间和网格外的符号判别。"""
    cases = 0
    for step in (Q(1, 5), Q(1, 8), Q(1, 11)):
        grid = [j * step for j in range(-1, step.denominator + 2)]
        for slope in range(-18, 19):
            if slope == 0:
                continue
            for intercept in range(-24, 25):
                x = -Q(intercept, slope)
                signs = [(slope * z + intercept) * slope for z in grid]
                cells = [j for j in range(len(grid) - 1) if signs[j] <= 0 <= signs[j + 1]]
                if grid[0] <= x <= grid[-1]:
                    assert cells
                    for j in cells:
                        assert grid[j] - step <= x - step and x + step <= grid[j + 1] + step
                else:
                    assert not cells
                cases += 1
    return cases


def det(rows):
    """按排列符号计算小行列式。"""
    size = len(rows)
    total = Q(0)
    for perm in permutations(range(size)):
        term = Q(1)
        for i in range(size):
            term *= rows[i][perm[i]]
            for j in range(i):
                if perm[j] > perm[i]:
                    term = -term
        total += term
    return total


def check_anchor(rng):
    """在正重心组合上比较分子体积公式与末位置的缩放系数。"""
    cases = 0
    for a in range(1, 5):
        for _ in range(180):
            pts = [[Q(rng.randrange(20), 19) for _ in range(a)] for _ in range(a + 1)]
            weights = [rng.randrange(1, 31) for _ in pts]
            center = [sum(w * p[j] for w, p in zip(weights, pts)) / sum(weights) for j in range(a)]
            def shift(p, v):
                return [u - x for u, x in zip(p, v)]
            numerator = abs(det([shift(p, center) for p in pts[:-1]]))
            denominator = abs(det([shift(p, pts[-1]) for p in pts[:-1]]))
            lam = Q(weights[-1], sum(weights))
            assert numerator == denominator * lam and lam >= numerator / factorial(a)
            cases += 1
    return cases


if __name__ == "__main__":
    generator = Random(359)
    counters = Counter()
    for trial in range(72):
        check_table(*make_table(generator, trial), Q(1, 2 ** (trial % 9 + 1)), counters)
    for category in ("小", "大", "叶"):
        assert counters[category + "类配对"] > 0
    for title in sorted(counters):
        print(title, counters[title])
    print("网格符号比较", check_grid())
    print("截面重心系数", check_anchor(generator))
    print("笔记 358–362 的有限精确核验通过")
