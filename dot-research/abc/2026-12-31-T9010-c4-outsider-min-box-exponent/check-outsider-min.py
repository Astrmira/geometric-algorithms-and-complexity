#!/usr/bin/env python3
"""Rational physical controls for cumulative outsider-min box occupancy.
Includes overlapping witness roles, dyadic ceil, strict packing, and actual cover.
Analytic asymptotic proof and finite-pattern theorem are separate.
"""
from fractions import Fraction as F
from itertools import product,permutations,combinations
from collections import defaultdict,Counter
from functools import lru_cache
import random
rng=random.Random(20261231);stats=Counter()
def floor2(x):
    a=F(1)
    while a>x:a/=2
    return a
def ceil2(x):
    a=floor2(x)
    return a if a==x else 2*a
def binof(x,h):return tuple(a//b for a,b in zip(x,h))
def F1(x,z):return abs(x[0]-z[0])+F(1,64)
def F2(x,z,w):return max(abs(x[1]-z[1]),abs(x[1]-w[1]))+F(1,64)
def windows(P):
    bank=[]
    for i,x in enumerate(P):
        rest=[z for j,z in enumerate(P) if j!=i]
        r1=min([F(1)]+[F1(x,z) for z in rest])
        r2=min([F(1)]+[F2(x,z,w) for z,w in permutations(rest,2)])
        bank.append((x,(r1,r2)))
    return bank
def eligible(r,h):return all(a<2*b for a,b in zip(r,h))
def cnt(bank,h):return len({binof(c,h) for c,r in bank if eligible(r,h)})
def is_inside(x,c,r):return all(abs(a-b)<s for a,b,s in zip(x,c,r))
def exact_cover(bank):
    coords=[]
    for j in range(2):
        e=sorted(set(v for c,r in bank for v in [c[j]-r[j],c[j]+r[j]]))
        coords.append(e+[(a+b)/2 for a,b in zip(e,e[1:])])
    masks=set()
    for x in product(*coords):
        mask=sum(1<<i for i,(c,r) in enumerate(bank) if is_inside(x,c,r))
        if mask:masks.add(mask)
    maximal=[a for a in masks if not any(a!=b and a&b==a for b in masks)]
    @lru_cache(None)
    def e(mask):
        if not mask:return 0
        bit=mask&-mask
        return 1+min(e(mask&~a) for a in maximal if bit&a)
    stats['actual_window_masks']+=len(masks)
    return e((1<<len(bank))-1)
def witness_event(P,theta,h):
    # Fixed finite role partitions: first witness (role a) may coincide
    # with b or c in the distinct two-outsider witness; all exclude demand i.
    ans=False
    for i,x in enumerate(P):
        if any(abs(a-b)>w for a,b,w in zip(x,theta,h)):continue
        rest=[j for j in range(len(P)) if j!=i]
        need1,need2=(2*h[0]<=1,2*h[1]<=1)
        if need1 and need2:
            # enumerate all three-distinct and two-overlapping patterns
            for a,b,c in permutations(rest,3):
                stats['distinct_witness_patterns']+=1
                ans |= F1(x,P[a])<2*h[0] and F2(x,P[b],P[c])<2*h[1]
            for b,c in permutations(rest,2):
                for a in (b,c):
                    stats['overlapping_witness_patterns']+=1
                    ans |= F1(x,P[a])<2*h[0] and F2(x,P[b],P[c])<2*h[1]
        elif need1:
            ans |= any(F1(x,P[a])<2*h[0] for a in rest)
        elif need2:
            ans |= any(F2(x,P[b],P[c])<2*h[1] for b,c in permutations(rest,2))
        else:ans=True
    return ans
for _ in range(72):
    P=list(set((F(rng.randrange(65),64),F(rng.randrange(65),64)) for _ in range(8)))
    bank=windows(P);opt=exact_cover(bank)
    groups=defaultdict(list)
    for c,r in bank:groups[tuple(map(floor2,r))].append((c,r))
    cover=[]
    for h,items in groups.items():
        bins={binof(c,h) for c,r in items}
        cover.extend(tuple((F(i)+F(1,2))*w for i,w in zip(b,h)) for b in bins)
    assert opt<=len(cover)<=sum(cnt(bank,h) for h in groups)
    assert all(any(is_inside(a,c,r) for a in cover) for c,r in bank)
    for h in list(groups)+[(F(1,12),F(1,7)),(F(1,2),F(3,4)),(F(1,8),F(1,4))]:
        g=tuple(map(ceil2,h));assert cnt(bank,h)<=16*cnt(bank,g)
        assert cnt(bank[:-1],h)<=cnt(bank,h) # fixed-bank deletion alone
        colors=defaultdict(dict)
        for c,r in bank:
            if eligible(r,h):
                b=binof(c,h);colors[tuple(i%6 for i in b)][b]=(c,r)
        for items in colors.values():
            assert len(items)<=opt
            for (c,r),(z,s) in combinations(items.values(),2):
                assert any(abs(a-b)>u+v for a,b,u,v in zip(c,z,r,s))
                stats['strict_disjointness_checks']+=1
        for theta in [P[0],(F(rng.randrange(65),64),F(rng.randrange(65),64)),(F(1,2),F(1,2))]:
            direct=any(eligible(r,h) and all(abs(a-b)<=w for a,b,w in zip(c,theta,h)) for c,r in bank)
            assert witness_event(P,theta,h)==direct
            stats['exact_role_pattern_events']+=1
        stats['cumulative_grid_controls']+=1
    # True inclusion monotonicity for the recomputed outsider minimum, not
    # merely fixed-window deletion. New witnesses may shrink existing widths.
    sub=windows(P[:-1]);assert exact_cover(sub)<=opt
    for h in groups:
        assert cnt(sub,h)<=cnt(bank,h)
        stats['recomputed_subset_controls']+=1
    stats['actual_root_stocks']+=1
    stats['actual_root_windows']+=len(bank)
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
