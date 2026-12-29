#!/usr/bin/env python3
"""Exact final 12 crossing-word controls for the inward boundary-edge triangle cap."""
from itertools import combinations,product
from collections import deque,Counter
import json
V=tuple(range(7))
E=tuple(combinations(V,2))
EP=tuple(combinations(range(3,7),2))
ET=tuple(combinations(range(3,7),3))

def odd(typ,W,T):
    def orient(a,b,c):
        i,j,k=sorted((a,b,c))
        parity=(-1)**sum(x>y for x,y in combinations((a,b,c),2))
        assert len({a,b,c})==3
        if k<3:s=1
        elif j<3:
            t=typ[k-3]
            if (i,j)==(0,1):s=1 if t=="U" else -1
            elif t=="L":s=1
            elif t=="R":s=-1
            else:s=1 if i==0 else -1
        elif i<3:s=2*((W[EP.index((j,k))]>>i)&1)-1
        else:s=T[ET.index((i,j,k))]
        return parity*s
    def cross(e,f):
        if set(e)&set(f):return False
        a,b=e;c,d=f
        return orient(a,b,c)!=orient(a,b,d) and orient(c,d,a)!=orient(c,d,b)
    G={e:[f for f in E if cross(e,f)] for e in E}
    C={};P={}
    for e in E:
        if e in C:continue
        P[e]=None;C[e]=0;Q=deque((e,))
        while Q:
            u=Q.popleft()
            for v in G[u]:
                if v not in C:
                    C[v]=1-C[u];P[v]=u;Q.append(v)
                elif C[v]==C[u]:
                    A=[u];B=[v]
                    while P[A[-1]] is not None:A.append(P[A[-1]])
                    while P[B[-1]] is not None:B.append(P[B[-1]])
                    i=next(i for i,x in enumerate(A) if x in B)
                    j=B.index(A[i])
                    cy=A[:i+1]+list(reversed(B[:j]))
                    assert len(cy)%2==1 and len(cy)==len(set(cy))
                    assert all(cross(a,b) for a,b in zip(cy,cy[1:]+cy[:1]))
                    return cy
    return None

records=[]
# Relabel so duplicate boundary side is L (reflection allowed).
# EP=(34,35,36,45,46,56), ET=(345,346,356,456).
# Two L labels require their external triple with R sign to agree
# with the common inner sign of pair 34 by radial shielding.
for w,t in product((0,7),(-1,1)):
    typ=("L","L","R","U")
    W=(w,7,0,7,0,7)
    T=(1 if w==7 else -1,t,1,1)
    cy=odd(typ,W,T);assert cy is not None
    records.append(dict(types=typ,word=W,triple=T,cycle=cy))
# Exactly one each boundary direction and two U sites.
# Pair 56 has uniform inner sign; two remaining exterior triples free.
for w,t1,t2 in product((0,7),(-1,1),(-1,1)):
    typ=("L","R","U","U")
    W=(7,0,0,7,7,w);T=(1,1,t1,t2)
    cy=odd(typ,W,T)
    if cy is None:
        assert t1==t2==(-1 if w==7 else 1)
    records.append(dict(types=typ,word=W,triple=T,cycle=cy))
assert sum(x["cycle"] is None for x in records)==2
print(json.dumps(dict(records=records,cycle_counts=dict(Counter(0 if x["cycle"] is None else len(x["cycle"]) for x in records))),indent=2))
