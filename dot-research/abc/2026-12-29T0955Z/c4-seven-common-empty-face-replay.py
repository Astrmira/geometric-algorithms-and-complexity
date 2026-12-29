#!/usr/bin/env python3
"""Exact orientation-only common empty quadrilateral screen, C4 seven-site atlas."""
from itertools import combinations
import json

ATLAS = [[0,15,31744],[1,15,32191],[2,15,32255],[3,31,24576],[4,31,28672],[5,31,31744],[6,31,32027],[7,31,32031],[8,63,24576],[9,63,28672],[10,127,24576],[11,127,32031],[12,127,32255],[13,142,32767],[14,174,30720],[15,174,31136],[16,174,31152],[17,174,31163],[18,174,31167],[19,174,31231],[20,190,30720],[21,254,31231],[22,254,32767],[23,396,32240],[24,396,32254],[25,396,32255],[26,428,31200],[27,428,31216],[28,508,31231],[29,511,24576],[30,881,28671]]
V = tuple(range(7))
TRIPLES = [(a,b,c) for c in range(2,7) for a in range(c-1) for b in range(a+1,c)]
INDEX={t:i for i,t in enumerate(TRIPLES)}
EDGES=list(combinations(V,2))

def parity(t):
    return (-1)**sum(a>b for a,b in combinations(t,2))

def scan(row):
    j,lo,hi=row
    word=lo+(hi<<20)
    def orient(a,b,c):
        t=(a,b,c)
        assert len(set(t))==3
        return parity(t)*(2*((word>>INDEX[tuple(sorted(t))])&1)-1)
    def inside(p,t):
        a,b,c=t
        s=orient(a,b,c)
        return all(orient(u,v,p)==s for u,v in ((a,b),(b,c),(c,a)))
    def cross(e,f):
        if set(e)&set(f): return False
        a,b=e; c,d=f
        return orient(a,b,c)!=orient(a,b,d) and orient(c,d,a)!=orient(c,d,b)
    uncrossed={e for e in EDGES if not any(cross(e,f) for f in EDGES)}
    empty_quads=[]
    common=[]
    for Q in combinations(V,4):
        if any(inside(p,t) for t in combinations(Q,3) for p in V if p not in t):
            continue
        bdy={e for e in combinations(Q,2) if len({orient(*e,p) for p in Q if p not in e})==1}
        assert len(bdy)==4
        mask=sum(1<<x for x in Q)
        empty_quads.append(mask)
        if bdy<=uncrossed:
            common.append(mask)
    return dict(j=j,uncrossed_count=len(uncrossed),empty_quad_count=len(empty_quads),common=common)

ans=[scan(row) for row in ATLAS]
assert len(ans)==31 and all(len(x["common"])<=1 for x in ans)
assert sum(len(x["common"]) for x in ans)==10
assert {x["j"]:x["common"][0] for x in ans if x["common"]} == {0:15,5:99,10:15,11:15,19:75,21:39,22:39,26:90,27:90,30:120}
print(json.dumps(ans,indent=2))
