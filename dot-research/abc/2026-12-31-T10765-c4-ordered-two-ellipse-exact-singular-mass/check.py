#!/usr/bin/env python3
"""Exact rational piecewise-AC order coupling and max-deficit diagonal mass controls."""
from fractions import Fraction as F
from itertools import accumulate
from random import Random
from collections import defaultdict
r=Random(523934)
banks=segments=diagonalchecks=cuts=wedgechecks=productchecks=atoms=0

# AC pressure measures constant densities on consecutive unit cells.
# Quantile inverses are exactly affine on finitely many mass intervals.
def cumul(v):return [F(0)]+list(accumulate(map(F,v)))
def qpieces(v,offset,mass):
    C=cumul(v);out=[]
    for j,a in enumerate(v):
        if a==0:continue
        lo=max(F(0),C[j]-offset)
        hi=min(mass,C[j+1]-offset)
        if lo<hi:out.append((lo,hi,F(j)+(offset-C[j])/a,F(1,a)))
    return out

for k in range(850):
    n=r.randrange(2,22)
    A=[r.randrange(0,20) for _ in range(n)]
    B=[r.randrange(0,20) for _ in range(n)]
    # Some banks have deliberately exact equality on a positive-length prefix.
    if k%3==0:
        cut=r.randrange(1,n)
        B[:cut]=A[:cut]
        # Force stochastic dominance in all other cells for these some banks.
        if k%2==0:
            B=A[:]
            for j in range(cut+1,n):
                z=r.randrange(B[j]+1)
                B[j]-=z;B[r.randrange(cut,j)]+=z
    CA=cumul(A);CB=cumul(B)
    d=max(a-b for a,b in zip(CA,CB));m=CA[-1]-d
    assert 0<=m<=min(CA[-1],CB[-1])
    Dmass=sum(F(a) for j,a in enumerate(A)
              if CA[j]-CB[j]==d and CA[j+1]-CB[j+1]==d)
    pa=qpieces(A,d,m);pb=qpieces(B,F(0),m)
    # Overlay inverse-affine pieces of the two trimmed AC marginals.
    br=sorted({F(0),m}|{v for a,b,c,t in pa+pb for v in (a,b)})
    diag=F()
    for lo,hi in zip(br,br[1:]):
        v=(lo+hi)/2
        xa=next((c,t) for a,b,c,t in pa if a<v<b)
        rb=next((c,t) for a,b,c,t in pb if a<v<b)
        x=lambda z:xa[0]+xa[1]*z
        y=lambda z:rb[0]+rb[1]*z
        assert y(lo)<=x(lo) and y(hi)<=x(hi)
        if y(lo)==x(lo) and y(hi)==x(hi):diag+=hi-lo
        segments+=1
    assert diag==Dmass
    diagonalchecks+=1
    for z in range(n+1):
        if CA[z]-CB[z]==d:
            Ap=max(F(0),CA[z]-d);Bp=min(CB[z],m)
            assert Ap==Bp
            assert CA[z]-Ap==d and CB[z]-Bp==0
            cuts+=1
    banks+=1

# Exact measure wedge extraction from arbitrary finite PSD-order
# matching shape support, with scalar trims of surplus marginals.
for _ in range(300):
    n=r.randrange(2,10)
    supply={(x,y):F(r.randrange(1,20),r.randrange(1,8))
            for x in range(n) for y in range(x+1)} # y<=x
    SA=defaultdict(F);SB=defaultdict(F)
    for (x,y),w in supply.items():SA[x]+=w;SB[y]+=w
    pA={x:F(r.randrange(0,9),8) for x in SA}
    pB={y:F(r.randrange(0,9),8) for y in SB}
    A=[SA[x]*pA[x] for x in range(n)]
    B=[SB[y]*pB[y] for y in range(n)]
    CA=cumul(A);CB=cumul(B);d=max(a-b for a,b in zip(CA,CB));m=CA[-1]-d
    TA={};TB={};common={}
    for (x,y),w in supply.items():
        TA[x,y]=w*pA[x];TB[x,y]=w*pB[y]
        common[x,y]=min(TA[x,y],TB[x,y])
        assert common[x,y]+max(TA[x,y],TB[x,y])==TA[x,y]+TB[x,y]
        assert max(TA[x,y],TB[x,y])<=w
        wedgechecks+=1
    mass=sum(common.values())
    assert CA[-1]+CB[-1]-sum(supply.values())<=mass<=m
    atoms+=1

# Conditional rectangle reallocation keeps both exact submarginals and
# strict order even when original finite coupling was singular diagonal
# within its own product rectangle.
for _ in range(300):
    nx=r.randrange(2,7);ny=r.randrange(2,7)
    old={(x+ny+1,y):F(r.randrange(0,11),7) for x in range(nx) for y in range(ny)}
    m=sum(old.values())
    if not m:continue
    aa=defaultdict(F);bb=defaultdict(F)
    for (x,y),v in old.items():aa[x]+=v;bb[y]+=v
    new={(x,y):a*b/m for x,a in aa.items() for y,b in bb.items()}
    assert all(y<x for x,y in new)
    assert sum(new.values())==m
    for x,a in aa.items():assert sum(v for (xx,y),v in new.items() if xx==x)==a
    for y,b in bb.items():assert sum(v for (x,yy),v in new.items() if yy==y)==b
    productchecks+=1
print("MATCH",banks,segments,diagonalchecks,cuts,wedgechecks,atoms,productchecks)
