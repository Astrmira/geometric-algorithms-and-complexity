#!/usr/bin/env python3
"""Exact finite noncommutative algebra controls (not connected-group theorem tests)."""
from fractions import Fraction as Q
from itertools import permutations, combinations
from random import Random

G=list(permutations(range(3))); e=tuple(range(3)); n=len(G)
def mul(a,b):return tuple(a[b[i]] for i in range(3))
def inv(a):return tuple(a.index(i) for i in range(3))
def conv(A,B):
    return {s:Q(sum(mul(inv(x),s) in B for x in A),n) for s in G}
def energy(v):return sum(x*x for x in v.values())/n

checks=0;strict=0;metric=0
for m in range(1,7):
    for a in combinations(G,m):
        A=set(a);Ar={inv(x) for x in A}
        U=conv(A,A);V=conv(A,Ar);Z=conv(Ar,A)
        assert energy(V)==energy(Z)
        assert energy(U)==sum(V[s]*Z[s] for s in G)/n
        assert energy(U)<=energy(V)
        strict+=energy(U)<energy(V)
        checks+=1
        d={s:2*(Q(m,n)-V[s]) for s in G}
        assert all(d[s]==d[inv(s)] for s in G)
        for x in G:
            for y in G:
                assert d[mul(x,y)]<=d[x]+d[y]
                metric+=1
assert strict>0

rng=Random(235901)
submod=0
for i in range(1500):
    A=set(rng.sample(G,rng.randrange(7)))
    B=set(rng.sample(G,rng.randrange(7)))
    C=set(rng.sample(G,rng.randrange(7)))
    t=Q(rng.randrange(7),6)
    def clipped(X):
        return sum(min(v,t) for v in conv(X,B).values())/n
    assert clipped(A)+clipped(C)>=clipped(A&C)+clipped(A|C)
    submod+=1

# Circle overlap clipped-integral formula when sum lengths exceed 1.
for N in range(2,50):
    for a0 in range(1,N+1):
        for b0 in range(1,N+1):
            a=Q(a0,N);b=Q(b0,N)
            floor=max(Q(0),a+b-1)
            for t in (min(a,b)/2, min(a,b)):
                if a+b>1:
                    x=floor+(t-floor)*(2-a-b-(t-floor)) if t>floor else t
                    assert x==t*min(a+b-t,1)
print("PASS",checks,"noncommutative energy identities,",strict,"strict sum/difference cases;",metric,"ordered metric triangles")
print("PASS",submod,"min-convolution submodularity checks and circular complement identities")
