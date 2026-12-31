#!/usr/bin/env python3
"""Exact finite graph/cluster and physical block controls for renewal constant."""
from fractions import Fraction as F
from itertools import combinations
from collections import Counter,defaultdict
from functools import lru_cache
import random
rng=random.Random(20261231);stats=Counter()
@lru_cache(None)
def partitions(n):
    if n==0:return [()]
    out=[]
    for a in partitions(n-1):
        for j in range(1+(max(a)+1 if a else 0)):out.append(a+(j,))
    return out
def graph_rank(edges,c):
    adj=[[] for i in range(c)]
    for a,b in edges:adj[a].append(b);adj[b].append(a)
    color={};rank=0
    for i in range(c):
        if i in color:continue
        color[i]=0;stack=[i];size=0;bip=True
        while stack:
            a=stack.pop();size+=1
            for b in adj[a]:
                if b not in color:color[b]=1-color[a];stack.append(b)
                elif color[b]==color[a]:bip=False
        rank+=size-int(bip)
    return rank
def exact_rank(edges,c):
    A=[]
    for a,b in edges:
        row=[F(0)]*c;row[a]+=1;row[b]+=1;A.append(row)
    rank=0
    for j in range(c):
        pivot=next((i for i in range(rank,len(A)) if A[i][j]),None)
        if pivot is None:continue
        A[rank],A[pivot]=A[pivot],A[rank]
        p=A[rank][j];A[rank]=[x/p for x in A[rank]]
        for i in range(len(A)):
            if i==rank:continue
            p=A[i][j]
            if p:A[i]=[a-p*b for a,b in zip(A[i],A[rank])]
        rank+=1
    return rank
for r in range(1,5):
    mini=99
    for part in partitions(2*r):
        ed=[tuple(sorted(part[i:i+2])) for i in range(0,2*r,2)]
        if any(a==b for a,b in ed) or len(set(ed))<r:continue
        v=max(part)+1
        for cl in partitions(v):
            c=max(cl)+1;ce=[(cl[a],cl[b]) for a,b in ed]
            rank=graph_rank(ce,c)
            if r<=3:assert rank==exact_rank(ce,c);stats['exact_matrix_rank_controls']+=1
            numerator=6*rank+v-4*c
            assert numerator>=0
            assert (numerator==0)==(v==2*r and c==v)
            if numerator>0:mini=min(mini,numerator)
            stats['cluster_factorial_exponent_controls']+=1
    print("arity",r,"minimum positive numerator of exponent /6:",mini)
# Exact simplex density and triangle integrals at rational t.
for t in [F(1,4),F(1,2),F(1),F(2),F(7,3),F(5)]:
    # four unscaled mark components: total simplex volume t^4/4!,
    # start/end triangle with prefactor 8 gives 8*t^5/5!.
    density_volume=F(4,3)*t**4/4
    assert density_volume==8*t**4/24
    triangle=F(4,3)*(t*t**4/4-t**5/5)
    assert triangle==t**5/15==8*t**5/120
    stats['exact_poisson_intensity_constant_controls']+=1
# Actual open Voronoi-sum windows on rational circle stocks; block bound.
def windows(P):
    n=len(P);V=[]
    for i,x in enumerate(P):
        l=(x+(P[i-1] if i else P[-1]-1))/2
        u=(x+(P[i+1] if i+1<n else P[0]+1))/2;V.append((l,u))
    return [((V[i][0]+V[j][0])%1,V[i][1]+V[j][1]-V[i][0]-V[j][0])
            for i,j in combinations(range(n),2) if j-i not in (1,n-1)]
def linepack(arcs):
    ans=0;end=F(-100)
    for l,u in sorted(arcs,key=lambda z:z[1]):
        if l>=end:ans+=1;end=u
    return ans
def circlepack(W):
    best=0
    for a,w in W:
        rem=[]
        for b,v in W:
            if (a,w)==(b,v):continue
            l=b
            if l<a:l+=1
            if a+w<=l and l+v<=a+1:rem.append((l,l+v))
        best=max(best,1+linepack(rem))
    return best
for _ in range(100):
    P=sorted(F(i,96) for i in rng.sample(range(96),rng.randrange(6,21)))
    W=windows(P);v=circlepack(W)
    for L in [F(1,3),F(1,4),F(3,11),F(2,7),F(1,8)]:
        cuts=[F(0)];x=L
        while x<1:cuts.append(x);x+=L
        cuts.append(F(1));K=len(cuts)-1
        Z=0
        for a,b in zip(cuts,cuts[1:]):
            local=[(s,s+w) for s,w in W if a<=s and s+w<=b]
            Z+=linepack(local)
            stats['actual_contained_arc_blocks']+=1
        assert Z<=v<=Z+K
        # Include long windows relative to the block width explicitly.
        stats['long_actual_arcs_checked']+=sum(w>L for s,w in W)
        stats['actual_block_packing_inequalities']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
