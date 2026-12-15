"""Exact finite checks for cubic-reduction.md (uses SymPy)."""
from sympy import Matrix, expand, symbols


def row_rank(linear_forms, coordinates):
    return Matrix(linear_forms).jacobian(coordinates).rank()


x = x0, x1, x2, x3, x4 = symbols("x0:5")
t, s, v = symbols("t s v")
A = Matrix([x0, x1, x2])
B = Matrix([x1, x2, x3])
As = Matrix([x0, x1, x3])
Bs = Matrix([x1, x2, x4])
for a, b, rank in [(A, B, 4), (As, Bs, 5)]:
    assert row_rank(a, x) == 3 and row_rank(b-t*a, x) == 3
    assert row_rank(list(a) + list(b), x) == rank
    assert row_rank(list(a) + list(b-t*a), x) == rank
print("rulings: joint row rank 4 for cone, 5 for smooth scroll")


# Even if the scaled polynomial has a nonzero limit after division,
# its restriction to the limiting kernel is still zero.
q = A.cross(B)
Ap = A + s*Matrix([x3, x4, x4])
h = expand(Ap.dot(q)/s)
assert h != 0 and not h.has(s)
ker = {x0: -s*x3, x1: -s*x4, x2: -s*x4}
assert expand(h.subs(ker, simultaneous=True)) == 0
assert expand(h.subs({x0: 0, x1: 0, x2: 0})) == 0
print("moving kernel: nonzero divided cubic restricts to zero")


# Determinant degenerating from four rows of rank four to rank three.
J = Matrix([[0, 0, 0, 1], [0, 0, -1, 0], [0, -1, 0, 0], [1, 0, 0, 0]])/2
T = Matrix([x0, x1+s*x3, x1-s*x3, x2]).jacobian(x)
D = T.T*J*T
assert D.subs(s, 0).rank() == 3 and D.rank() == 4
assert D[:3, :3].det() != 0
assert expand((Matrix(x).T*D*Matrix(x))[0]) == x0*x2-x1**2+s**2*x3**2
print("determinant projection: rank 4 -> 3, fixed invertible Gram block")


# h^n=gamma, h^i=l, h^k=r, h^j=sigma, so j<=2i-k.
# Use doubled exponents to avoid half powers. Check both cost terms,
# the three inverse-pullback estimates, and infinitesimal e/sigma.
cases = 0
for n in range(2, 35):
    for i in range(1, n):
        for k in range(2*i):
            for j in range(1, 2*i-k+1):
                inv = j-4*i-k
                assert min(-2*(k+i), j-4*i, 2*j-4*i) >= inv
                e = 6*n+inv
                assert e-2*j >= 6*(n-i) > 0
                assert e+k >= 6*n-4*i > 2*n
                assert e-2*j+k+j == 6*n-4*i
                cases += 1
print(f"cubic residual: {cases} exponent quadruples")
