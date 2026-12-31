#!/usr/bin/env python3
"""Exact rational physical circle packing and deletion self-bounding controls."""
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random
rng=random.Random(20261231);stats=Counter()
def windows(P):
    P=sorted(P);n=len(P)
    V={}
    for i,x in enumerate(P):
        l=(x+(P[i-1] if i else P[-1]-1))/2
        u=(x+(P[i+1] if i+1<n else P[0]+1))/2
        V[x]=(l,u)
    W={}
    for i,j in combinations(range(n),2):
        if (j-i)%n in [1,n-1]:continue
        x,y=P[i],P[j]
        l=V[x][0]+V[y][0];u=V[x][1]+V[y][1]
        W[(x,y)]=(l%1,u-l)
    return W
def pack(W):
    arcs=list(W.items())
    if not arcs:return []
    best=[]
    # Choose first actual arc in the packed circle, then solve a line
    # maximum packing on the remaining open angular gap.
    for pair,(a,w) in arcs:
        rem=[]
        for xy,(l,v) in arcs:
            if xy==pair:continue
            x=l
            while x<a:x+=1
            if a+w<=x and x+v<=a+1:rem.append((x+v,x,xy))
        end=a+w;chosen=[pair]
        for u,l,xy in sorted(rem):
            if end<=l:
                chosen.append(xy);end=u
        if len(chosen)>len(best):best=chosen
    return best
def hits(t,arc):
    a,w=arc
    return 0<(t-a)%1<w
def exact_cover(W):
    if not W:return 1
    arcs=list(W.values());endpoints=sorted({v for a,w in arcs for v in [a,(a+w)%1]})
    candidates=endpoints+[((a+b)/2)%1 for a,b in zip(endpoints,endpoints[1:]+[endpoints[0]+1])]
    ans=len(arcs)
    for t in candidates:
        rem=[]
        for a,w in arcs:
            if hits(t,(a,w)):continue
            l=(a-t)%1;u=l+w
            assert 0<=l<u<=1
            rem.append((u,l))
        cnt=1;end=F(-1)
        for u,l in sorted(rem):
            if end<=l:cnt+=1;end=u
        ans=min(ans,cnt)
        stats['exact_direction_trials']+=1
    return ans
def disjoint(a,b):
    x,w=a;y,v=b
    return all(max(x,y+k)>=min(x+w,y+k+v) for k in [-1,0,1])
for n,count in [(4,15),(5,15),(6,18),(7,18),(8,18),(9,14),(10,10),(12,6),(14,4)]:
    for _ in range(count):
        P=sorted(F(i,48) for i in rng.sample(range(48),n))
        W=windows(P);best=pack(W);v=len(best)
        assert all(disjoint(W[a],W[b]) for a,b in combinations(best,2))
        E=exact_cover(W)
        assert v<=E<=v+1
        assert 2*E>=n-3 and 2*v>=n-5
        # Per-direction common refinement bound via all endpoints/midpoints.
        es=sorted({a for a,w in W.values()}|{(a+w)%1 for a,w in W.values()})
        ts=es+[((a+b)/2)%1 for a,b in zip(es,es[1:]+[es[0]+1])]
        for t in ts:
            assert sum(hits(t,A) for A in W.values())<=n
            stats['per_direction_capacity_controls']+=1
        dx=[];ax=[]
        for i,x in enumerate(P):
            affected={x,P[(i-1)%n],P[(i+1)%n]}
            W2=windows([y for y in P if y!=x]);v2=len(pack(W2))
            a=sum(any(y in affected for y in pair) for pair in best)
            for pair in W:
                if not any(y in affected for y in pair):
                    assert pair in W2 and W2[pair]==W[pair]
                    stats['unchanged_actual_arc_controls']+=1
            assert 0<=v-v2<=a<=3*n
            ax.append(a);dx.append(v-v2);stats['exact_stock_deletions']+=1
        assert sum(ax)<=6*v and sum(dx)<=6*v
        assert sum(d*d for d in dx)<=18*n*v
        stats['whole_stock_self_bounding_controls']+=1
        stats['physical_packed_arcs']+=v
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
