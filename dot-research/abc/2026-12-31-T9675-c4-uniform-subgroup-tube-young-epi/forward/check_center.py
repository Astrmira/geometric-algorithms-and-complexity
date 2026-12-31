#!/usr/bin/env python3
"""Exact algebraic control for tangential-center cancellation on nonabelian finite groups.
No finite group is used as evidence for the Lie analytic theorem."""
import itertools
import random
rng=random.Random(620192)
centers=terms=failures=norm_checks=0
for n in (3,4):
    el=list(itertools.permutations(range(n)))
    lookup={g:i for i,g in enumerate(el)}
    N=len(el)
    mul=[[lookup[tuple(a[b[i]] for i in range(n))] for b in el] for a in el]
    identity=lookup[tuple(range(n))]
    inv=[next(j for j in range(N) if mul[i][j]==identity) for i in range(N)]
    conj=lambda h,s:mul[mul[inv[h]][s]][h]
    cls=[]
    for i in range(N):
        cls.append(min(conj(h,i) for h in range(N)))
    for _ in range(8):
        orbit_weights={c:rng.randrange(1,11) for c in set(cls)}
        u=[orbit_weights[c] for c in cls]
        bad=[rng.randrange(1,11) for i in range(N)]
        v=[rng.randrange(1,11) for i in range(N)]
        w=[rng.randrange(1,11) for i in range(N)]
        K=[sum(u[s]*v[t]*w[mul[mul[t][s]][c]] for s in range(N) for t in range(N)) for c in range(N)]
        Kbad=[sum(bad[s]*v[t]*w[mul[mul[t][s]][c]] for s in range(N) for t in range(N)) for c in range(N)]
        triples=itertools.product(range(N),repeat=3) if n==3 else (tuple(rng.randrange(N) for k in range(3)) for i in range(240))
        for h1,h2,c in triples:
            product=mul[mul[h1][h2]][c]
            total=wrong=0
            for a in range(N):
                s=mul[inv[a]][h1]
                for b in range(N):
                    t=mul[inv[b]][h2]
                    z=mul[inv[mul[a][b]]][product]
                    total+=u[s]*v[t]*w[z]
                    wrong+=bad[s]*v[t]*w[z]
                    terms+=1
            assert total==K[c]
            failures+=wrong!=Kbad[c]
            centers+=1
        # Projection values can be arbitrary labels, Haar cancellation only.
        stock=[(rng.randrange(N),rng.randrange(1,8)) for j in range(35)]
        for p in (1,2,3,4):
            lhs=sum((f*u[mul[inv[a]][z]])**p for a in range(N) for z,f in stock)
            rhs=sum(f**p for z,f in stock)*sum(vv**p for vv in u)
            assert lhs==rhs
            norm_checks+=1
assert failures>0
print(f"center identities={centers} pair terms={terms} non-class negative controls={failures} center norm identities={norm_checks}; MATCH")
