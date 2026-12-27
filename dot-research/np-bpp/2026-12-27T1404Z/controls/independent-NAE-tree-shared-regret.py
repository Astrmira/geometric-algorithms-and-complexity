#!/usr/bin/env python3
"""Exact row-marginal enumeration for the initial local shared regret lower bound.
Actual proper signed local incidence trees completed to exact5; no global high-girth assertion.
"""
from itertools import product
from collections import Counter
from fractions import Fraction
from random import Random
rng=Random(20261227)

def build(k):
    n=k; F=[]
    for u in range(1,k):
        n+=1;F.append([u,u+1,n])
    for u in range(1,k+1):
        deg=sum(u in c for c in F)
        for _ in range(5-deg):
            n+=2;F.append([u,n-1,n])
    # balanced signs on inside, random signs for outside
    for u in range(1,k+1):
        rows=[c for c in F if u in c]; assert len(rows)==5
        for c in rng.sample(rows,2):c[c.index(u)]=-u
    for c in F:
        for i,l in enumerate(c):
            if l>k and rng.randrange(2):c[i]=-l
    return [tuple(c) for c in F],n

def complete(F,n,k):
    G=list(F);n+=(-n)%3;old=n;occ=Counter(l for c in G for l in c);fresh=[]
    for v in range(1,old+1):
        P,N=(3,2) if occ[v]>2 else (2,3)
        assert occ[v]<=P and occ[-v]<=N
        for l,count in ((v,P-occ[v]),(-v,N-occ[-v])):
            for _ in range(count):
                a,b=n+1,n+2;n+=2;fresh.extend((a,b));G.append((l,-a,-b))
    assert len(fresh)%3==0
    for i in range(0,len(fresh),3):
        a,b,c=fresh[i:i+3];G.extend([(a,b,-c),(-a,b,c),(a,-b,-c),(-a,-b,c)])
    O=Counter(l for c in G for l in c)
    assert all(sorted((O[v],O[-v]))==[2,3] for v in range(1,n+1))
    assert 3*len(G)==5*n and all(len(set(map(abs,c)))==3 for c in G)
    assert len({tuple(sorted(c)) for c in G})==len(G)
    assert [c for c in G if any(abs(l)<=k for l in c)]==F
    return n,len(G)

def audit(k,F):
    q=len(F); marg=[Counter() for _ in F];Z=0
    # Exact count via outside uniqueness; every row's outside bits are disjoint.
    for x in product((0,1),repeat=k):
        opts=[]
        for c in F:
            outside=sum(abs(l)>k for l in c);lst=[]
            for o in product((0,1),repeat=outside):
                it=iter(o);literal=tuple((x[abs(l)-1] if abs(l)<=k else next(it))==(l>0) for l in c)
                if 0<sum(literal)<3:lst.append(literal)
            assert lst;opts.append(lst)
        w=1
        for lst in opts:w*=len(lst)
        Z+=w
        for i,lst in enumerate(opts):
            for v in lst:marg[i][v]+=w//len(lst)
    six=[p for p in product((False,True),repeat=3) if 0<sum(p)<3]
    assert all(set(m)==set(six) and all(Fraction(v,Z)==Fraction(1,6) for v in m.values()) for m in marg)
    profiles=0;minrate=None
    for s in product((-1,0,1),repeat=k): # -1: unpinned, 0/1 pinned actual bit
        b=sum(i>=0 for i in s)
        if not b:continue
        cost6=0; allfalse=0
        for c in F:
            pinned={i:s[abs(l)-1]==(l>0) for i,l in enumerate(c) if abs(l)<=k and s[abs(l)-1]>=0}
            if not pinned:continue
            if not any(pinned.values()):allfalse+=1
            for y in six:
                if not any(pinned.get(i,y[i]) for i in range(3)):cost6+=1
        assert cost6>=allfalse>=b
        rate=Fraction(cost6,6*b);minrate=rate if minrate is None else min(minrate,rate);profiles+=1
    return profiles,minrate,Z
for k in (1,2,3,5,8):
    F,n=build(k);fullN,fullM=complete(F,n,k);profiles,rate,Z=audit(k,F)
    print('inside',k,'actual touched rows',len(F),'outside vars',n-k,'pin profiles',profiles,'min exact averaged regret rate',rate,'NAE assignments',Z,'full exact5',fullN,fullM)
