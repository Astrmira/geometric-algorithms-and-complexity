"""Finite exact regressions for uniform-four.md. Requires SymPy."""
from itertools import combinations_with_replacement

from sympy import Matrix, Poly, Rational, expand, prod, simplify, symbols


x = x0, x1, x2, x3, x4 = symbols("x0:5")
t, y, s = symbols("t y s")
monomials = [prod(m) for m in combinations_with_replacement(x, 3)]


def cubic(p):
    f = Poly(p, *x)
    return Matrix([f.coeff_monomial(m) for m in monomials])


def mult(q):
    return Matrix.hstack(*(cubic(z * f) for z in x for f in q))


def at(q, p):
    return [expand(f.subs(dict(zip(x, p)), simultaneous=True)) for f in q]


# A doubled nondegenerate quartic with no extra surface.
q = Matrix([x0*x2 - x1**2, x2*x4 - x3**2, x0*x4 - 2*x1*x3 + x2**2])
assert mult(q).rank() == 15
assert at(q, [1, t, t**2, y, 2*t*y-t**4]) == [0, expand(-(y-t**3)**2), 0]
print("three quadrics: multiplication rank 15; transverse length 2 on t != 0")


# A cone and perturbation. The first-order lifted relations restrict
# to independent nonzero cubics modulo the cone, both double along C.
a = Matrix([x0, x1, x2])
b = Matrix([x1, x2, x3])
p = a.cross(b)
r = Matrix([x4**2, -2*x3*x4, x3**2])
assert expand(a.dot(p)) == expand(b.dot(p)) == 0
m = mult(p)
assert m.rank() == 13
assert m.row_join(cubic(a.dot(r))).row_join(cubic(b.dot(r))).rank() == 15
assert at([a.dot(r), b.dot(r)], [1, t, t**2, t**3, y]) == [
    expand((y-t**4)**2), expand(t*(y-t**4)**2)
]
assert at(p, [1, t, t**2, t**3, y]) == [0, 0, 0]
deformed = p + s*r + s**2 * Matrix([0, 0, x4**2])
assert expand(a.dot(deformed) - s*a.dot(r) - s**2*x2*x4**2) == 0
assert mult(deformed.subs(s, Rational(1, 13))).rank() == 15
print("cone: rank 13 -> 15; both leading syzygy defects cut a double quartic")


# Smooth scroll. Preserve w=1 by x0+x2=2. The map M has the
# last two spatial coordinates contracted by s; defect = s^2.
a = Matrix([x0, x1, x3])
b = Matrix([x1, x2, x4])
p = a.cross(b)
assert mult(p).rank() == 13
z = 2/(1+t**2)
line = [z, t*z, t**2*z, y, t*y]
assert all(simplify(v) == 0 for v in at(p, line))
P = Matrix([(1-t**2)/(1+t**2), 2*t/(1+t**2), s*y, s*t*y])
assert simplify(P.dot(P) - 1 - s**2 * (1+t**2)*y**2) == 0
assert simplify(P.diff(y).dot(P.diff(y)) - s**2 * (1+t**2)) == 0
print("smooth scroll: squared ruling speed exactly (1+t^2) s^2")


# Exponents: gamma=h^n, l=h^i, sigma=h^j with 0<j<=2i<2n.
# The scale charge j/2 cancels when returning from the cubic root rule.
cases = 0
for n in range(2, 66):
    for i in range(1, n):
        for j in range(1, 2*i + 1):
            e = 4*n - 2*i
            assert e-j > 0 and (e-j)+j == e and e > 2*n
            cases += 1
print(f"scale inequalities: {cases} exponent triples")
