"""Exact trace checks for mixed-radix paths in note 78. Standard library."""

from fractions import Fraction as Q
from itertools import accumulate, combinations, product
from math import prod
from operator import mul

from grid_corners import check_ball, circle, clear
from lower import dot, require


def path(a, b, places):
    return {a+(b-a) % z for z in places}


def verify(bases):
    sizes = list(accumulate(bases, mul, initial=1))
    n = sizes[-1]
    D = 64*max(bases)
    tau, lam = Q(1, 4), Q(1, D**(16*n))
    unit, parabola, xy, w, t = {}, {}, {}, {}, {}
    for i in range(n):
        w[i] = Q(1, D**(4*(i+1)))
        t[i] = sum(Q(i//z % m, D**(2*z-1)) for z, m in zip(sizes, bases))
        x, y = circle(w[i])[1], 1+t[i]
        xy[i] = x, y
        unit[i] = clear((x, *circle(t[i])))
        parabola[i] = clear((2*tau**2*lam*x, 2*tau*lam*y, 2*tau**2*lam**2*y*y))
    for data in (unit, parabola, xy):
        require(len(set(data.values())) == n, "duplicate site")
    checks, longest = 0, set()
    for a in range(n):
        for b in range(a, n):
            expected = path(a, b, sizes)
            A, B = xy[a][0], xy[b][1]
            for i, (x, y) in xy.items():
                e = (x/A-1)**2+(y/B-1)**2-1
                require(e < 0 if i in expected else e > 0, f"ellipse {a,b,i}")

            rho = 2*w[a]**2/(1+w[a]**2)
            C = A, *(rho*v for v in circle(t[b]))
            require(dot(C, C) < 1, "origin")
            check_ball(unit, C, Q(1), expected)

            C = 2*tau*tau*lam*A, 2*tau**3*lam*A*A/B, 1-(tau*A/B)**2
            r2 = dot(C[1:], C[1:])
            require((1-tau*tau)**2 < r2 < 1 and C[0]**2+1 < 2*C[2], "window")
            check_ball(parabola, C, r2, expected)
            checks += 3*n
            if len(expected) == len(sizes):
                longest.add(tuple(sorted(expected)))

    # Recover each monotone path by changing the low digits first.
    edges = []
    for steps in product(*(combinations(range(m), 2) for m in bases)):
        a = sum(i*z for (i, _), z in zip(steps, sizes))
        chain = [a]
        for (i, j), z in zip(steps, sizes):
            chain.append(chain[-1]+(j-i)*z)
        require(tuple(chain) in longest, f"missing chain {chain}")
        edges.append(sum(1 << p for p in chain))
    if n <= 18:
        alpha = max(s.bit_count() for s in range(1 << n)
                    if not any(s & e == e for e in edges))
        require(alpha == n-prod(m-1 for m in bases), "independence number")
    print(f"{bases}: {n} sites, {checks} signs, {len(edges)} monotone chains, "
          f"{len(longest)} longest traces")


if __name__ == "__main__":
    for radices in ((4,), (3, 4), (2, 3, 2), (3, 2, 3), (2, 2, 2, 2), (2,)*5):
        verify(radices)
