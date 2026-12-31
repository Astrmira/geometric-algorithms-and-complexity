#!/usr/bin/env python3
"""Finite simple-group projection invariance controls (algebra only)."""
import itertools
import random
rng=random.Random(501993)
def parity(p):return sum(p[i]>p[j] for i in range(len(p)) for j in range(i+1,len(p)))%2
G=[p for p in itertools.permutations(range(5)) if not parity(p)]
N=len(G); ix={p:i for i,p in enumerate(G)}
mul=[[ix[tuple(a[b[i]] for i in range(5))] for b in G] for a in G]
e=ix[tuple(range(5))]; inv=[next(j for j in range(N) if mul[i][j]==e) for i in range(N)]
def close(gs,unit,op):
    H={unit}; stack=[unit]
    while stack:
        x=stack.pop()
        for y in gs:
            z=op(x,y)
            if z not in H:H.add(z);stack.append(z)
    return frozenset(H)
gm=lambda a,b:mul[a][b]
pairmul=lambda a,b:(mul[a[0]][b[0]],mul[a[1]][b[1]])
subs={close(gs,e,gm) for gs in itertools.product(range(N),repeat=2)}
# All finite subgroups, extend by one extra generator until stable.
while True:
    U=subs|{close(tuple(H)+(x,),e,gm) for H in subs for x in range(N)}
    if U==subs:break
    subs=U
proper=[H for H in subs if len(H)<N]
maximal=[H for H in proper if not any(H<L for L in proper)]
def conj(x,A):return frozenset(mul[mul[inv[x]][a]][x] for a in A)
# Bank of actual subgroups S of A5×A5 with chosen projections and correlations.
banks=points=full=proper_cases=0
for _ in range(100):
    A0=rng.choice(proper); B0=rng.choice(proper)
    gs=[(rng.choice(list(A0)),rng.choice(list(B0))) for j in range(3)]
    S=close(gs,(e,e),pairmul)
    A={a for a,b in S};B={b for a,b in S}
    assert len(A)<N and len(B)<N
    banks+=1
    for x in range(N):
        O={mul[mul[a][x]][inv[b]] for a,b in S}
        H=close({mul[inv[a]][b] for a in O for b in O},e,gm)
        L=close(tuple(B)+tuple(conj(x,A)),e,gm)
        assert (len(H)<N)==(len(L)<N)
        proper_cases+=len(H)<N;points+=1
# Full projections: diagonal inner graphs, and graph of conjugation by an odd permutation (outer in A5).
for k in range(12):
    a=k # inner representative
    S={(mul[mul[a][b]][inv[a]],b) for b in range(N)}
    for x in range(N):
        O={mul[mul[u][x]][inv[v]] for u,v in S}
        H=close({mul[inv[y]][z] for y in O for z in O},e,gm)
        assert (len(H)<N)==(x==a)
        full+=1
t=(1,0,2,3,4)
sigma=[ix[tuple(t[p[t[i]]] for i in range(5))] for p in G]
S={(sigma[b],b) for b in range(N)}
for x in range(N):
    O={mul[mul[u][x]][inv[v]] for u,v in S}
    H=close({mul[inv[y]][z] for y in O for z in O},e,gm)
    assert len(H)==N
    full+=1
maxcases=0
for A in maximal:
    for B in maximal:
        for x in range(N):
            L=close(tuple(B)+tuple(conj(x,A)),e,gm)
            assert (len(L)<N)==(conj(x,A)==B)
            maxcases+=1
print(f"A5 subgroups={len(subs)} maximal={len(maximal)}; correlated proper projection banks={banks} point checks={points} degenerate={proper_cases}; full-projection checks={full}; maximal compatibility checks={maxcases}; MATCH")
