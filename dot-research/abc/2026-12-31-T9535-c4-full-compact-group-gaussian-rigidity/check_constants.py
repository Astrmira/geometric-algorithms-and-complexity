#!/usr/bin/env python3
"""Finite-group exact algebra controls (not tests of connected-group inverse theorems)."""
from fractions import Fraction as Q
from random import Random
from itertools import product

rng=Random(950103)
metric_checks=project_checks=0
for N,M in ((5,4),(7,3),(8,5),(9,3)):
    X=list(product(range(N),range(M))); n=N*M
    def add(x,y):return ((x[0]+y[0])%N,(x[1]+y[1])%M)
    def sub(x,y):return ((x[0]-y[0])%N,(x[1]-y[1])%M)
    for k in range(36):
        A=set(rng.sample(X,1+rng.randrange(n-1)))
        u={x:Q(x in A) for x in X}
        a=Q(len(A),n)
        d={t:sum(abs(u[x]-u[sub(x,t)]) for x in X)/n for t in X}
        V={t:sum(u[x]*u[sub(x,t)] for x in X)/n for t in X}
        assert all(d[t]==2*(a-V[t]) for t in X)
        for x in X:
            for y in X:
                assert d[add(x,y)]<=d[x]+d[y]
                metric_checks+=1
        for eps in (Q(1,10),Q(1,4),Q(2,5)):
            B={t for t in X if V[t]>=(1-eps)*a}
            B2={t for t in X if V[t]>=(1-2*eps)*a}
            assert all(add(x,y) in B2 for x in B for y in B)
        # Haar conditional kernel mean, exact projection residual.
        z={i:sum(u[(i,j)] for j in range(M))/M for i in range(N)}
        q={x:u[x]-z[x[0]] for x in X}
        q2=sum(w*w for w in q.values())/n
        I=set(rng.sample(range(N),1+rng.randrange(N)))
        K=[t for t in X if t[0] in I]
        avg_u=sum(d[t] for t in K)/len(K)
        avg_q=sum(sum((q[x]-q[sub(x,t)])**2 for x in X)/n
                  for t in K)/len(K)
        assert avg_q==2*q2
        assert avg_u>=2*q2
        D={x for x in X if z[x[0]]>=Q(1,2)}
        assert Q(len(A^D),n)==sum(min(v,1-v) for v in z.values())/N
        assert Q(len(A^D),n)<=2*q2
        # L2 energy equality of ordinary sum and difference convolution.
        U={t:sum(u[x]*u[sub(t,x)] for x in X)/n for t in X}
        assert sum(v*v for v in U.values())==sum(v*v for v in V.values())
        project_checks+=1

rho=Q(11,10)
for k in range(-20,21):
    l=rho**k;hi=rho**(k+2)
    for c in (Q(45,100)*l,Q(50,100)*l,Q(55,100)*l):
        assert hi-l<c<2*l
        assert hi/2<l-c/4
assert Q(121,200)<Q(69,80) # 0.605 < 0.8625

print("PASS",metric_checks,"exact metric triangle checks;",project_checks,"kernel projection/rounding and energy checks")
print("PASS 123 narrow-band target/character-separation rational margins")
