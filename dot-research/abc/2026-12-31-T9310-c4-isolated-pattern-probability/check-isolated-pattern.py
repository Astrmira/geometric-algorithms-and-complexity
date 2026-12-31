#!/usr/bin/env python3
"""Exact rational weighted occurrence and isolated-success controls."""
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict,Counter
from functools import lru_cache
import random, math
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
    if r==1:return 1-(1-sum(weights[0][x[0]] for x in R))**counts[0]
    ans=F(0)
    for choice in product(*(masks(w,n) for w,n in zip(weights[:-1],counts[:-1]))):
        q,ps=zip(*choice)
        cols={x[-1] for x in R if all(a&(1<<x[i]) for i,a in enumerate(q))}
        z=sum((weights[-1][i] for i in cols),F(0))
        ans+=math.prod(ps)*(1-(1-z)**counts[-1])
    return ans
def pr(x,I):return tuple(x[i] for i in I)
def fiber(w,weights,I):
    J=tuple(i for i in range(len(weights)) if i not in I);d=defaultdict(F)
    for x,z in w.items():d[pr(x,I)]+=z*math.prod(weights[j][x[j]] for j in J)
    return d
def measure(w,weights):
    return sum((v*math.prod(weights[i][x[i]] for i in range(len(weights))) for x,v in w.items()),F(0))
def weighted_moments(w,weights,counts):
    r=len(weights);mean=math.prod(counts)*measure(w,weights);sec=F(0)
    for m in range(r+1):
        for I in combinations(range(r),m):
            J=tuple(i for i in range(r) if i not in I)
            d=fiber(w,weights,I)
            s=sum((v*v*math.prod(weights[i][x[k]] for k,i in enumerate(I)) for x,v in d.items()),F(0))
            multiplicity=math.prod(counts[i] for i in I)*math.prod(counts[j]*(counts[j]-1) for j in J)
            sec+=multiplicity*s
            stats['exact_weighted_overlap_terms']+=1
    return mean,sec
def make_weight(R,weights,counts):
    r=len(weights);A=set(R);branches=[]
    for k in range(r-1,0,-1):
        for I in combinations(range(r),k):
            J=tuple(i for i in range(r) if i not in I)
            d=fiber({x:F(1) for x in A},weights,I);N=math.prod(counts[j] for j in J)
            H=frozenset(x for x,v in d.items() if N*v>=1)
            wI=tuple(weights[i] for i in I);cI=tuple(counts[i] for i in I)
            branches.append((occ(H,wI,cI),I,H,frozenset(A),d,N))
            A={x for x in A if pr(x,I) not in H}
    lam=math.prod(counts)*measure({x:F(1) for x in A},weights)
    best=max(branches,key=lambda a:a[0]) if branches else None
    if best is None or min(F(1),lam)>=best[0]:
        W={x:1/max(F(1),lam) for x in A}
        stats['weighted_final_branches']+=1
    else:
        p,I,H,R0,d,N=best
        wI=tuple(weights[i] for i in I);cI=tuple(counts[i] for i in I)
        wi=make_weight(H,wI,cI)
        W={x:wi[pr(x,I)]/(N*d[pr(x,I)]) for x in R0 if pr(x,I) in wi}
        stats['weighted_high_branches']+=1
    mu,sec=weighted_moments(W,weights,counts);p=occ(R,weights,counts)
    C=2**(r*(r+1)//2)
    assert mu<=1 and mu>=p/C and sec<=C*mu
    assert all(x in R and w>=0 for x,w in W.items())
    stats['weighted_recursion_controls']+=1
    return W
for r,count in [(2,50),(3,35),(4,10)]:
    for _ in range(count):
        D=3;weights=[]
        for i in range(r):
            v=[rng.randrange(1,10) for j in range(D)]
            weights.append(tuple(F(x,sum(v)) for x in v))
        weights=tuple(weights);counts=tuple(rng.randrange(1,6) for j in range(r))
        R=frozenset(x for x in product(range(D),repeat=r) if rng.randrange(4)<2)
        W=make_weight(R,weights,counts)
        stats['root_weighted_patterns']+=1
# Actual isolated success: rare forbidden atoms and fixed tuple-only witness
# function; all unchosen indices in the same selected groups are tested too.
for r,m in [(2,2),(2,3),(3,2)]:
    n=r*m
    weights=(F(1,10*n),F(1,10*n),F(1)-F(2,10*n))
    for _ in range(8):
        R=frozenset(x for x in product(range(3),repeat=r) if rng.randrange(3))
        W=make_weight(R,(weights,)*r,(m,)*r);mu,sec=weighted_moments(W,(weights,)*r,(m,)*r)
        forb={x:{sum(x)%2} for x in R};prob=F(0);Ez=F(0);Ez2=F(0)
        tuples=list(product(*(range(i*m,(i+1)*m) for i in range(r))))
        for stock in product(range(3),repeat=n):
            p=math.prod(weights[a] for a in stock);Z=F(0);success=False
            for idx in tuples:
                x=tuple(stock[i] for i in idx)
                if x not in R:continue
                if any(stock[j] in forb[x] for j in range(n) if j not in idx):continue
                success=True;Z+=W.get(x,0)
            if success:prob+=p
            Ez+=p*Z;Ez2+=p*Z*Z
            stats['exact_isolated_stock_states']+=1
        assert Ez==(1-weights[0])**(n-r)*mu
        assert Ez2<=sec
        if sec:assert prob>=Ez*Ez/sec
        stats['exact_isolated_pattern_controls']+=1
# Distinct-index thinning relation bound on a common discrete stock.
for n,m in [(5,3),(6,4),(6,2)]:
    w=(F(1,4),F(1,2),F(1,4));R={(0,2),(1,1)}
    def p_occ(k):
        ans=F(0)
        for x in product(range(3),repeat=k):
            if any(i!=j and (x[i],x[j]) in R for i in range(k) for j in range(k)):
                ans+=math.prod(w[a] for a in x)
        return ans
    assert p_occ(m)>=F(m*(m-1),n*(n-1))*p_occ(n)
    stats['exact_distinct_index_thinning_checks']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
