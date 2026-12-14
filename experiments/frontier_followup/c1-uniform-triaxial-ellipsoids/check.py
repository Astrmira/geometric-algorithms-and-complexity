"""Exact symbolic and rational controls, not substitutes for the analytic estimates."""
import sympy as S
from fractions import Fraction as Q
from itertools import product
x,y,h,d,Y,q,r,t,s,L,u,v,a,b,c=S.symbols('x y h d Y q r t s L u v a b c',positive=True)
for f in [S.Integer(1),x-y,S.sqrt(x*y),S.sqrt((1+h*x)*(1-h*y)),S.sqrt((1-x)*(1+y))]:
    assert S.simplify(2*(x+y)*f.diff(x,y)-f.diff(x)-f.diff(y))==0
print('PDE: five exact basis checks')
D=x-y
W=x+y
assert S.expand((1+h*x)*(1-h*y)-(1+h*D/2)**2+h*h*W**2/4)==0
tr=S.series(S.sqrt((1+h*r*x)*(1-h*r*y)),r,0,4).removeO()
assert S.expand(tr-(1+h*D*r/2-h*h*W*W*r*r/8+h**3*D*W**2*r**3/16))==0
assert S.expand((1+d**2*x)*(1-d**2/Y**2)-(1-d**2*(Y**-2-x)/2)**2+d**4*(Y**-2+x)**2/4)==0
print('corner expansion through r^6 and long-neck cancellation exact')
for X,Z,A,B in [
    (r*r*s*s,r*r*t*t,t/(s*s+t*t),s/(s*s+t*t)),
    (s*s,(1-t*t)/d**2,-t/(d*d*s*s+1-t*t),d*d*s/(d*d*s*s+1-t*t)),
    (s*s,r**-2*t**-2,-t**-3/(r*r*s*s+t**-2),r*r*s/(r*r*s*s+t**-2)),
]:
    assert S.simplify(Z.diff(t)/(2*(X+Z))-A)==0
    assert S.simplify(X.diff(s)/(2*(X+Z))-B)==0
axes=(a,b,c)
m=[e*(e-u)*(e-v)/S.prod(e-z for z in axes if z!=e) for e in axes]
poly=S.prod(L-e for e in axes)+sum(z*S.prod(L-j for j in axes if j!=e) for z,e in zip(m,axes))
assert S.cancel(poly-L*(L-u)*(L-v))==0
assert S.cancel(sum(m)-(a+b+c-u-v))==0
assert S.cancel(sum(z/e for z,e in zip(m,axes))-1)==0
print('three coefficient pairs and confocal interpolation exact')
n=0
for A,B in [(1,1),(2,1),(1,2),(1,2**128),(2**128,1)]:
    for u0,v0 in product([Q(0),Q(1,3),Q(1)],[Q(0),Q(1,5),Q(1)]):
        U,V=B*u0,A*v0
        X,Z=(U/B,V/B) if B<=A else (V/A,U/A)
        e=Q(min(A,B),max(A,B))
        q0,q1,q2=(A+U)*(A-V)/(A*A),U*V/min(A,B)**2,(B-U)*(B+V)/(B*B)
        if B>A:q0,q2=q2,q0
        assert (q0,q1,q2)==((1+e*X)*(1-e*Z),X*Z,(1-X)*(1+Z))
        n+=1
print('both gap orderings and all corner types, ratios to 2^128:',n)
