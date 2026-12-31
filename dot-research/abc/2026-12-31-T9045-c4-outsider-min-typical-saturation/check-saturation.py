#!/usr/bin/env python3
"""Exact rational mixed-count pattern and conditional probe controls."""
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict,Counter
from functools import lru_cache
import math,random
rng=random.Random(20261231);stats=Counter()
@lru_cache(None)
def masks(w,n):
    d={0:F(1)}
    for _ in range(n):
        f=defaultdict(F)
        for a,pa in d.items():
            for i,v in enumerate(w):f[a|(1<<i)]+=pa*v
        d=f
    return tuple(d.items())
@lru_cache(None)
def occ(R,weights,counts):
    if not R:return F(0)
    r=len(weights)
    if r==1:
        return 1-(1-sum(weights[0][x[0]] for x in R))**int(counts[0])
    ans=F(0)
    for choice in product(*(masks(w,int(n)) for w,n in zip(weights[:-1],counts[:-1]))):
        q,probs=zip(*choice)
        cols={x[-1] for x in R if all(a&(1<<x[i]) for i,a in enumerate(q))}
        z=sum((weights[-1][i] for i in cols),F(0))
        ans+=math.prod(probs)*(1-(1-z)**int(counts[-1]))
        stats['mixed_count_exact_color_states']+=1
    return ans
def project(x,I):return tuple(x[i] for i in I)
def fiber(R,weights,I):
    J=tuple(i for i in range(len(weights)) if i not in I);d=defaultdict(F)
    for x in R:d[project(x,I)]+=math.prod(weights[j][x[j]] for j in J)
    return d
@lru_cache(None)
def trim(R,weights,counts):
    r=len(weights);p=occ(R,weights,counts)
    if r==1:
        s=min(F(1),counts[0]*sum(weights[0][x[0]] for x in R))
        assert s/4<=p<=s
        return s
    A=set(R);prior=[];lower=[]
    for i in range(r-1,0,-1):
        for I in combinations(range(r),i):
            J=tuple(j for j in range(r) if j not in I);N=math.prod(counts[j] for j in J)
            d=fiber(A,weights,I)
            H=frozenset(x for x,v in d.items() if v*N>=1)
            for h in H:
                ext=frozenset(project(x,J) for x in A if project(x,I)==h)
                wJ=tuple(weights[j] for j in J);cJ=tuple(counts[j] for j in J)
                exact_mean=math.prod(int(a) for a in cJ)*sum(math.prod(wJ[j][x[j]] for j in range(len(J))) for x in ext)
                assert exact_mean>=F(1,2**len(J))
                for l in range(1,len(J)):
                    for L in combinations(range(len(J)),l):
                        cap=F(1,math.prod(cJ[j] for j in range(len(J)) if j not in L))
                        assert all(v<=cap for v in fiber(ext,wJ,L).values())
                        stats['mixed_extension_partial_bounds']+=1
                assert occ(ext,wJ,cJ)>=F(1,2**(2*len(J)))
                stats['mixed_high_completion_controls']+=1
            wI=tuple(weights[j] for j in I);cI=tuple(counts[j] for j in I)
            ph=occ(H,wI,cI);sh=trim(H,wI,cI)
            assert ph<=p*2**(2*len(J))
            lower.append((ph,sh))
            A={x for x in A if project(x,I) not in H};prior.append(I)
            for K in prior:
                cap=F(1,math.prod(counts[j] for j in range(r) if j not in K))
                assert all(v<=cap for v in fiber(A,weights,K).values())
                stats['mixed_retained_degree_bounds']+=1
    s0=min(F(1),math.prod(counts)*sum(math.prod(weights[j][x[j]] for j in range(r)) for x in A))
    assert p>=s0/F(2**(2*r))
    assert p<=s0+sum((ph for ph,sh in lower),F(0))
    s=max([s0]+[sh for ph,sh in lower])
    C=2**(r*(r+1))
    assert s/C<=p<=s*C
    stats['mixed_recursive_controls']+=1
    return s
for r,count in [(2,35),(3,32),(4,10)]:
    for _ in range(count):
        sizes=[rng.choice([2,3]) for j in range(r)]
        ws=[]
        for d in sizes:
            a=[rng.randrange(1,8) for i in range(d)]
            ws.append(tuple(F(x,sum(a)) for x in a))
        cs=tuple(F(rng.randrange(2,13),2) for j in range(r))
        R=frozenset(x for x in product(*(range(d) for d in sizes)) if rng.randrange(4)<2)
        trim(R,tuple(ws),cs)
        stats['mixed_root_patterns']+=1
# Deliberate diagonal high singleton surviving all higher-degree removals.
for l,n,d in [(2,F(5,2),4),(3,F(7,2),4)]:
    R=frozenset((0,)+(x,)*l for x in range(d))
    ws=((F(1,100),F(99,100)),)+((F(1,d),)*d,)*l
    cs=(F(3,2),)+(n,)*l
    trim(R,ws,cs)
    stats['mixed_deliberate_diagonals']+=1
# Independent rational geometric probe checks; all geometry and probabilities exact.
for p in [1,2]:
    for _ in range(70):
        h=tuple(rng.choice([F(1,5),F(1,8),F(1,2)]) for j in range(p));H=math.prod(h)
        pts=[tuple(F(rng.randrange(21),20) for j in range(p)) for i in range(rng.randrange(1,12))]
        Q=len({tuple(x//a for x,a in zip(c,h)) for c in pts})
        coords=[]
        for j in range(p):
            e=sorted(set(v for c in pts for v in [c[j]-h[j],c[j]+h[j]]))
            coords.append([((a+b)/2,b-a) for a,b in zip(e,e[1:])])
        vol=F(0)
        for z in product(*coords):
            mid=tuple(a for a,b in z)
            if any(all(abs(a-b)<w for a,b,w in zip(mid,c,h)) for c in pts):
                vol+=math.prod(b for a,b in z)
            stats['exact_probe_arrangement_cells']+=1
        assert H*Q<=vol<=3**p*H*Q
        for t in [F(1,100),F(1,32),H/2,H,2*H,F(1,2),F(1)]:
            a=t/H;N=max(F(1),a);prob=min(F(1),a)*(1-(1-vol/F(3**p))**int(N))
            target=min(F(1),t*Q)
            assert target/F(4*3**p)<=prob<=target
            stats['exact_saturation_probe_controls']+=1
            for r in [2,3]:
                assert target**r/F((4*3**p)**r)<=prob**r<=target**r
                stats['independent_probe_product_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
