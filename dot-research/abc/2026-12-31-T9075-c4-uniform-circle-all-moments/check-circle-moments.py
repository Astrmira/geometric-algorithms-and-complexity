#!/usr/bin/env python3
"""Exact rational circular-window, local-block and Bernoulli sum controls."""
from fractions import Fraction as F
from itertools import combinations
from collections import Counter,defaultdict
import random,math
rng=random.Random(20261231);stats=Counter()
def cells(P):
    n=len(P)
    return [((x-(P[i-1] if i else P[-1]-1))/2,
             ((P[i+1] if i+1<n else P[0]+1)-x)/2) for i,x in enumerate(P)]
def window(P,V,i,j):
    a=P[i]+P[j]
    l=a-V[i][0]-V[j][0];u=a+V[i][1]+V[j][1]
    return l,u
def contains(t,l,u):
    return any(l<t+k<u for k in [-1,0,1,2,3])
def disjoint(a,b):
    l,u=a;v,w=b
    return all(max(l,v+k)>=min(u,w+k) for k in [-3,-2,-1,0,1,2,3])
def circdist(i,j,M):return min((i-j)%M,(j-i)%M)
for _ in range(130):
    M=2**rng.randrange(4,8);h=F(1,M)
    P=sorted(F(i,8*M) for i in rng.sample(range(8*M),rng.randrange(8,min(55,8*M))))
    V=cells(P);n=len(P)
    assert all(a+b>0 for a,b in V)
    A=sum(a+b<2*h for a,b in V)
    N=[0]*M
    for x in P:N[x//h]+=1
    blocks=[{(i+j)%M for j in range(-5,6)} for i in range(M)]
    Y=[sum(N[j] for j in B) if sum(N[j] for j in B)>=3 else 0 for B in blocks]
    for i,x in enumerate(P):
        if sum(V[i])<2*h:
            B=blocks[x//h]
            assert P[(i-1)%n]//h in B and P[(i+1)%n]//h in B
            assert sum(N[j] for j in B)>=3
            stats['true_local_triple_checks']+=1
    assert A<=sum(Y)
    colors=[]
    for B in blocks:
        for color,s in enumerate(colors):
            if s.isdisjoint(B):s.update(B);break
        else:colors.append(set(B))
    assert len(colors)<=23
    stats['bounded_block_coloring_controls']+=1
    anchors=set()
    for i,j in combinations(range(n),2):
        if (j-i)%n in [1,n-1]:continue
        l,u=window(P,V,i,j);W=u-l
        if W<2*h:
            anchors.add(((P[i]+P[j])%1)//h)
            assert sum(V[i])<2*h and sum(V[j])<2*h
        # Assigned-scale local strict mesh including endpoints and wrap.
        g=F(1)
        while g>W:g/=2
        a=(P[i]+P[j])%1;idx=a//g
        pts=[(F(idx)+F(k,2))*g%1 for k in range(-6,9)]
        assert any(contains(t,l,u) for t in pts)
        stats['strict_actual_local_mesh_controls']+=1
    assert len(anchors)<=min(M,A*A)
    stats['cumulative_anchor_grid_controls']+=1
for _ in range(110):
    M=rng.randrange(16,97);h=F(1,M)
    active=set(rng.sample(range(M),rng.randrange(3,min(M,15))))
    P=[]
    reps={}
    for i in range(M):
        if i in active:
            q=[(F(i)+F(j,16))*h for j in rng.sample(range(1,16),3)]
            q.sort();P.extend(q);reps[i]=q[1]
        else:
            if rng.randrange(4)==0:P.append((F(i)+F(7,16))*h)
    P.sort();V=cells(P);n=len(P)
    sums={}
    for i,j in combinations(sorted(active),2):
        a=P.index(reps[i]);b=P.index(reps[j])
        if a>b:a,b=b,a
        assert (b-a)%n not in [1,n-1]
        assert sum(V[a])<=h/2 and sum(V[b])<=h/2
        l,u=window(P,V,a,b);s=(i+j)%M
        base=F(i+j,M)
        assert u-l<=h and base-3*h<=l<u<=base+3*h
        sums[s]=(l,u)
        stats['active_median_real_arc_checks']+=1
    taken=[];left=set(sums)
    while left:
        s=min(left);taken.append(s)
        left={q for q in left if circdist(q,s,M)>6}
    assert len(taken)*13>=len(sums)
    for a,b in combinations(taken,2):
        assert disjoint(sums[a],sums[b])
        stats['strict_physical_sum_packing_checks']+=1
    stats['active_stock_controls']+=1
# Exact finite Bernoulli sum-pattern mean and Efron-Stein variance bounds.
for M in range(3,13):
    p=F(1,math.isqrt(M)+1)
    mu=F(0);second=F(0);probs=[]
    for mask in range(1<<M):
        active=[i for i in range(M) if mask>>i&1]
        U=len({(a+b)%M for a,b in combinations(active,2)})
        pr=p**len(active)*(1-p)**(M-len(active))
        mu+=pr*U;second+=pr*U*U
    exact=F(0)
    for s in range(M):
        fixed=sum((2*i-s)%M==0 for i in range(M))
        pairs=(M-fixed)//2
        exact+=1-(1-p*p)**pairs
        stats['exact_sum_matching_residues']+=1
    assert mu==exact
    var=second-mu*mu
    Kmean=(M-1)*p;K2=Kmean*Kmean+Kmean*(1-p)
    assert 0<=var<=M*p*(1-p)*K2
    stats['exact_bernoulli_variance_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
