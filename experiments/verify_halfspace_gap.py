"""Exact polynomial certificates for three-dimensional halfspace nets (note 63).

A key (d,i) means the Bernstein basis element binom(d,i) x^i (1-x)^(d-i).
Expectation inequalities are proved in the note, not estimated from samples.
"""
from collections import defaultdict
from fractions import Fraction as Q
from math import comb, lcm


def add(*terms):
    out = defaultdict(Q)
    for w, poly in terms:
        for key, value in poly.items():
            out[key] += w*value
    return dict(out)


def constant(w):
    return {(0, 0): Q(w)}


def facet(m, r):
    """Expected oriented r-facets, conditioning on the mass of one side."""
    if not 0 <= r <= m-3:
        return {}
    a = Q(comb(m, 3))
    return add((1, {(m-3, r): a}), (1, {(m-3, m-3-r): a}))


def separation(t, s):
    m = t+s
    w = Q(1, 2*comb(m, s))
    return add((w, constant(4)), (w, facet(m, s-1)), (w, facet(m, s-2)))


def cap(m, r):
    return 2*(r+1)*(m-r-2)


def deficit(m, r):
    top = sum(cap(m, j) for j in range(r+1))
    return add((1, constant(top)), *((-1, facet(m, j)) for j in range(r+1)))


def depth(m, r):
    if not 0 <= 2*r <= m-4:
        raise ValueError("invalid depth")
    w = Q(1, cap(m, r))
    return add((w, facet(m, r)), (-1, constant(1)),
               *((2*w/((j+1)*(j+2)), deficit(m, j)) for j in range(r+1)))


def threshold(k):
    return Q(559, 100*(k+1))


def missed(k, s):
    return add((threshold(k)**(-s), separation(k, s)), (-1, constant(1)))


def hull_tail():
    q = threshold(11)
    return add((12, separation(11, 1)), (-12, constant(1)),
               *((q**(-8-i), separation(12+i, 8+i)) for i in range(8)))


def certificates():
    for k, s in [(5, 9), (6, 10), (7, 11), (8, 5), (9, 5)]:
        yield k, missed(k, s)
    yield 10, add((9, missed(10, 3)), (16, missed(10, 7)))
    yield 11, add((2725, missed(11, 6)), (100, hull_tail()),
                  (173, depth(38, 5)), (40, depth(55, 10)),
                  (Q(830, sum(cap(55, j) for j in range(22))), deficit(55, 21)))


def elevate(poly):
    """Represent every term in common degree, then clear denominators."""
    degree = max(d for d, i in poly)
    v = [Q(0)]*(degree+1)
    for (d, i), c in poly.items():
        for j in range(degree-d+1):
            v[i+j] += c*Q(comb(d, i)*comb(degree-d, j), comb(degree, i+j))
    den = lcm(*(z.denominator for z in v))
    return [int(z*den) for z in v], den


def split(v):
    """de Casteljau at 1/2. Both outputs have the same extra factor 2^d."""
    left, right = [], []
    while v:
        left.append(v[0] << (len(v)-1))
        right.append(v[-1] << (len(v)-1))
        v = [a+b for a, b in zip(v, v[1:])]
    return left, right[::-1]


def verify():
    for k, poly in certificates():
        coeff, den = elevate(poly)
        if coeff != coeff[::-1]:
            raise ValueError("expected a symmetric polynomial")
        # Test every coefficient on every subinterval of a dyadic partition.
        d = len(coeff)-1
        pieces = [coeff]
        for _ in range({8: 1, 9: 1, 10: 2, 11: 3}.get(k, 0)):
            pieces = [child for v in pieces for child in split(v)]
            den <<= d
        high = max(map(max, pieces))
        if high >= 0:
            raise ValueError(f"sign certificate failed for k={k}")
        print(f"K={k+1}, degree={d}, pieces={len(pieces)}, "
              f"maximum <= {-((-high*1000000) // den)}/1000000")


if __name__ == "__main__":
    verify()
