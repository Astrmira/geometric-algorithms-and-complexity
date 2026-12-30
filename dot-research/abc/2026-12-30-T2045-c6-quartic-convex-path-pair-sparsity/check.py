#!/usr/bin/env python3
"""Full finite exact parametric pair feasibility (no use of root cages in search)."""
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json

def graph(k,knots):
    assert len(knots)>1 and all(a[0]<b[0] for a,b in zip(knots,knots[1:]))
    seg=[]
    for (t0,y0),(t1,y1) in zip(knots,knots[1:]):
        v=F(y1-y0,t1-t0);u=y0-v*t0
        seg.append((F(t0),F(t1),u,v))
    assert all(a[3]<=b[3] for a,b in zip(seg,seg[1:]))
    st=Counter(k=k,segments=len(seg))
    edges={}
    for a,c in combinations(range(1,k+1),2):
        # Signed residual of twice the candidate chord, affine in tau,Y.
        # It is not optimized by any necessary root cage.
        coef=[]
        for z in range(1,k+1):
            if z in (a,c):continue
            L=(c-a)*(z*z-a*a)-(z-a)*(c*c-a*a)
            M=-2*((c-a)*(z**3-a**3)-(z-a)*(c**3-a**3))
            N=2*((c-a)*(z**4-a**4)-(z-a)*(c**4-a**4))
            coef.append((z,L,M,N))
        for t0,t1,u,v in seg:
            lo,hi=t0,t1;st["tested_segments"]+=1
            for z,L,M,N in coef:
                aa=L*v+M;bb=L*u+N;st["linear_constraints"]+=1
                if aa>0:lo=max(lo,-bb/aa)
                elif aa<0:hi=min(hi,-bb/aa)
                elif bb<0:lo=hi+1
                if lo>hi:break
            else:
                t=(lo+hi)/2;y=u+v*t
                for z,L,M,N in coef:
                    assert L*y+M*t+N>=0
                    st["exact_witness_signs"]+=1
                edges[(a,c)]=(t,y)
                if a>1 and c<k and c-a>=2:
                    S=a+c;assert abs(t-2*S)<=2
                    assert abs(y-(2*S*S+4*a*c))<=12*k+2
                    st["root_cage_checks"]+=1
                break
    st["edges"]=len(edges)
    d=1
    while d<k:
        for p in range(1,k+1,d):
            L=min(3*d,k-p+1)
            count=sum(p<=a<c<p+L and d<=c-a<2*d for a,c in edges)
            assert count<=320*L
            st["dyadic_windows"]+=1
        d*=2
    st["wide_edges"]=sum(c-a>=k/4 for a,c in edges)
    neighbors={i:set()for i in range(1,k+1)}
    for a,c in edges:neighbors[a].add(c);neighbors[c].add(a)
    keep=[]
    while neighbors:
        a=min(neighbors,key=lambda i:(len(neighbors[i]),i));keep.append(a)
        removed={a}|neighbors[a]
        for q in removed:
            for v in neighbors[q]-removed:neighbors[v].discard(q)
        for v in removed:del neighbors[v]
    assert all(pair not in edges for pair in combinations(sorted(keep),2))
    st["greedy_independent"]=len(keep)
    return dict(st)

def profiles(k):
    # Coarse rational grid over the entire relevant tau range.
    tt=list(range(0,4*k+1,2))
    yield "quadratic_half",[(t,F(t*t,2)) for t in tt]
    yield "quadratic_threequarters",[(t,F(3*t*t,4)-k*k//5) for t in tt]
    yield "convex_V",[(t,3*k*k//2+2*k*abs(t-2*k))for t in tt]
    rng=Random(2305+k);s=-3*k;v=3*k*k//2;knots=[]
    for i,t in enumerate(tt):
        if i:v+=2*s
        knots.append((t,v))
        s+=rng.randrange(0,7)
    yield "random_convex",knots
    # Convex lower chain of exact pair-normal targets. Keep the lowest
    # target for each distinct sum; the lower convex hull intentionally
    # follows a physically meaningful collection of pair normal points.
    pts={}
    for a,c in combinations(range(1,k+1),2):
        t=2*(a+c);y=2*(a+c)**2+4*a*c
        pts[t]=min(y,pts.get(t,y))
    H=[]
    for t,y in sorted(pts.items()):
        while len(H)>1:
            a,b=H[-2:];x=(b[1]-a[1])*(t-b[0]);z=(y-b[1])*(b[0]-a[0])
            if x<z:break
            H.pop()
        H.append((t,y))
    if len(H)>1:yield "pair_target_convex_chain",H

if __name__=="__main__":
    out=[]
    for k in (8,12,20,32,48):
        for name,case in profiles(k):
            d=graph(k,case);d["profile"]=name;out.append(d)
            print("CHECK",json.dumps(d,sort_keys=True),flush=True)
    print(json.dumps(out,indent=2,sort_keys=True))
