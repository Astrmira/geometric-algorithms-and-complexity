"""Rational controls for rank-one-normal.md."""
from fractions import Fraction as R
from itertools import product


def tangent():
    # At B=1, F=H(1+D)+B(1-B) has chart coefficient
    # h(1+Z+2y)+Z(1-Z), so kappa=-1 and rho=2.
    s, e = R(1, 2**54), R(1, 2**14)
    n = 0
    for X, Y in product(range(-3, 4), repeat=2):
        x, y = s*e*X, s*(1+e*Y)
        Z0 = x*x+y*y
        h = -Z0+2*y*Z0
        Z = Z0+h*h
        H, B, C, D = (v/(1+Z) for v in (2*h, 1-Z, 2*x, 2*y))
        F = H*(1+D)+B*(1-B)
        assert H*H+B*B+C*C+D*D == 1
        assert F*(1+Z)**2 == 2*(h*(1+Z+2*y)+Z*(1-Z))
        assert abs(F) < 32*s**4 and H*H < 8*s**4
        for I, J, U, V, W in product((1, 2), (3, 8), (-2, 1),
                                     (-1, 3), (R(-5, 2), R(-13, 2))):
            a, b = R(3*I-J, 2), R(J-I, 2)

            def score(x, y, h, Z):
                return (a*s*(Z-2*s*y+s*s)+b*((h+Z)/2-3*s*s*y+2*s**3)
                        +s*s*e*(U*x+V*(y-s))+s**3*e**2*W)
            old = I*X*X+J*Y*Y+U*X+V*Y+W
            new = score(x, y, h, Z)/(s**3*e**2)
            assert abs(old-new) < R(1, 8) and old*new > 0
            assert score(0, 0, R(1, 2), R(1, 4)) > 0
            n += 1
    print("off-circle tangent cubic, margin and pole:", n)


def fixed():
    # F=H(1+C)+B² has chart equation h+y².
    # Replace A by 2 for the actual fixed-kernel example: h(1+Z)+y².
    n = 0
    for X, Y, d in product(range(-3, 4), range(-3, 4), (12, 24, 36)):
        s = R(1, 2**d)
        t, y = s*X, s*Y
        h = -y*y/(1+t*t+y*y)
        Z = t*t+y*y+h*h
        H, B, C, D = (v/(1+Z) for v in (2*h, 2*y, 1-Z, 2*t))
        F = 2*H+B*B
        assert F == 4*h**3/(1+Z)**2
        assert abs(F) < 3000*s**6
        assert abs(H*B) <= 108*s**3 and H*H <= 324*s**4
        for I, J in ((1, 3), (5, 1)):
            test = I*Z-(J-I)*h+s*(3*t-y)-s*s/2
            old = I*X*X+J*Y*Y+3*X-Y-R(1, 2)
            assert test*old > 0 and abs(test/s**2-old) < R(1, 100)
            n += 1
    print("constant lines, distinct or repeated factors:", n)


def division():
    # q(U,V)=H L'(U,V)+kU² for H=aU+bV, b!=0.
    n = 0
    for a, b, p, q, r in product(range(-2, 3), repeat=5):
        if not b:
            continue
        l2 = R(r, b)
        l1 = (q-a*l2)/b
        k = p-a*l1
        assert k+a*l1 == p and b*l1+a*l2 == q and b*l2 == r
        n += 1
    print("off-circle division identities:", n)


if __name__ == "__main__":
    tangent()
    fixed()
    division()
