"""Exact local-model regressions for fixed-power-three.md (standard library)."""
from fractions import Fraction as R
from itertools import product

S = range(-2, 3)
signs = (-1, 1)


def regular_chart():
    # F=H+Lu, G=H*l+dL² with H=h-kappa L; on F=0:
    # G=L(dL-u*l), giving the angular quadratic of section 2.
    n = 0
    for a, b, c, d, e in product(S, repeat=5):
        if (a, b) == (0, 0) or (c, d) == (0, 0):
            continue
        coeff = e-a*c, -(a*d+b*c), e-b*d
        assert any(coeff)
        for x, y in ((2, -1), (-1, 1), (0, 2)):
            u, l, Z = a*x+b*y, c*x+d*y, x*x+y*y
            assert e*Z-u*l == coeff[0]*x*x+coeff[1]*x*y+coeff[2]*y*y
        n += 1
    print("nonzero angular quadratics, including rank one:", n)

    # An isotropic contact may really have order four:
    # h=L*x, G=h*x, along y=0 in the first three leading terms.
    t = R(1, 1024)
    h = t**3
    L = t*t+h*h
    assert h-t*L == -t**7 and h*t == t**4
    print("negative control: regular equation, vanishing cubic jet")


def fixed_radius():
    n = 0
    for u, v, d, sg, j in product(S, S, (4, 8, 16, 32), signs, (-1, 1)):
        c = R(sg, 2**d)
        s = abs(c)
        eps = s*s
        gamma = s*eps
        x, y = R(u, 3), R(v, 3)
        Z = 1+x*x+y*y
        t = c/Z
        p = (t*x, t*y, t)
        L = sum(q*q for q in p)
        assert L/t == c and eps <= s
        # Simultaneous singularity with shared leading line.
        a, b, h = p
        F = h*a+L*(a+b)+3*L**2
        G = h*b+L*(h-b)-2*L**2
        f, g = x+c*(x+y)+3*c*c, y+c*(1-y)-2*c*c
        assert F == f*t*t and G == g*t*t
        assert (y*f-x*g)/c == y*(x+y)-x*(1-y)+c*(3*y+2*x)
        assert gamma**3/t**2 == Z**2*s*eps**3
        xp = x+j*eps
        tp = c/(1+xp*xp+y*y)
        pp = (tp*xp, tp*y, tp)
        assert sum((i-k)**2 for i, k in zip(p, pp)) <= gamma**2
        n += 1
    print("fixed-c reconstruction, division and error budgets:", n)


def order_four():
    n = 0
    for q, sg, X, u in product((4, 8, 16), signs, S, S):
        z = R(1, 2**q)
        # h=-x²+u*c.  G=h²+c(A+B*x+2*h)+3*c².
        for A, B, deg in ((1, -2, 4), (0, 1, 3)):
            c = sg*z**deg
            x = z*X
            h = -x*x+u*c
            g = h*h+c*(A+B*x+2*h)+3*c*c
            lead = X**4+sg*(A if deg == 4 else B*X)
            err = sg*B*z*X if deg == 4 else 0
            err += -2*sg*(u+1)*z**(deg-2)*X**2
            err += (u*u+2*u+3)*z**(2*deg-4)
            assert g/z**4 == lead+err
            if lead == 0:
                assert 4*X**3+(0 if deg == 4 else sg*B) != 0
            n += 1
    print("fourth order directional blow-ups:", n)
    # With A=B=0 the exceptional equation is binary in h,c.
    # Remove c terms incorrectly in the B=1 case: miss a real root by z.
    z = R(1, 1024)
    x, h, c = -z, -z*z, z**3
    assert h+x*x == 0 and h*h+c*x == 0
    assert abs(x) > 10**5*c
    print("negative control: deleting c*x loses the moving root")


def common_line():
    n = 0
    for lam, e, f, k, j in product(S, repeat=5):
        h, a, b, L = 2, -1, 3, 14
        F = h*a+L*(lam*a+e*h)+k*L*L
        G = h*b+L*(lam*b+f*h)+j*L*L
        K, J = k-lam*e, j-lam*f
        assert F == (h+lam*L)*(a+e*L)+K*L*L
        assert G == (h+lam*L)*(b+f*L)+J*L*L
        assert J*F-K*G == (h+lam*L)*(J*(a+e*L)-K*(b+f*L))
        n += 1
    print("identically vanishing line eliminant forces product:", n)
    n = 0
    for sg, X, Y, j in product(signs, (-2, -1, 1, 2), (-2, -1, 1, 2), (5, 15, 40)):
        r = R(1, 2**j)
        d0 = -sg*X*Y
        # e0 != 0: the two square-root coordinates.
        c = sg*r**2
        h, a = r*X, r*Y
        assert h*a+c*d0 == h*h-c*sg*X*X == 0
        assert -2*X**2 != 0
        # e0 = 0, d0 != 0: different powers for the two coordinates.
        c = sg*r**3
        h, a = r*r*X, r*Y
        e2 = -sg*R(X*X, Y)
        assert h*a+c*d0 == h*h+c*e2*a == 0
        assert sg*e2*Y-2*X*X == -3*X*X != 0
        # e0=d0=0: scale both by c and use the cubic.
        h, a = c*X, c*Y
        u = -X*X-e2*Y
        assert (h*h+c*e2*a+u*c*c)/c**2 == 0
        assert (h*a+c*(h-2*a))/c**2 == -(X-2)*(X*X+u)/e2+X
        n += 1
    print("three singular shared-line rescalings:", 3*n)


if __name__ == "__main__":
    regular_chart()
    fixed_radius()
    order_four()
    common_line()
