#!/usr/bin/env python3
"""Exact finite allocation and multiway shared-mass controls."""
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
from random import Random
r=Random(43527)
banks=edges=projected=allocations=savings=vertices=0
for _ in range(180):
    G=r.randrange(2,6);n=r.randrange(3,9)
    allS=[S for k in range(1,G+1) for S in combinations(range(G),k)]
    E=r.sample(allS,r.randrange(1,min(8,len(allS))+1))
    d=[sum(g in S for S in E) for g in range(G)]
    sites=[(x,y) for x in range(n) for y in range(n)]
    B=r.randrange(max(100,100*max(d)),2000+100*max(d))
    sigma={}
    rates={}
    maps=[lambda x,y:x,lambda x,y:y,lambda x,y:x+y,lambda x,y:x-y,lambda x,y:x+2*y]
    for S in E:
        eps=min(F(1,50*d[g]*n*n) for g in S)
        ps={}
        for g in S:
            ps[g]={s:F(r.randrange(1,100),100) for s in {maps[g](*v) for v in sites}}
        sig={}
        for v in sites:
            val=eps
            for g in S:val*=ps[g][maps[g](*v)]
            sig[v]=val
            assert val>0
        sigma[S]=sig
        edges+=1
        for g in S:
            marginal=defaultdict(F)
            for v in sites:marginal[maps[g](*v)]+=sig[v]
            count=(B//25)//d[g]
            assert F(count,B)>=F(1,50*d[g])
            allocations+=1
            for s,v in marginal.items():
                assert v<=eps*n*n*ps[g][s]
                prob=v/(F(count,B)*ps[g][s])
                assert 0<prob<=1 and F(count,B)*ps[g][s]*prob==v
                projected+=1
    eta=[]
    for g in range(G):
        eta.append({v:sum((sigma[S][v] for S in E if g in S),F())+F(r.randrange(11),13)
                    for v in sites})
    nu={v:sum((e[v] for e in eta),F())-
             sum(((len(S)-1)*sigma[S][v] for S in E),F()) for v in sites}
    for v in sites:
        assert nu[v]>=0
        for i in range(G):
            rhs=sum((eta[g][v]-sum((sigma[S][v] for S in E if g in S),F())
                     for g in range(G) if g!=i),F())
            rhs+=sum((sigma[S][v] for S in E if i not in S),F())
            assert nu[v]-eta[i][v]==rhs>=0
            vertices+=1
    saving=sum((sum((len(S)-1)*sigma[S][v] for S in E) for v in sites),F())
    assert sum(sum(e.values()) for e in eta)-sum(nu.values())==saving
    savings+=1;banks+=1
print("MATCH",banks,edges,projected,allocations,vertices,savings)
