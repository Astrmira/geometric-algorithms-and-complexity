"""Finite arithmetic checks for unit-moments.md. Python standard library only."""

from fractions import Fraction as F
from itertools import product


def positive(a, b, rad):
    """Exact test a+b sqrt(rad)>0."""
    assert rad > 0
    if b < 0:
        return a > 0 and a*a > b*b*rad
    if b > 0:
        return a >= 0 or a*a < b*b*rad
    return a > 0


def lift():
    # Verify the actual physical clearance, not merely the limiting score.
    trials = hits = 0
    h = F(1, 512)
    for X, Y, A, s in product(
        [F(i, 2) for i in range(-5, 6)],
        [F(i, 2) for i in range(-1, 10)],
        [-1, 0, 1], [F(1, 2), F(1), F(2), F(3)]
    ):
        score = s*s*(X-A)**2 + Y*Y - 2*s*Y
        if not score:
            continue
        Q = 1+h*h*s*s
        limit = A*A*s*s - 2*A*s*s*X + (s*s*X*X-2*s*Y+(1-h*h*s*s)*Y*Y)/Q
        assert abs(limit-score) <= abs(score)/4
        for sigma in (F(1, 2**16), F(1, 2**20)):
            x, y, z = sigma*X, sigma**2*h*Y, sigma**2*(-X*X+2*h*h*Y*Y)/2
            cx, cy, cz = 2*sigma*h*h*A*s*s, 2*h*s/Q, -(1-h*h*s*s)/Q
            M2 = 1+2*sigma**2*h*h*A*A*s*s-cx*cx
            assert cy*cy+cz*cz == 1 and x*x+y*y+z*z <= 9*sigma*sigma
            assert cx*cx+M2 == 1+2*sigma**2*h*h*A*A*s*s
            assert positive(1-cx*cx-1-M2, -2*cz, M2)  # common point (0,0,-1)
            # Squared distance a+b*M. Check the signed-distance gap.
            a, b = (x-cx)**2+y*y+z*z+M2, -2*(y*cy+z*cz)
            gap = sigma**2*h*h*abs(score)/4
            if score > 0:
                assert positive(a-(1+gap)**2, b, M2)
            else:
                assert positive((1-gap)**2-a, -b, M2)
                hits += 1
            trials += 1
    print("two-scale signed-clearance tests:", trials, "hits:", hits)


def clouds():
    # Rational points on a sphere, direct verification including the padded anchor.
    count = 0
    for D in [F(1, 4), F(1, 16), F(1, 64)]:
        for m in [2, 4, 8]:
            gap = D/(16*m*m)
            dirs = []
            for i, j in product(range(-m, m+1), repeat=2):
                x, y = F(i, m), F(j, m)
                r = x*x+y*y
                dirs.append((2*x/(1+r), 2*y/(1+r), (1-r)/(1+r)))
            assert 1+D-gap >= 1+gap
            # Use the distance identity after checking unit vectors.
            assert all(sum(x*x for x in u) == 1 for u in dirs)
            for i, u in enumerate(dirs):
                for v in dirs[:i]:
                    delta2 = sum((x-y)**2 for x, y in zip(u, v))
                    assert delta2 >= 4*gap/D
                    assert (1-gap)**2 + D*(1+D-gap)*delta2 >= (1+gap)**2
                    count += 1
    print("spherical cloud pair tests:", count)


def marks():
    # Exercise non-affine convex mean functions with all k and a full pair audit.
    rows = [(i, 6-i, i*i-6, 3*i-9, 10-i*i) for i in range(1, 6)]
    grid = list(product(range(-3, 4), repeat=2))
    count = 0
    for k in range(1, len(rows)+1):
        supports = []
        for x, y in grid:
            scores = sorted(((a*x*x+b*y*y+c*x+d*y+e, 2*a*x+c, 2*b*y+d)
                             for a, b, c, d, e in rows), reverse=True)[:k]
            f, u, v = (F(sum(col), k) for col in zip(*scores))
            supports.append((x, y, f, u, v))
        for p, q in product(supports, repeat=2):
            x, y, f, u, v = p
            z, w, g, r, s = q
            gap = f-g-r*(x-z)-s*(y-w)
            norm2 = (x+u-z-r)**2 + (y+v-w-s)**2
            assert norm2 >= 2*gap >= 0
            count += 1
    print("convex top-k mark tests:", count)


def exponents():
    count = 0
    for d, q, p in product(range(2, 10), [F(1, 4), F(1), F(2), F(9)], [1, F(5, 4), 2, 3]):
        a = F(d-1, 2)
        beta = 1/(a+p*q)
        assert a/(a+q)-beta*a*q*(p-1)/(a+q) == a*beta
        assert d/(d+q)-beta*q*(p*d-a)/(d+q) == a*beta
        assert d/(d+q) > a/(a+q) >= a*beta
        count += 1
    print("power matches:", count)


if __name__ == "__main__":
    lift()
    clouds()
    marks()
    exponents()
