#!/usr/bin/env python3
"""Exact invariant-coset algebra and product-loop rank controls.
Finite group tests concern only the coset algebra, not connected analytic smoothing."""
import itertools
import random
from fractions import Fraction
import math
rng=random.Random(156809)
stocks=pointchecks=cosetchecks=0
for n in (3,4):
    G=list(itertools.permutations(range(n))); N=len(G); ix={x:i for i,x in enumerate(G)}
    mul=[[ix[tuple(a[b[i]] for i in range(n))] for b in G] for a in G]
    e=ix[tuple(range(n))]
    inv=[next(j for j in range(N) if mul[i][j]==e) for i in range(N)]
    def close(gs,unit,op):
        T={unit}; frontier=[unit]
        while frontier:
            a=frontier.pop()
            for b in gs:
                c=op(a,b)
                if c not in T:T.add(c);frontier.append(c)
        return frozenset(T)
    subs={close(gs,e,lambda a,b:mul[a][b]) for gs in itertools.product(range(N),repeat=2)}
    # generate further subgroup extensions to fixed point, so no rank assumption
    while True:
        U=subs|{close(tuple(H)+(g,),e,lambda a,b:mul[a][b]) for H in subs for g in range(N)}
        if U==subs:break
        subs=U
    cosets={frozenset(mul[x][h] for h in H) for H in subs if len(H)<N for x in range(N)}
    def pairmul(s,t):return (mul[s[0]][t[0]],mul[s[1]][t[1]])
    for _ in range(40):
        gs=[(rng.randrange(N),rng.randrange(N)) for j in range(rng.randrange(1,4))]
        S=close(gs,(e,e),pairmul); stocks+=1
        act=lambda s,x:mul[mul[s[0]][x]][inv[s[1]]]
        invariant=[C for C in cosets if all({act(s,x) for x in C}==set(C) for s in gs)]
        cosetchecks+=len(cosets)
        for x in range(N):
            O={act(s,x) for s in S}
            diffs={mul[inv[a]][b] for a in O for b in O}
            H=close(diffs,e,lambda a,b:mul[a][b])
            C={mul[x][h] for h in H}
            assert O<=C
            assert all({act(s,z) for z in C}==C for s in gs)
            hits=[D for D in invariant if x in D]
            assert bool(hits)==(len(H)<N)
            assert all(C<=D for D in hits)
            pointchecks+=1

# SO(3) diagonal action at several actual nonidentity signed-permutation rotations.
def mm(A,B):return tuple(tuple(sum(A[i][k]*B[k][j] for k in range(3)) for j in range(3)) for i in range(3))
def tr(A):return tuple(zip(*A))
def mv(A,v):return tuple(sum(A[i][j]*v[j] for j in range(3)) for i in range(3))
def det(A):return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0])
Id=((1,0,0),(0,1,0),(0,0,1))
P=[]
for perm in itertools.permutations(range(3)):
    for signs in itertools.product((-1,1),repeat=3):
        A=tuple(tuple(signs[i]*int(j==perm[i]) for j in range(3)) for i in range(3))
        if det(A)==1:P.append(A)
basis=Id
R=((Fraction(4,5),Fraction(-3,5),0),(Fraction(3,5),Fraction(4,5),0),(0,0,1))
S=P+[mm(a,mm(R,tr(a))) for a in P]
rankstocks=derivatives=0
for x in P:
    if x==Id:continue
    W={mm(tr(x),mm(s,mm(x,tr(s)))) for s in S}
    H={Id}|W|{tr(w) for w in W}
    V=[]
    for g in H:
        for a in basis:
            z=tuple(u-v for u,v in zip(mv(tr(x),a),a))
            V.append(mv(g,z))
    assert any(det(tuple(rows))!=0 for rows in itertools.combinations(V,3))
    rankstocks+=1; derivatives+=len(V)

# Uniform polynomial sublevel control for J=|3u²+t|, a simple analytic rank-degeneracy family.
sublevels=0
for t0 in range(-20,21):
    t=t0/100
    for k in range(1,11):
        eps=10**(-k)
        low=max(0,(-eps-t)/3); high=max(0,(eps-t)/3)
        length=2*max(0,min(1,math.sqrt(high))-min(1,math.sqrt(low)))
        assert length <= 2*math.sqrt(2*eps/3)+1e-12
        sublevels+=1
print(f"finite action banks={stocks}; orbit/coset point identities={pointchecks}; invariant coset candidates={cosetchecks}; SO3 loop-rank stocks={rankstocks} derivative vectors={derivatives}; analytic sublevel controls={sublevels}; MATCH")
