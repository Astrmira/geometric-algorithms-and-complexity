#!/usr/bin/env python3
"""Exact finite support-removal, correction-density/conditional-decoration, and shell bounds."""
from fractions import Fraction as F
from collections import defaultdict
from random import Random
r=Random(290462)
support=conditional=decorchecks=scalarchecks=shellchecks=0
for _ in range(320):
    V=r.randrange(5,25);G=r.randrange(1,5);C=r.randrange(1,6)
    lab=[r.randrange(C) for _ in range(V)]
    inds=[[r.randrange(7) for _ in range(V)] for _ in range(G)]
    nu=[F(r.randrange(1,20),r.randrange(1,10)) for _ in range(V)]
    active=[r.randrange(2)==1 for _ in range(V)]
    # Every retained hit lies within the true accessible union.
    theta=[F(r.randrange(20),9) if a else F() for a in active]
    restricted=[v if a else F() for v,a in zip(nu,active)]
    assert all(max(F(),t-u)==max(F(),t-v) for t,u,v in zip(theta,nu,restricted))
    support+=1
    # A finite cell-index supply and exact own-group missing scalar density.
    y=[];b=[];rho=[];adds=[F() for _ in range(V)]
    for g in range(G):
        rs=defaultdict(F);ys=defaultdict(F);bs=defaultdict(F)
        for v in range(V):
            k=lab[v],inds[g][v]
            rs[k]+=nu[v]
            ys[k]+=F(r.randrange(20),r.randrange(1,10))
            bs[k]+=F(r.randrange(2),15)
        for key in ys:
            d=max(F(),ys[key]+bs[key]-rs[key])
            candidates=[v for v in range(V) if (lab[v],inds[g][v])==key]
            den=sum((nu[v] for v in candidates),F())
            for v in candidates:
                adds[v]+=d*nu[v]/den
        y.append(ys);b.append(bs);rho.append(rs)
        scalarchecks+=len(ys)
    supply=[a+b for a,b in zip(nu,adds)]
    # For every group reconstruct a random conditional decoration with
    # exactly the desired scalar incidence, using the same final supply.
    for g in range(G):
        den=defaultdict(F);got=defaultdict(F)
        for v in range(V):den[lab[v],inds[g][v]]+=supply[v]
        expected=[]
        for v in range(V):
            k=lab[v],inds[g][v]
            need=y[g][k]+b[g][k]
            z=need*supply[v]/den[k]
            assert z<=supply[v]
            expected.append(z);got[k]+=z
            decorchecks+=1
        assert all(got[k]==y[g][k]+b[g][k] for k in got)
        for _ in range(3):
            weights=[F(r.randrange(15),7) for _ in range(V)]
            assert sum((w*x for w,x in zip(weights,expected)),F())<=sum((w*x for w,x in zip(weights,supply)),F())
            conditional+=1
# Exact Hölder and geometric shell summability comparisons (perfect
# fifth-power masses; width ratio 1/32 gives rational fifth roots).
for _ in range(500):
    xs=[F(r.randrange(0,25),r.randrange(1,20)) for _ in range(r.randrange(1,30))]
    assert sum(xs)**5<=len(xs)**4*sum(x**5 for x in xs)
    # theta_j fifth-root widths decline exactly geometrically.
    z=F(r.randrange(1,20),r.randrange(1,20))
    assert sum((z/2**j for j in range(20)),F())<2*z
    shellchecks+=1
print("MATCH",support,conditional,decorchecks,scalarchecks,shellchecks)
