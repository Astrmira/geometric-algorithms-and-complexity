#!/usr/bin/env python3
"""Actual proper exact5 gated-cycle raw singleton response audit.
No global SAT complexity claim; verifies the dynamic dependency example.
"""
from itertools import product
from collections import Counter
from fractions import Fraction

def stock(t):
    clauses=[];gates=[];helpers=[];nv=t
    def gate():
        nonlocal nv
        nv+=1; g=nv;nv+=1;u=nv;nv+=1;v=nv
        gates.append(g);helpers.extend([u,v])
        for a,b in product((-1,1),repeat=2):clauses.append((g,a*u,b*v))
        return g
    for i in range(1,t+1):
        j=i%t+1;g=gate();h=gate();clauses.extend([(g,-i,j),(h,i,-j)])
    for i in range(1,t+1):clauses.append((i,gate(),gate()))
    for i in range(0,len(helpers),3):clauses.append(tuple(helpers[i:i+3]))
    assert nv==13*t and 3*len(clauses)==5*nv
    assert set(Counter(abs(l) for c in clauses for l in c).values())=={5}
    return clauses,nv,gates,helpers

def deps(clauses,n,pins):
    by={v:[] for v in range(1,n+1) if v not in pins}
    for c in clauses:
        for v in {abs(l) for l in c}&by.keys():by[v].append(c)
    A={}; laws={}
    for v,cs in by.items():
        nb=sorted({abs(l) for c in cs for l in c}-{v}-pins.keys());table={}
        for word in product((0,1),repeat=len(nb)):
            w=dict(pins);w.update(zip(nb,word));cost=[]
            for b in (0,1):
                w[v]=b;cost.append(sum(not any(w[abs(l)]==(l>0) for l in c) for c in cs))
            table[word]=Fraction(1 if cost[1]<cost[0] else 0 if cost[1]>cost[0] else 1,1 if cost[1]!=cost[0] else 2)
        laws[v]=set(table.values())
        for j,u in enumerate(nb):
            a=max(abs(p-table[w[:j]+(1-w[j],)+w[j+1:]]) for w,p in table.items());
            if a:A[v,u]=a
    return A,laws
for t in (3,6,9):
    clauses,n,gates,helpers=stock(t);A,L=deps(clauses,n,{})
    assert all(L[g]=={1} and not any(i==g for i,j in A) for g in gates)
    assert all(sum(A.get((i,j),0) for j in range(1,t+1))>=1 for i in range(1,t+1))
    B,M=deps(clauses,n,dict.fromkeys(gates,1));assert all(M[x]=={Fraction(1,2)} for x in range(1,t+1));assert not any(i<=t for i,j in B)
    w={i:1 for i in range(1,n+1)};assert all(any(w[abs(l)]==(l>0) for l in c) for c in clauses)
    print('t',t,'n',n,'m',len(clauses),'initial arcs',len(A),'postgate arcs',len(B),'fixed gates',len(gates),'core unconstrained',t)
