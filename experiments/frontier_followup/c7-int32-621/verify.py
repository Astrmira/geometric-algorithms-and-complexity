"""Standalone C7 roster, grid and radial margins. Python >=3.8."""
from itertools import combinations, product
from math import isqrt
from pathlib import Path

def roster():
    for a,b,c in combinations(range(5),3):
        for u in product(range(3),repeat=3):
            for v in product(range(3),repeat=3):
                if any((u[k-1]!=v[k-1]) != (a<k<c and k!=b) for k in (1,2,3)):
                    continue
                mid=tuple(v[i-1] if i<b else u[i-1] for i in (1,2,3))
                yield tuple(27*h+9*x+3*y+z for h,(x,y,z) in [(a,u),(b,mid),(c,v)])

A=[tuple(map(int,l.split()))for l in Path(__file__).with_name('grid.txt').read_text().splitlines()]
R=sorted(set(roster()))
assert len(R)==621 and len(A)==135+len(R)
assert all(len(p)==3 and all(abs(x)<2**31 for x in p)for p in A)
P=A[:135]
assert len(set(P))==135
largest=0
guard=2**63-1
for T,C in zip(R,A[135:]):
    D=[sum((x-y)**2 for x,y in zip(p,C))for p in P]
    largest=max(largest,max(D))
    lo=max(D[i]for i in T)
    hi=min(d for i,d in enumerate(D)if i not in T)
    # ceil(sqrt(hi)) upper-bounds both distances after strict separation.
    assert hi>lo
    g=hi-lo
    # Avoid ever multiplying a potentially large g by 8.
    guard=min(guard,g-(2*(isqrt(hi)+1))//8)
assert largest<2**63 and guard>0
print(len(P),'distinct sites;',len(R),'triples;',len(P)*len(R),'strict signs')
print('max abs coordinate:',max(abs(x)for p in A for x in p))
print('max squared distance:',largest)
print('minimum integer guard:',guard,'; all radial gaps > 1/8')
