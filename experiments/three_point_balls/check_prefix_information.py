"""Finite checks for the two different prefix directions in 122 and 123."""
from fractions import Fraction
from itertools import combinations_with_replacement, product
from random import Random


def check(words, sample, rng):
    d, n = len(words[0]), len(sample)
    intervals = tuple(combinations_with_replacement(range(d), 2))
    ax = {(x, i): frozenset(j for j, (u, _) in enumerate(sample) if u[i+1:] == x[i+1:])
          for i in range(d) for x in words}
    by = {(y, i): frozenset(j for j, (_, v) in enumerate(sample) if v[:i] == y[:i])
          for i in range(d) for y in words}
    coarse = {(p, i, j): ax[x, j] & by[y, i] for p, (x, y) in enumerate(sample)
              for i, j in product(range(d), repeat=2)}

    # Exponentiate the possible deficit in the four-corner inequality.
    # Its average must be <= 1 even when conditioned on the outer cell.
    exact = 0
    for (l, i), (j, r) in product(intervals, repeat=2):
        expectation = {}
        for p in range(n):
            cell = coarse[p, l, r]
            ratio = Fraction(len(coarse[p, l, j])*len(coarse[p, i, r]),
                             len(coarse[p, i, j])*len(cell))
            expectation[cell] = expectation.get(cell, 0)+ratio
        for cell, total in expectation.items():
            assert total <= len(cell)
            exact += 1

    gate, short, pairs = {}, {}, 0
    for a, t in product(words, repeat=2):
        steps = []
        for i in range(d):
            accepted = set()
            for p, (x, y) in enumerate(sample):
                if x[i+1:] == a[i+1:] and y[:i] == t[:i]:
                    key = i, a[i:], t[:i+1], x[i], y[i]
                    if key not in gate:
                        gate[key] = rng.randrange(2)
                    if gate[key]:
                        accepted.add(p)
            steps.append(accepted)
        for i, j in intervals:
            group = ax[a, j] & by[t, i]
            for p, q in product(steps[i], steps[j]):
                assert coarse[p, i, j] == coarse[q, i, j] == group
                pairs += 1
            # Endpoint digits a[i], t[j] are not known from the inner code.
            mid = frozenset().union(*steps[i+1:j])
            assert mid <= group
            key = i, j, a[i+1:], t[:j]
            assert short.setdefault(key, mid) == mid
    return exact, pairs, len(words)**2 * len(intervals)


if __name__ == "__main__":
    rng = Random(123)
    words = list(product(range(2), range(3), range(2), range(2)))
    stats = []
    for k in (1, 4, 12, 24):
        data = [(rng.choice(words[:k]), rng.choice(words[-k:])) for _ in range(30)]
        stats.append(check(words, data+data[:6], rng))
    a, b, c = map(sum, zip(*stats))
    print(f"{a} conditional means, {b} pairs of hits, {c} word windows")
