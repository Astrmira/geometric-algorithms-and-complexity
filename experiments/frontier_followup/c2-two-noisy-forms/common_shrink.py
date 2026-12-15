"""Rational regression checks for common-shrink.md. Python 3.9+."""
from fractions import Fraction as F
from itertools import combinations, product


def sq(a, b):
    return sum((x-y)**2 for x, y in zip(a, b))


def mean(points, w):
    return tuple(sum(t*x for t, x in zip(w, v)) for v in zip(*points))


r = F(3, 2)
M = 8192


def check(ad, dd, e, sign, slope, orient, shift):
    A, D = F(1, 2**ad), F(1, 2**dd)
    P = A*D
    eta = P**4 / 2**96
    J, H = 1+P**2/eta, 1+P/eta
    assert J**2 > 2**80*H
    B = A**2
    L = F(1, 2**shift)
    assert L**2*J >= 1
    w = (P/2048, -P/4096)
    c = (*w, r)

    def sphere(q):
        a, b = (D*t/(2*r) for t in q)
        h = a*a+b*b
        return (w[0]+2*r*a/(1+h), w[1]+2*r*b/(1+h), 2*r*h/(1+h))

    def row(u):
        return (u, slope*u)[::1-2*e]

    X, Y, Z = points = tuple(map(sphere, (
        row(-5*sign*L/8), row(5*sign*L/8), row(F(orient, 128)))))
    x, y, z = projected = [tuple(t/D for t in p[:2]) for p in points]
    assert all(sq(p, c) == r*r for p in points)
    assert all(sq(p, (0, 0)) < F(1, 64)**2 for p in projected)
    d2 = sq(z, x)
    assert d2 > (M*L)**2 and L*L <= sq(y, x) < 4*L*L
    assert 2*(y[e]-x[e])**2 >= L*L
    cut = round((x[e]+y[e])*4/L)*L/8
    lam = (cut-x[e])/(y[e]-x[e])
    assert F(1, 4) <= lam <= F(3, 4)
    assert (cut*8/L).denominator == 1
    theta = (z[e]-x[e])/(y[e]-x[e])
    smax = 128*L*L/d2
    tL = 8*D*D*L*L
    assert 0 < tL < F(1, 16)
    rivals = []
    for k in (-1, 0, 1):
        b = k*B/256
        j = (w[0]+k*A/1024, w[1]-A/2048, r+b+A/512)
        R = r+b
        assert sq(c, j) < (A/64)**2 and 1 <= R <= 2
        powers = [sq(p, j)-R*R for p in points]
        assert min(powers) >= 10*eta
        rivals.append((j, R, powers))

    def variance(s):
        a = 1-lam+s*(theta-1), lam-s*theta, s
        assert min(a[:2]) >= F(1, 8) and sum(a) == 1
        p = mean(projected, a)
        assert p[e] == cut and sq(p, x) <= 9*L*L
        Q = mean(points, a)
        V = sum(t*sq(q, Q) for t, q in zip(a, points))
        assert V == sum(a[i]*a[j]*sq(points[i], points[j])
                        for i, j in combinations(range(3), 2))
        assert sq(Q, c)+V == r*r
        for j, R, powers in rivals:
            assert sq(Q, j)+V-R*R == sum(t*u for t, u in zip(a, powers))
        if s > 0:
            assert V > D*D*sum(t*sq(q, p) for t, q in zip(a, projected))
        return V

    # These inequalities certify a root of the variance equation;
    # no floating-point approximation of the root is needed.
    assert variance(0) <= tL/2 and variance(smax) >= 2*tL
    lo, hi = 0, smax
    for _ in range(5):
        m = (lo+hi)/2
        if variance(m) < tL:
            lo = m
        else:
            hi = m
    assert variance(lo) <= tL <= variance(hi)


def projection_control():
    # A smaller rival wins at the projected midpoint but not on
    # the spherical chord with the correct squared-radius shift.
    a, u = F(1, 1024), F(1, 1024)
    h = 2*r*u*u/(1+u*u)
    b = 2*r*u/(1+u*u)
    extra = a*h/8
    c, j = (0, 0, r), (0, 0, r-a)
    R = r-a+extra
    assert R > r-a
    for x in (-b, b):
        assert sq((x, 0, h), c) == r*r
        assert sq((x, 0, h), j) > R*R
    q = (0, 0, h)
    assert sq(q, c)+b*b == r*r
    assert sq(q, j)+b*b > R*R
    assert sq((0, 0, 0), j) < R*R
    # Reversing the sign of shrinkage cannot put q on the sphere.
    assert sq(q, c)-b*b != r*r


if __name__ == "__main__":
    for ad, dd in ((4, 30), (17, 17), (30, 4)):
        count = 0
        for args in product((0, 1), (-1, 1), (F(0), F(1, 2), F(-1)),
                            (-1, 1), (22, 32, 48)):
            check(ad, dd, *args)
            count += 1
        print(f"A=2^-{ad} D=2^-{dd}, J^2/H>2^80: {count} cuts x 3 rivals PASS")
    projection_control()
    print("negative controls: projection loses; wrong variance sign fails PASS")
