"""用整数幂复核熵比较，并穷举共同平移的下界构造和小型外接列。"""

from collections import Counter
from fractions import Fraction
from itertools import combinations, combinations_with_replacement, product
from math import prod


def entropy_power(seq):
    """返回二的熵次幂再取样本数次方，用有理数精确表示。"""
    counts = Counter(seq)
    count = sum(counts.values())
    return Fraction(count**count, prod(k**k for k in counts.values()))


def check_dilation(totals):
    for size in range(2, 7):
        for xs in combinations_with_replacement(range(5), size):
            pairs = list(product(xs, repeat=2))
            base = entropy_power([a for a, _ in pairs])
            add = entropy_power([a + b for a, b in pairs])
            diff = entropy_power([a - b for a, b in pairs])
            dilate = entropy_power([2 * a - b for a, b in pairs])
            assert base * diff <= add**2
            assert dilate * base**3 <= add**4
            totals["二倍差熵"] += 1
            for ys in (xs, (0,) * size, tuple(a // 2 for a in xs)):
                cross = list(product(xs, ys))
                mix = entropy_power([a + b for a, b in cross])
                stretched = entropy_power([2 * a + b for a, b in cross])
                assert base * stretched <= dilate * mix
                if mix <= add:
                    assert stretched * base**4 <= add**5
                    totals["独立增量熵"] += 1


def check_translation_tables(totals):
    for s in (2, 4):
        for n in (200, 503, 1093, 3200, 8501):
            for delta in (Fraction(1, 5), Fraction(1, 2), Fraction(2, 3)):
                lam = (1 - delta) / 8
                m = 1
                while (m + 1)**s <= lam * n:
                    m += 1
                width, groups = m**s, int(lam * n / (s * m))
                assert groups > 0
                minimum = -((-delta.numerator * n) // delta.denominator)
                limit = minimum + 2 * width
                common = set(range(limit))
                found = set()
                for r in range(1, groups + 1):
                    center = 10 * r * n
                    for digits in product(range(m), repeat=s):
                        xs = [center + (-1 if i == 0 and s == 4 else 1) * a * m**i
                              for i, a in enumerate(digits)]
                        common.update(xs)
                        assert min(xs) - center + width >= 0
                        assert max(xs) - center + width + minimum - 1 < limit
                        value = sum(xs) if s == 2 else sum(xs[1:]) - xs[0]
                        assert value not in found
                        found.add(value)
                assert len(common) <= n and len(found) == groups * width
                totals[f"{s} 位置不同值"] += len(found)


def check_entropy_accounting(totals):
    """共同位移个数随代表变化，通过统一重复次数实现条件均匀。"""
    for positions in combinations(range(7), 4):
        possible = {x: {y - x for y in positions} for x in positions}
        reps = {}
        for row in product(positions, repeat=4):
            steps = set.intersection(*(possible[x] for x in row))
            if len(steps) >= 2:
                reps.setdefault(sum(row[1:]) - row[0], (row, steps))
        table = [(row, t, f) for f, (row, steps) in reps.items()
                 for t in steps for _ in range(12 // len(steps))]
        size = len(table)
        ent = lambda fn: entropy_power([fn(x, t, f) for x, t, f in table])
        both = ent(lambda x, t, f: (x, t))
        assert both == ent(lambda x, t, f: (f + 2 * t, t))
        assert both >= (2 * len(reps))**size
        shift = ent(lambda x, t, f: t)
        costs = [ent(lambda x, t, f: (x[i], x[i] + t)) for i in range(4)]
        assert both * shift**3 <= prod(costs)
        assert both <= shift * ent(lambda x, t, f: f + 2 * t)
        totals["有条件熵表"] += 1
        totals["平移样本"] += size


def check_empty_traces(totals):
    for xs in ((0, 1, 4, 5, 40, 41, 44, 45), tuple(range(-5, 5))):
        for row in combinations(xs, len(xs) // 2):
            for x in xs:
                if x in row:
                    continue
                # 用抛物线上被省略点的切线，将其与全部所选点严格分开。
                assert all(y**2 - x**2 - 2 * x * (y - x) > 0 for y in row)
                totals["空多边形分离"] += 1


if __name__ == "__main__":
    counts = Counter()
    for verify in (check_dilation, check_translation_tables, check_entropy_accounting, check_empty_traces):
        verify(counts)
    print("平移与熵的整数复算通过")
    for label, number in counts.items():
        print(f"{label}共 {number:,} 项")
