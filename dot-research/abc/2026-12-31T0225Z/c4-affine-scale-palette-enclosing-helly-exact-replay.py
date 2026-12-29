#!/usr/bin/env python3
"""Exact Fraction witnesses for affine ellipse Helly numbers 4 and 6, arbitrarily narrow gaps."""
from fractions import Fraction as F
from itertools import combinations,product
from random import Random
rng=Random(20261229)
Z=F(0);O=F(1)
def axes(lam,k,base):
    p,q=lam.numerator,lam.denominator
    return base**((p+q)*k),base**((p-q)*k)
def norm(p,sh):return p[0]/sh[0],p[1]/sh[1]
def unnorm(p,sh):return p[0]*sh[0],p[1]*sh[1]
def d2(a,b):return (a[0]-b[0])**2+(a[1]-b[1])**2
def midpoint(a,b):return ((a[0]+b[0])/2,(a[1]+b[1])/2)
def circum(A,B,C):
    a,b=B[0]-A[0],B[1]-A[1];c,d=C[0]-A[0],C[1]-A[1]
    D=2*(a*d-b*c)
    if D==0:return None
    x=(d*(a*a+b*b)-b*(c*c+d*d))/D;y=(a*(c*c+d*d)-c*(a*a+b*b))/D
    return A[0]+x,A[1]+y
def mincircle(P):
    cand=list(P)+[midpoint(a,b) for a,b in combinations(P,2)]
    cand += [v for A,B,C in combinations(P,3) if (v:=circum(A,B,C)) is not None]
    return min((max(d2(p,c) for p in P),c) for c in cand)
def rotate(p):return -p[1],p[0]

def triangle(h):
    assert Z<h<F(1,16)
    L=1-h*h/64;delta=h*h/(4*L)
    P=[(-L,Z),(L,Z),(L-delta,h)]
    y0=h/4+delta*delta/(2*h);center=(Z,y0)
    w3=y0/h;w1=(1-delta*w3/L)/2;w2=1-w1-w3
    w=[w1,w2,w3]
    assert min(w)>0 and sum(w)==1
    assert tuple(sum(v*p[k] for v,p in zip(w,P)) for k in [0,1])==center
    R=d2(P[0],center);assert R>1 and all(d2(p,center)==R for p in P)
    cs=[(h*h,Z),midpoint(P[0],P[2]),(Z,Z)]
    for i,c in enumerate(cs):
        assert d2(c,(Z,Z))<=h*h
        assert all(d2(p,c)<1 for j,p in enumerate(P) if j!=i)
    assert mincircle(P)[0]==R
    return P,cs,R

def six(lam,base):
    a,b=axes(lam,0,base);A,B=axes(lam,2,base);am,bm=axes(lam,1,base)
    alpha=a/A;beta=B/b
    eta=min(1-alpha,1-beta,1-a/am,1-B/bm)/16
    h=min(F(1,32),eta*B/b,eta*bm/b)
    H=min(F(1,32),eta*a/A,eta*am/A)
    P,cP,RP=triangle(h);Q0,cQ0,RQ=triangle(H)
    Q=[rotate(p) for p in Q0];cQ=[rotate(c) for c in cQ0]
    X=[unnorm(p,(a,b)) for p in P]+[unnorm(p,(A,B)) for p in Q]
    assert len(set(X))==6
    assert max(d2(norm(x,(A,B)),(Z,Z)) for x in X[:3])<(1-eta)**2
    assert max(d2(norm(x,(a,b)),(Z,Z)) for x in X[3:])<(1-eta)**2
    checks=0
    for i in range(6):
        sh,c=((a,b),cP[i]) if i<3 else ((A,B),cQ[i-3])
        assert d2(c,(Z,Z))<=eta**2
        for j,x in enumerate(X):
            if i==j:continue
            assert d2(norm(x,sh),c)<1;checks+=1
    assert all(d2(norm(x,(am,bm)),(Z,Z))<1 for x in X);checks+=6
    # Independent minimal enclosing circle at two endpoints, three outside scales.
    for k in [-2,-1,0,2,3,4]:
        val,c=mincircle([norm(x,axes(lam,k,base)) for x in X])
        assert val>1
    assert mincircle([norm(x,(am,bm)) for x in X])[0]<1
    bits=max(max(abs(v.numerator).bit_length(),v.denominator.bit_length()) for p in X for v in p)
    return checks,bits

slopes=list(map(F,["0","1/4","3/4","9/10","99/100"]))
cnt=bits=0
for lam,base in product(slopes,[F(2),F(1025,1024),F(65537,65536)]):
    c,B=six(lam,base);cnt+=c;bits=max(bits,B)
    print("six-point minimal NO",lam,base,"strict true signs",c,"stock bits",B)
print("SIX TOTAL",cnt,"max bits",bits,"independent MEC checks",15*7)

def four(lam):
    for k in range(4,60):
        base=1+F(1,2**k)
        a,b=axes(lam,1,base);A,B=axes(lam,-1,base)
        dd=min(a-1,B-1,1-b,1-A)**2/100
        d=1+dd
        # two horizontal endpoints plus one top/bottom
        v=d-b+dd
        # two vertical endpoints plus one left/right
        h=d-A+dd
        X=[(d,Z),(-d,Z),(Z,d),(Z,-d)]
        centers=[((A,B),(-h,Z)),((A,B),(h,Z)),((a,b),(Z,-v)),((a,b),(Z,v))]
        good=True
        for i,(sh,c) in enumerate(centers):
            for j,x in enumerate(X):
                if j==i:continue
                if d2(norm(x,sh),norm(c,sh))>=1:good=False
        if good:
            assert d>1
            # Full cross forces a>=d and b>=d, incompatible with invariant a^(1-lambda)b^(1+lambda)=1.
            return k
    raise AssertionError("no strict cross witness")
for lam in slopes:print("four-point continuous minimal NO",lam,"dyadic base exponent",four(lam))
# Exact Hessian quadratic form after eliminating the perspective cross term.
count=0
for lam in list(map(F,["0","1/4","3/4","1","5/4","2","11/4","29/10","3"])):
    p=(1-lam)/2
    for _ in range(40):
        z=F(rng.randrange(1,8),rng.randrange(1,8));r=z**p.denominator;rp=z**p.numerator
        C=F(rng.randrange(-8,9),5);a,b,d=[F(rng.randrange(-7,8),3) for i in range(3)]
        Frr=C*C/(2*r**3)-p*(p-1)*rp/r**2;FrC=-C/(2*r**2);FCC=1/(2*r)
        v=Frr*a*a+2*FrC*a*b+FCC*b*b+d*d/2
        s=(b-C*a/r)**2/(2*r)+d*d/2-p*(p-1)*rp*a*a/r**2
        assert v==s
        if 0<p<1 and (a or b or d):assert v>0
        if p<0:assert -p*(p-1)*rp/r**2<0
        count+=1
print("HESSIAN exact Schur quadratic identities",count)
