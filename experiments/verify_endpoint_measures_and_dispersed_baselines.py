"""用有理数核对两端点计数、活动档缩放、三角形参数和秩分块。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random

from verify_projected_crossing_and_band_charges import binary_bin, value


def mass(measure, lo, hi):
    return sum(w for x, w in measure.items() if lo <= x <= hi)


def active(measure, x, j, c=64):
    """固定阈值为八分之一。"""
    r = Q(2) ** j
    return 8 * mass(measure, x - r / c, x + r / c) < 7 * mass(measure, x - c * r, x + c * r)


def measures(intervals, weights):
    both = [Counter(), Counter()]
    for pair, beta in zip(intervals, weights):
        for b in (0, 1):
            both[b][pair[b]] += beta[b]
    return both


def expanded(group):
    p, q = min(x[0] for x in group), max(x[1] for x in group)
    d = q - p
    return p - 128 * d, q + 128 * d


def check_subfamily(group, both, cnt):
    p, q = group[0][0], group[-1][1]
    d = q - p
    j = -binary_bin(1 / d)
    flags = {it: [active(both[b], it[b], j) for b in (0, 1)] for it in group}
    for it in group:
        assert sum(flags[it]) <= 1
        if 4 * (it[1] - it[0]) >= d:
            assert not any(flags[it])
            cnt["长区间"] += 1
    blocks = {}
    for l, r in group:
        if 8192 * (r - l) < d:
            key = min(8191, (8192 * (l - p)) // d)
            blocks.setdefault(key, []).append((l, r))
    amounts = [mass(m, *expanded(group)) for m in both]
    for child in blocks.values():
        lo, hi = expanded(child)
        small = [mass(m, lo, hi) for m in both]
        assert 8 * small[0] * small[1] <= amounts[0] * amounts[1]
        assert all(1 <= z <= w for z, w in zip(small, amounts))
        for it in child:
            candidates = [(b, other[b]) for other in group for b in (0, 1)
                          if not flags[other][b] and 5 * abs(it[b] - other[b]) >= d]
            assert candidates
            for b, z in candidates:
                r = Q(2) ** j
                assert z - 64 * r <= lo and hi <= z + 64 * r
                assert hi < z - r / 64 or lo > z + r / 64
                assert 8 * small[b] <= amounts[b]
                cnt["非活跃远端见证"] += 1
        cnt["质量收缩"] += 1
    cnt["不交子族"] += 1


def check_measures(cnt):
    intervals, weights = [], []
    for digits in product((0, 1), repeat=3):
        start = sum(Q(2) ** (-20 * j) * z for j, z in enumerate(digits))
        intervals.append((start, start + (digits[1] + digits[2]) * Q(2) ** -62))
        weights.append((64 ** digits.count(0), 64 ** digits.count(1)))
    for mode in range(3):
        family, w = intervals.copy(), weights.copy()
        if mode:
            family.append((Q(2**12), Q(2**25)))
            w.append((64**5, 64**5))
        if mode == 2:
            family = [(-r, -l) for l, r in reversed(family)]
            w = [(b, a) for a, b in reversed(w)]
        both = measures(family, w)
        for k in range(2, len(family) + 1):
            for group in combinations(family, k):
                check_subfamily(group, both, cnt)


def path(ordered, x):
    result = []
    while ordered:
        m = len(ordered) // 2
        key = ordered[m]
        result.append(key)
        if x == key:
            break
        ordered = ordered[:m] if x < key else ordered[m + 1:]
    return result


def middle(keys, lo, hi):
    assert lo <= hi
    overlap = set(path(keys, lo)) & set(path(keys, hi))
    return next(q for q in overlap if lo <= q <= hi)


def check_scaling(rng, cnt):
    values = [Q(-9, 2), Q(0), Q(1, 2**17), Q(3, 128), Q(1), Q(2), Q(2**20)]
    lines = [(rng.choice(values), rng.choice(values)) for _ in range(19)]
    slopes = sorted(set(a for a, _ in lines))
    intercepts = sorted(set(b for _, b in lines))
    original = Counter(b for _, b in lines)
    for x in (Q(1, 2**13), Q(7, 31), Q(1), Q(7, 4), Q(2**9)):
        y = Q(25, 13)
        transformed = Counter((y - b) / x for _, b in lines)
        for b in original:
            for j in range(-41, 42):
                if active(transformed, (y - b) / x, j):
                    assert active(original, b, j + binary_bin(x), 128)
                    cnt["活跃档还原"] += 1
        intervals = sorted(((a, (y - b) / x, b) for a, b in lines if value((a, b), x) <= y),
                           key=lambda z: z[1])
        chosen = []
        for a, r, b in intervals:
            if not chosen or a > chosen[-1]:
                chosen.append(r)
            u = chosen[-1]
            v = y - x * u
            assert a <= u <= r and b <= v
            a0 = middle(slopes, a, u)
            b0 = middle(intercepts, b, v)
            assert value((a, b), x) <= value((a0, b0), x) <= y
            cnt["路径键配对"] += 1
            for other in slopes:
                q = middle(slopes, *sorted((a, other)))
                h = max(y - value((a, b), x), x * abs(a - other))
                assert abs(y - q * x - b) <= 2 * h
                cnt["局部斜率"] += 1


def check_baselines(cnt):
    triangle = [(Q(-3), Q(-1)), (Q(3), Q(-2)), (Q(2), Q(1))]
    for a in range(7):
        for b in range(7 - a):
            w = (Q(a, 6), Q(b, 6), Q(6 - a - b, 6))
            g = tuple(sum(z * p[j] for p, z in zip(triangle, w)) for j in (0, 1))
            for x in (Q(1, 1024), Q(1, 4), Q(1), Q(7, 4), Q(2), Q(17)):
                levels = [value(line, x) for line in triangle]
                for y in set(levels + [Q(i, 2) for i in range(-10, 12)] + [max(levels) + 1]):
                    if y <= value(g, x) or min(levels) < y < max(levels):
                        continue
                    assert max(levels) <= y
                    high = next(i for i in range(3) if levels[i] >= value(g, x))
                    line = triangle[high]
                    assert value(g, x) <= value(line, x) <= y
                    assert (y - value(line, x)) / x == y / x - value(line[::-1], 1 / x)
                    assert -binary_bin(1 / x) in (binary_bin(x), binary_bin(x) + 1)
                    cnt["基线与倒数变换"] += 1
                    if 0 in w:
                        cnt["参数在边上"] += 1


def check_rank_blocks(cnt):
    xs = sorted([Q(0), Q(-1), Q(-1), Q(2), Q(2)] +
                [sign * Q(2) ** i for i in (-18, -4, -3, -2, 0, 3, 14) for sign in (-1, 1)])
    for sign in (-1, 1):
        ordered = sorted(sign * x for x in xs)
        for c in set(ordered + [(a + b) / 2 for a, b in zip(ordered, ordered[1:])]):
            for i in range(len(ordered)):
                if ordered[i] <= c:
                    continue
                z = (c + ordered[i]) / 2
                for s in (z, ordered[i]):
                    original = {}
                    for x in ordered[i:]:
                        if x == s:
                            continue
                        original.setdefault(binary_bin(x - s), set()).add(binary_bin(x - c))
                    for bins in original.values():
                        assert max(bins) - min(bins) <= 1
                        cnt["移动原点"] += 1
    for n in range(1, 201):
        for k in range(1, n + 1):
            for d in (3, 7, 17, 64):
                ceiling = lambda a, b: (a + b - 1) // b
                assert ceiling(ceiling(k, 3), d) == ceiling(k, 3 * d)
                cnt["门槛取整"] += 1


if __name__ == "__main__":
    stats = Counter()
    check_measures(stats)
    check_scaling(Random(365), stats)
    check_baselines(stats)
    check_rank_blocks(stats)
    for name, total in sorted(stats.items()):
        assert total > 0
        print(name, total)
    print("端点计数与分散子集的有限有理数核验通过")
