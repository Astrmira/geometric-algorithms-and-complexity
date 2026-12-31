#!/usr/bin/env python3
"""Exact short-window dominance, actual-minima reduction bookkeeping controls."""
from fractions import Fraction as F
from random import Random
r=Random(882706)
stocks=chains=univ=margin=badchecks=blockchecks=invchecks=0
A=F(3);eps=F(1,7)

# scalar window, group, sign, actual threshold, special universal target
def dominates(J,I):
    a,b,g,s,T,U=J
    c,d,h,t,V,W=I
    return g==h and s==t and c<=a<b<=d and (a,b)!=(c,d) and (W or T<=V-eps)
def mins(rows):
    return {i for i,I in enumerate(rows) if not any(dominates(J,I) for J in rows)}
for _ in range(700):
    rows=[]
    for k in range(r.randrange(12,90)):
        a=F(r.randrange(-30,101),10);b=a+F(r.randrange(1,31),10)
        g=r.randrange(3);s='+' if g!=2 else r.choice(['+','-'])
        U=(g==0 and r.randrange(5)==0)
        T=F(1) if U else F(r.randrange(1,21),21)
        rows.append((a,b,g,s,T,U))
    raw=mins(rows)
    for i,I in enumerate(rows):
        j=i
        for step in range(len(rows)):
            q=next((k for k,J in enumerate(rows) if dominates(J,rows[j])),None)
            if q is None:break
            assert rows[q][1]-rows[q][0]<rows[j][1]-rows[j][0]
            j=q
        assert j in raw
        J=rows[j];x=(J[0]+J[1])/2
        assert I[0]<x<I[1] and I[2:4]==J[2:4]
        if i!=j:
            if I[5]:univ+=1
            else:
                assert J[4]+eps<=I[4]
                u=J[4]+eps/4
                assert u<=I[4]-eps/2
                margin+=1
        chains+=1
    bad={i for i in range(len(rows)) if r.randrange(7)==0}
    goodidx=[i for i in range(len(rows)) if i not in bad]
    good=[rows[i] for i in goodidx]
    goodmin={goodidx[i] for i in mins(good)}
    # Any good newly minimal window must contain a removed dominator,
    # hence its start belongs to neighboring physical length-A bins.
    binsbad={int(rows[j][0]//A) for j in bad}
    affected={i for i,I in enumerate(rows) if any(abs(int(I[0]//A)-z)<=2 for z in binsbad)}
    for i in goodmin-raw:
        assert any(dominates(rows[j],rows[i]) for j in bad)
        assert i in affected
    assert abs(len(goodmin)-len(raw))<=len(bad)+len(affected)
    badchecks+=1
    # Local block-contained minimal counts agree with the global statuses.
    B=F(r.randrange(4,12))
    blocks=range(int(min(I[0] for I in rows)//B),int(max(I[1] for I in rows)//B)+1)
    seen=set()
    for z in blocks:
        ids=[i for i,I in enumerate(rows) if z*B<=I[0] and I[1]<=(z+1)*B]
        local={ids[j] for j in mins([rows[i] for i in ids])}
        assert local==raw.intersection(ids)
        seen|=local;blockchecks+=1
    crossing={i for i,I in enumerate(rows) if I[1]>(int(I[0]//B)+1)*B}
    assert raw-seen<=crossing and not seen-raw
    stocks+=1

# Conditional binomial falling factorial never inflates Poisson count;
# normalized fixed-order factor tends to one by a union-bound identity.
for n in (100,1000,10000,100000):
    for k in range(1,15):
        q=F(1)
        for j in range(k):q*=F(n-j,n)
        assert 0<=1-q<=F(k*(k-1),2*n)
        invchecks+=1
print("MATCH",stocks,chains,univ,margin,badchecks,blockchecks,invchecks)
