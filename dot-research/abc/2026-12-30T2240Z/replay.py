#!/usr/bin/env python3
"""Exact finite-stock snapping of flat ellipse traces to disks, plus arbitrary-scale bin count."""
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20261229)
def sq(z):return z*z
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def center_halfplane_line(points,raw,L,truth):
    near=[p for p,q in zip(points,raw) if q*q<=eta*eta*dot(L,L)]
    if len(near)<2:
        # Pick a rational parallel separator; sorted raw values of the outside points preserve signs.
        neg=[q for q,t in zip(raw,truth) if t]
        pos=[q for q,t in zip(raw,truth) if not t]
        if not neg:return (set(),"empty",len(near))
        if not pos:return (set(points),"full",len(near))
        assert max(neg)<min(pos)
        shift=(max(neg)+min(pos))/2
        q0=[q-shift for q in raw]
        # t-coordinate may be w⋅p; normal q0 differs from L⋅p only by a constant.
        w=(-L[1],L[0])
        tt=[dot(p,w) for p in points];qq=q0
        t0=F(0);h2=F(0)
    else:
        u,v=near[:2];w=sub(v,u);n=(-w[1],w[0])
        if dot(n,L)<0:n=(-n[0],-n[1])
        assert dot(n,L)>0
        tt=[dot(sub(p,u),w) for p in points]
        qq=[dot(sub(p,u),n) for p in points]
        line=sorted((t,i) for i,(t,q) in enumerate(zip(tt,qq)) if q==0)
        for i,q in enumerate(qq):
            if q!=0:assert truth[i]==(q<0)
        ids=[j for j,(t,i) in enumerate(line) if truth[i]]
        if not ids:
            # Empty selected chord; choose a gap outside the stock.
            end0=line[0][0]-2;end1=line[0][0]-1
        else:
            j,k=ids[0],ids[-1];assert ids==list(range(j,k+1))
            end0=(line[j-1][0]+line[j][0])/2 if j else line[j][0]-1
            end1=(line[k+1][0]+line[k][0])/2 if k+1<len(line) else line[k][0]+1
        t0=(end0+end1)/2;h2=sq((end1-end0)/2)
    H=F(1)
    terms=[sq(t-t0)+q*q-h2 for t,q in zip(tt,qq)]
    for q,c in zip(qq,terms):
        if q: H=max(H,abs(c)/(2*abs(q))+1)
    actual=set()
    for p,q,c in zip(points,qq,terms):
        v=c+2*H*q
        assert v!=0
        if v<0:actual.add(p)
    return actual,"disk",len(near)
def ellipse_trace(points,a,b,h,v,closed):
    L=(-2*h/a**2,-2*v/b**2)
    E=h*h/a**2+v*v/b**2-1
    raw=[dot(L,p)+E for p in points]
    residual=[q+p[0]*p[0]/a**2+p[1]*p[1]/b**2 for q,p in zip(raw,points)]
    truth=[u<=0 if closed else u<0 for u in residual]
    if not any(truth) or all(truth):return None
    assert 2*DD*DD*a/b**2<=eta
    # actual gradient and quadratic remainder certified without square roots
    assert dot(L,L)>=1/a**2
    actual,tag,near=center_halfplane_line(points,raw,L,truth)
    assert actual=={p for p,t in zip(points,truth) if t}
    return near
DD=F(8);eta=F(1,2**(16*(8+1)))
cases=[]
points=[(F(x),F(y)) for x,y in product(range(-8,9),repeat=2)]
big=F(2**212)
for a,b in [(big,big),(2*big,big),(2**20*big,big)]:
    for hh,vv in [(F(0),F(1)),(F(3,5),F(4,5)),(F(1),F(0)),(F(-3,5),F(4,5))]:
        # Exact near-boundary coefficient plus small rational offsets.
        for shift in [F(0),F(1,3),F(1,2),F(1,2**180)]:
            cases.append((a,b,a*hh+shift,b*vv+shift))
    # Explicit rational chord width ≈1.3 along the y=0 row.
    w=F(13,10);cases.append((a,b,F(1),b-w*w*b/(2*a*a)))
count=signs=multi=single=none=0
for a,b,h,v in cases:
    for closed in [False,True]:
        z=ellipse_trace(points,a,b,h,v,closed)
        if z is None:continue
        count+=1;signs+=len(points);multi+=z>=2;single+=z==1;none+=z==0
print("exact snapped disk traces",count,"all physical ellipse/disk sign comparisons",signs,"near-line 2+",multi,"single",single,"none",none)
# Arbitrary common logarithmic scale: exact exponent windows on both sides.
# Use B=8-bit stock thresholds in log base two for simple exact accounting.
from math import ceil
B=8
s0=6*B+6
low=-5*B-5
high=18*B+22
coverage=0
for lam in map(F,["0","1/2","1","5/4","2","11/4","29/10"]):
    for c in [-10**6,-1000,0,1000,10**6]:
        # central s in [-s0,s0], then each residual log-radius in [low,high].
        P=(F(c-high)/(3-lam),F(c-low)/(3-lam))
        N=(F(low-c)/(3+lam),F(high-c)/(3+lam))
        assert P[1]-P[0] == F(high-low)/(3-lam)
        assert N[1]-N[0] == F(high-low)/(3+lam)
        # Representative points around each threshold; classify exact log-radius.
        for q in [F(-s0),F(s0),P[0]-1,P[0],P[1],P[1]+1,N[0]-1,N[0],N[1],N[1]+1,F(-10**7),F(10**7)]:
            if abs(q)<=s0:continue
            lr=c+(lam-3)*q if q>0 else c+(lam+3)*q
            J=P if q>0 else N
            assert (low<=lr<=high)==(J[0]<=q<=J[1])
            coverage+=1
print("arbitrary scale exact log-window checks",coverage)
