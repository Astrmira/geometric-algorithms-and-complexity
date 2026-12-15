"""Exact finite checks supporting seven-endpoint.md."""
from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import prod


def paths():
    systems, dormant = 0, 0
    # Include both separated integer chains and nonintegral second chains.
    pool = [Q(i, 2) for i in range(-16, 19) if i not in (0, 2)]
    for a, b, c in permutations(pool, 3):
        D = {Q(0), Q(1), a, b, c}
        for links in combinations([x for x in D if x and x+1 in D], 2):
            systems += 1
            seen = {Q(0), Q(1)}
            for _ in range(3):
                for x in links:
                    if x in seen or x+1 in seen:
                        seen.update((x, x+1))
            def outside(x):
                return int(x not in seen)
            def dependent(weight, value):
                vals = {outside(x) for x in [weight, weight-1] if x in D}
                return len(vals) == 2 or value in vals
            if dependent(a+a, 2*outside(a)):
                dormant += 1
                assert (sorted(seen), a) in [([0, 1, 2, 3], 2), ([-2, -1, 0, 1], -1)]
                assert not dependent(a+b, outside(a)+outside(b))
    return systems, dormant


def correction():
    count = 0
    for t, d, f, y, z, q in product(range(-2, 3), repeat=6):
        p = 101 * (1 if d >= 0 else -1)
        B = -p*f - d*t*f*f
        square = p*p - 4*d*t*B
        assert square == (p + 2*d*t*f)**2
        assert Q(-2*B, 2*p + 2*d*t*f) == f
        F = B + p*y + q*z + d*t*(y*y + z*z)
        assert (p + d*t*(y + f)) * (y-f) == F - q*z - d*t*z*z
        assert B+p*y+q*z+d*t*f*f == F - d*t*(z*z+(y+f)*(y-f))
        count += 1
    return count


def comparison():
    count = 0
    for ts in combinations((0, 1, 2, 3, 4, 6, 19, 100, 10000), 5):
        h = min(b-a for a, b in zip(ts, ts[1:]))
        for sign, start in product((-1, 1), repeat=2):
            windows = []
            for win in (ts[:-1], ts[1:]):
                w = [Q(1, prod(t-u for u in win if u != t)) for t in win]
                assert sum(c*t**3 for t, c in zip(win, w)) == 1
                assert sum(abs(c) for c in w) * h**3 <= 4
                windows.append(all(sign * c * start * (-1)**ts.index(t) < 0
                                   for c, t in zip(w, win)))
            assert sum(windows) == 1
            count += 1
    return count


def orders():
    count = 0
    # Explicit powers of 2: w <= s^2, uv << h w, transverse branch split.
    for e in (12, 18, 24, 30):
        h = Q(1, 2**e)
        for i in range(1, e):
            s = h * 2**i
            for j in range(1, e):
                u = h / 2**j
                for k in range(1, e+1):
                    v = u / 2**k
                    if u*v >= h*s*s or s*u*u <= h**3 or s**3/u >= s*u*u/h**2:
                        continue
                    lo, hi = s**3/u, s*u*u/h**2
                    assert hi*v < s**3
                    assert s*v*v < h*h*lo and u*u*v < h*h*s*s
                    assert s*u/lo == (u/s)**2
                    count += 1
    assert count > 0
    return count


if __name__ == '__main__':
    print("two-edge path systems / redundant 22:", *paths())
    print("implicit correction identities:", correction())
    print("opposed four-node windows:", comparison())
    print("dyadic scale order checks:", orders())
