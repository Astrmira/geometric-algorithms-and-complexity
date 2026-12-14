"""Exact exponent and nonrational branch controls, complementary to proofs."""
from fractions import Fraction as Q
import sympy as S
x,y,z=S.symbols('x y z')
P=y**3+y-x**5+x
W=S.resultant(P,S.diff(P,y)*z+S.diff(P,x),y)
assert W!=0 and S.degree(W,z)==3
assert S.discriminant(P,y)!=0
assert S.resultant(P,1+x*x+y*y,y)!=0
print("implicit derivative, discriminant, square-root exceptions verified")
# With ratio t=v^q and exponent p/q, the increment quotient is
# (1-v^p)/(1-v^q); it lies between min(1,p/q) and max(1,p/q).
count=0
for p in range(1,11):
    for q in range(1,11):
        for v in map(lambda i:Q(i,31),range(31)):
            A=(1-v**p)/(1-v**q)
            assert min(1,Q(p,q))<=A<=max(1,Q(p,q))
            count+=1
print("power controls, including concave branches:",count)
for d in range(1,16):
    G=x**d
    assert G.diff(x,d).subs(x,0)==S.factorial(d)
    assert all(G.diff(x,j).subs(x,0)==0 for j in range(d))
print("disk order d sharpness controls: 1..15")
