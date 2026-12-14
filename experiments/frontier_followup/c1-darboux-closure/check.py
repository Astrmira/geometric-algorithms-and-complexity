"""Exact rank transition and discriminant controls."""
import sympy as S
from itertools import product
def row(x,y,z):
    q=x*x+y*y+z*z
    return [1,x,y,z,x*x,x*y,x*z,y*y,y*z,z*z,x*q,y*q,z*q,q*q]
r=S.Matrix([row(*p) for p in product(range(5),repeat=3)])
i=r.T.rref()[1]
assert len(i)==14
for k in [12,13,14]:
    assert r[list(i[:k]),:].rank()==k
print("integer evaluation ranks 12, 13, 14 exact")
L=S.diag(1,1,1,1,-1)
for A in [S.diag(1,2,3,4,-S.Rational(5,2)),S.diag(1,2,3,S.Matrix([[0,1],[1,0]]))]:
    B=L*A
    assert S.discriminant(B.charpoly().as_expr())!=0
    print("simple spectrum:",list(B.eigenvals()))
