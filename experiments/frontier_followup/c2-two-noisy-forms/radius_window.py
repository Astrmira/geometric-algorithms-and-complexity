"""Finite all-rational checks of the radius-window proof; no float signs."""
from fractions import Fraction as Q
from itertools import product, combinations
from math import isqrt

T = 2**512


def sqrt_bounds(x):
    assert x >= 0
    n = isqrt((x.numerator * T**2) // x.denominator)
    assert n * n <= x * T**2 < (n + 1)**2
    return Q(n, T), Q(n+1, T)


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def sub(x, y):
    return tuple(a-b for a, b in zip(x, y))


def sqdist(x, y):
    u = sub(x, y)
    return dot(u, u)


def check_lift():
    count = failures = 0
    for i, j, k in [(0, 0, 0), (65, 1, 1), (1, 80, 80),
                    (24, 32, 66), (0, 50, 95), (70, 10, 80)]:
        D, A, B = (Q(1, 2**l) for l in (i, j, k))
        sig, b, r0 = D/1024, B/2**16, Q(3, 2)
        step = b/2**18
        for a, s in product(range(-1, 2), range(1, 4)):
            c = (2*sig*b*a*s*s, 2*b*s, -r0+2*r0*b*s*s)
            rid2 = dot(c, c)-2*sig**2*b*a*a*s*s
            q = rid2/step**2
            r = step * isqrt(q.numerator//q.denominator)
            assert r0-B <= r and r*r <= rid2 < (r+step)**2 <= r0*r0
            zc = tuple(-z for z in sqrt_bounds(c[2]**2+r*r-rid2))
            assert all(sqdist((*c[:2], z), (0, 0, -r0)) < (A/4)**2 for z in zc)
            for X, Y in product(range(-2, 3), range(6)):
                F = s*s*(X-a)**2 + Y**2 - 2*s*Y
                if not F:
                    continue
                norm = 2*sig**2*b
                u = (sig*X, sig**2*Y)
                zs = tuple(z-r0 for z in sqrt_bounds(r0*r0-dot(u, u)+norm*Y*Y))
                assert all(dot(u, u)+z*z <= (D/4)**2 for z in zs)
                # Compensated normalized power is bilinear in both roots.
                base = Y*Y-2*a*s*s*X-2*s*Y+a*a*s*s
                vals = [base-2*z*(t+r0)/norm for z, t in product(zs, zc)]
                assert all(abs(w-F) <= abs(F)/2 for w in vals)
                # Independent direct intervals for raw powers. Both site
                # and center stay in disjoint, ordered vertical intervals.
                raw = [sqdist((*u, z), (*c[:2], t))-r*r
                       for z, t in product(zs, zc)]
                assert all(w*(1 if F > 0 else -1) >= norm/2 for w in raw)
                assert max(raw)+r*r <= 9  # distance + radius < 5
                assert max(min(raw), min(vals)*norm) <= min(max(raw), max(vals)*norm)
                wrong = [sqdist((*u, z), c)-r*r for z in zs]
                failures += all(w*F < 0 for w in wrong)
                count += 1
    assert failures
    print("radius-grid lift:", count, "certified; fixed-center rounding reversals:", failures)


def check_pull():
    hits, mutual = 0, 0
    D, A = Q(1, 32), Q(1, 32)
    z0 = Q(5, 4)
    labels = [(Q(i, 128), Q(j, 128), Q(i*i+j*j, 65536))
              for i, j in product(range(-1, 2), repeat=2)]
    centers = [(Q(i, 128), Q(j, 128), z0+Q(k, 128))
               for i, j, k in product(range(-1, 2), range(-1, 2), range(3))]
    assert max(sqdist(x, y) for x, y in combinations(labels, 2)) <= D**2
    assert max(sqdist(c, d) for c, d in combinations(centers, 2)) <= A**2
    private = []
    for c in centers:
        winner = sorted(labels, key=lambda x: sqdist(x, c))
        x = winner[0]
        lo, hi = sqdist(x, c), sqdist(winner[1], c)
        if hi == lo:
            continue
        eta = (hi-lo)/12
        r2 = (hi+lo)/2
        assert 1 <= r2 <= 4 and hi <= 4
        lam = (z0-x[2])/(c[2]-x[2])
        p = tuple(lam*a+(1-lam)*b for a, b in zip(c, x))
        assert p[2] == z0 and Q(1, 2) < lam <= 1
        for y in winner[1:]:
            difference = sqdist(y, p)-sqdist(x, p)
            assert difference == lam*(sqdist(y, c)-lo)+(1-lam)*sqdist(y, x)
            assert difference >= 4*lam*eta
            hits += 1
        private.append((x, tuple(p[i]/A+x[i]/D for i in range(2)), eta))
    for (x, m, e), (y, n, f) in combinations(private, 2):
        if x != y:
            assert sqdist(m, n) >= 2*(e+f)/(A*D)
            mutual += 1
    assert mutual
    print("pull identities:", hits, "private mark gaps:", mutual)


def check_palette():
    n = 0
    for m, step, A, h in product(range(1, 13), range(1, 9), range(1, 13), range(1, 14)):
        j = (h+step-1)//step
        exact = 1+min(m-1, A//step)//j
        a = 1+min(m-1, Q(A, step), Q(A, h), Q((m-1)*step, h))
        assert a/4 <= exact <= a
        n += 1
    print("arithmetic palette comparisons:", n)


if __name__ == "__main__":
    check_lift()
    check_pull()
    check_palette()
