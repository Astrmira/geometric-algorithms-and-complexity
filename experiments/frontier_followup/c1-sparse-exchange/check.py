"""Exhaust different endpoints in separated bands and reduced dirty rosters."""
from itertools import product
from collections import Counter

grid = list(product(range(3), range(6), range(3)))
def reports(p,q):
    x=list(p)
    out=[]
    for i,y in enumerate(q):
        for t in range(x[i]+1,y+1):
            out.append(tuple(x[:i]+[t]+x[i+1:]))
        x[i]=y
    assert len(out)==len(set(out))
    return set(out)

checks=Counter()
for p,q in product(grid,repeat=2):
    a,z,c=p
    A,Z,C=q
    if not (z<2 and Z>=4):
        continue
    middle={(A,t,c) for t in (2,3)}
    covered={(A,t,c) for t in range(6)}
    forward,reverse=reports(p,q),reports(q,p)
    assert middle<=forward
    for r in grid:
        def near(x):
            return x!=r and x[1]==r[1] and (x[0]==r[0] or x[2]==r[2])
        if r not in covered|{p,q} and not near(p) and not near(q):
            assert r not in forward|reverse
            checks['safe_mark']+=1
    checks['endpoint_pair']+=1

# Enumerate actual sets of available endpoints; profile mass at a
# lower or upper position needn't coincide with an actual endpoint.
for bits in range(1<<12):
    sites=list(product(range(2),[0,1,4],range(2)))
    avail={x for i,x in enumerate(sites) if bits>>i&1}
    left={c for a,z,c in avail if z<2}
    right={a for a,z,c in avail if z>=4}
    for A,c in product(range(2),repeat=2):
        pairs=[(p,q) for p in avail for q in avail
               if p[1]<2 and q[1]>=4 and p[2]==c and q[0]==A]
        assert bool(pairs)==(A in right and c in left)
        for p,q in pairs:
            assert {(A,t,c) for t in (2,3)}<=reports(p,q)
        checks['cut_lift']+=1
print(dict(checks))
