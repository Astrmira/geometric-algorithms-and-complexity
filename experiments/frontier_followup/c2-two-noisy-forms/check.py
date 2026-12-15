"""Two noisy Darboux equations. Exact checks, requires SymPy."""
from fractions import Fraction as Q
from itertools import combinations, product
from math import isqrt

import sympy as sp


def algebra():
    H, B, U, k, f, g = sp.symbols("H B U k f g")
    F, G = H*(k*H+U)+f, H*B+g
    K = B**2*f - B*U*g + k*g**2
    assert sp.expand(B**2*F-(k*B*H+B*U-k*g)*G-K) == 0
    print("quartic identity: verified")
    # Sym^2 of five variables modulo the Lorentz relation.  Product
    # tangent directions are computed in that quotient.
    x = sp.symbols("x0:5")
    L = sum(v**2 for v in x[:4])-x[4]**2
    mons = [x[i]*x[j] for i in range(5) for j in range(i, 5)]

    def rank(rows):
        mat = sp.Matrix([[sp.Poly(row, *x).coeff_monomial(m) for m in mons]
                         for row in [L]+rows])
        return mat.rank()-1

    assert rank(mons) == 14
    for h, b in [(x[0], x[1]), (x[0]-x[4], x[3]), (x[4], x[1])]:
        ht, bt = [h*v for v in x], [b*v for v in x]
        assert rank(ht) == 5 and rank(ht+bt) == 9
    assert sp.factor(L.subs({x[0]: x[4], x[3]: 0})) == x[1]**2+x[2]**2
    print("quotient quadrics=14, one-factor subspace=5, product tangent=9")
    print("null two-cut model irreducible over reals: x1^2+x2^2")


def order(poly, e):
    return min(i for (i,), _ in sp.Poly(poly, e).terms())


def projections():
    # Project along x3=t, x4=y.  On the remaining circle h^2+b^2=m
    # let G=h*b+g, F=h*(k*h+u)+f, so h^4-m*h^2+g^2=0.
    # The four-root Poisson product is a monic univariate resultant.
    h, t, y, e, z = sp.symbols("h t y e z")
    m = 1-t*t-y*y
    for regime, k, u, f, g, power in [
        ("f", 1, t, e*(1+y*y), e**2*(1+t*t), 1),
        ("Ug", 0, y, e**2*(1+y*y), e*(1+y*y), 1),
        ("g^2", 1, 0, e**2*(1+t*t), e*(1+y*y), 2),
    ]:
        R = sp.resultant(h**4-m*h**2+g**2, k*h*h+u*h+f+z, h)
        val = R.subs(z, 0)
        lead = sp.Poly(val, y).LC()
        slope = sp.diff(R, z).subs(z, 0)
        assert sp.degree(val, y) == 8 and not lead.has(t)
        assert order(val, e) == 2*power == order(lead, e)
        assert order(slope, e) >= power
        # Re-evaluate at a prescribed complex root, using the
        # corresponding perturbation z that makes F+z vanish.
        for t0, y0, e0 in [(1, 1, 1), (0, 1, 2), (1, 2, 3)]:
            rule = {t:t0, y:y0, e:e0}
            hh = (h**4-m*h**2+g**2).subs(rule)
            zz = (-k*h*h-u*h-f).subs(rule)
            assert sp.rem(R.subs(rule).subs(z, zz), hh, h) == 0
        print(f"{regime}: y-degree=8, e-orders "
              f"res={order(val, e)} lead={order(lead, e)} slope={order(slope, e)}")


def read(s, b):
    return 0 if not s else s % 2 + b*read(s//2, b)


def dot(a, b):
    return sum(x*y for x, y in zip(a, b, strict=True))


def hard(d):
    M, D = 2**d, 4**d
    B = 4096*D**2
    E, W = B**d, 64*B**d*D**2
    sigma = Q(1, 1 << (128*d*d))
    gamma = sigma**2/(16384*D**2*W**2)
    cells = list(product(range(M), repeat=2))
    tests = [(read(s, B), E*(D+read(t, 4)), -E*(D+read(t, 4))**2//2)
             for s, t in cells]
    masks = [0]*len(cells)
    N = 0
    for i in range(d+1):
        h, k = 2**i, 2**(d-i)
        theta, V = Q(B**i, 16*D), 4**(d-i)
        for u, w in product(range(0, M, 2*h), range(0, M, 2*k)):
            T = D+read(w, 4)
            a = Q(isqrt((128*D)**2*(4*T*T-V*V)), 256*D)
            p = (read(u, B)+theta*a, theta**2*T/E, theta**2/E)
            q = (sigma*p[0]/W, sigma**2*p[1]/W, sigma**2*p[2]/W)
            r = dot(q, q)
            x = tuple(v/(1+r) for v in tuple(2*v for v in q)+(1-r,))
            assert dot(x,x) == 1
            F, G = x[1]**2-x[2]**2, 2*x[1]*x[2]
            assert F**2 + G**2 == (x[1]**2+x[2]**2)**2 <= 16*sigma**8 < gamma**3
            for j, ((s,t), c) in enumerate(zip(cells, tests)):
                hit = u <= s < u+h and w <= t < w+k
                center = (sigma*c[0]/W, Q(c[1],W), Q(c[2],W))
                b = center[0]**2
                coeff = tuple(v/2 for v in center)+((1-b)/4,)
                score = dot(coeff, x)-(1+b)/4
                power = 2*dot(q, center)-r-b
                assert dot(coeff, coeff) <= 1 and power == 2*(1+r)*score
                assert (score > 0) == hit and abs(score) >= gamma
                if hit:
                    masks[j] |= 1 << N
            N += 1
    assert 4*N == M*(d+3)
    cost = "-"
    if d <= 3:
        heavy = [m for m in set(masks) if m.bit_count()*M >= N]
        cost = next(k for k in range(N+1)
                    if any(all(sum(1 << i for i in sel) & m for m in heavy)
                           for sel in combinations(range(N), k)))
        assert 2*cost >= N
    print(f"d={d}: sites={N} spherical signs={N*M*M} "
          f"joint residual^2<gamma^3 exact tau={cost}")


if __name__ == "__main__":
    algebra()
    projections()
    for depth in range(2, 5):
        hard(depth)
