#!/usr/bin/env python3
"""Symbolic valency-degree identity and exact Whitney disk-cover controls."""
import sympy as S
from fractions import Fraction as F
from itertools import product
x,y,w=S.symbols('x y w')
coeff=S.symbols('a:10')
mons=[1,x,y,x*x,x*y,y*y,x**3,x*x*y,x*y*y,y**3]
P=sum(a*b for a,b in zip(coeff,mons))
Py=S.diff(P,y);Px=S.diff(P,x)
N=S.expand(6*Py**3-S.Rational(2,3)*Px**2*Py+S.diff(P,x,2)*Py**2-2*S.diff(P,x,y)*Px*Py+S.diff(P,y,2)*Px**2)
assert S.Poly(N-w*Py**3,x,y).total_degree()==6
print("generic total cubic: numerator/preimage polynomial degree 6; Bezout 3*6=18")
# A shrinking-domain implicit cubic with bounded curvature, unbounded physical third derivative,
# and a complex pole safely outside the relative disk. The symbolic preimage equality is exact.
lam=S.Rational(1)
m=6-2*lam**2/3
t,d=S.symbols('t d', positive=True)
z=x/t
g=-lam*x+m*x*x/2+d*t*t*(-1/(z+2)+S.Rational(1,2)-z/4)
P0=S.expand((x+2*t)*(y+lam*x-m*x*x/2-d*t*t/2+d*t*x/4)+d*t**3)
assert S.Poly(P0,x,y).total_degree()==3
assert S.simplify(P0.subs(y,g))==0
P0y=S.diff(P0,y);P0x=S.diff(P0,x)
N0=6*P0y**3-S.Rational(2,3)*P0x**2*P0y+S.diff(P0,x,2)*P0y**2-2*S.diff(P0,x,y)*P0x*P0y+S.diff(P0,y,2)*P0x**2
h=6-S.Rational(2,3)*S.diff(g,x)**2-S.diff(g,x,2)
assert S.simplify(h-(N0/P0y**3).subs(y,g))==0
assert S.simplify(S.diff(g,x,3).subs(x,0)-3*d/(8*t))==0
assert S.simplify(S.diff(g,x,2)-(m-2*d/(z+2)**3))==0
num,den=S.fraction(S.cancel(h-w))
assert S.Poly(num,x).degree()<=18
print("shrinking cubic exact h preimage numerator degree",S.Poly(num,x).degree(),"and g'''(0)=3d/(8t)")
# Directed splitting of a real interval away from a fixed finite complex set.
def cover(a,b,pts):
    pending=[(a,b)];done=[];splits=0
    while pending:
        l,r=pending.pop();span=r-l;c=(l+r)/2
        d2=min((c-u)**2+v*v for u,v in pts)
        if 4*span*span<=d2:
            done.append((l,r))
        else:
            pending.extend([(l,c),(c,r)]);splits+=1
    done.sort();assert len(done)==splits+1
    assert done[0][0]==a and done[-1][1]==b
    assert all(v==u for (_,v),(u,_) in zip(done,done[1:]))
    for l,r in done:
        c=(l+r)/2
        assert all((c-u)**2+v*v>=4*(r-l)**2 for u,v in pts)
    return len(done)
total=0
for k in [3,8,16,32,64]:
    sep=F(1,2**k)
    pts=[(F(0),sep),(F(1,3),sep/2),(F(1),-sep)]
    n=cover(F(0),F(1),pts)
    assert n<=1+10*len(pts)*(k+3)
    print("complex separation exponent",k,"valid disks",n)
    total+=n
print("TOTAL exact disk segments",total)

# Countercontrol: the irreducible near-node family has a genuine simple real branch point
# strictly inside the disk centered at t/2 of radius t, just left of the real graph.
counter=0
for lam0,k in product([F(1,4),F(1),F(2),F(11,4)], [4,8,16,32]):
    m0=6-F(2,3)*lam0*lam0
    e=F(1,2**k);t0=e**8;ep=e**9;A=e**28
    l,r=e**14,2*e**14
    assert 0<l<r<ep/3 and ep<t0/2
    def discr(H):return H*H+2*m0*H*(H-ep)**2-4*A
    # On [l,r], H<ep/3, so (H−ep)(3H−ep)>0, giving Δ'>0.
    assert discr(l)<0<discr(r)
    assert (r-ep)*(3*r-ep)>0
    assert abs((l-ep)-t0/2)<t0 and abs((r-ep)-t0/2)<t0
    counter+=1
print("actual simple nodal branch point countercontrols",counter)
