"""Exact integer-grid regressions for four-tubes.md; standard library only."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product


@lru_cache(None)
def s(x, y):
    return sum((a - b)**2 for a, b in zip(x, y))


@lru_cache(None)
def h(x, y, z):
    """Squared distance from x to the whole line yz."""
    u, v, w = s(x, y), s(x, z), s(y, z)
    return F(4*u*w - (u+w-v)**2, 4*w)


def core(x):
    a, b = max(combinations(x, 2), key=lambda pair: s(*pair))
    c = max((p for p in x if p not in (a, b)), key=lambda p: h(p, a, b))
    return a, b, c


def run(grid):
    triples, fours, fives = 0, 0, 0
    for x in combinations(grid, 4):
        a, b, c = core(x)
        d, = [p for p in x if p not in (a, b, c)]
        z = h(c, a, b)
        if z > 0:
            assert 9*max(h(d, y, t) for y, t in combinations((a, b, c), 2)) >= z
            triples += 1
    for x in combinations(grid, 5):
        a, b, c = core(x)
        for d in (p for p in x if p not in (a, b, c)):
            old = a, b, c, d
            z = min(h(c, a, b), h(d, a, b), h(d, a, c), h(d, b, c))
            if not z:
                continue
            fours += 1
            for t in old:
                for u, v in combinations((p for p in old if p != t), 2):
                    assert 9*h(t, u, v) >= z
            e, = [p for p in x if p not in old]
            far = {p: max((a, b), key=lambda q: s(p, q)) for p in old}
            w2 = min(z, h(e, a, b), h(e, c, d), h(e, c, far[c]), h(e, d, far[d]))
            if not w2:
                continue
            fives += 1
            assert h(e, a, b)*h(e, c, d) >= w2*w2
            for t in old:
                v = far[t]
                y, z1 = [p for p in old if p not in (t, v)]
                assert 4*h(t, e, v) >= w2
                assert 36*h(t, e, v)*h(t, y, z1) >= w2*w2
    assert min(triples, fours, fives) > 0
    print("dimension", len(grid[0]), "triangle cases", triples,
          "robust cores", fours, "five-point products", 5*fives)


if __name__ == "__main__":
    run(list(product((0, 1, 9, 16), (0, 2, 5, 11))))
    run(list(product((0, 1, 8), (0, 2, 5), (0, 1))))
    run(list(product((0, 8), (0, 3), (0, 2), (0, 1))))
