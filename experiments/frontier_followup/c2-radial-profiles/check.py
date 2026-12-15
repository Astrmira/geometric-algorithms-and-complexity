"""Exact controls for the hidden transverse scale obstruction. Stdlib only."""
from fractions import Fraction as F
from itertools import product
from random import Random

T = 4096


def dyadic(x):
    assert x > 0
    y = F(2) ** (x.numerator.bit_length() - x.denominator.bit_length())
    if y > x:
        y /= 2
    assert y <= x < 2*y
    return y


def hidden_comb():
    # A narrow planar comb, radius and y rational; use a deliberately
    # ill-conditioned dictionary entry and a translated, private apex.
    z = (F(-17, 13), F(11, 9), F(2, 5))
    offset = F(10**850, 37)
    scale = F(1, 10**920)
    m = 6
    ts = [F(2)**(-40*i) for i in range(4*m, 0, -1)]
    cuts = [ts[i-1] * 2**20 for i in (m, 2*m, 3*m)]
    u, v, w = cuts
    r, s, Q = u*u, 2*scale*u*u*v, u*u*v*w
    rows = []
    for i, t in enumerate(ts):
        p = (z[0]+t*t*(1-t*t), z[1]+2*t**3, z[2])
        rho = t*t*(1+t*t)
        assert sum((x-c)**2 for x, c in zip(p, z)) == rho*rho
        Y = offset + scale*p[1]
        b = offset + scale*z[1]
        y = abs(Y-b)
        assert y == 2*scale*t**3
        # 1 <= |p_y-z_y|/rho^(3/2) <= 2.
        assert rho**3 <= (p[1]-z[1])**2 <= 4*rho**3
        # All directions already extremely close to axis 1.
        assert abs(p[1]-z[1])*2**38 < p[0]-z[0]
        arm = (0, 1, 3, 2)[i//m]
        rows.append((p, rho, Y, y, arm))
    smax = min(y/(T*max(1, rho/r, rho*rho/Q))
               for p, rho, Y, y, arm in rows if arm == 3)
    assert smax >= s
    for S in (s, smax):
        r0, Q0, s0 = map(dyadic, (r, Q, S))
        # Mesh at most the specified width; within a factor sqrt(2).
        mesh = min(r0, F(2)**((Q0.numerator.bit_length() -
                                Q0.denominator.bit_length())//2))/128
        O = tuple((c//mesh)*mesh for c in z)
        b0 = (b//(s0/128))*(s0/128)
        for p, rho, Y, y, arm in rows:
            mags = [1, rho/r, rho*rho/Q, y/S]
            assert all(mags[arm] >= T*val for j, val in enumerate(mags)
                       if j != arm)
            row = [1, (p[0]-O[0])/r0, sum((x-c)**2 for x, c in zip(p, O))/Q0,
                   (Y-b0)/s0]
            assert all(row[arm] > 8*abs(val) for j, val in enumerate(row)
                       if j != arm)
    print("hidden 3/2 comb: 24 rational sites, 4 x 6 strict wins;"
          " original + saturated s, rounded dominance PASS")


def envelope(radii, values, m):
    # Coordinates are integer logs to base T; zero y uses a floor
    # below the other test values. Enumeration checks the least weights
    # independently on a subset of the cases.
    xs = sorted(radii)
    bundles = []
    for _ in range(3):
        if len(xs) < m:
            bands = [group[-1] for group in bundles]
            assert sum(not any(u <= x <= u+3 for u in bands)
                       for x in radii) <= 3*(m-1)
            return "bands", None
        group = xs[:m]
        bundles.append(group)
        xs = [x for x in xs if x > group[-1]+3]

    def matrix(a):
        return [[a[0], a[1]+x, a[2]+2*x, y] for x, y in zip(radii, values)]

    # A monomial needs log-weight at least this m-th order statistic.
    def update(a):
        rows = matrix(a)
        return [sorted(1 + max(row[:j]+row[j+1:]) - j*x
                       for x, row in zip(radii, rows))[m-1] for j in range(3)]

    u, v = [group[-1] for group in bundles[:2]]
    start = [0, -1-u, -2-u-v]
    top = max(y - max(c+j*x for j, c in enumerate(start))
              for x, y in zip(radii, values)) + 1
    bound = [c+top for c in start]
    assert all(y <= x for x, y in zip(bound, update(bound)))
    a = [min(values)-2*max(map(abs, radii))-3]*3
    while True:
        nxt = update(a)
        assert all(x <= y <= z for x, y, z in zip(a, nxt, bound))
        if nxt == a:
            break
        a = nxt
    mat = matrix(a)
    wins = [sum(row[j] >= 1+max(row[:j]+row[j+1:]) for row in mat)
            for j in range(4)]
    assert min(wins[:3]) >= m
    if wins[3] >= m:
        return "certificate", a
    exceptions = [i for i, row in enumerate(mat)
                  if max(row) > sorted(row)[-2]+1]
    assert len(exceptions) <= 4*(m-1)
    h, k = a[0]-a[1], a[1]-a[2]
    assert h+2 <= k
    for i, (row, x) in enumerate(zip(mat, radii)):
        if i in exceptions or min(abs(x-h), abs(x-k)) <= 1:
            continue
        assert abs(row[3]-max(row[:3])) <= 1
    return "envelope", a


def test_envelope():
    counts = {"bands": 0, "certificate": 0, "envelope": 0}
    brute = 0
    for ys in product((-4, 0, 4, 8, 16), repeat=4):
        xs = (0, 5, 10, 15)
        result, a = envelope(xs, ys, 1)
        counts[result] += 1
        # Every feasible triple in this finite neighborhood lies
        # componentwise above the reported least solution.
        for shifts in product((-1, 0, 1), repeat=3):
            b = [u+v for u, v in zip(a, shifts)]
            rows = [[b[0], b[1]+x, b[2]+2*x, y] for x, y in zip(xs, ys)]
            if all(any(row[j] > max(row[:j]+row[j+1:]) for row in rows)
                   for j in range(3)):
                assert min(shifts) >= 0
            brute += 1
    rng = Random(132)
    for i in range(5000):
        m = rng.randrange(1, 6)
        n = rng.randrange(3*m, 8*m+1)
        xs = [rng.randrange(0, (6 if i % 5 == 0 else 80)) for _ in range(n)]
        c = [rng.randrange(-90, 20) for _ in range(3)]
        if i % 2:
            ys = [max(a+j*x for j, a in enumerate(c)) for x in xs]
        else:
            ys = [rng.randrange(-70, 70) for _ in xs]
        result, _ = envelope(xs, ys, m)
        counts[result] += 1
    assert min(counts.values()) > 0
    print("integer log profiles:", counts, "; neighboring triples:", brute)


if __name__ == "__main__":
    hidden_comb()
    test_envelope()
