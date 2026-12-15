"""Regressions for the monomial swap and the sharp overlap of these estimates."""
from fractions import Fraction as Q
from itertools import product


def projection():
    count = 0
    for t, y, z, d, a, b in product(range(-2, 3), repeat=6):
        p, q = a + t, b - t
        if p == q == 0:
            continue
        L = t*t + y*y + z*z
        A = 1 - 3*t + 2*t*t
        F = A + d*t*L + p*y + q*z
        E = F - d*t*(y*y + z*z)
        f = Q(E, p*p + q*q)
        y1, z1 = y - f*p, z - f*q
        assert A + d*t**3 + p*y1 + q*z1 == 0
        assert ((y1 - y)**2 + (z1 - z)**2)*(p*p + q*q) == E**2
        count += 1
    return count


def comparison():
    count = 0
    for t, y, z, d, ci, cj in product(range(-2, 3), repeat=6):
        A = t*t + 3*t + 2
        u, v = t - 3, 2*t + 1
        p, q = 2*u - v, -u + 3*v
        rho = y*y + z*z
        L = t*t + rho
        F = A + d*t*L + p*y + q*z
        S = 1 - t + ci*L + 2*y - z
        T = 2 + t + cj*L - y + 3*z
        D = A + d*t**3 - u*(1 - t + ci*t*t) - v*(2 + t + cj*t*t)
        assert D == F - u*S - v*T - (d*t - u*ci - v*cj)*rho
        count += 1
    return count


def scales():
    n = 0
    for j in range(1, 42):
        e = Q(42 + j, 42)
        small, large = 3 - 2*e, 3*e/2 - 1
        assert (small <= large) == (e >= Q(8, 7))
        if e == Q(8, 7):
            assert small == large == Q(5, 7)
            assert 3*small - 2*e == Q(-1, 7)
            assert 1 + e/2 == Q(11, 7)
            for m in range(1, 420):
                s = Q(m, 420)
                assert s + 2*e >= 3 or (3*e - 2*s >= 2 and 3*s - e < e)
                n += 1
    return n


if __name__ == '__main__':
    print("exact transverse projections:", projection())
    print("cubic comparison identities:", comparison())
    print("threshold overlap at eta=h^(8/7):", scales())
