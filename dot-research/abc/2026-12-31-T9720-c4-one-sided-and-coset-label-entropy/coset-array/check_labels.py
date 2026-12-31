#!/usr/bin/env python3
"""Exact finite nonabelian coset labels and discrete gluing controls."""
import itertools
from fractions import Fraction
import math
import random
rng=random.Random(284619)
banks=rect=overlap=norms=collision=entropy=0
for n in (3,4):
    E=list(itertools.permutations(range(n)))
    N=len(E); L={x:i for i,x in enumerate(E)}
    mul=[[L[tuple(a[b[k]] for k in range(n))] for b in E] for a in E]
    e=L[tuple(range(n))]
    inv=[next(j for j in range(N) if mul[i][j]==e) for i in range(N)]
    def subgroup(gs):
        T={e}; changed=True
        G=list(gs)+[inv[g] for g in gs]
        while changed:
            U=T|{mul[x][g] for x in T for g in G}
            changed=len(U)>len(T); T=U
        return frozenset(T)
    subs={subgroup(gs) for gs in itertools.product(range(N),repeat=2)}
    for H in subs:
        left=sorted({frozenset(mul[a][h] for h in H) for a in range(N)},key=lambda S:min(S))
        right=sorted({frozenset(mul[h][b] for h in H) for b in range(N)},key=lambda S:min(S))
        assert len(left)==len(right) and len(left)*len(H)==N
        P=[[frozenset(mul[x][y] for x in A for y in B) for B in right] for A in left]
        labels=sorted({S for row in P for S in row},key=lambda S:tuple(sorted(S)))
        lab={S:i for i,S in enumerate(labels)}
        T=[[lab[S] for S in row] for row in P]
        assert all(len(set(row))==len(right) for row in T)
        assert all(len({T[i][j] for i in range(len(left))})==len(left) for j in range(len(right)))
        rect+=len(left)*len(right)
        m=[sum(z in S for S in labels) for z in range(N)]
        overlap+=max(m)>1
        for _ in range(7):
            banks+=1
            A0=[rng.randrange(9) for i in left]
            B0=[rng.randrange(9) for j in right]
            A=[v**3 for v in A0]
            B=[v**3 for v in B0]
            C=[0]*len(labels)
            for i,a in enumerate(A):
                for j,b in enumerate(B): C[T[i][j]]+=a*b
            # p=q=4/3,r=2; exact raising all norms to fourth power.
            assert sum(v*v for v in C)**2 <= sum(v**4 for v in A0)**3 * sum(v**4 for v in B0)**3
            norms+=1
            f=[rng.randrange(1,11) for z in E]
            g=[rng.randrange(1,11) for z in E]
            ia=[next(i for i,S in enumerate(left) if z in S) for z in range(N)]
            jb=[next(j for j,S in enumerate(right) if z in S) for z in range(N)]
            u=[[0]*N for l in labels]
            for x in range(N):
                for y in range(N):
                    z=mul[x][y]; l=T[ia[x]][jb[y]]
                    assert z in labels[l]
                    u[l][z]+=f[x]*g[y]
            totals=[sum(u[l][z] for l in range(len(labels))) for z in range(N)]
            assert sum(totals)==sum(f)*sum(g)
            lhs=sum(x*x for row in u for x in row)
            rhs=sum(totals[z]**2*sum(Fraction(u[l][z],totals[z])**2 for l in range(len(labels))) for z in range(N))
            assert lhs==rhs
            assert all(sum(Fraction(u[l][z],totals[z])**2 for l in range(len(labels)))>=Fraction(1,m[z]) for z in range(N))
            collision+=N
            def H(P):
                s=sum(P)
                return -sum((v/s)*math.log(v/s) for v in P if v)
            ai=[sum(f[x] for x in S) for S in left]; bj=[sum(g[x] for x in S) for S in right]
            Lw=[sum(row) for row in u]
            assert H(Lw)+1e-12>=max(H(ai),H(bj))
            Hcond=sum(totals[z]/sum(totals)*H([u[l][z] for l in range(len(labels))]) for z in range(N))
            assert Hcond <= sum(totals[z]/sum(totals)*math.log(m[z]) for z in range(N))+1e-12
            assert abs(Hcond-(H([v for row in u for v in row])-H(totals)))<1e-12
            entropy+=1
assert overlap
print(f"coset banks={banks} rectangle cells={rect} intersecting product stocks={overlap}; integer Young controls={norms}; rational collision checks={collision}; label entropy controls={entropy}; MATCH")
