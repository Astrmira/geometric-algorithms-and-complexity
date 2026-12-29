#!/usr/bin/env python3
"""Exact hyperbola every-trace interval piercing and physical ellipse reconstruction."""
from fractions import Fraction as F
from itertools import combinations
from random import Random
from math import prod
from bisect import bisect_left, bisect_right
rng=Random(20261229)

# None represents +infinity; lower bound may be zero.
def gp(xs,j):
    return (F(0) if j==0 else xs[j-1], None if j==len(xs) else xs[j])
def mulu(v):
    return None if None in v else prod(v)
def inv(v):
    return F(0) if v is None else (None if not v else 1/v)
def ubmin(a,b):
    if a is None:return b
    if b is None:return a
    return min(a,b)
def inside(x,iv):
    l,u=iv;return l<x and (u is None or x<u)
def choose(l,u):
    assert u is None or l<u
    return l+1 if u is None else (l+u)/2
def windows(xs):
    ans=[]
    for I in combinations(range(len(xs)+1),4):
        b=[gp(xs,j) for j in I]
        ans.append((prod(q[0] for q in b),mulu([q[1] for q in b]),I))
    return ans

# Restricted palette z in closed [A,B]; A>=0 or B=+infinity.
# Since all target intervals are open, endpoints may be selected when feasible.
def solve(win,A=F(0),B=None):
    win=[(l,u,I) for l,u,I in win if (u is None or A<u) and (B is None or l<B)
         and (B is None or A<B or inside(A,(l,u)))]
    if A==B:return ([A] if win else [],win,[])
    # Greedy: earliest original upper endpoint, choose as far right as needed,
    # but strictly below that endpoint.
    small=sorted({l for l,u,I in win})
    top=lambda v:(v is None,F(0) if v is None else v)
    out=[];packing=[]
    for l,u,I in sorted(win,key=lambda w:top(w[1])):
        if out and inside(out[-1],(l,u)):continue
        bound=ubmin(u,B)
        if bound is None:
            p=max(A,small[-1])+1
        else:
            k=bisect_left(small,bound)
            assert k>0
            floor=max(A,small[k-1])
            if floor==bound:
                assert B==A and inside(A,(l,u));p=A
            else:p=choose(floor,bound)
        assert A<=p and (B is None or p<=B) and inside(p,(l,u))
        out.append(p);packing.append((l,u,I))
    assert all(any(inside(p,(l,u)) for p in out) for l,u,I in win)
    # Chosen witness intervals pairwise disjoint independent of clipping.
    assert all(u is not None and u<=L for (_,u,_),(L,_,_) in zip(packing,packing[1:]))
    return out,win,packing

def exact_roots(xs,I,z):
    bs=[gp(xs,j) for j in I];rr=[]
    for j,(l,u) in enumerate(bs):
        if j==3:
            assert inside(z,(l,u));rr.append(z);break
        L=prod(q[0] for q in bs[j+1:]);U=mulu([q[1] for q in bs[j+1:]])
        lo=max(l,F(0) if U is None else z/U)
        hi=ubmin(u,None if L==0 else z/L)
        t=choose(lo,hi);assert inside(t,(l,u));rr.append(t);z/=t
    return rr

def ellipse(roots,r):
    p=[r]
    for t in roots:
        q=[F(0)]*(1+len(p))
        for i,a in enumerate(p):q[i]-=t*a;q[i+1]+=a
        p=q
    assert p[0]==1 and p[4]==r
    d,e,c=p[1:4];h=-c/(2*r);v=-d/2;W=r*h*h+v*v-e;assert W>0
    return r,h,v,W
def physical(xs,E,goal):
    r,h,v,W=E
    for i,x in enumerate(xs):
        s=r*(x-h)**2+(1/x-v)**2-W
        assert s!=0 and (s<0)==goal(i)
    return len(xs)
def verify(xs,ps,win,all_one=True):
    count=0
    for l,u,I in win:
        z=next(z for z in ps if inside(z,(l,u)))
        a,b,c,d=I;rr=exact_roots(xs,I,z);assert prod(rr)==z
        E=ellipse(rr,1/z)
        count+=physical(xs,E,lambda j:a<=j<b or c<=j<d)
    if all_one and ps:
        r=1/ps[0]
        for a,b in combinations(range(len(xs)+1),2):
            l=choose(*gp(xs,a));u=choose(*gp(xs,b))
            E=ellipse([l,u,F(-1),-1/(r*l*u)],r)
            count+=physical(xs,E,lambda j:a<=j<b)
    return count

# Brute finite cell representative masks and dynamic shortest cover (n<=5).
def brute(win,A=F(0),B=None):
    if not win:return 0
    ep=sorted({x for l,u,I in win for x in (l,u) if x is not None}|{A}|({B} if B is not None else set()))
    pts=ep+[(x+y)/2 for x,y in zip(ep,ep[1:])]
    if B is None:pts.append(ep[-1]+1)
    masks=set()
    for p in pts:
        if p>0 and A<=p and (B is None or p<=B):
            masks.add(sum(1<<j for j,(l,u,I) in enumerate(win) if inside(p,(l,u))))
    full=(1<<len(win))-1;D={0:0};todo=[0]
    for m in todo:
        if m==full:return D[m]
        # First uncovered interval; optimal solution can choose its covering point next.
        b=((~m)&full)&-((~m)&full)
        for t in masks:
            if t&b and m|t not in D:
                D[m|t]=D[m]+1;todo.append(m|t)
    raise AssertionError("not coverable")

checks=signs=0
for n in [3,4,5,7,12,18]:
    t=F(101,100);q=t*t;xs=[q**i for i in range(1,n+1)]
    w=windows(xs);P,V,dual=solve(w)
    assert len(P)==len(dual)==max(1,n-2)
    explicit=[t**(17+8*k) for k in range(n-2)]
    assert all(any(inside(p,(l,u)) for p in explicit) for l,u,I in w)
    z=verify(xs,P,V);signs+=z;checks+=len(V)
    print("geometric n",n,"minimum complete palette",len(P),"trace windows",len(V),"physical signs",z)
# Random irregular stock, unrestricted and restricted intervals.
for tr in range(100):
    n=rng.randrange(3,6);xs=sorted(F(v,rng.choice([3,4,5,6])) for v in rng.sample(range(10,90),n))
    if len(set(xs))<n:continue
    w=windows(xs)
    vals=sorted({x for l,u,I in w for x in (l,u) if x is not None and x>0})
    domains=[(F(0),None)]
    if vals:
        a,b=sorted(rng.choices(vals,k=2));domains.append((a,b))
        a,b=sorted(rng.choices(vals,k=2));domains.append((a/2,b*2))
    for A,B in domains:
        P,V,dual=solve(w,A,B)
        assert len(P)==brute(V,A,B)
        # If only one-block traces survive, a ratio from the domain still suffices.
        if not V and not P:P=[A if A>0 else F(1)]
        z=verify(xs,P,V);signs+=z;checks+=len(V)
print("TOTAL trace windows",checks,"strict physical signs",signs,"random domains brute checked")
