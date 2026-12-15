"""Finite regressions for relative-crossover. Pure Python; not a proof."""
from fractions import Fraction as F
from itertools import combinations, product
from math import comb
from random import Random


def coarse():
    n = 0
    for p, delta, s in product((F(1, 32), F(1, 64)),
                               (F(1, 64), F(1, 8), F(1, 2), F(1)),
                               (1, 4, 6, 19, 32, 65, 173)):
        x = (1 + 4 * delta) * p
        assert x > (1 + delta) * max(p, (x + 7*p)/8)
        v = p*s
        prob = sum(comb(s, i)*p**i*(1-p)**(s-i)
                   for i in range(s+1) if i >= s*x)
        if v < F(1, 6):
            assert prob >= v/8
        elif v < 1:
            assert prob >= (v/5)**5/8
        else:
            # Tilt by 4/ceil_lower_sqrt(v), at least the stated increment.
            r = max(k for k in range(1, s+1) if k*k <= v)
            q = x + 4*p/r
            assert q <= 9*p and (s*(q-x))**2 >= 16*v
            assert prob*(1+(q-p)**2/(p*(1-p)))**s >= F(7, 16)**2
        n += 1
    print('overshoot and binomial tests', n)


def moments():
    n = 0
    for d in range(2, 13):
        h = d+2
        heights = [sum((-1)**j*comb(h, j) for j in range(i, h+1))
                   for i in range(1, h+1)]
        for l in range(h-1):
            val = sum(g*(i**(l+1)-(i-1)**(l+1))
                      for i, g in enumerate(heights, 1))
            assert val == 0
            n += 1
        assert sum(g*g for g in heights) == comb(2*h-2, h-1)
    print('vanishing moments', n, 'energy identities', 11)


def finite():
    # A small illustrative draw, not sampled from the continuous distributions.
    rng = Random(1935)
    d, u, R = 2, 2, 3
    N, h = R*u**d, d+2
    masks = [sum((rng.randrange(2) << i) for i in range(N))
             for _ in range(R)]
    queries = set()
    rows = []
    for mask in masks:
        points = [(rng.randrange(100), rng.randrange(400)) for _ in range(N)]
        for s, t in product(range(u), repeat=2):
            hs = [sum(1 << i for i, (w, y) in enumerate(points)
                      if (mask >> i) & 1 and y <= 100*(t+j)+s*w)
                  for j in range(h+1)]
            queries.update(hs)
            row = [sum((-1)**j*comb(h,j)*((Q >> i) & 1)
                       for j, Q in enumerate(hs)) for i in range(N)]
            for i,(w,y) in enumerate(points):
                z = y - 100*t - s*w
                height = 0 if z <= 0 or z > 100*h else (
                    (-1)**((z+99)//100)*comb(h-1, (z-1)//100))
                assert row[i] == height*((mask >> i) & 1)
            rows.append(row)
    assert len(rows) == N
    n = 0
    for Y in range(1, 1 << N):
        sizes = [(M & Y).bit_count() for M in masks]
        m = Y.bit_count()
        # Local half-plane growth <= 1+x+x(x-1)/2 for these
        # graph halfplanes (two real parameters); count global singletons.
        traces = {Y & Q for Q in queries}
        assert len(traces) <= 1 + m + sum(x*x for x in sizes if x >= 2)
        n += 1
    print('synthetic masks', masks, 'distinct queries', len(queries),
          'restrictions checked', n)
    cols = list(zip(*rows))

    def dot(a, b):
        return sum(i*j for i, j in zip(a, b))

    tr = sum(dot(x, x) for x in cols)
    tr2 = sum(dot(x, y)**2 for x in cols for y in cols)
    assert tr == sum(dot(r, r) for r in rows)
    assert tr2 == sum(dot(r, s)**2 for r in rows for s in rows)
    print('Gram traces', tr, tr2, 'effective rank', F(tr*tr, tr2))
    Z = list(range(0, N, 2))
    target = [sum(r[i] for i in Z) for r in rows]
    residual = F(dot(target, target))
    for x in cols:
        if dot(x,x):
            residual = min(residual, dot(target,target)-F(dot(target,x)**2, dot(x,x)))
    for x, y in combinations(cols, 2):
        a, b, c = dot(x,x), dot(x,y), dot(y,y)
        det = a*c-b*b
        if det:
            r, s = dot(target,x), dot(target,y)
            proj = F(c*r*r - 2*b*r*s + a*s*s, det)
            residual = min(residual, dot(target,target)-proj)
    assert residual > 0
    print('min squared residual on all real two-sparse supports', residual)


if __name__ == '__main__':
    coarse()
    moments()
    finite()
