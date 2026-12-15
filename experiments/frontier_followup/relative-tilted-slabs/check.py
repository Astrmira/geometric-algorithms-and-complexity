"""Exact finite sanity checks for the tilted-slab construction."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import comb
from random import Random


def solve_square(a):
    b = [list(map(F, row)) for row in a]
    for col in range(len(b)):
        j = next((j for j in range(col, len(b)) if b[j][col]), None)
        if j is None:
            return None
        b[j], b[col] = b[col], b[j]
        v = b[col][col]
        b[col] = [x / v for x in b[col]]
        for i in range(len(b)):
            if i != col:
                b[i] = [x - b[i][col] * y for x, y in zip(b[i], b[col])]
    return tuple(r[-1] for r in b)


def chambers(a):
    # Affine functions in t, s_1, ..., s_{a-1}, z; boundary = signed P.
    P = F(1, 5)
    c = F(1, 2**(a + 2))
    rnd = Random(747 + a)
    m = 9 if a == 2 else 6

    def unit():
        return F(rnd.randrange(1, 99991), 99991)

    labels = []
    for _ in range(m):
        slopes = [unit() for _ in range(a)]
        y = (F(1, 2) + sum(slopes[:-1]) / 2 + slopes[-1] * c * P / 2
             + rnd.choice((-1, 1)) * P + (2 * unit() - 1) * c * P / 10000)
        labels.append([F(1)] + slopes + [y])
    equations = {(i, s): row[:-1] + [row[-1] + s * P]
                 for i, row in enumerate(labels) for s in (-1, 1)}
    for j in range(a):
        for end in (0, 1):
            equations[m + j, end] = [F(i == j) for i in range(a + 1)] + [F(end)]
    counts = [Counter() for _ in range(m + 1)]
    depths = Counter()
    seen = set()
    for defining in combinations(equations, a + 1):
        if len({q[0] for q in defining}) != a + 1:
            continue
        x = solve_square([equations[t] for t in defining])
        if not x or not (0 < x[-1] < c * P) or not all(0 <= v <= 1 for v in x[:-1]):
            continue
        assert x not in seen, "non-simple"
        seen.add(x)
        depth = sum(abs(sum(u * v for u, v in zip(row, x)) - row[-1]) < P
                    for row in labels)
        depths[depth] += 1
        active = dict(equations)
        left = set(defining)
        pivots = []
        for i in range(a):
            pivot = max(left, key=lambda t: (abs(active[t][i]), t))
            pivots.append(pivot)
            row = active[pivot]
            assert row[i]
            active = {t: [u - r[i] * v / row[i] for u, v in zip(r, row)]
                      for t, r in active.items()
                      if abs(r[i]) <= abs(row[i]) and t[0] != pivot[0]}
            left.remove(pivot)
            assert left <= active.keys()
            assert all(abs(r[-2]) <= 2 ** (i + 1) for r in active.values())
        assert len(left) == 1
        last = left.pop()
        assert active[last][-2] * x[-1] == active[last][-1]
        if last[0] < m:
            for k in range(depth, m + 1):
                counts[k][tuple(pivots)] += 1
    assert depths and any(counts)
    for k, groups in enumerate(counts):
        assert max(groups.values(), default=0) <= 2 * (k + 1)
    print(f"a={a}: interior-in-z vertices={len(seen)}, depth histogram="
          f"{sorted(depths.items())}, max endpoints/list by k="
          f"{[max(g.values(), default=0) for g in counts]}")


def lobes(D):
    order = D + 2
    coeff = [(-1)**j * comb(order, j) for j in range(order + 1)]
    g = [sum(coeff[i + 1:]) for i in range(order)]
    for k in range(order - 1):
        assert sum(v * ((i + 1)**(k + 1) - i**(k + 1))
                   for i, v in enumerate(g)) == 0
    assert sum(g[i] * ((i + 1)**order - i**order) for i in range(order))
    width = 2**(D + 5)
    values = {}
    for i in range(-width - order, width + 2 * order):
        v = F(2 * i + 1, 2)
        real = sum(c for j, c in enumerate(coeff) if abs(v - j) <= width)
        pair = sum(c * ((v - width <= j) - (v + width <= j))
                   for j, c in enumerate(coeff))
        assert real == pair
        if real:
            values[i] = real
    energy = sum(x * x for x in g)
    assert sum(x * x for x in values.values()) == 2 * energy
    corr = Counter()
    for i, j in product(values, repeat=2):
        corr[i - j] += values[i] * values[j]
    assert corr[2 * width] == corr[-2 * width] == -energy
    assert len(corr) <= 3 * (2 * order - 1)
    print(f"D={D}: vanishing moments={order-1}, energy={2 * energy}, "
          f"correlation at either side lobe={-energy}")


for a in (2, 3):
    chambers(a)
for D in range(3, 10):
    lobes(D)
