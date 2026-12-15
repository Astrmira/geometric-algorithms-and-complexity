"""Exact algebra regressions for uniform-trace.md; requires SymPy."""
import sympy as S

x, t, z, y, v = S.symbols('x t z y v')


def cuts():
    # Homogeneous binary cut polynomials in affine coordinate x.
    # U may be much larger than the square root of T, yet U -> 0.
    total = 0
    for h, b, a in [(2*x**2+x-1, 3*x**2-x+2, 3),
                    (x*(x-1), 2*x*(x-2), -2),
                    (x**2+1, 3*x**2+2*x+1, 2)]:
        u = 4*x**2+2*x+1
        f, g = 7*x**4+x**3+2*x+1, x**4-x**2+3
        for j in [0, 1, 2]:
            # T=t^4, U=t^j u, g_actual=t^(4-j) g.
            F = h*(a*h+t**j*u)+t**4*f
            G = h*b+t**(4-j)*g
            R = S.Poly(S.resultant(F, G, x), t)
            assert not any(R.nth(i) for i in range(8))
            if j == 0:
                lead = S.resultant(h, b*f-u*g, x)*S.resultant(b, a*h+u, x)
            else:
                k = b**2*f-b*u*g+(a*g**2 if j == 2 else 0)
                lead = a**2*S.resultant(h, k, x)
            assert R.nth(8) == lead
            total += 1
    print("quartic vs cubic-times-conic leading cuts:", total)


def derivatives():
    # W=t, r=t^2, so T W^2=t^6 (two powers better than T).
    # Product at x=0 corrected to vanish in both equations.
    h = x*(x-2)+t
    b = 2*x*(x-3)+2*t
    # H^2 at the site would exceed T, so make the A factor vanish.
    a = h-t
    F = h*a+t**4*x*(x+5)
    G = h*b+t**2*(x-2)
    assert F.subs(x, 0) == G.subs(x, 0) == 0
    w = x**2+1
    R = S.Poly(S.resultant(F+z*w**2, G+v*w**2, x), z, v)
    d1, d2 = R.coeff_monomial(z), R.coeff_monomial(v)
    assert not R.coeff_monomial(1)
    vals = []
    for c in [-3, -1, 0, 1, 3]:
        der = S.Poly(d1-c*d2, t)
        assert der and all(der.nth(i) == 0 for i in range(6))
        vals.append(min(p[0] for p in der.monoms()))
    assert min(vals) == 6
    print("site-collision derivative orders (predicted >=6):", vals)


def branches():
    # Four honest affine sheets l_i on each branch; reconstruct
    # their individual power sums by polynomial traces.
    data = [(1, 2, 3), (4, -1, 2), (2, 3, -1), (-7, 1, -4)]
    for vec in [data, data[:1]*4]:
        ls = [a+b*v+c*y for a, b, c in vec]
        def circle(f):
            return S.rem(S.expand(f), y**2+v**2-1, y)
        equality = []
        for k in range(1, 9):
            plus = sum(a**k for a in ls)
            minus = plus.subs(y, -y)
            m = circle(plus+minus)
            q = circle(y*(plus-minus))
            assert not (m.has(y) or q.has(y))
            assert S.degree(m, v) <= k and S.degree(q, v) <= k+1
            assert circle(y*m+q-2*y*plus) == 0
            if k == 1:
                assert q.subs(v, 1) == q.subs(v, -1) == 0
                first = y*m+q
            if 2 <= k <= 4:
                p = S.expand(4**(k-1)*(y*m+q)*(2*y)**(k-1)-first**k)
                assert p == 0 or S.Poly(p, v, y).total_degree() <= 2*k
                equality.append(circle(p) == 0)
        assert all(equality) == (vec[0] == vec[1])
    # First three power sums alone can fake collapse.
    fake = [1, -1, S.I, -S.I]
    assert [sum(q**i for q in fake) for i in range(1, 5)] == [0, 0, 0, 4]
    # Dimension 17 for degree-eight restrictions to the circle.
    rows = []
    for j in range(-8, 9):
        q = S.Rational(2*j+1, 16)
        a, b = (1-q**2)/(1+q**2), 2*q/(1+q**2)
        assert a*a+b*b == 1 and b
        rows.append([a**i for i in range(9)]+[b*a**i for i in range(8)])
    assert S.Matrix(rows).det(method='domain-ge') != 0
    print("branch moments: both controls; complex fourth moment needed; rank 17")


def zoom():
    # Test powers including r near gamma and a small circle-crossing W.
    count = 0
    for i in range(50, 100):
        for j in range(i+1):
            a, b = S.Rational(i, 100), S.Rational(j, 100)  # r, W powers
            m = 1+2*b-2*a
            d = 1+min(m, m/4)
            assert a+d > 1                 # r z = o(gamma)
            if m <= 0:
                assert d > b              # z = o(W)
                assert a+d-b > 1          # common factor
                assert a+d-2*b > 1        # other normal
            else:
                assert d > 1
            count += 1
    for denominator in [5, 17, 100, 1000]:
        b = S.Rational(1, denominator)
        p = 5-b/2
        steps = 0
        while p <= 6:
            assert p > 5-b
            p = (p-4*b)/(1-b)
            steps += 1
        assert steps < denominator
    print("normal-coordinate exponent cases:", count, "; zoom controls: 4")


if __name__ == '__main__':
    cuts()
    derivatives()
    branches()
    zoom()
