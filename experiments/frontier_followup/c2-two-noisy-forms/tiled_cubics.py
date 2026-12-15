"""Exact regressions for tiled-cubics.md; no external dependencies."""
from fractions import Fraction as Q
from itertools import combinations, product
from math import prod


def runs(xs):
    return sum(x != y for x, y in zip([None] + xs, xs))


def max_alternation(blocks, a, b):
    ab = {a: 0, b: 0}
    for block in blocks:
        ab = {i: max(ab[i], ab[j] + 1) if i in block else ab[i]
              for i, j in ((a, b), (b, a))}
    return max(ab.values())


def recency():
    blocks = [tuple(i for i in range(3) if (1 << i) & mask)
              for mask in range(1, 8)]
    count = 0
    for seq in product(blocks, repeat=5):
        prev, word = {}, []
        for block in seq:
            for i in sorted(block, key=lambda i: prev.get(i, -1), reverse=True):
                if i in prev:
                    word.append(i)
                prev[i] = prev.get('time', 0)
                prev['time'] = prev[i] + 1
        assert sum(len(t) - 1 for t in seq) <= runs(word) + 3
        for i, j in combinations(range(3), 2):
            assert runs([x for x in word if x in (i, j)]) <= max_alternation(seq, i, j)
            count += 1
    return count


def winners():
    count = 0
    for d in range(3, 6):
        vs = set(range(d))
        edges = [set(e) for e in combinations(vs, 2)]
        for flags in product((False, True), repeat=len(edges)):
            graph = [e for e, flag in zip(edges, flags) if flag]
            if set().union(*graph) != vs:
                continue
            total = 0
            for mask in range(1 << d):
                keep = {i for i in vs if (1 << i) & mask}
                win = set().union(*(e & keep for e in graph if len(e & keep) == 1))
                total += max(0, len(win) - 1)
            assert Q(total, 1 << d) >= Q(d, 112)
            count += 1
    return count


def weights():
    count = 0
    for ts in combinations([0, 1, 2, 3, 4, 6, 12, 60, 101, 10**6], 5):
        h = min(y - x for x, y in zip(ts, ts[1:]))
        w = {t: Q(1, prod(abs(t - u) for u in ts if u != t)) for t in ts}
        W, r = sum(w.values()), max(ts, key=w.get)
        assert w[r] <= W / 2 and W * max(abs(t - r) for t in ts) * h**3 <= 5
        for j in range(4):
            assert sum((-1)**i * w[t] * t**j for i, t in enumerate(ts)) == 0
        for root in ts:
            assert sum(w[t] * abs(t - root) for t in ts) >= h * W / 4
        for k in range(4):
            # Lagrange top two coefficients using all nodes but r.
            lead = {t: Q(t**k, prod(t - u for u in ts if u not in (r, t)))
                    for t in ts if t != r}
            assert sum(lead.values()) == int(k == 3)
            assert sum(-c * (sum(ts) - r - t) for t, c in lead.items()) == int(k == 2)
        count += 1
    return count


def guards():
    count = 0
    for a, b, c, d in product(range(-4, 5), repeat=4):
        # R_i(t) positive at the j marks 1,3; R_j(t) negative on -1..5.
        ri, rj = lambda t: a + b*t, lambda t: c + d*t
        if min(ri(1), ri(3)) <= 0 or max(rj(-1), rj(5)) >= 0:
            continue
        for x, g in [(0, -1), (4, 5)]:
            if ri(x) > 0:
                assert ri(x) - rj(x) > 0
            else:
                assert ri(g) < 0 and -ri(g) - rj(g) > 0
        assert -ri(1) + rj(1) < 0 < ri(2) - rj(2) and -ri(3) + rj(3) < 0
        count += 1
    return count


if __name__ == '__main__':
    print('three-letter five-block recency pair checks:', recency())
    print('tile graphs without isolated endpoints:', winners())
    print('five-node divided-difference and weighted slope tests:', weights())
    print('affine determinant guard cases:', guards())
