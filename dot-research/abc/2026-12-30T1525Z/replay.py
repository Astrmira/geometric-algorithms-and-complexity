#!/usr/bin/env python3
"""Exact ellipse containment criterion and prime-circle diameter controls."""
from fractions import Fraction as F
from itertools import product

def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def rot(t,p):
    c,s=unit(t); x,y=p
    return (c*x-s*y,s*x+c*y)
def cov(a,b,t):
    c,s=unit(t)
    return (a*a*c*c+b*b*s*s,(a*a-b*b)*c*s,a*a*s*s+b*b*c*c)
def sc(f,M):return tuple(f*x for x in M)
def sub(A,B):return tuple(x-y for x,y in zip(A,B))
def psd(M):
    a,b,c=M
    return a>=0 and c>=0 and a*c-b*b>=0
def power(a,b,t,p):
    x,y=rot(-t,p)
    return x*x/(a*a)+y*y/(b*b)
ts=(F(0),F(1,16),F(1,8),F(1,4),F(1,2),F(1),F(2),F(4))
radii=tuple(map(F,(1,2,3,5,16)))
inner=(F(1,4),F(2,3),F(3,4),F(7,8),F(31,32))
comparisons=positive=innerchecks=0
for K,r,t,u in product(radii,inner,ts,ts):
    A=cov(K,F(1),t);B=cov(K,F(1),u)
    c,s=unit(t);d,e=unit(u)
    sin2=(c*e-s*d)**2
    # Exact sinh(D)^2/sinh(log K)^2, or automatic if K=1.
    ok=(K==1 or (K-1/K)**2*sin2<=(1/r-r)**2)
    actual1=psd(sub(B,sc(r*r,A)))
    actual2=psd(sub(A,sc(r*r,B)))
    assert ok==actual1==actual2
    comparisons+=1
    if ok:
        positive+=1
        for z in ts:
            x,y=unit(z)
            p=rot(t,(r*K*x,r*y))
            assert power(K,1,t,p)==r*r and power(K,1,u,p)<=1
            innerchecks+=1
print("Exact angular containment comparisons",comparisons,
      "positive pairs",positive,"actual shrunken boundary tests",innerchecks)

subsets=diamchecks=0
for p in (3,5,7,11,13,17):
    mx=[0]*(p//2+1)
    # Enumerate subsets, independently compute largest circular pair distance.
    dist=[[min((i-j)%p,(j-i)%p) for j in range(p)] for i in range(p)]
    for bits in range(1<<p):
        vs=[i for i in range(p) if bits>>i&1]
        size=len(vs);m=max((dist[i][j] for i in vs for j in vs),default=0)
        mx[m]=max(mx[m],size);subsets+=1
    for h in range(p//2):
        # h < p/2, but excluding h=floor(p/2) where each pair passes.
        assert max(mx[:h+1])==h+1
        diamchecks+=1
print("Prime circle exhaustive subsets",subsets,"proper diameter maxima",diamchecks)
print("All exact approximate angular chain-width controls passed.")
