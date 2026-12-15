"""Rational checks for robust Darboux rank. Standard library only."""
from fractions import Fraction as Q
from itertools import combinations, product
from math import isqrt
from random import Random


def scale(k, x):
    return tuple(k * t for t in x)


def add(x, y):
    return tuple(a + b for a, b in zip(x, y, strict=True))


def dot(x, y):
    return sum(a * b for a, b in zip(x, y, strict=True))


def norm2(x):
    return dot(x, x)


def sphere(p):
    q = norm2(p)
    return scale(Q(1, 1 + q), tuple(2 * t for t in p) + (1 - q,))


def rank(rows):
    pivots = {}
    for r in rows:
        r = tuple(map(Q, r))
        for i, value in enumerate(r):
            value = r[i]
            if value:
                if i in pivots:
                    r = add(r, scale(-value, pivots[i]))
                else:
                    pivots[i] = scale(1 / value, r)
                    break
        if len(pivots) == len(r):
            break
    return len(pivots)


def dar(p):
    q = norm2(p)
    return (1,) + p + tuple(p[i] * p[j] for i in range(3)
                             for j in range(i, 3)) + scale(q, p) + (q*q,)


def spherical_row(x):
    return (1,) + x + tuple(x[i]*x[j] for i in range(4)
                            for j in range(i, 4) if i != 3 or j != 3)


def identities():
    rng = Random(510084)

    def vec(n):
        return tuple(rng.randrange(-15, 16) for _ in range(n))

    for _ in range(400):
        x, y = (sphere(vec(3)) for _ in range(2))
        v = (x[1], -x[0], x[3], -x[2])
        assert norm2(x) == norm2(y) == norm2(v) == 1 and dot(v, x) == 0
        H = tuple(vec(4) for _ in range(4))
        A = tuple(add(r, s) for r, s in zip(H, zip(*H)))
        b, d = vec(4), vec(1)[0]

        def half_grad(z):
            return add(tuple(dot(row, z) for row in A), b)

        def f(z):
            return dot(add(half_grad(z), b), z) + d

        def lam_e(z):
            g = half_grad(z)
            lam = dot(z, g)
            e = add(g, scale(-lam, z))
            assert dot(e, z) == 0 and lam + dot(z, b) + d == f(z)
            return lam, e

        u, e = lam_e(x)
        w, j = lam_e(y)
        assert (u-w)*(1-dot(x, y)) == f(x)-f(y)+dot(y, e)-dot(x, j)

        a = Q(1, 2**rng.randrange(6, 32))

        def g(t):
            z = scale(1/(1+t*t), add(scale(1-t*t, x), scale(2*t, v)))
            assert norm2(z) == 1
            return f(z) * (1+t*t)**2

        assert g(-2*a)-8*g(-a)+8*g(a)-g(2*a) == 48*a*dot(v, e)
    for height in (lambda s, t: Q(t*t, 2), lambda s, t: s*t,
                   lambda s, t: Q(0), lambda s, t: s*s*t+t*t*s+1):
        sites = [(s, t, height(s, t)) for s, t in product(range(-3, 4), repeat=2)]
        a = rank(map(dar, sites))
        b = rank(spherical_row(sphere(p)) for p in sites)
        assert a == b
        print("rank Cartesian = spherical:", a)
    print("exact first-variation and tangent-pair identities:", 400)


def read(s, b):
    return 0 if not s else s % 2 + b*read(s//2, b)


def table(d):
    M, D = 2**d, 4**d
    B = 4096*D*D
    E = B**d
    W = 64*E*D*D
    cells = list(product(range(M), repeat=2))
    tests = [(read(s, B), E*(D+read(t, 4)), -E*(D+read(t, 4))**2//2)
             for s, t in cells]
    assert all(norm2(c) < W*W for c in tests)
    labels = []
    for i in range(d+1):
        h, k = 2**i, 2**(d-i)
        theta = Q(B**i, 16*D)
        V = 4**(d-i)
        for u, w in product(range(0, M, 2*h), range(0, M, 2*k)):
            T = D+read(w, 4)
            a = Q(isqrt((128*D)**2*(4*T*T-V*V)), 256*D)
            p = (read(u, B)+theta*a, theta**2*T/E, theta**2/E)
            assert norm2(p) < W*W
            labels.append((u, w, h, k, p))
    N = len(labels)
    assert len(set(p for *_, p in labels)) == N == M*(d+3)//4
    # Fixed K=128 suffices for these checks at beta=3/2; use
    # sigma=2^-Kd². Only the proof chooses K for arbitrary beta.
    sigma = Q(1, 1 << (128*d*d))
    gamma = sigma*sigma / (16384*D*D*W*W)
    assert sigma**8 < gamma**3
    masks = [0] * len(cells)
    checks = 0
    for i, (u, w, h, k, p) in enumerate(labels):
        xp = scale(Q(1, W), p)
        x = sphere(scale(sigma, xp))
        assert norm2(x) == 1 and (1-x[3])**2/4 <= sigma**4
        # All tests certified by the power identity; replay the spherical
        # evaluation independently for a fixed subgrid including hits.
        pp = norm2(p)
        for j, ((s, t), c) in enumerate(zip(cells, tests)):
            power = 2*dot(c, p) - pp - c[0]*c[0]
            hit = (u <= s < u+h and w <= t < w+k)
            assert (power > 0) == hit and abs(power)*4096*D*D > 1
            if hit:
                masks[j] |= 1 << i
            if j % 79 == 0 or (s == u and t == w):
                cp = scale(Q(1, W), c)
                b = -cp[0]**2
                coeff = scale(sigma/2, cp) + ((1+b*sigma**2)/4,)
                f = dot(coeff, x) + (sigma**2*b-1)/4
                direct = sigma**2*power / (2*W*W*(1+sigma**2*norm2(xp)))
                assert norm2(coeff) <= 1 and f == direct and abs(f) > gamma
                checks += 1
    cost = "-"
    if d <= 3:
        heavy = [m for m in set(masks) if m.bit_count()*M >= N]
        cost = next(k for k in range(N+1)
                    if any(all(sum(1 << i for i in sel) & m for m in heavy)
                           for sel in combinations(range(N), k)))
        assert 2*cost >= N
    print(f"d={d} N={N} signs={N*M*M} spherical={checks} "
          f"margin_bits={gamma.denominator.bit_length()-1} "
          f"residual^2<margin^3 exact_tau={cost}")


if __name__ == "__main__":
    identities()
    for depth in range(2, 6):
        table(depth)
