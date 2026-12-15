"""Rational regression tests for fixed-kernel.md; no external dependencies."""
from fractions import Fraction as R
from itertools import product

S = R(1, 2**26)


def models(t, b, h):
    L = t*t+b*b+h*h
    H, B, C, E = (2*h/(1+L), 2*b/(1+L), (1-L)/(1+L), 2*t/(1+L))
    assert H*H+B*B+C*C+E*E == 1
    chart = ((t, 1+L), (1+L, t), (1+L+b, t), (1+L, L+b), (1+L, L))
    sphere = ((E, 2), (2, E), (2+B, E), (2, 1-C+B), (2, 1-C))
    result = []
    for (a, d), (A, D) in zip(chart, sphere):
        k = 4/(1+L)**2
        f, g = h*a+b*b, h*d
        assert H*A+B*B == k*f and H*D == k*g
        result.append((f, g, d, L))
    return result


def ellipse():
    counts = [0]*5
    for X, Y in product(range(-2, 3), repeat=2):
        for i in range(5):
            t = S*X
            if i == 0:
                b, h = S*S*Y, S*S*Y*Y
            else:
                b, h = S*Y, -S*S*Y*Y
            f, g, d, L = models(t, b, h)[i]
            power = (2, 3, 3, 3, 4)[i]
            assert max(abs(f), abs(g)) < 1000*S**power
            for I, J, U, V in product((1, 3), (1, 4), (-2, 1), (-1, 2)):
                W = R(-5, 2)
                target = I*X*X+J*Y*Y+U*X+V*Y+W
                score = I*L+S*U*t+S*S*W
                score += (J*h+V*b) if i == 0 else ((I-J)*h+S*V*b)
                assert I > 0 and score*target > 0 and abs(score) > S**2/4
                counts[i] += 1
    print("ellipse signs by model, residual powers 2,3,3,3,4:", *counts)


def simple_contact():
    for n, sgn in product(range(10, 23), (-1, 1)):
        b, t = R(sgn, 2**n), R(0)
        for i in (1, 2):
            # Rational Taylor point on the simple branch to order three.
            h = -b**2+(i-1)*b**3
            f, g, d, L = models(t, b, h)[i]
            assert d == g == 0 and abs(f) < 3*b**4
            assert abs(L+h-(i-1)*b**3) < 3*b**4
    print("simple branch: 52 rational jets distinguish cubic coefficients 0 and 1")


def middle():
    # Use finite jets with the same residual orders rather than algebraic
    # roots of ha+b^2=0. Both F and G are checked directly.
    eta = R(1, 256)
    n = hit = 0
    for X, Y in product(range(-2, 3), repeat=2):
        b = X*S
        h, t = -b*b+b**3, S**3*Y
        f, g, d, L = models(t, b, h)[2]
        assert max(abs(f), abs(g)) < 500*S**5
        # Tangent model. d=b+L; keep y=eta^3*Y*S^4 up to O(S^6).
        xp, yp = 1+eta*X, eta**3*Y
        u = S*xp
        v = -u**2 + S**4*yp-u**4
        w = -v*v*(1-u*u)
        F, G, D, M = models(u, v, w)[3]
        assert max(abs(F), abs(G)) < 500*S**8
        for e1, e2, a in product((-1, 1), (-2, 2), (-3, -1)):
            e0 = R(1, 2)
            target = Y-e0-e1*X-e2*X*X-a*X**3
            simple = d-S**3*e0-S*S*e1*b+S*e2*h-a*(L+h)
            assert -a > 0 and simple*target > 0 and abs(simple) > S**3/4
            ap = R(a, 4)
            p0 = eta**3*e0-eta**2*e1+eta*e2-3*ap
            p1 = eta**2*e1-2*eta*e2+8*ap
            p2 = eta*e2-6*ap
            quartic = yp-p0-p1*xp-p2*xp*xp-ap*xp**4
            assert quartic == eta**3*target-ap*eta**4*X**4
            assert quartic*target > 0
            tangent = D-S**4*p0-S**3*p1*u-S**2*p2*M+ap*w
            assert 1-S**2*p2 > 0 and tangent*target > 0
            assert abs(tangent) > S**4*eta**3/4
            n += 1
            hit += target < 0
    print(f"middle bands: {n} cubic and {n} quartic lifts, {hit} hits each,"
          " poles positive, residual powers 5 and 8")


if __name__ == "__main__":
    ellipse()
    simple_contact()
    middle()
