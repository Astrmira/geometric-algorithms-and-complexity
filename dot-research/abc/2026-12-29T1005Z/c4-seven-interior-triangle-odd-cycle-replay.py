#!/usr/bin/env python3
"""Exact crossing-graph words for a three-site interior triangular collision and four distinct external centers."""
from itertools import combinations
from collections import Counter, deque
import json
V=tuple(range(7))
EDGES=tuple(combinations(V,2))
EXTERNAL=tuple(range(3,7))
EP=tuple(combinations(EXTERNAL,2))
ET=tuple(combinations(EXTERNAL,3))
# Site 0,1,2 are a CCW triangle; external 3,4,5,6 face all
# triangle edges except the edge opposite their respective type.
TYPE={3:0,4:1,5:2,6:0}
BASE=41  # +,-,temporary -, +,-,+, lexicographic external pairs

def row_sign(a,b,c,mix,tbits):
    t=(a,b,c)
    assert len(set(t))==3
    parity=(-1)**sum(x>y for x,y in combinations(t,2))
    i,j,k=sorted(t)
    if k<3:
        s=1
    elif j<3:
        missing=next(v for v in range(3) if v not in (i,j))
        s=1 if TYPE[k]==missing else -1
        if (i,j)==(0,2): s=-s
    elif i<3:
        if (j,k)==(3,6):
            s=2*((mix>>i)&1)-1
        else:
            s=2*((BASE>>EP.index((j,k)))&1)-1
    else:
        s=2*((tbits>>ET.index((i,j,k)))&1)-1
    return parity*s

def crossing(e,f,mix,tbits):
    if set(e)&set(f): return False
    a,b=e;c,d=f
    S=lambda u,v,w: row_sign(u,v,w,mix,tbits)
    return S(a,b,c)!=S(a,b,d) and S(c,d,a)!=S(c,d,b)

def odd_cycle(mix,tbits):
    G={e:[f for f in EDGES if crossing(e,f,mix,tbits)] for e in EDGES}
    color={};parent={}
    for e in EDGES:
        if e in color: continue
        parent[e]=None;color[e]=0;Q=deque((e,))
        while Q:
            u=Q.popleft()
            for v in G[u]:
                if v not in color:
                    color[v]=1-color[u];parent[v]=u;Q.append(v)
                elif color[v]==color[u]:
                    A=[u];B=[v]
                    while parent[A[-1]] is not None:A.append(parent[A[-1]])
                    while parent[B[-1]] is not None:B.append(parent[B[-1]])
                    k=next(i for i,x in enumerate(A) if x in B)
                    l=B.index(A[k])
                    C=A[:k+1]+list(reversed(B[:l]))
                    assert len(C)%2==1 and len(C)==len(set(C))
                    assert all(crossing(a,b,mix,tbits) for a,b in zip(C,C[1:]+C[:1]))
                    return C
    return None

nonparallel=[dict(mix=m,tbits=t,cycle=odd_cycle(m,t)) for m in (0,7) for t in range(16)]
assert [(x["mix"],x["tbits"]) for x in nonparallel if x["cycle"] is None]==[(0,9),(7,15)]
# The two surviving words violate the strict order of ray exit from
# the triangle of external centers 3,4,5. The proof is in the note.
collinear=[dict(mix=m,tbits=t,cycle=odd_cycle(m,t)) for m in range(8) for t in (11,13)]
assert [(x["mix"],x["tbits"]) for x in collinear if x["cycle"] is None]==[(2,11),(3,11),(4,13),(5,13)]
# Distinct external centers on the SAME ray: tbits=11 means 6 is nearer
# than 3 and the three interior sites have signed heights 2>0>1 in
# label order (not numerical zero). tbits=13 means 6 is farther and
# the order reverses. The only possible positive bit subsets are:
allowed={11:{0,4,5,7},13:{0,2,3,7}}
assert all(x["cycle"] is not None for x in collinear if x["mix"] in allowed[x["tbits"]])
counts=lambda rows:dict(Counter(0 if x["cycle"] is None else len(x["cycle"]) for x in rows))
assert counts(nonparallel)=={0:2,3:8,5:22}
assert counts(collinear)=={0:4,5:12}
print(json.dumps(dict(nonparallel=nonparallel,collinear=collinear,counts=dict(nonparallel=counts(nonparallel),collinear=counts(collinear))),indent=2))
