#!/usr/bin/env python3
"""Exact native controls for finite correction, exceptional lifts, and PSD open-window perturbation.
Analytic measure/Poisson/geometry arguments are proved in proof.md, not inferred from these controls.
"""
from fractions import Fraction as F
from collections import defaultdict
from random import Random

r=Random(6293107)
correction=deficitchecks=losschecks=liftchecks=psdchecks=indexchecks=roundchecks=0

# Finite measure bookkeeping, with adaptive per-group sub-supplies, exact-index
# transport, deterministic label partition, discarded assignments and fallbacks.
for case in range(400):
    G=r.randrange(1,5); L=r.randrange(2,7); V=r.randrange(6,22)
    labels=[r.randrange(L) for _ in range(V)]
    inds=[[r.randrange(5) for _ in range(V)] for _ in range(G)]
    nu=[F(r.randrange(1,20),r.randrange(1,8)) for _ in range(V)]
    additions=[F(0) for _ in range(V)]
    reqs=[]
    for g in range(G):
        eta=[m*F(r.randrange(9),8) for m in nu]
        # Move submass only to a site of SAME g coordinate.
        flow=eta[:]
        for v in range(V):
            w=r.choice([j for j in range(V) if inds[g][j]==inds[g][v]])
            x=eta[v]*F(r.randrange(4),7)
            flow[v]-=x;flow[w]+=x
        assert sum(flow)==sum(eta) and min(flow)>=0
        excess=sum(max(F(0),flow[v]-eta[v]) for v in range(V))
        kept=[f*F(r.randrange(4,9),8) for f in flow]
        # A removed hit can have more than one assigned demand; charge
        # exact fallback mass for every lost demand, not just lost shape.
        lost=sum((flow[v]-kept[v])*r.randrange(1,6) for v in range(V))
        y=defaultdict(F);rho=defaultdict(F);b=defaultdict(F)
        for v in range(V):
            k=(labels[v],inds[g][v])
            y[k]+=kept[v];rho[k]+=nu[v]
        # Every fallback count has a physically realized label/index.
        arms=r.randrange(1,3)
        for w in r.sample(range(V),arms):
            key=(labels[w],inds[g][w])
            y[key]+=lost/arms
            b[key]+=F(1,17)
        d={}
        for k in set(y)|set(rho)|set(b):
            d[k]=max(F(),y[k]+b[k]-rho[k])
            if d[k]:
                candidates=[v for v in range(V) if (labels[v],inds[g][v])==k]
                assert candidates
                additions[candidates[0]]+=d[k]
            deficitchecks+=1
        assert sum(d.values())<=excess+lost+F(arms,17)
        losschecks+=1
        reqs.append((y,b))
    supply=[u+d for u,d in zip(nu,additions)]
    for g,(y,b) in enumerate(reqs):
        z=defaultdict(F)
        for v in range(V):z[labels[v],inds[g][v]]+=supply[v]
        for k in set(y)|set(b):
            assert z[k]>=y[k]+b[k]
            correction+=1

# Graph-lift redistribution at an ellipse round matrix: own coordinate exact,
# all other groups cannot use mass over the exceptional fixed scalar point.
for k in range(100):
    masses=[F(r.randrange(1,20),r.randrange(1,9)) for _ in range(7)]
    # Each old lift j<4 maps into a distinct tiny ray lift j+7 preserving
    # its own angular coordinate, other-group policy mass there is zero.
    own=[m*F(r.randrange(9),8) for m in masses]
    oth=[F(0) if j<4 else masses[j]*F(r.randrange(9),8) for j in range(7)]
    def push(src):
        out=[F(0) for _ in range(11)]
        for j,v in enumerate(src):out[j+7 if j<4 else j]+=v
        return out
    supply,got,other=map(push,(masses,own,oth))
    assert sum(supply)==sum(masses)
    assert all(u<=v for u,v in zip(got,supply))
    assert all(u<=v for u,v in zip(other,supply))
    assert other[4:7]==oth[4:7] and not any(other[7:])
    for old in range(4):
        assert got[old+7]==own[old];liftchecks+=1

# Exact trace-plane interpolation from arbitrary PSD rank-one shapes to
# cell-interior SPD, preserving many strict interval memberships.
def trans(Q,M):
    a,b,d=Q
    x,y,z,w=map(F,M)
    return (a*x*x+2*b*x*z+d*z*z,
            a*x*y+b*(x*w+y*z)+d*z*w,
            a*y*y+2*b*y*w+d*w*w)
def mix(Q,R,t):
    return tuple((1-t)*a+t*b for a,b in zip(Q,R))
def dot(u,v):return u[0]*v[0]+u[1]*v[1]
def cr(u,v):return u[0]*v[1]-u[1]*v[0]
def anis(Q):a,b,d=Q;return a-d,2*b
Ms=[(1,0,0,1),(1,1,0,1),(2,1,1,1),(1,-1,1,2),(3,1,1,1)]
for _ in range(280):
    x,y=r.randrange(1,16),r.randrange(-15,16) or 1
    a,b,d=F(x*x,x*x+y*y),F(x*y,x*x+y*y),F(y*y,x*x+y*y)
    Q=(a,b,d)
    R=(F(3,7),F(1,9),F(4,7))
    assert a*d-b*b==0 and R[0]*R[2]-R[1]**2>0
    # Each target interval is actual open in one scalar map (ratios use
    # monotone log equivalent; angular windows specified by rational cone).
    demands=[]
    for M in Ms:
        A,B,D=trans(Q,M)
        gap=F(1,r.randrange(3,1001))
        if A>0 and D>0:
            v=D/A;demands.append((M,'h',v-gap,v+gap))
        if D>0:
            v=-B/D;demands.append((M,'p',v-gap,v+gap))
        v=anis((A,B,D));assert dot(v,v)>0
        demands.append((M,'e',v,gap))
    for j in range(1,200):
        P=mix(Q,R,F(1,2**j))
        assert P[0]+P[2]==1 and P[0]*P[2]-P[1]**2>0
        ok=True
        for M,typ,u,v in demands:
            A,B,D=trans(P,M)
            if typ=='h':ok &= A>0 and u<D/A<v
            elif typ=='p':ok &= D>0 and u<-B/D<v
            else:
                z=anis((A,B,D));ok &= dot(u,z)>0 and abs(cr(u,z))<v*dot(u,z)
        if ok:break
    assert ok
    psdchecks+=1;indexchecks+=len(demands)

# Actual circle-equation round lift -> same exact angular family SPD.
# Selected contacts on the unit circle reflected about axis n=(1,0).
for t in [F(i,13) for i in range(1,30)]:
    c=(1-t*t)/(1+t*t);u=2*t/(1+t*t)
    assert c*c+u*u==1 and u>0
    for e in (F(1,31),F(1,7),F(3,5),F(9,10)):
        A=(1-e)/2+e;D=(1-e)/2;delta=A-D
        assert delta==e and A*D>0 and A+D==1
        # F=delta(x-c)^2+D(|z|^2-1); strict for all outside
        # circle samples, and on circle except the selected pair.
        for q in [F(j,17) for j in range(-26,27)]:
            x=(1-q*q)/(1+q*q);y=2*q/(1+q*q)
            val=delta*(x-c)**2+D*(x*x+y*y-1)
            assert (val==0)==(x==c and abs(y)==u)
            for scale in (F(11,10),F(2)):
                X,Y=x*scale,y*scale
                assert delta*(X-c)**2+D*(X*X+Y*Y-1)>0
            roundchecks+=1
        # Exact actual contact angular second derivative 2 delta u².
        assert 2*delta*u*u>0

print("MATCH",correction,deficitchecks,losschecks,liftchecks,psdchecks,indexchecks,roundchecks)
