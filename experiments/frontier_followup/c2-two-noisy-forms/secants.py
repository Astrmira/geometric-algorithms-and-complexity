"""Exact regression checks for secants.md.  Python 3.10+ and SymPy."""
from itertools import product
from math import comb
import sympy as s


def hermite():
    # Coefficients in ascending order; unnormalized Taylor jets.
    J = s.Matrix([[comb(k, j)*t**(k-j) if k >= j else 0 for k in range(9)]
                  for t, m in [(0, 5), (1, 4)] for j in range(m)])
    assert J.det() == 1
    lead = J.inv()[-1, :]
    assert list(lead * J) == [0]*8+[1]
    # Both fourth derivatives cannot be dropped.
    assert list(J[list(range(4))+list(range(5, 9)), :].nullspace()[0]) == [
        0, 0, 0, 0, 1, -4, 6, -4, 1]
    print("Hermite (5,4) determinant=1; leading weights:", *lead)
    print("Hermite (4,4) kernel t^4(t-1)^4: verified")


def sphere(p):
    q = p.dot(p)
    return (2*p).col_join(s.Matrix([1-q, 1+q]))/(1+q)


def secant():
    # Q = w; the common kernel of Q and L in complex projective
    # space supplies the eight points (1,+-i,+-1,+-i,0).
    # They are precisely L=Q=F=G=0, F=x1²+x2², G=x1²-x3².
    L = s.diag(1, 1, 1, 1, -1)
    Z = [s.Matrix([1, s.I*i, j, s.I*k, 0])
         for i, j, k in product([-1, 1], repeat=3)]
    for z in Z:
        assert (z.T*L*z)[0] == 0 and z[4] == 0
        assert z[0]**2+z[1]**2 == z[0]**2-z[2]**2 == 0
    # For arbitrary distinct X,Y, a row normal to X,Y has free
    # spatial part perpendicular to x-y. Enumerate a small grid.
    small = [s.Matrix(p) for p in product([0, 1], repeat=3)]
    samples = [(sphere(p), sphere(q)) for i, p in enumerate(small)
               for q in small[i+1:]]
    for k in [4, 8, 16, 32, 64, 128]:
        samples.append((sphere(s.zeros(3, 1)),
                        sphere(s.Matrix([s.Rational(1, 2**k), 0, 0]))))
    for x, y in samples:
        direction = (x-y)[:4, :]
        basis = direction.T.nullspace()
        for a in product(range(1, 5), repeat=3):
            v = sum((r*t for r, t in zip(a, basis)), s.zeros(4, 1))
            P = v.col_join(s.Matrix([-v.dot(x[:4, :])]))
            assert P.dot(x) == P.dot(y) == 0
            lead = s.expand(s.prod(P.dot(z) for z in Z))
            if lead:
                assert lead > 0
                break
        else:
            raise AssertionError("no good common cut")
    print("complex 8-point product, two-site cuts:", len(samples),
          "(minimum chart gap 2^-128)")


def magnify(v):
    # Spatial tangent coordinates first, then x4,w.
    a, b = (1+v**-2)/2, (1-v**-2)/2
    return s.diag(v**-1, v**-1, v**-1, s.Matrix([[a, b], [b, a]]))


def zoom():
    v, t, h, y = s.symbols("v t h y", positive=True)
    M = magnify(v)
    L = s.diag(1, 1, 1, 1, -1)
    assert (M.T*L*M-L/v**2).applyfunc(s.cancel).is_zero_matrix
    assert (M*magnify(1/v)-s.eye(5)).applyfunc(s.cancel).is_zero_matrix
    # Rotate in the (x1,x4) plane through the angle with half-angle
    # tangent v*t. Check conjugation stays bounded as v tends to 0.
    co, si = (1-v*v*t*t)/(1+v*v*t*t), 2*v*t/(1+v*v*t*t)
    R = s.eye(5)
    R[0, 0], R[0, 3], R[3, 0], R[3, 3] = co, si, -si, co
    T = (M*R*magnify(1/v)).applyfunc(s.cancel)
    assert T.applyfunc(lambda f: f.subs(v, 0)).det() == 1
    assert (T.T*L*T-L).applyfunc(s.cancel).is_zero_matrix
    # A = x1 - h*w crosses the magnified trajectory for p=(t,0,0)
    # at v=t/2 when h=4/5; its log derivative there is nonzero.
    X = M*sphere(s.Matrix([t, 0, 0]))
    f = s.cancel(X[0]/X[4]-h)
    assert s.cancel(f.subs({v:t/2, h:s.Rational(4, 5)})) == 0
    assert s.cancel((v*s.diff(f, v)).subs(v, t/2)) == s.Rational(12, 25)
    # The off-sphere inverse p'(X) is regular near the annulus:
    # its spatial Jacobian vanishes at scale 0 when w+x4 is nonzero.
    u = s.symbols("u0:4")
    W = magnify(1/v)*s.Matrix([*u, 1])
    jac = (W[:4, :]/W[4]).jacobian(u).applyfunc(s.cancel)
    assert jac.applyfunc(lambda f: f.subs(v, 0)).is_zero_matrix
    print("Lorentz scaling, bounded conjugation, inverse Jacobian: verified")
    print("one-parameter crossing v=t/2; signed log derivative 12/25")


def covariance():
    # Use the exact Chow form of the common curve of
    # F=x2²-x3² and G=2*x2*x3. This is the conic x2=x3=0
    # taken four times. Its row polynomial is a conic test to
    # the fourth power. Verify bidegrees and exact row changes.
    P = s.Matrix(s.symbols("p0:5"))
    U = s.Matrix(s.symbols("u0:5"))

    def chow(p, q):
        r = s.Matrix([p[0], p[3], p[4]])
        t = s.Matrix([q[0], q[3], q[4]])
        a, b, c = r.cross(t)
        return (a*a+b*b-c*c)**4

    v, z = s.symbols("v z", positive=True)
    M = magnify(v)
    D = chow(P, U)
    # Compare the base quartic roots of the eighth-degree expressions.
    base = chow(M.T*P, M.T*U).args[0]
    assert s.cancel(base-D.args[0]/v**4) == 0
    # At a real point on the conic, the generic projected root is
    # fourfold; this shows the j=4 test actually sees such a site.
    f = chow(s.Matrix([1, 0, 0, 0, 0]), s.Matrix([0, 0, 0, 1, -1+z]))
    assert s.expand(f).coeff(z, 4) == 16 and s.degree(f) == 8
    assert all(s.expand(f).coeff(z, j) == 0 for j in range(4))
    print("multiplicity-four conic: Chow scaling v^-16, projected jet 4 = 16")


def scales():
    Q = s.Rational
    for m in range(1, 101):
        sm = Q(1, 2**m)
        # Annulus union and central band, including the m=1 boundary.
        assert Q(6, 100)*(2*sm) == Q(12, 100)*sm
        assert sm/100 > 2*sm/1000
        assert Q(12, 100)*sm+2*sm/100 < (2*sm)/2
        assert Q(6, 100)-Q(1, 100) > Q(1, 1000)
        assert Q(12, 100)+Q(2, 100) < Q(1, 2)
        assert sum(Q(1, 100*2**i) for i in range(1, m)) <= Q(1, 100)
    p = Q(16, 3)
    assert (p-4)/4 == Q(1, 3) and p+2*Q(1, 3) == 6
    for k in range(1, 33):
        a = 6+Q(1, 2**k)
        while a < 8:
            alpha = (a-6)/4
            b = (a-2*alpha)/(1-alpha/2)
            assert b-a >= (a-6)/4
            a = b
    print("100 terminal scales, 32 strict-power recurrences; endpoint 16/3")


if __name__ == "__main__":
    hermite()
    secant()
    zoom()
    covariance()
    scales()
