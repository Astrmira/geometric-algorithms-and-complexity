"""Finite exact incidences for the local and global identities."""
from collections import Counter
from itertools import combinations, product
from math import comb

def pairs(A):
    return {frozenset(e) for e in combinations(A,2)}

def connected(n, edges, removed):
    seen=set()
    todo=[next(i for i in range(n) if i not in removed)]
    while todo:
        v=todo.pop()
        if v in seen:
            continue
        seen.add(v)
        todo.extend(next(iter(e-{v})) for e in edges if v in e and not e & removed)
    return len(seen)==n-len(removed)

for q,m in [(4,1),(4,2),(5,3),(7,2),(8,6),(10,4),(12,2),(18,16)]:
    attach = ([0]*q if m==1 else [0]*(q-m)+list(range(1,m-1))+[m-1,m-1])
    assert len(attach)==q
    adj=[(i,(i+1)%q) for i in range(q)]
    cycles=[tuple(range(q))]
    for i,j in adj:
        a,b=attach[i],attach[j]
        walk=range(a,b+1) if a<=b else range(a,b-1,-1)
        cycles.append((i,*[q+l for l in walk],j))
    faces=set(map(frozenset,cycles))
    allpairs=pairs(range(q+m))
    missing=allpairs-set.union(*(pairs(f) for f in faces))
    edges=Counter(frozenset((u,v)) for c in cycles for u,v in zip(c,c[1:]+c[:1]))
    assert set(edges.values())=={2}
    assert q+m-len(edges)+len(faces)==2
    assert len(missing)==(q-4)*(m-1)
    assert all(connected(q+m,edges,set(R)) for d in range(3)
               for R in combinations(range(q+m),d))
    assert max(map(len,faces))==q
    print("Local q, outside, missing, max face:",q,m,len(missing),max(map(len,faces)))

def examine(name,V,F):
    V=frozenset(V)
    F=set(map(frozenset,F))
    n=len(V)
    allpairs=pairs(V)
    same={p:tuple(f for f in F if p<=f) for p in allpairs}
    # The intersection of all facets containing a pair is its minimal
    # face. With none, use the whole polytope.
    sp={
        p:frozenset.intersection(*s) if s else V
        for p,s in same.items()
    }
    E={p for p,S in sp.items() if p==S}
    R={frozenset.intersection(f,g) for f,g in combinations(F,2)
       if len(f&g)>=3}
    N=Counter(len(same[p]) for p in allpairs-E)
    assert set(N)<=set(range(3))
    assert n-len(E)+len(R)-len(F)==0
    b=sum(sum(len(same[p])==1 for p in pairs(f)) for f in F)
    assert b==N[1]
    old=sum(len(f)*(len(f)-3)//2 for f in F)
    new=old+b
    assert new==n*(n-3)-2*N[0]
    assert sum((len(f)-3)*(len(f)-2) for f in F)-sum((len(r)-3)*(len(r)-2) for r in R)==new
    print("Global, vertices, facets, old charge, local defect, no common facet:",
          name,n,len(F),old,b,N[0])

V=tuple(range(5))
examine("simplex",V,[set(V)-{i} for i in V])
V=list(product(range(2),repeat=4))
examine("cube",V,[[v for v in V if v[a]==b] for a,b in product(range(4),range(2))])
V=list(product(range(4),range(2)))
examine("cross-polytope",V,[list(enumerate(b)) for b in product(range(2),repeat=4)])
V=list(product(range(3),repeat=2))
examine("triangle-product",V,[[v for v in V if v[a]!=b] for a,b in product(range(2),range(3))])
V=[v for v in product((-1,0,1),repeat=4) if sum(x*x for x in v)==2]
faxis=[[v for v in V if v[a]==b] for a,b in product(range(4),(-1,1))]
fsign=[[v for v in V if sum(x*y for x,y in zip(v,b))==2] for b in product((-1,1),repeat=4)]
examine("24-cell",V,faxis+fsign)
