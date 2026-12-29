#!/usr/bin/env python3
"""Exact exterior-vertex triangular collision chart with four outside labels, exterior directions spanning the plane."""
from itertools import combinations,product
from collections import Counter,deque
import hashlib,json
V=tuple(range(7));E=tuple(combinations(V,2));ET=tuple(combinations(range(3,7),3))
def graph(H,T):
    def orient(a,b,c):
        i,j,k=sorted((a,b,c));p=(-1)**sum(x>y for x,y in combinations((a,b,c),2))
        if k<3:s=1
        elif j<3:
            h=H[k-3];pos=lambda u:(u-h-1)%3
            s=-1 if pos(j)>pos(i) else 1
        elif i<3:s=1
        else:s=2*((T>>ET.index((i,j,k)))&1)-1
        return p*s
    def cross(e,f):
        if set(e)&set(f):return False
        a,b=e;c,d=f
        return orient(a,b,c)!=orient(a,b,d) and orient(c,d,a)!=orient(c,d,b)
    G={e:[f for f in E if cross(e,f)] for e in E}
    C={};P={};parts=[]
    for e in E:
        if e in C:continue
        C[e]=0;P[e]=None;Q=deque((e,));comp=[]
        while Q:
            u=Q.popleft();comp.append(u)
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
                    return dict(cycle=cyc)
        parts.append([sorted(x for x in comp if C[x]==0),sorted(x for x in comp if C[x]==1)])
    return dict(cycle=None,components=parts)
rows=[]
for H in product(range(3),repeat=4):
    if len(set(H))>2 or sum(a!=b for a,b in zip(H,H[1:]))>1:continue
    for T in range(16):
        rows.append(dict(H=H,T=T,**graph(H,T)))
sol=[r for r in rows if r["cycle"] is None]
assert len(rows)==336
assert [(r["H"],r["T"]) for r in sol]==[((0,0,1,1),0),((1,1,2,2),0),((2,2,0,0),0)]
major=next(part for part in sol[0]["components"] if len(part[0])+len(part[1])==10)
assert major==[[(0,3),(0,4),(0,5),(1,5),(2,3)],[(0,6),(1,4),(2,4),(2,5),(2,6)]]
digest=hashlib.sha256(json.dumps(rows,separators=(",",":"),sort_keys=True).encode()).hexdigest()
print(json.dumps(dict(total=len(rows),counts=dict(Counter(0 if r["cycle"] is None else len(r["cycle"]) for r in rows)),survivors=sol,witness_bank_sha256=digest),indent=2))
