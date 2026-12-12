"""Check both paths of a double-tangent ellipse and the parabolic lift."""

from fractions import Fraction as Q
from itertools import accumulate, combinations_with_replacement, product
from operator import mul

from digit_paths import path
from grid_corners import check_ball, clear
from lower import dot, require


def angular(places, bases, D):
    return [1+sum(Q(i//z % m, D**(2*z-1)) for z, m in zip(places, bases))
            for i in range(places[-1])]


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
        checks += 2*m*n
        full += len(expected) == len(rows+cols)+1
    print(f"{rows} x {cols}: {m*n} sites, {checks} strict signs, {full} longest paths")


if __name__ == "__main__":
    for pair in [((3,), (4,)), ((2,), (2, 3)), ((2, 2), (2, 3)),
                 ((2, 2, 2), (2, 2)), ((2, 2, 2), (2, 2, 2))]:
        verify(*pair)
