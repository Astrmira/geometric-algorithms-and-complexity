#!/usr/bin/env python3
"""Exact finite LP/certificate control for the fractional deletion lemma.
Small fixed free shape bank, each demand has a permanent private shape and
may lose shared shapes when one designated outsider is added.
"""
from fractions import Fraction as F
from itertools import combinations
from functools import lru_cache
from collections import Counter
import random
rng=random.Random(20261231);stats=Counter()
def solve(A,b):
    n=len(b);M=[[F(x) for x in row]+[F(y)] for row,y in zip(A,b)]
    for j in range(n):
        piv=next((i for i in range(j,n) if M[i][j]),None)
        if piv is None:return None
        M[j],M[piv]=M[piv],M[j]
        z=M[j][j];M[j]=[x/z for x in M[j]]
        for i in range(n):
            if i==j:continue
            z=M[i][j]
            if z:M[i]=[a-z*c for a,c in zip(M[i],M[j])]
    return tuple(row[-1] for row in M)
def lp(masks,m):
    A=[tuple(int(mask>>i&1) for i in range(m)) for mask in masks]
    A += [tuple(-int(i==j) for i in range(m)) for j in range(m)]
    B=[1]*len(masks)+[0]*m;opt=F(-1);winner=None
    for active in combinations(range(len(A)),m):
        w=solve([A[i] for i in active],[B[i] for i in active])
        if w is None:continue
        if any(sum(a*x for a,x in zip(row,w))>b for row,b in zip(A,B)):continue
        val=sum(w)
        if val>opt:opt=val;winner=w
        stats['exact_feasible_dual_vertices']+=1
    assert winner is not None
    return opt,winner
def integral(masks,m):
    @lru_cache(None)
    def go(rem):
        if not rem:return 0
        bit=rem&-rem
        return 1+min(go(rem&~M) for M in masks if M&bit)
    return go((1<<m)-1)
for n,count in [(3,30),(4,12)]:
    U=list(range(n));pairs=list(combinations(U,2))
    # Shapes 0,1,2,3 plus one permanent private shape per master demand.
    base={S:{4+i}|{j for j in range(4) if rng.randrange(2)} for i,S in enumerate(pairs)}
    pivot={S:rng.choice([x for x in U if x not in S]) for S in pairs}
    cut={S:{j for j in range(4) if rng.randrange(3)==0} for S in pairs}
    # Regenerate small banks at each stock while keeping each trial's bank fixed
    # across parent and deletion samples.
    for trial in range(count):
        base={S:{4+i}|{j for j in range(4) if rng.randrange(2)} for i,S in enumerate(pairs)}
        pivot={S:rng.choice([x for x in U if x not in S]) for S in pairs}
        cut={S:{j for j in range(4) if rng.randrange(3)==0} for S in pairs}
        def bank(P):
            demands=[S for S in pairs if all(x in P for x in S)]
            wins={S:base[S]-(cut[S] if pivot[S] in P else set()) for S in demands}
            masks={sum(1<<i for i,S in enumerate(demands) if theta in wins[S]) for theta in range(4+len(pairs))}
            masks=sorted(m for m in masks if m)
            opt,w=lp(masks,len(demands));E=integral(masks,len(demands))
            H=sum((F(1,i) for i in range(1,len(demands)+1)),F(0))
            assert opt<=E<=H*opt
            return demands,wins,opt,w
        ds,W,Fp,w=bank(U);delta=[]
        for x in U:
            P=[a for a in U if a!=x];ds2,W2,F2,w2=bank(P)
            dep={S for S in ds if x in S or pivot[S]==x}
            assert all(W[S]==W2[S] for S in ds if S not in dep)
            assert all(W[S]<=W2[S] for S in ds2)
            bound=sum(w[i] for i,S in enumerate(ds) if S in dep)
            assert 0<=Fp-F2<=bound<=len(dep)
            delta.append(Fp-F2);stats['fractional_deletion_controls']+=1
        assert sum(delta)<=3*Fp
        stats['fixed_bank_stock_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
