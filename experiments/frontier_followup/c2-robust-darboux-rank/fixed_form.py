"""Exact checks for the fixed-form appendix. Run alongside check.py."""
from fractions import Fraction as Q
from itertools import product
from math import isqrt
from random import Random

from check import add, scale, dot, norm2, sphere, read


def proj(y0, z):
    return add(z, scale(-dot(y0, z)/2, y0))


def lor(y):
    return y[:4] + (-y[4],)


def projected_identity():
    rng = Random(32636)
    for _ in range(256):
        x, z = (sphere(tuple(rng.randrange(-5, 6) for _ in range(3)))
                for _ in range(2))
        u, v = x + (1,), z + (1,)
        e = lor(u)
        assert norm2(e) == 2 and norm2(proj(e, e)) == 0
        assert norm2(proj(e, lor(v))) <= norm2(add(z, scale(-1, x)))
        T = [tuple(rng.randrange(-6, 7) for _ in range(5)) for _ in range(5)]
        M = [add(r, c) for r, c in zip(T, zip(*T))]

        def mv(y):
            return tuple(dot(row, y) for row in M)

        alpha = dot(e, mv(e))/2
        lhs = add(mv(v), scale(-alpha*dot(v, e)/2, e))
        rhs = add(proj(e, mv(v)), scale(dot(e, mv(proj(e, v)))/2, e))
        assert lhs == rhs
        assert dot(v, lhs) == dot(v, mv(v)) - alpha*(1-dot(x, z))**2/2
    print("projected multiplier and tangent-square identities:", 256)


def F(x):
    return (x[1]**2+x[2]**2-(1-x[3])**2)*Q(1, 4)


def horn(d):
    M, D = 2**d, 4**d
    B = 4096*D**2
    E, W = B**d, 64*B**d*D**2
    sigma = Q(1, 1 << (128*d*d))
    gamma = sigma**2 / (16384*D*D*W*W)
    assert sigma**8 < gamma**3
    cells = list(product(range(M), repeat=2))
    centers = [(read(s, B), E*(D+read(t, 4)), -E*(D+read(t, 4))**2//2)
               for s, t in cells]
    labels = signs = spherical = 0
    for i in range(d+1):
        h, k = 2**i, 2**(d-i)
        theta = Q(B**i, 16*D)
        V = 4**(d-i)
        for u, w in product(range(0, M, 2*h), range(0, M, 2*k)):
            T = D+read(w, 4)
            a = Q(isqrt((128*D)**2*(4*T*T-V*V)), 256*D)
            P = (read(u, B)+theta*a, theta**2*T/E, theta**2/E)
            p = scale(Q(1, W), P)
            small = (sigma*p[0], sigma**2*p[1], sigma**2*p[2])
            x = sphere(small)
            assert abs(F(x)) <= sigma**4
            labels += 1
            tail = norm2(P[1:])
            for j, ((s, t), C) in enumerate(zip(cells, centers)):
                hit = u <= s < u+h and w <= t < w+k
                # Affine in sigma^2: test the adverse endpoint.
                at_zero = 2*dot(P, C)-P[0]**2-C[0]**2
                assert (at_zero-tail if hit else -at_zero)*4096*D*D > 1
                signs += 1
                if (s == u and t == w) or (11*j+labels) % 211 == 0:
                    c = scale(Q(1, W), C)
                    cp = (sigma*c[0], c[1], c[2])
                    coeff = scale(Q(1, 2), cp) + ((1-cp[0]**2)/4,)
                    score = dot(coeff, x)-(1+cp[0]**2)/4
                    direct = sigma**2*(at_zero-sigma**2*tail)/(2*W*W*(1+norm2(small)))
                    assert norm2(coeff) <= 1 and score == direct
                    assert (score > 0) == hit and abs(score) >= gamma
                    spherical += 1
    print(f"d={d} sites={labels} all_sigma_signs={signs} spherical={spherical}")


if __name__ == "__main__":
    projected_identity()
    assert F((0, 0, 0, -1)) == -1
    assert F((0, Q(4, 5), 0, Q(3, 5))) == Q(3, 25)
    for d in range(2, 6):
        horn(d)
