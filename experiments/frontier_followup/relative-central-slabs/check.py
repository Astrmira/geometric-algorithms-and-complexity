"""Finite independent checks for the central slab argument. Standard library."""
from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product
from math import comb, factorial
from random import Random


def solve(rows):
    """Square system with RHS appended."""
    a = [list(map(F, row)) for row in rows]
    for j in range(len(a)):
        p = next(i for i in range(j, len(a)) if a[i][j])
        a[p], a[j] = a[j], a[p]
        a[j] = [t / a[j][j] for t in a[j]]
        for i, row in enumerate(a):
            if i != j:
                a[i] = [x - row[j] * y for x, y in zip(row, a[j])]
    return tuple(row[-1] for row in a)


def arrangement(d, m):
    rng = Random(2500 + d)
    x = [tuple(rng.randrange(-18000, 18001) for _ in range(d)) for _ in range(m)]
    hist = Counter()
    cells = set()
    traces = set()
    vertices = []
    for S in combinations(range(m), d):
        for signs in product((-1, 1), repeat=d):
            v = solve([x[i] + (s,) for i, s in zip(S, signs)])
            vals = [sum(u * w for u, w in zip(y, v)) for y in x]
            assert all(vals[i] == s for i, s in zip(S, signs))
            assert tuple(i for i, z in enumerate(vals) if abs(z) == 1) == S
            below = sum(1 << i for i, z in enumerate(vals) if abs(z) < 1)
            tight = sum(1 << i for i in S)
            hist[below.bit_count()] += 1
            vertices.append((tight, below))
            # Scaling from a vertex of any retained zero-depth cell.
            assert all(2 * abs(z) > 1 for z in vals if abs(z) >= 1)
            for incident in product((0, 1), repeat=d):
                mask = below + sum(1 << i for i, a in zip(S, incident) if a)
                traces.add(mask)
                cells.add(tuple(0 if mask >> i & 1 else (1 if z > 0 else -1)
                                for i, z in enumerate(vals)))
    assert sum(hist.values()) == (1 << d) * comb(m, d)
    # Count chambers by independent generic parallel-pair arrangement formula.
    assert len(cells) == sum((1 << k) * comb(m, k) for k in range(d + 1))
    # Enumerate all label samples and verify survival identity for each size.
    counts = Counter()
    for sample in range(1 << m):
        counts[sample.bit_count()] += sum(
            sample & tight == tight and sample & below == 0
            for tight, below in vertices)
    for r in range(d, m + 1):
        assert counts[r] == sum(n * comb(m - d - depth, r - d)
                                for depth, n in hist.items())
    print(f"D={d} m={m}: depths={sorted(hist.items())}; "
          f"chambers={len(cells)} traces={len(traces)}; "
          f"sample-size survivor identities={m-d+1}")


# Integrate against eta=1+Beta(n+1,n+1) by a finite polynomial sum.
@lru_cache(None)
def hinge(a, b, n):
    """Exact E positive part of a + b * eta."""
    A = a + b
    l, r = F(0), F(1)
    if b > 0:
        l = max(l, -A / b)
    elif b < 0:
        r = min(r, -A / b)
    elif A <= 0:
        return F(0)
    if r <= l:
        return F(0)
    c = F(factorial(2*n+1), factorial(n)**2)
    def integ(i):
        return (r**(i+1) - l**(i+1)) / (i+1)
    return c * sum((-1)**i * comb(n, i)
                   * (A*integ(n+i) + b*integ(n+i+1)) for i in range(n+1))


def mixed(order, h, H, z, Z, offset):
    # Integrate true interval overlap in y, before normalization.
    n = 2*order + 1
    coeff = [(-1)**i * comb(order, i) for i in range(order+1)]
    assert all(sum(t**k * c for t, c in enumerate(coeff)) == 0
               for k in range(order))
    tot = F(0)
    for i, ci in enumerate(coeff):
        for j, cj in enumerate(coeff):
            A = i*h - j*H - offset
            area = (hinge(A, z+Z, n) - hinge(A, Z-z, n)
                    - hinge(A, z-Z, n) + hinge(A, -z-Z, n))
            assert 0 <= area <= 3 * min(z, Z)
            tot += ci * cj * area
    return tot


def integrals():
    order = 5
    z, Z = F(1), F(1, 4)
    energy = 2*comb(2*order-2, order-1)
    prev = F(1)
    for r in (5, 6, 7, 8):
        h, H = F(1, 2**r), F(1, 2**(r+2))
        assert mixed(order, h, h, z, z, 0) == h*energy
        assert mixed(order, H, H, Z, Z, 0) == H*energy
        q = mixed(order, h, H, z, Z, F(3, 2)*(z-Z))
        corr = q*q/(h*H*energy**2)
        assert 0 < corr < prev
        assert mixed(order, h, H, z, Z, 0) == 0
        print(f"two-width overlap, h={h}, h'={H}: squared correlation "
              f"(rounded)={float(corr):.6e}, diagonal energies exact")
        prev = corr


def budgets(d):
    # Many equal prices, arbitrarily far below polynomial precision.
    a = d-1
    scale_count = 2**(d+1)
    price = 2**(d*(3*scale_count**2+1))
    target = 2*price
    mass = F(0)
    for j in range(1, scale_count+1):
        p = F(1, 2**(j*d))
        # Work with delta^2 directly. M=2B.
        q = 2**(3*scale_count**2 + 1 - j*a)
        v = F(q, 2)
        delta2 = p**(a-1) / q**(d+1)
        assert q**d == price*p**a and delta2 < p**(2*scale_count)
        assert v == 1/(target*p*delta2)
        assert p**(-a)*v**d*target**d == price**(d+1)
        mass += p**(-a)*v**d
    assert mass == target
    print(f"D={d}: {scale_count} fine entries with delta < p^{scale_count}, "
          "sum of dimension budgets exact")


for dim, labels in ((3, 9), (4, 8), (6, 8)):
    arrangement(dim, labels)
integrals()
for dim in (3, 4, 6):
    budgets(dim)
