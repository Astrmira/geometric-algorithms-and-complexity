#!/usr/bin/env python3
"""Exact small Bohr-set intersection and scale/band consistency controls."""
from fractions import Fraction as Q
from random import Random
from math import gcd

def split_arc(c,a):
    l=c-a/2;r=c+a/2
    ans=[]
    for k in range(-2,3):
        x=max(Q(0),l+k); y=min(Q(1),r+k)
        if x<y: ans.append((x,y))
    return ans

def bohr(m,c,a):
    I=split_arc(c,a)
    return [((x+k)/m,(y+k)/m) for k in range(m) for x,y in I]

def inter(A,B):
    return sum(max(Q(0),min(r,v)-max(l,u)) for l,r in A for u,v in B)

rng=Random(40773)
checks=0
for i in range(1000):
    m=rng.randint(1,24);n=rng.randint(1,24)
    if m==n:continue
    a=Q(rng.randint(1,49),100);b=Q(rng.randint(1,49),100)
    c=Q(rng.randint(0,99),100);d=Q(rng.randint(0,99),100)
    A=bohr(m,c,a);B=bohr(n,d,b)
    assert sum(r-l for l,r in A)==a
    assert sum(r-l for l,r in B)==b
    q=inter(A,B);g=gcd(m,n)
    assert q<=a*b+min(a/Q(m,g),b/Q(n,g))
    assert q<=a*b+max(a,b)/2
    checks+=1

# Equal small periods: center displacement equals half symmetric difference
# for overlapping equal-length arcs (including phase wrap).
phasechecks=0
for m in (1,2,5,17):
    for a in (Q(1,100),Q(3,100),Q(1,5)):
        for i in range(10):
            c=Q(99,100)
            shift=a*Q(i,10)
            A=bohr(m,c,a);B=bohr(m,(c+shift)%1,a)
            assert 2*a-2*inter(A,B)==2*shift
            phasechecks+=1

# Relative scaling of call deficits and layer-set deficits, general p>1.
for d in range(1,20):
    for k in range(d+1,3*d+1):
        p=Q(k,d);r=1/(2*p-1)
        assert (2*p-2)+(2*p-1)*(r-1)==0
        assert 2*p-2-2*p==-2
        assert (p-1)*r==1-p*r
        assert ((p-1)*r)/(p*r)==(p-1)/p

# Length bands rho^k..rho^(k+2); admissible common target c=1.5*rho^k.
rho=Q(3,2)
for k in range(-30,31):
    lo=rho**k;hi=rho**(k+2);c=Q(3,2)*lo
    assert hi-lo<c<2*lo
    # nonzero uniform normalized strict margins
    assert min(c-(hi-lo),2*lo-c)/max(hi,c)>=Q(1,10)

print("PASS",checks,"exact distinct-frequency small Bohr intersection controls;",phasechecks,"phase coherence controls")
print("PASS rational call/layer scaling and 61 overlapping-level band margins")
