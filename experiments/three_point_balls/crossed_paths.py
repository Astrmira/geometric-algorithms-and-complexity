"""Notes 80 and 84. Both arms, their parabolic lift and the unit-ball transfer."""

from fractions import Fraction as Q
from itertools import accumulate, combinations_with_replacement, product
from operator import mul

from digit_paths import path
from grid_corners import check_ball, clear
from lower import dot, require


def angular(places, bases, D):
    return [1+sum(Q(i//z % m, D**(2*z-1)) for z, m in zip(places, bases))
            for i in range(places[-1])]


def invert_site(x, y, h):
    """Clear the input before inversion. Return homogeneous integer coordinates."""
    d, v = clear((x/h, h*h*y, h**4*y**2-Q(1, 2)))
    return d, v, dot(v, v)


def unit_center(alpha, gamma, t, h):
    eta = Q(1, 2)/h**4
    d = eta+t*t
    e, c = clear((gamma*h/d, t/h**2/d, -(eta+alpha*h*h/2)/d))
    require(c[0]**2+c[1]**2+(c[2]+e)**2 < e*e, "shared point")
    return e, c, dot(c, c)-e*e


def unit_sign(site, center):
    # For P = d*v/|v|^2 and C = c/e, multiply (|P-C|^2-1) by |v|^2 e^2.
    d, v, norm = site
    e, c, gap = center
    return (d*e)*(d*e-2*dot(v, c)) + norm*gap


def verify_one_tangent():
    count = 0
    h = Q(1, 1 << 40)
    for x, y, t, a, g in product(range(-3, 4), range(-2, 3), range(-2, 3),
                                  (Q(1, 3), Q(7, 2)), (-3, -1, 2, 5)):
        power = (y-t)**2+a*x*x-2*g*x
        if not power:
            continue
        require(power*unit_sign(invert_site(x, y, h), unit_center(a, g, t, h)) > 0,
                "one-tangent transfer")
        count += 1
    print(f"one tangent: {count} strict powers")


def verify(rows, cols):
    D = 64 << (max(rows+cols)-1).bit_length()
    I, J = (list(accumulate(seq, mul, initial=1)) for seq in (rows, cols))
    m, n = I[-1], J[-1]
    u, v = angular(I, rows, D), angular(J, cols, D)
    tau, lam = Q(1, 4), Q(1, D**(16*(m+n)))
    X = [Q(1, D**(4*(m+j+1))) for j in range(n)]
    Y = [Q(1, D**(4*(i+1))) for i in range(m)]
    sites, spatial = {}, {}
    for i, j in product(range(m), range(n)):
        x, y = X[j]*u[i], Y[i]*v[j]
        sites[i, j] = x, y
        spatial[i, j] = clear((2*tau**2*lam*x, 2*tau*lam*y, 2*tau**2*lam**2*y*y))
    require(len(set(spatial.values())) == len(set(sites.values())) == m*n, "collision")
    units = {k: invert_site(x, y, lam) for k, (x, y) in sites.items()}
    checks, full = 0, 0
    for (a, d), (b, c) in product(combinations_with_replacement(range(m), 2),
                                  combinations_with_replacement(range(n), 2)):
        A, B = X[b]*u[d], Y[a]*v[c]
        expected = {(a, j) for j in path(b, c, J)} | {(i, b) for i in path(a, d, I)}
        for label, (x, y) in sites.items():
            e = (x/A-1)**2 + (y/B-1)**2 - 1
            require(e < 0 if label in expected else e > 0, f"{a,b,c,d} vs {label}")
        C = 2*tau**2*lam*A, 2*tau**3*lam*A*A/B, 1-(tau*A/B)**2
        r2 = dot(C[1:], C[1:])
        require((1-tau*tau)**2 < r2 < 1 and C[0]**2+1 < 2*C[2], "window")
        check_ball(spatial, C, r2, expected)
        center = unit_center((B/A)**2, B**2/A, B, lam)
        for label, point in units.items():
            value = unit_sign(point, center)
            require(value < 0 if label in expected else value > 0, f"unit {a,b,c,d} vs {label}")
        checks += 3*m*n
        full += len(expected) == len(rows+cols)+1
    print(f"{rows} x {cols}: {m*n} sites, {checks} strict signs, {full} longest paths")


if __name__ == "__main__":
    verify_one_tangent()
    for pair in [((3,), (4,)), ((2,), (2, 3)), ((2, 2), (2, 3)),
                 ((2, 2, 2), (2, 2)), ((2, 2, 2), (2, 2, 2))]:
        verify(*pair)
