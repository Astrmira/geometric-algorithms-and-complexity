#!/usr/bin/env python3
"""Exact native controls for analytic ROOT coefficients, boundary side, prefix isolation and forced diagonal mass."""
from fractions import Fraction as F
from math import comb
from random import Random

r=Random(237019)
rootchecks=boundarychecks=monochecks=prefixchecks=boostchecks=cuts=diagonal=masschecks=0
# h(y)=y/(1-c*y)^11 is exactly the required local target for
# F(x)=x/(1+c*x): h=F^{-1}/(F')^5. Also test general analytic polynomials.
for case in range(120):
    if case<60:
        c=F(r.randrange(-5,6),r.randrange(2,13))
        h=[F(0)]+[F(comb(k+10,10))*c**k for k in range(36)]
        v0=F(1)
    else:
        v0=F(r.randrange(1,6),r.randrange(1,6))
        h=[F(0),v0*v0]+[F(r.randrange(-10,11),r.randrange(1,12)) for _ in range(35)]
    v=[v0]
    for k in range(1,36):
        z=(k+1)*h[k+1]-sum(v[j]*v[k-j]/comb(k,j) for j in range(1,k))
        v.append(z/(2*v0))
    for k in range(36):
        val=sum(v[j]*v[k-j]/comb(k,j) for j in range(k+1))/F(k+1)
        assert val==h[k+1]
        rootchecks+=1
    for k in range(2,36):
        assert sum(F(1,comb(k,j)) for j in range(1,k))<=F(4,k)

# Exact rational projective-coordinate rank-one boundary side orientation.
c,s=F(399,401),F(40,401)
M1=(F(2),F(0),F(0),F(1));M2=(2*c,-s,2*s,c)
def trans(Q,M):
    a,b,d=Q;x,y,z,w=M
    return (a*x*x+2*b*x*z+d*z*z,
            a*x*y+b*(x*w+y*z)+d*z*w,
            a*y*y+2*b*y*w+d*w*w)
def idx(Q,M):
    A,B,D=trans(Q,M);assert A>D
    return 2*B/(A-D)
def mix(Q,C,u):return tuple((1-u)*x+u*y for x,y in zip(Q,C))
C1=(F(1,5),F(0),F(4,5))
prev=None;side=None
for j in range(-50,51):
    n=F(j,10000);den=1+n*n
    R=(1/den,n/den,n*n/den)
    assert R[0]*R[2]-R[1]*R[1]==0
    s0,t0=idx(R,M1),idx(R,M2)
    if prev:
        assert s0>prev[0] and t0>prev[1];monochecks+=1
    prev=s0,t0
    for u in (F(1,1000),F(1,500),F(1,100)):
        Q=mix(R,C1,u)
        assert Q[0]*Q[2]-Q[1]*Q[1]>0 and idx(Q,M1)==s0
        t=idx(Q,M2)
        assert t!=t0
        sig=1 if t>t0 else -1
        if side is None:side=sig
        assert sig==side
        boundarychecks+=1

# Exact prefix isolation and monotone second tail boost on compact
# piecewise-constant origin densities; identity F here tests the purely
# convolution support/monotonicity step independently of analytic root.
def conv(parts,x):
    z=F()
    for a,b,u in parts:
        for c,d,v in parts:
            z+=u*v*max(F(),min(b,x-c)-max(a,x-d))
    return z
for _ in range(100):
    b=F(r.randrange(1,8),20);rmax=2*b;a=2*rmax
    P=(rmax+a)/2;y0=b/4
    M=F(r.randrange(2,30));K=F(r.randrange(2,50))
    g1=[(F(0),a,F(1))];g1b=[(F(0),P,F(1)),(P,a,K)]
    g2=[(F(0),b,F(1))];g2b=[(F(0),y0,F(1)),(y0,b,M)]
    for j in range(31):
        x=rmax*F(j,30)
        assert conv(g1,x)==conv(g1b,x)==x;prefixchecks+=1
        y=b*F(j,30)
        assert conv(g2b,y)>=conv(g2,y)==y;boostchecks+=1
        if y<=y0:assert conv(g2b,y)==y
    # For y=b, positive boosted-boosted convolution contribution.
    assert conv(g2b,b)>M*M*(b-2*y0)

# Rational monotone coupling with exact equal prefix, equal total mass;
# every prefix-cut crossing is zero, hence all prefix mass diagonal.
for _ in range(500):
    n=r.randrange(5,17);k=r.randrange(1,n-2)
    A=[r.randrange(1,20) for i in range(n)]
    B=A[:]
    for j in range(k+1,n):
        d=r.randrange(B[j]+1)
        B[j]-=d;B[r.randrange(k,j)]+=d
    assert sum(A)==sum(B)
    for i in range(n):
        assert sum(B[:i+1])>=sum(A[:i+1])
        if i<k:assert sum(B[:i+1])==sum(A[:i+1])
    aa=A[:];bb=B[:];i=j=0;edges=[]
    while i<n and j<n:
        if aa[i]==0:i+=1;continue
        if bb[j]==0:j+=1;continue
        m=min(aa[i],bb[j]);assert j<=i
        edges.append((i,j,m));aa[i]-=m;bb[j]-=m
    assert sum(m for i,j,m in edges)==sum(A);masschecks+=1
    for z in range(k):
        crossing=sum(m for i,j,m in edges if j<=z<i)
        assert crossing==sum(B[:z+1])-sum(A[:z+1])==0
        cuts+=1
    assert sum(m for i,j,m in edges if i<k and i==j)==sum(A[:k])
    diagonal+=sum(A[:k])
print("MATCH",rootchecks,boundarychecks,monochecks,prefixchecks,boostchecks,cuts,diagonal,masschecks)
