"""Exact regressions for uniform-gap.md; requires SymPy."""
import sympy as S

t, r, z = S.symbols("t r z")


def cut_limit():
    # Restrictions to a projective conic; H=h, B=b,
    # U=r*v, f=r^2*q, g=r*p. Include nongeneric cut collisions.
    cases = [
        (2*t*t+t-3, 5*t*t+2*t+3),
        (3*(t-1)*(t+2), (t-1)*(t+1)),
        ((t-2)**2, 7*(t-2)**2),
        (4*t*t+1, 3*(t+1)**2),
        (2*(t-3)**2, 3*t*t+1),
    ]
    n = 0
    for h, b in cases:
        for a in [2, -3]:
            for v, p, q in [
                (t*t+2, t**4+t+1, 5*t**4+2*t+3),
                (2*t-1, t*t+3, t**4-t+1),
                (3*t*t, 0, t**4+1),
            ]:
                f = a*h*h + r*h*v + r*r*q
                g = h*b + r*p
                k = S.expand(b*b*q - b*v*p + a*p*p)
                assert S.expand(b*b*f - (a*b*h+b*r*v-a*r*p)*g-r*r*k)==0
                assert S.degree(k,t)==8
                R = S.Poly(S.resultant(f, g, t), r)
                assert all(R.nth(i)==0 for i in range(4))
                assert R.nth(4) == a*a*S.resultant(h, k, t)
                n += 1
    print("binary cut lead at r^4 incl. common and multiple roots:", n)


def jets():
    # Sphere x^2+y^2+z^2=1, P: y=0, U+sQ: z=s.
    # X=(1,0,0), Y=(-1,0,0). One moving branch has a zero
    # of order m, and the other is nonzero. Also check a
    # repeated circle where BOTH intersections have order four.
    x, s = S.symbols("x s")
    out = []
    for m in range(1,5):
        K = z**m+(1-x)**4
        d = S.resultant(x*x+s*s-1, K.subs(z,s), x)
        order = min(i for (i,), _ in S.Poly(d,s).terms())
        assert order == m
        out.append(order)
    assert S.resultant(x*x+s*s-1, s**4, x) == s**8
    print("cut orders (one branch):", *out, "; both branches: 8")


def conic():
    # Linear restrictions on the real projective circle are
    # all binary quadratics; test poles incl. double, complex,
    # simple and infinity. For a=1, choose p=B*J, q=V*J-J^2.
    u,v = S.symbols("u v")
    basis = [u*u-v*v, 2*u*v, u*u+v*v]
    B = S.Matrix([[S.Poly(f,u,v).coeff_monomial(m)
                   for f in basis] for m in [u*u,u*v,v*v]])
    assert B.det()!=0
    V = 3*u*u+u*v+7*v*v
    J = 5*u*u-11*u*v+9*v*v
    for b in [u*v, u*u, (u-v)**2, u*u+v*v, v*v]:
        p, q = b*J, V*J-J*J
        assert S.expand(b*b*q-b*V*p+p*p)==0
        j = S.exquo(p,b,u,v)
        assert S.expand(j-J)==0
        c = B.inv()*S.Matrix([5,-11,9])
        assert S.expand(sum(w*f for w,f in zip(c,basis))-j)==0
    # Deliberately fail the divisibility when the root is double.
    p = u*v**3
    b = u*u
    assert S.rem(p,b,u)!=0
    assert S.expand(b*b*q-b*V*p+p*p).coeff(u,2)==v**6
    print("circle linear quotient: 5; rejected double-pole impostor: 1")


def powers():
    # Formal exponent accounting: let gamma=s^d, lambda=s.
    # The zoomed residual/sixth-margin ratio has order exactly 1.
    for d in [5, 7, 101, 1000003]:
        residual = 6*d-1
        margin = d-1
        assert residual-4-6*margin==1
    print("power surplus after one zoom: +epsilon (4 checks)")


if __name__ == "__main__":
    cut_limit()
    jets()
    conic()
    powers()
