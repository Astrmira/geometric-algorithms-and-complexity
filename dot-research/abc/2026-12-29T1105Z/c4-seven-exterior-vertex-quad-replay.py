#!/usr/bin/env python3
"""Exact four-leading-vertex cluster words at an exterior hull vertex with noncollinear outside rays."""
from itertools import combinations,product
from collections import Counter,deque
import json
V=tuple(range(7));E=tuple(combinations(V,2))
def odd(H,T):
    def orient(a,b,c):
        i,j,k=sorted((a,b,c));p=(-1)**sum(x>y for x,y in combinations((a,b,c),2))
        if k<4:s=1
        elif j<4:
            h=H[k-4]
            # All CCW hull edges negative except h->h+1 positive.
            # Angular order around the exterior point cuts the cycle
            # just after h: h+1,h+2,h+3,h, with negative orientation
            # of every forward pair in this order.
            pos=lambda u:(u-h-1)%4
            s=-1 if pos(j)>pos(i) else 1
        elif i<4:s=1
        else:s=T
        return p*s
    def cross(e,f):
        if set(e)&set(f):return False
        a,b=e;c,d=f
        return orient(a,b,c)!=orient(a,b,d) and orient(c,d,a)!=orient(c,d,b)
    G={e:[f for f in E if cross(e,f)] for e in E}
    C={};P={}
    for e in E:
        if e in C:continue
        C[e]=0;P[e]=None;Q=deque((e,))
        while Q:
            u=Q.popleft()
            for v in G[u]:
                if v not in C:C[v]=1-C[u];P[v]=u;Q.append(v)
                elif C[v]==C[u]:
                    A=[u];B=[v]
                    while P[A[-1]] is not None:A.append(P[A[-1]])
                    while P[B[-1]] is not None:B.append(P[B[-1]])
                    i=next(i for i,x in enumerate(A) if x in B);j=B.index(A[i])
                    cyc=A[:i+1]+list(reversed(B[:j]))
                    assert len(cyc)%2==1 and len(cyc)==len(set(cyc))
                    assert all(cross(a,b) for a,b in zip(cyc,cyc[1:]+cyc[:1]))
                    return cyc
    return None

rows=[]
for H in product(range(4),repeat=3):
    opp=any((a-b)%4==2 for a,b in combinations(H,2))
    for T in (-1,1):
        cy=odd(H,T)
        if cy is None:assert opp
        rows.append(dict(type=H,external_triple=T,opposite_hidden=opp,cycle=cy))
assert sum(r["cycle"] is None for r in rows)==16
assert all(r["external_triple"]==-1 for r in rows if r["cycle"] is None)
assert all(r["cycle"] is not None for r in rows if not r["opposite_hidden"])
print(json.dumps(dict(total=len(rows),admissible_no_opposite=sum(not r["opposite_hidden"] for r in rows),counts=dict(Counter(0 if r["cycle"] is None else len(r["cycle"]) for r in rows)),rows=rows),indent=2))
