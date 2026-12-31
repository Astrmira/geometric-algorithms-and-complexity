#!/usr/bin/env python3
"""Exact finite support control of pressure/cut/soft/sliding logic, not an oval sufficiency test."""
from fractions import Fraction as F
from functools import lru_cache
from random import Random

rng=Random(705911)
cases=hardcmp=softcmp=cutcmp=slidecmp=pointcmp=0

def feasible_common(rows, mask):
    a=max(rows[j][0] for j in range(len(rows)) if mask>>j&1)
    b=min(rows[j][1] for j in range(len(rows)) if mask>>j&1)
    return a<b

def clusters(rows, costs, penalty=None):
    n=len(rows)
    cc={}
    for mask in range(1,1<<n):
        if not feasible_common(rows,mask):
            continue
        best=None
        for c,w in enumerate(costs):
            bad=any(not (rows[j][2]>>c&1) for j in range(n) if mask>>j&1)
            if bad and penalty is None:
                continue
            val=w+(penalty if bad else 0)
            best=val if best is None else min(best,val)
        if best is not None:
            cc[mask]=best
    @lru_cache(None)
    def dp(mask):
        if not mask:
            return 0
        pivot=mask&-mask
        vals=[]
        sub=mask
        while sub:
            if sub&pivot and sub in cc:
                vals.append(cc[sub]+dp(mask^sub))
            sub=(sub-1)&mask
        return min(vals)
    return dp((1<<n)-1)

def direct(rows,costs):
    n=len(rows)
    if n==0: return 0,[]
    endpoints=sorted({u for a,b,m in rows for u in (a,b)})
    points=[(a+b)/2 for a,b in zip(endpoints,endpoints[1:])]
    bank=[]
    for x in points:
        for c,w in enumerate(costs):
            mask=sum(1<<j for j,(a,b,m) in enumerate(rows) if a<x<b and m>>c&1)
            if mask:
                bank.append((mask,w,x,c))
    @lru_cache(None)
    def dp(mask):
        if not mask: return (0,())
        pivot=mask&-mask
        best=None
        for hit,w,x,c in bank:
            if hit&pivot:
                rest,sol=dp(mask&~hit)
                cand=(w+rest,((x,c),)+sol)
                if best is None or cand[0]<best[0]: best=cand
        return best
    val,sol=dp((1<<n)-1)
    return val,list(sol)

for _ in range(240):
    k=rng.randrange(2,7)
    n=rng.randrange(1,9)
    weights=[rng.randrange(1,10) for _ in range(k)]
    rows=[]
    for j in range(n):
        a=rng.randrange(0,30)
        b=rng.randrange(a+1,41)
        # Every mark allows one of two universal fallback colors.
        mark=(1<<rng.randrange(2))|rng.randrange(1<<k)
        rows.append((F(a,3),F(b,3),mark))
    hard,solution=direct(rows,weights)
    assert clusters(rows,weights)==hard
    hardcmp+=1
    old=-1
    for penalty in (0,1,2,4,8,16,128):
        s=clusters(rows,weights,penalty)
        assert old<=s<=hard
        old=s
        softcmp+=1
    assert old==hard
    # Verify cut inequality, including exact endpoint coincidences; intervals
    # which meet a cut only at an endpoint are assigned wholly to one side.
    for t in [F(i,3) for i in range(1,40,3)]:
        left=[r for r in rows if r[1]<=t]
        right=[r for r in rows if r[0]>=t]
        apart=direct(left,weights)[0]+direct(right,weights)[0]
        assert apart<=hard<=apart+weights[0]+weights[1]
        cutcmp+=1
    for B in [F(2,3),F(9,3),F(19,3),F(40,3)]:
        # Partition the real block-start line by every demand membership and
        # every selected-hit membership breakpoint; exact integrals.
        starts={a for a,b,m in rows}|{b-B for a,b,m in rows}
        starts|={x for x,c in solution}|{x-B for x,c in solution}
        starts=sorted(starts)
        vl=vr=F()
        for a,b in zip(starts,starts[1:]):
            t=(a+b)/2
            sub=[r for r in rows if t<=r[0] and r[1]<=t+B]
            c=direct(sub,weights)[0]
            d=sum(weights[color] for x,color in solution if t<=x<=t+B)
            assert c<=d
            vl+=(b-a)*c
            vr+=(b-a)*d
            pointcmp+=1
        assert vr==B*hard and vl<=vr
        slidecmp+=1
    cases+=1
print("MATCH",cases,hardcmp,softcmp,cutcmp,slidecmp,pointcmp)
