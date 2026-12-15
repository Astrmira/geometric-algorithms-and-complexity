"""Exact finite controls for dual-span.md; Python 3.9+, standard library."""
from fractions import Fraction as Q
from math import isqrt
from itertools import product


def p2(n):
    return Q(2)**n


def sqrtq(x):
    r = Q(isqrt(x.numerator), isqrt(x.denominator))
    assert r*r == x
    return r


def cs(t):
    return (1-t*t)/(1+t*t), (2*t)/(1+t*t)


def digit(value, weights):
    return sum(x for j, x in enumerate(reversed(weights[1:])) if (value >> j) & 1)


def norm2(x):
    return sum(z*z for z in x)


def dist2(x, y):
    return sum((a-b)**2 for a, b in zip(x, y))


def grids(d, ad, dd, bd, nx, ny):
    n = 2**d
    A, D, B = p2(-ad), p2(-dd), p2(-bd)
    assert 0 < B <= A <= 1 and 0 < D <= 1
    eta = (A*D)**2
    H0, W0 = A*D/eta, B*D**2/eta
    assert eta <= Q(1, 64) and W0 >= 2**(32+24*d)
    kap = A/D if A >= 2*D else A/(4*D)
    R0 = Q(3, 2)
    P = R0/(1-kap)
    T = kap*P
    m = [B*p2(-6-24*i) for i in range(d+1)]
    x = [8*32**j*sqrtq(eta/m[d-j]) for j in range(d+1)]
    y = [8*32**(d-i)*sqrtq(eta/kap) for i in range(d+1)]
    assert max(x[0], y[0]) <= D/1024
    assert D/x[0] == sqrtq(W0)*p2(-6-12*d)
    assert D/y[0] >= sqrtq(H0)*p2(-4-5*d)
    scale = int(16/eta)
    assert scale*eta == 16

    def rounded(u, a, b):
        assert 0 <= a <= D/128 and 0 <= b <= D/128
        ca, sa = cs(a)
        cb, sb = cs(b/P)
        raw = ((T+u*ca)*cb - T, (T+u*ca)*sb, u*sa)
        return tuple((v*scale + Q(1, 2)) // 1 for v in raw)

    cells, balls = {}, {}
    for h, l in product(range(nx), range(ny)):
        assert h < D/(512*x[0]) and l < D/(512*y[0])
        U, V = 2*h*x[0], 2*l*y[0]
        for s, t in product(range(n), repeat=2):
            z = rounded(R0, U+digit(s, x), V+digit(t, y))
            assert dist2(z, (int(R0*scale), 0, 0)) < (D*scale/2)**2
            cells[h, l, s, t] = z
        for i in range(d+1):
            j = d-i
            alpha = 64*eta*32**(2*j)
            assert alpha == m[i]*x[j]**2 == kap*y[i]**2
            r = (R0-m[i])*scale
            assert r.denominator == 1 and R0-B <= r/scale <= R0
            for s, t in product(range(0, n, 2**i), range(0, n, 2**j)):
                c = rounded(m[i]+alpha/4, U+digit(s, x), V+digit(t, y))
                assert norm2(c) < (A*scale/2)**2 < r*r
                balls[h, l, i, s, t] = c, int(r)
    assert len(set(cells.values())) == len(cells)
    assert len(set(balls.values())) == len(balls)
    assert len({r for _, r in balls.values()}) == d+1
    hits = cross = checks = 0
    for (h, l, i, s, t), (c, r) in balls.items():
        count = 0
        for (g, f, v, w), z in cells.items():
            local = h == g and l == f
            hit = local and s <= v < s+2**i and t <= w < t+2**(d-i)
            d2 = dist2(c, z)
            if hit:
                assert d2 <= (r-16)**2
            else:
                assert d2 >= (r+16)**2
            count += hit
            checks += 1
            cross += not local
        assert count == n
        hits += count
    assert cross == checks*(nx*ny-1)//(nx*ny)
    print(f"d={d} A=2^-{ad} D=2^-{dd} B=2^-{bd} eta=2^-{2*(ad+dd)} "
          f"P={'+' if P > 0 else '-'} grid={nx}x{ny} "
          f"balls={len(balls)} cells={len(cells)} pairs={checks} "
          f"hits={hits} cross_misses={cross} exact=PASS")


def separators():
    # Lifts of endpoints (u,v) at u=+-L/2 win by 1, but the
    # projected midpoint at u=0 loses. The chord at u=0 wins.
    total = 0
    for j in range(10):
        L = p2(-j)
        for v in (Q(-1, 3), Q(0), Q(2, 7)):
            z = (L/2)**2 + v*v
            score = lambda w: 8*(w-v*v)/L**2 - 1
            assert score(z) == 1 and score(v*v) == -1
            assert z - v*v == L**2/4
            total += 1
    print(f"lifted chord wins / projected midpoint loses: {total}/{total}")


if __name__ == "__main__":
    separators()
    grids(4, 160, 4, 184, 2, 3)
    grids(3, 128, 178, 144, 3, 2)
    grids(3, 144, 144, 168, 2, 2)
    grids(2, 96, 96, 96, 4, 4)
