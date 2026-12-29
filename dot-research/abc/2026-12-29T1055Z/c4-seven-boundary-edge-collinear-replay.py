#!/usr/bin/env python3
"""Exact crossing-word screens for all collinear boundary-edge interior-center clusters of size 3 or 4 in K7."""
from itertools import combinations,product
from collections import Counter,deque
import hashlib,json
V=tuple(range(7));E=tuple(combinations(V,2))

def odd(k,B,W,T,I):
    EP=tuple(combinations(range(k,7),2))
    ET=tuple(combinations(range(k,7),3))
    IT=tuple(combinations(range(k),3))
    def orient(a,b,c):
        i,j,z=sorted((a,b,c))
        parity=(-1)**sum(x>y for x,y in combinations((a,b,c),2))
        assert len({a,b,c})==3
        if z<k:s=2*((I>>IT.index((i,j,z)))&1)-1
        elif j<k:s=B[z-k]
        elif i<k:s=2*((W[EP.index((j,z))]>>i)&1)-1
        else:s=T[ET.index((i,j,z))]
        return parity*s
    def crosses(e,f):
        if set(e)&set(f):return False
        a,b=e;c,d=f
        return orient(a,b,c)!=orient(a,b,d) and orient(c,d,a)!=orient(c,d,b)
    G={e:[f for f in E if crosses(e,f)] for e in E}
    C={};P={}
    for e in E:
        if e in C:continue
        P[e]=None;C[e]=0;Q=deque((e,))
        while Q:
            u=Q.popleft()
            for v in G[u]:
                if v not in C:C[v]=1-C[u];P[v]=u;Q.append(v)
                elif C[v]==C[u]:
                    A=[u];B0=[v]
                    while P[A[-1]] is not None:A.append(P[A[-1]])
                    while P[B0[-1]] is not None:B0.append(P[B0[-1]])
                    i=next(i for i,x in enumerate(A) if x in B0);j=B0.index(A[i])
                    cyc=A[:i+1]+list(reversed(B0[:j]))
                    assert len(cyc)%2==1 and len(cyc)==len(set(cyc))
                    assert all(crosses(a,b) for a,b in zip(cyc,cyc[1:]+cyc[:1]))
                    return cyc
    raise AssertionError((k,B,W,T,I,"bipartite"))

rows=[]
def run(mode,k,B,W,T,I):rows.append([mode,k,B,W,T,I,odd(k,B,W,T,I)])

# Nonhorizontal inner line, ordered by increasing y.
# Three outside labels 4=L,5=R,6=U. L-R signed heights increase;
# the U side sign can be either. All 4 internal triple signs free.
for u,w,i in product((-1,1),(0,8,12,14,15),range(16)):
    run("tilted4",4,(1,-1,u),(w,0,15),(1,),i)

# Three internal labels; two boundary duplicates L, or two U.
# L-R masks are increasing positive suffixes 0,4,6,7.
M=(0,4,6,7)
# LLRU: relabel the two L sites so their uniform mixed sign is +.
# Their triple with R matches this sign; triple with U free.
for a,b,t,u,i in product(M,M,(-1,1),(-1,1),range(2)):
    run("tilted3LLRU",3,(1,1,-1,u),(7,a,0,b,0,7),(1,t,1,1),i)
# LRUU: order U pair so its uniform mixed sign is +. Its side
# signs relative to the upward-directed inner line are
# (+,+),(-,+),(-,-). Both U pair exterior triple signs free.
for a,uv,t1,t2,i in product(M,((1,1),(-1,1),(-1,-1)),(-1,1),(-1,1),range(2)):
    run("tilted3LRUU",3,(1,-1)+uv,(a,0,0,7,7,7),(1,1,t1,t2),i)

# Horizontal line: all L,R below every inner-pair chord, every
# L-R line below all inner sites, U above every inner-pair chord.
for i in range(16):
    run("horizontal4",4,(-1,-1,1),(15,0,15),(1,),i)

# The same-ray external pair cannot split the inner cluster.
# Unlike the tilted case, leave both duplicate-sector exterior
# triple signs unrestricted, and allow either uniform mixed sign.
for w,t1,t2,i in product((0,7),(-1,1),(-1,1),range(2)):
    run("horizontal3LLRU",3,(-1,-1,-1,1),(w,7,0,7,0,7),(t1,t2,1,1),i)
    run("horizontal3LRUU",3,(-1,-1,1,1),(7,0,0,7,7,w),(1,1,t1,t2),i)

n=Counter(r[0] for r in rows)
assert n=={"tilted4":160,"tilted3LLRU":128,"tilted3LRUU":96,"horizontal4":16,"horizontal3LLRU":16,"horizontal3LRUU":16}
counts=Counter((r[0],len(r[-1])) for r in rows)
digest=hashlib.sha256(json.dumps(rows,separators=(",",":"),sort_keys=True).encode()).hexdigest()
print(json.dumps(dict(total=len(rows),subcounts=dict(n),cycle_counts={str(k):v for k,v in sorted(counts.items())},witness_bank_sha256=digest,examples=rows[:2]+rows[-2:]),indent=2))
