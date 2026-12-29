#!/usr/bin/env python3
"""Exact finite odd-cycle screen for interior collinear collision clusters of size 3 or 4 in a K7 two-owner cover."""
from itertools import combinations,permutations,product
from collections import Counter,deque
import hashlib,json
V=tuple(range(7))
EDGES=tuple(combinations(V,2))

def scan(k,side,W,tbits,ibits):
    EP=tuple(combinations(range(k,7),2))
    ET=tuple(combinations(range(k,7),3))
    IT=tuple(combinations(range(k),3))
    def orient(a,b,c):
        t=(a,b,c)
        parity=(-1)**sum(x>y for x,y in combinations(t,2))
        i,j,z=sorted(t)
        assert len(set(t))==3
        if z<k:s=2*((ibits>>IT.index((i,j,z)))&1)-1
        elif j<k:s=1 if z-k<side else -1
        elif i<k:s=2*((W[i]>>EP.index((j,z)))&1)-1
        else:s=2*((tbits>>ET.index((i,j,z)))&1)-1
        return parity*s
    def crossing(e,f):
        if set(e)&set(f):return False
        a,b=e;c,d=f
        return orient(a,b,c)!=orient(a,b,d) and orient(c,d,a)!=orient(c,d,b)
    G={e:[f for f in EDGES if crossing(e,f)] for e in EDGES}
    C={};P={}
    for e in EDGES:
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
                    assert all(crossing(a,b) for a,b in zip(cy,cy[1:]+cy[:1]))
                    return cy
    raise AssertionError((k,side,W,tbits,ibits,"bipartite"))

def direction_words(side,canonical):
    E=tuple(combinations(range(3,7),2))
    U=tuple(range(3,3+side));D=tuple(range(3+side,7))
    S=set()
    # Put the true cyclic ray order in labels 3,4,5,6 temporarily.
    # All successive wedges are < pi: signs 34+,45+,56+,36-.
    # The only free diagonal signs are 35 and 46. If side=3,
    # the 35 pair is in the same upper halfplane, so it too is +.
    base=[41|b for b in (0,2,16,18) if side==2 or b&2]
    for u in ([U] if canonical else permutations(U)):
        for d in ([D] if canonical else permutations(D)):
            order=u+d
            for w in base:
                x=0
                for bit,(a,b) in enumerate(E):
                    i,j=order.index(a),order.index(b)
                    pair=(3+min(i,j),3+max(i,j))
                    sign=((w>>E.index(pair))&1)^(i>j)
                    x|=sign<<bit
                S.add(x)
    return sorted(S)

rows=[];subcounts={}
# Four inside sites and exactly three surrounding external centers:
# two above the cluster line, one below. Cyclic order 4,5,6
# forces all ray-pair signs (45+,46-,56+) and ext triple 456+.
for ib in range(16):
    cy=scan(4,2,(5,5,5,5),1,ib)
    rows.append([4,2,[5,5,5,5],1,ib,cy])
subcounts["four_internal"]=16

# Three inside sites, four physical outside sites: reflect the line
# ordering if necessary so two or three are above it. Relabel external
# sites by the cyclic ray order around the middle internal site.
for side in (2,3):
    E=tuple(combinations(range(3,7),2))
    words=direction_words(side,False)
    mid=direction_words(side,True)
    assert len(words)==(16 if side==2 else 12) and len(mid)==(4 if side==2 else 2)
    n=0;profiles=0
    for W in product(words,mid,words):
        good=True
        for bit,(a,b) in enumerate(E):
            seq=sum(((W[i]>>bit)&1)<<i for i in range(3))
            # Heights along any external-pair line are monotone
            # over the three ordered inner labels if they vary.
            if seq in (2,5):good=False;break
            # Same-side external ray partners cannot have their
            # line split the inner cluster (radial shielding).
            if (a<3+side)==(b<3+side) and seq not in (0,7):
                good=False;break
        if not good:continue
        profiles+=1
        for tbits,ibits in product(range(16),range(2)):
            cy=scan(3,side,W,tbits,ibits)
            rows.append([3,side,list(W),tbits,ibits,cy]);n+=1
    subcounts[f"three_internal_side_{side}"]={"ray_profiles":profiles,"words":n}
counts=Counter((r[0],r[1],len(r[-1])) for r in rows)
digest=hashlib.sha256(json.dumps(rows,separators=(",",":"),sort_keys=True).encode()).hexdigest()
print(json.dumps({"total":len(rows),"subcounts":subcounts,"by_odd_cycle_length":{str(k):n for k,n in sorted(counts.items())},"witness_bank_sha256":digest,"examples":rows[:4]+rows[-4:]},indent=2))
