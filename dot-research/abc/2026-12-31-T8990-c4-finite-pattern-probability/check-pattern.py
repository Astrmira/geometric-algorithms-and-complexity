#!/usr/bin/env python3
"""Exact rational finite-space controls for descending subset degree trimming.
Uses true discrete conditional masses in place of the continuous surrogate.
Analytic proof separately handles surrogate log losses and measurable conditioning.
"""
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict,Counter
from functools import lru_cache
import random, math
rng=random.Random(20261231)
stats=Counter()
@lru_cache(None)
def subset_dist(weights,n):
    d={0:F(1)}
    for _ in range(n):
        e=defaultdict(F)
        for a,pa in d.items():
            for i,w in enumerate(weights): e[a|(1<<i)]+=pa*w
        d=e
    assert sum(d.values())==1
    return tuple(d.items())
@lru_cache(None)
def occurrence(R,weights,n):
    r=len(weights)
    if not R:return F(0)
    # Condition on first r−1 color subsets; last needs to hit a union of columns.
    if r==1:
        m=sum(weights[0][x[0]] for x in R)
        return 1-(1-m)**n
    ds=[subset_dist(w,n) for w in weights[:-1]]
    out=F(0)
    for row in product(*ds):
        masks,ps=zip(*row)
        columns={x[-1] for x in R if all(m&(1<<x[j]) for j,m in enumerate(masks))}
        if columns:
            mass=sum(weights[-1][i] for i in columns)
            out+=math.prod(ps)*(1-(1-mass)**n)
        stats['exact_conditional_color_states']+=1
    return out
def fiber_mass(R,weights,I):
    r=len(weights); J=tuple(j for j in range(r) if j not in I)
    d=defaultdict(F)
    for x in R:
        d[tuple(x[i] for i in I)]+=math.prod(weights[j][x[j]] for j in J)
    return d
def proj(x,I):return tuple(x[i] for i in I)
@lru_cache(None)
def trim(R,weights,n):
    r=len(weights); p=occurrence(R,weights,n)
    if r==1:
        a=sum(weights[0][x[0]] for x in R); s=min(F(1),n*a)
        assert s/2<=p<=s
        return s
    A=set(R); processed=[]; high_events=[]
    for size in range(r-1,0,-1):
        for I in combinations(range(r),size):
            J=tuple(j for j in range(r) if j not in I); l=len(J)
            threshold=F(1,n**l)
            d=fiber_mass(A,weights,I)
            H=frozenset(x for x,m in d.items() if m>=threshold)
            # Each projection high tuple can be selected using only I colors.
            for xI in H:
                ext=frozenset(proj(x,J) for x in A if proj(x,I)==xI)
                wJ=tuple(weights[j] for j in J)
                a=sum(math.prod(wJ[j][x[j]] for j in range(l)) for x in ext)
                assert n**l*a>=1
                for size2 in range(1,l):
                    for K in combinations(range(l),size2):
                        assert all(q<=F(1,n**(l-size2)) for q in fiber_mass(ext,wJ,K).values())
                        stats['conditional_proper_subset_bounds']+=1
                assert occurrence(ext,wJ,n)>=F(1,2**l)
                stats['actual_high_tuple_completion_checks']+=1
            wI=tuple(weights[i] for i in I)
            ph=occurrence(H,wI,n); sh=trim(H,wI,n)
            assert p>=ph/F(2**l)
            high_events.append((ph,sh))
            A={x for x in A if proj(x,I) not in H}
            processed.append(I)
            for K in processed:
                assert all(q<=F(1,n**(r-len(K))) for q in fiber_mass(A,weights,K).values())
                stats['retained_fiber_bound_checks']+=1
            stats['trim_steps']+=1
    a=sum(math.prod(weights[j][x[j]] for j in range(r)) for x in A)
    s0=min(F(1),n**r*a)
    assert p>=s0/F(2**r)
    assert p<=s0+sum((ph for ph,sh in high_events),F(0))
    s=max([s0]+[sh for ph,sh in high_events])
    C=2**(r*(r+1)//2)
    assert s/C<=p<=C*s
    if s==0: assert p==0
    stats['recursive_comparisons']+=1
    return s
for r,count in [(2,50),(3,38),(4,12),(5,3)]:
    for it in range(count):
        d=3 if r<=4 else 2
        weights=[]
        for i in range(r):
            a=[rng.randrange(1,12) for _ in range(d)]
            weights.append(tuple(F(x,sum(a)) for x in a))
        weights=tuple(weights)
        R=set()
        density=rng.choice([F(1,10),F(1,4),F(1,2),F(3,4),F(1)])
        for x in product(range(d),repeat=r):
            if it%5==0 and x[0]!=0:continue
            if it%7==0 and x[-1]!=x[0]:continue
            if rng.randrange(density.denominator)<density.numerator:R.add(x)
        if it%11==0:R=set()
        n=rng.randrange(2,5)
        trim(frozenset(R),weights,n)
        stats['root_patterns']+=1
        stats['root_relation_tuples']+=len(R)
# Deliberate hard high singleton expansions surviving all earlier high-degree trims.
# A rare anchor plus a diagonal l-color extension with each proper conditional
# degree strictly below threshold, but total expected extension count ≥1.
for l,n,d in [(2,2,4),(3,3,4),(4,3,4)]:
    weights=((F(1,100),F(99,100)),)+((F(1,d),)*d,)*l
    R=frozenset((0,)+(x,)*l for x in range(d))
    before=stats['conditional_proper_subset_bounds']
    trim(R,weights,n)
    assert stats['conditional_proper_subset_bounds']>before
    stats['deliberate_high_singleton_diagonal_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
