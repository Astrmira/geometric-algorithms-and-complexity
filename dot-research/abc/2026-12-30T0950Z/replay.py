#!/usr/bin/env python3
"""Exact R^3 Minkowski-ordered ellipsoid disconnected strict trace."""
from fractions import Fraction as F
def circle(t):return (F(1)-t*t)/(F(1)+t*t),2*t/(F(1)+t*t)
u,z=circle(F(1,30))
v,w=circle(F(1,20))
c=F(3);r=F(3,2);d=F(1,1000)
A=u*u/(1-(z-c)**2/(c*c))
B=v*v/(1-(w-c)**2/(c*c))
S=(A,B,c*c)
lo=min(S);hi=max(S)
assert lo>0 and lo*lo>r*r*hi
assert 0<z<w<1 and u>0 and v>0
base=[(s*u,F(0),z) for s in (-1,1)]+[(F(0),s*v,w) for s in (-1,1)]
def ell(X,center,S):return sum((x-y)**2/s for x,y,s in zip(X,center,S))
def pert(X,k):return (k*X[0],k*X[1],X[2])
zero=(F(0),)*3;shift=(F(0),F(0),c)
for p in base:
    assert ell(p,zero,(1,1,1))==1 and ell(p,shift,S)==1
    for k in (1-d,1+d):
        q=pert(p,k)
        dist2=sum((x-y)**2 for x,y in zip(q,p))
        assert dist2<d*d
        a=ell(q,zero,(1,1,1));b=ell(q,shift,S)
        if k<1:assert a<1 and b<1
        else:assert a>1 and b>1
# Four affinely independent common boundary points:
det=4*u*v*(w-z)
assert det!=0
# Every radius-r center realizing the paired signs would have |c|_1 < bound.
bound=d*(r/u+r/v+2*r/(w-z))
assert 1+bound<r-d
print("unit-circle rational coordinates",u,z,v,w)
print("outer ellipsoid squared semiaxes",*S)
print("positive-curvature summand control",lo*lo-r*r*hi)
print("affine determinant",det)
print("all endpoint strict signs",16)
print("center L1 upper bound",bound)
print("impossible reverse-triangle gap",r-d-1-bound)
print("All exact rational R^3 chain and eight-site strict trace controls passed.")
