"""Independent PDE, finite interpolation and strip-combinatorics controls."""
from itertools import combinations
from fractions import Fraction as Q
from math import prod
import sympy as S
R,T=S.symbols('R T')
x=(R*T-1/(R*T))/2
y=(R/T-T/R)/2
u=(R**2*T**2-1)/(R**2*T**2+1)
v=(R**2-T**2)/(R**2+T**2)
def ds(g):return R*S.diff(g,R)/2
def dt(g):return T*S.diff(g,T)/2
a,b=(u+v)/4,(u-v)/4
assert S.cancel(a*b-dt(a)-3*(u*u-v*v)/16)==0
for F in (S.Integer(1),x,y,x*y,x*x+y*y+x*x*y*y):
    assert S.cancel(ds(dt(F))-a*dt(F)-b*ds(F))==0
    assert max(S.Poly(S.expand(R**4*T**4*F),R,T).degree_list())<=8
eps=Q(3,16)*Q(1,2)**2
assert eps<Q(1,16) and Q(1,2)-eps>Q(2,5)
count=0
for l in combinations(range(10),3):
    for r in combinations(range(10),3):
        if not (l[0]<r[0]<=l[1]<r[1]<=l[2]<r[2]):continue
        for a0 in range(l[0],l[2]+1):
            for b0 in range(r[0],r[2]+1):
                if a0>b0 or (a0<l[1] and b0>r[1]) or (a0>l[1] and b0<r[1]):continue
                assert r[0]<=a0<=l[2] or r[0]<=b0<=l[2]
                count+=1
z=S.Symbol('z')
nodes=[S.Rational(j,8) for j in range(9)]
basis=[S.Poly(prod((z-b)/(a-b) for b in nodes if b!=a),z) for a in nodes]
assert all(sum(L.eval(a)*b**k for L,b in zip(basis,nodes))==a**k for k in range(9) for a in nodes)
assert all(sum(L.as_expr()*b**k for L,b in zip(basis,nodes)).expand()==z**k for k in range(9))
M=max(sum(abs(L.nth(k)) for L in basis) for k in range(9))
print('gauge identity and all five basis functions exact; strip intermediate intervals',count)
print('degree-eight Lagrange coefficient bound',M,'; powers 0..8 exact')
