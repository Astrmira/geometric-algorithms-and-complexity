#!/usr/bin/env python3
"""Exact Helly controls for positive concave weak opposing shape laws."""
from fractions import Fraction as F
from itertools import product
Z=F(0);O=F(1)
def residual(P,r,W,h=Z,v=Z):
    x,y=P;return r*(x-h)**2+(y-v)**2-W(r)
def Wlin(r):return r+1
def Wpiece(r):return min(r+1,F(14,9)+r/8)
A=[(O,O),(-O,-O),(F(5,3),Z),(Z,-F(5,4))]
r0=F(9,16)
assert all(residual(q,r0,Wlin)==0 for q in A)
for idx,rr in [(2,r0-F(1,100)),(3,r0+F(1,100))]:
    assert rr!=r0
    assert all(residual(A[j],rr,Wlin)<=0 for j in [0,1,idx])
    assert residual(A[idx],rr,Wlin)<0
assert all(residual(q,r,Wlin)==0 for q in A[:2] for r in [F(1,100),r0,F(2),F(100)])
count=0
for skip,g in [(1,(F(2),-O)),(0,(O,F(-2)))]:
    for i in range(3,32):
        eps=F(1,1<<i);h,v=[x*eps for x in g];r=r0+eps*eps
        if all(residual(q,r,Wlin,h,v)<0 for j,q in enumerate(A) if j!=skip):
            assert r!=r0;count+=3;break
    else:raise AssertionError("closed missing scale triples")
# Flat minimally infeasible normalized triangle; exact positive barycentric certificate.
def flat(h):
    L=1-h*h/64;d=h*h/(4*L)
    P=[(-L,Z),(L,Z),(L-d,h)]
    y=h/4+d*d/(2*h);R=L*L+y*y
    w3=y/h;w1=(1-(d/L)*w3)/2;w2=1-w1-w3
    wt=(w1,w2,w3);assert R>1 and all(x>0 for x in wt)
    assert sum(wt)==1 and sum(w*x for w,(x,y) in zip(wt,P))==0 and sum(w*v for w,(u,v) in zip(wt,P))==y
    assert all(x*x+(v-y)**2==R for x,v in P)
    centers=[(h*h,Z),(-d/2,h/2),(Z,Z)]
    for i,(u,v) in enumerate(centers):
        assert all((x-u)**2+(y-v)**2<1 for j,(x,y) in enumerate(P) if i!=j)
    return P,centers
def scale(P,a,b,rotate=False):
    return [(a*(-y if rotate else x),b*(x if rotate else y)) for x,y in P]
def gap(W,a0,b0,a1,b1,r_m):
    # r0<r1, a0>a1, b0<b1.
    r0=(b0/a0)**2;r1=(b1/a1)**2
    assert r0<r_m<r1 and a0>a1 and b1>b0
    assert W(r0)==b0*b0 and W(r1)==b1*b1
    for k in range(5,240,4):
        h=F(1,1<<k);T,C=flat(h)
        A=scale(T,a1,b1);B=scale(T,a0,b0,True)
        assert len(set(A+B))==6
        CA=scale(C,a1,b1);CB=scale(C,a0,b0,True)
        if not all(residual(q,r_m,W)<0 for q in A+B):continue
        if not all(residual(q,r1,W,*c)<0 for i,c in enumerate(CA) for j,q in enumerate(A+B) if j!=i):continue
        if not all(residual(q,r0,W,*c)<0 for i,c in enumerate(CB) for j,q in enumerate(B+A) if j!=i):continue
        return k,36,12
    raise AssertionError("gap witness")
# W=r+1 rational axes via rational Pythagorean ratio t=(u-u^-1)/2.
def axes(u):
    b=(u+1/u)/2;t=(u-1/u)/2
    return b/t,b
tot=[0,0]
for u,v in [(F(2),F(3)),(F(2),F(2)+F(1,2**16)),(F(2),F(2)+F(1,2**40))]:
    a0,b0=axes(u);a1,b1=axes(v);r_m=((b0/a0)**2+(b1/a1)**2)/2
    q=gap(Wlin,a0,b0,a1,b1,r_m)
    tot=[a+b for a,b in zip(tot,q[1:])]
    print("linear gap",u,v,"height denom exponent, strict physical signs, normalized triangle signs",q)
q=gap(Wpiece,F(5,3),F(5,4),O,F(4,3),O)
tot=[a+b for a,b in zip(tot,q[1:])]
print("piecewise affine gap",q)
print("TOTAL",tot,"weak flat-piece closed omitted-scale strict comparisons",count,"plus explicit four-site equalities")
