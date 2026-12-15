"""Regression checks for the directional pencil estimate. Requires SymPy."""
import sympy as s


def order(f, r):
    return min(k for (k,), _ in s.Poly(f, r).terms())


def weighted_perturbations():
    H, B, U, f, g, E, Ep, k, t = s.symbols("H B U f g E Ep k t")
    ft, gt = f+t*E, g+t*Ep
    F, G = H*(k*H+U)+ft, H*B+gt
    moving = B**2*F-(k*B*H+B*U-k*gt)*G
    frozen = B**2*F-(k*B*H+B*U-k*g)*G
    assert s.expand(moving-B**2*ft+B*U*gt-k*gt**2) == 0
    assert s.expand(moving-frozen-k*t*Ep*G) == 0
    r = s.symbols("r")
    sub = {U:0, f:r**2, E:2*r**2, g:r, Ep:3*r, k:1}
    assert order(moving.subs(sub), r) == 2
    assert order(frozen.subs(sub), r) == 1
    print("double-factor regime: moving multiplier order 2, frozen order 1")

    # Exact Poisson product on the cut H²+B²=m of HB+g_t=0.
    m = s.symbols("m")
    n = 0
    for a, b, d in [(2, 1, 1), (3, 0, 2), (7, 4, 3), (4, 5, 2), (1, 3, 4)]:
        fx = H**2+r**b*H+r**a*(1+2*t)
        gx = r**d*(1+3*t)
        product = s.resultant(H**4-m*H**2+gx**2, fx, H)
        T = min(a, b+d, 2*d)
        assert order(product, r) == 2*T
        assert order(s.diff(product, t), r) >= 2*T
        n += 1
    print("weighted perturbations: resultant and derivative scales verified", n)


def changes():
    # In split coordinates WZ=p² the restriction basis has weights
    # 0,1,2,3,4 with multiplicities 1,3,6,3,1.
    w, x, y, z, q, a = s.symbols("w x y z q a")
    p = (x, y, z)
    var = (w, x, y, z, q)
    L = w*q-x*x-y*y-z*z
    basis = ([w*w]+[w*v for v in p]+
             [u*v for i, u in enumerate(p) for v in p[i:]]+
             [q*v for v in p]+[q*q])
    assert len(set(basis)) == 14
    scale = dict(zip(var, [w, a*x, a*y, a*z, a*a*q]))
    assert s.expand(L.subs(scale)-a*a*L) == 0
    weights = [s.degree(u.subs(scale), a) for u in basis]
    assert weights == [0]+[1]*3+[2]*6+[3]*3+[4]
    A = w+2*x+3*y+4*z+5*q
    B = 5*w-4*x+3*y-2*z+q
    J = s.rem(s.expand(A*B), L, *var)
    for v in (a, 1/a):
        M = {u:r.subs(a, v) for u, r in scale.items()}
        R = s.cancel(J.subs(M)-A.subs(M)*B.subs(M))
        assert s.cancel(R/L).free_symbols <= {a}
    print("quadratic quotient substitution weights:", *weights)
    print("real products preserved modulo WZ-p² in both directions")


if __name__ == "__main__":
    weighted_perturbations()
    changes()
