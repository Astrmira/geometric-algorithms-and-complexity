#!/usr/bin/env python3
"""Exact strict-Helly and actual homogeneous SPD-circle certificate controls.
Polygon-cover lemma for arbitrary open convex windows is used analytically
with the cited classical theorem; these controls use rational halfplanes
and actual circular pair Farkas circuits."""
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random
rng=random.Random(20261231);stats=Counter()
def strict_feasible(rows):
    # a*x+b*y+c>0. Fourier-Motzkin eliminate y exactly, then x.
    low=[];high=[];one=[]
    for a,b,c in rows:
        if b>0:low.append((-a/b,-c/b))
        elif b<0:high.append((-a/b,-c/b))
        else:one.append((a,c))
    for a,c in low:
        for d,e in high:one.append((d-a,e-c))
    lo=None;hi=None
    for a,c in one:
        if not a:
            if c<=0:return False
        elif a>0:
            v=-c/a;lo=v if lo is None else max(lo,v)
        else:
            v=-c/a;hi=v if hi is None else min(hi,v)
    return lo is None or hi is None or lo<hi
for _ in range(80):
    rows=[]
    for i in range(8):
        a,b=(F(rng.randrange(-8,9)),F(rng.randrange(-8,9)))
        if not(a or b):a=F(1)
        rows.append((a,b,F(rng.randrange(1,8)))) # origin strictly inside
    i,j=rng.sample(range(len(rows)),2)
    f,g=rows[i],rows[j];wrong=tuple(-2*a-3*b for a,b in zip(f,g))
    assert strict_feasible(rows)
    assert not strict_feasible(rows+[wrong])
    witnesses=[K for m in [0,1,2] for K in combinations(range(len(rows)),m)
               if not strict_feasible([rows[k] for k in K]+[wrong])]
    assert witnesses
    stats['strict_helly_side_controls']+=1
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def cov(a):return (a[0]**2,a[0]*a[1],a[1]**2)
def constraints(P,S):
    p,q=S;c=sub(q,p);out=[x for x in P if x not in S];result=[]
    for r,s in combinations(out,2):
        d=sub(s,r);z=sub(r,p);D=cross(c,d)
        if not D:continue
        l=cross(z,d)/D;u=cross(z,c)/D
        if not(0<l<1 and 0<u<1):continue
        a,b,c0,v=cov(p),cov(q),cov(r),cov(s)
        Q=tuple((1-u)*x+u*y-(1-l)*z0-l*w for x,y,z0,w in zip(c0,v,a,b))
        assert Q[0]+Q[2]==0
        normal=(Q[0]-Q[2],2*Q[1],F(0))
        assert normal[0] or normal[1]
        result.append((normal,(r,s)))
    return result
def generated(c,a,b):
    D=cross(a,b)
    if D:return cross(c,b)/D>=0 and cross(a,c)/D>=0
    return cross(a,c)==0 and sum(x*y for x,y in zip(a,c))>0
for _ in range(55):
    ts=sorted(F(i,10) for i in rng.sample(range(-60,61),rng.randrange(6,13)))
    P=[circle(t) for t in ts];bank={}
    for S in combinations(P,2):
        C=constraints(P,S)
        if not C:continue
        assert strict_feasible([a for a,w in C])
        bank[S]=C
    # Choose any maximal genuinely disjoint shape-window packing.
    packed=[]
    for S,C in bank.items():
        if all(not strict_feasible([a for a,w in C+bank[T]]) for T in packed):
            packed.append(S)
    W=set();witnesses={}
    for S in packed:
        C=bank[S];normals=[n[:2] for n,w in C]
        ij=next((i,j) for i in range(len(C)) for j in range(i,len(C))
                if all(generated(c,normals[i],normals[j]) for c in normals))
        data=set(S)
        for i in ij:data.update(C[i][1])
        W.update(data);witnesses[S]=data
        stats['actual_homogeneous_side_certificates']+=1
    assert len(W)<=6*len(packed)
    subbank={S:constraints(list(W),S) for S in packed}
    for S,T in combinations(packed,2):
        assert not strict_feasible([a for a,w in subbank[S]+subbank[T]])
        stats['actual_compressed_disjoint_pairs']+=1
    for x in P:
        retained=[S for S in packed if x not in witnesses[S]]
        Q=[p for p in P if p!=x]
        C={S:constraints(Q,S) for S in retained}
        for S,T in combinations(retained,2):
            assert not strict_feasible([a for a,w in C[S]+C[T]])
            stats['unaffected_physical_pair_disjointness']+=1
    stats['physical_packing_stocks']+=1
    stats['physical_packed_windows']+=len(packed)
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
