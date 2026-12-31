#!/usr/bin/env python3
"""Exact finite rational controls for the box-repertoire theorem.
This is not a numerical proof of the asymptotic exponent; the analytic proof
uses uniform semialgebraic volume surrogates. All comparisons here are exact.
"""
from fractions import Fraction as F
from itertools import product
from functools import lru_cache
from collections import defaultdict, Counter
import random, math
rng=random.Random(20261231)
stats=Counter()
def floor2(x):
    a=F(1)
    while a>x: a/=2
    return a
def scale(r): return tuple(map(floor2,r))
def eligible(r,h): return all(a<=b<2*a for a,b in zip(h,r))
def binof(c,h): return tuple(a//b for a,b in zip(c,h))
def inside(x,c,r): return all(abs(a-b)<d for a,b,d in zip(x,c,r))
def grid_count(stock,h):
    return len({binof(c,h) for c,r,s,w in stock if eligible(r,h)})
def cover_exact(stock):
    p=len(stock[0][0]); coords=[]
    for j in range(p):
        endpoints=sorted(set(v for c,r,s,w in stock for v in [c[j]-s[j],c[j]+s[j]]))
        coords.append(endpoints+[(a+b)/2 for a,b in zip(endpoints,endpoints[1:])])
    masks=set()
    for x in product(*coords):
        mask=sum((1<<k) for k,(c,r,s,w) in enumerate(stock) if inside(x,c,s))
        if mask: masks.add(mask)
    maximal=[a for a in masks if not any(a!=b and a&b==a for b in masks)]
    @lru_cache(None)
    def opt(uncovered):
        if not uncovered:return 0
        first=uncovered&-uncovered
        return 1+min(opt(uncovered&~a) for a in maximal if a&first)
    stats['exact_window_masks']+=len(masks)
    return opt((1<<len(stock))-1)
def expected_occ(stock,h,n):
    weights=defaultdict(F)
    tot=sum(w for c,r,s,w in stock)
    for c,r,s,w in stock:
        if eligible(r,h):weights[binof(c,h)]+=w/tot
    occ=sum((1-(1-a)**n for a in weights.values()),F(0))
    var=sum((1-(1-a)**n)*(1-a)**n for a in weights.values())
    masses=list(weights.values())
    for i,a in enumerate(masses):
        for b in masses[i+1:]:
            cov=(1-a-b)**n-(1-a)**n*(1-b)**n
            assert cov<=0
            var+=2*cov
            stats['negative_covariances']+=1
    assert 0<=var<=occ
    return occ
def volume_controls(stock,h,n):
    good=[(c,w) for c,r,s,w in stock if eligible(r,h)]
    if not good: return
    p=len(h); H=math.prod(h); tot=sum(w for c,r,s,w in stock)
    intervals=[]
    for j in range(p):
        a=sorted(set(v for c,w in good for v in [c[j]-h[j],c[j]+h[j]]))
        intervals.append([((a+b)/2,b-a) for a,b in zip(a,a[1:])])
    union=ev=F(0)
    for rect in product(*intervals):
        x=tuple(a for a,b in rect); vol=math.prod(b for a,b in rect)
        mass=sum((w/tot for c,w in good if inside(x,c,h)),F(0))
        if mass:
            union+=vol
            ev+=vol*(1-(1-mass)**n)
        stats['exact_arrangement_cells']+=1
    q=grid_count(stock,h); e=expected_occ(stock,h,n)
    assert H*q<=union<=3**p*H*q
    assert H*e<=ev<=3**p*H*e
    stats['exact_volume_occupancy_controls']+=1
for p,stock_count,m in [(1,45,12),(2,38,9),(3,7,6)]:
    for _ in range(stock_count):
        h=tuple(rng.choice([F(1,12),F(1,7),F(3,10),F(1,2)]) for j in range(p))
        stock=[]
        for k in range(m):
            c=tuple(F(rng.randrange(21),20) for j in range(p))
            r=tuple(a*rng.choice([F(1),F(5,4),F(3,2),F(7,4)]) for a in h)
            if k>=m-2:r=tuple(a/2 for a in r)
            s=tuple(a*rng.choice([F(1),F(3,2),F(2)]) for a in r)
            stock.append((c,r,s,F(rng.randrange(1,10))))
        opt=cover_exact(stock)
        groups=defaultdict(list)
        for item in stock:groups[scale(item[1])].append(item)
        constructed=[]
        for g,items in groups.items():
            bins={}
            for item in items:bins[binof(item[0],g)]=item
            for b in bins:
                constructed.append(tuple((F(i)+F(1,2))*a for i,a in zip(b,g)))
            bycolor=defaultdict(list)
            for b,item in bins.items():bycolor[tuple(i%10 for i in b)].append(item)
            for color,chosen in bycolor.items():
                assert len(chosen)<=opt
                for ii,(c,r,s,w) in enumerate(chosen):
                    for c2,r2,s2,w2 in chosen[ii+1:]:
                        assert any(abs(a-b)>u+v for a,b,u,v in zip(c,c2,s,s2))
                        stats['strict_outer_box_separations']+=1
        assert opt<=len(constructed)
        assert all(any(inside(a,c,r) for a in constructed) for c,r,s,w in stock)
        adjacent=list(product(*[(floor2(a),2*floor2(a)) for a in h]))
        assert grid_count(stock,h)<=4**p*sum(grid_count(stock,g) for g in adjacent)
        stats['arbitrary_real_scale_controls']+=1
        for g in [h]+list(groups):
            volume_controls(stock,g,rng.choice([1,2,4,7,11]))
        stats['exact_cover_stocks']+=1
        stats['physical_windows']+=m
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
