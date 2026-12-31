#!/usr/bin/env python3
"""Exact quotient padding/averaging controls on nonnormal finite group examples."""
import itertools
import random
rng=random.Random(931014)
banks=pairs=badchecks=weightchecks=0
for n in (3,4):
    G=list(itertools.permutations(range(n))); N=len(G); ix={x:i for i,x in enumerate(G)}
    mul=[[ix[tuple(a[b[i]] for i in range(n))] for b in G] for a in G]
    e=ix[tuple(range(n))]
    inv=[next(j for j in range(N) if mul[i][j]==e) for i in range(N)]
    def cycles(g):
        seen=set(); k=0
        for j in range(n):
            if j in seen: continue
            k+=1
            while j not in seen:
                seen.add(j); j=g[j]
        return k
    length=[n-cycles(g) for g in G]
    d=lambda a,b:length[mul[inv[a]][b]]
    def sub(gs):
        H={e}
        while True:
            T=H|{mul[h][g] for h in H for g in gs}
            if T==H:return frozenset(H)
            H=T
    for H in {sub(gs) for gs in itertools.product(range(N),repeat=2)}:
        Q=sorted({frozenset(mul[h][g] for h in H) for g in range(N)},key=min)
        qg=[next(i for i,S in enumerate(Q) if g in S) for g in range(N)]
        qd=[[min(d(x,y) for x in A for y in B) for B in Q] for A in Q]
        for _ in range(4):
            centers=list(range(len(Q))); rng.shuffle(centers)
            radii=[rng.choice([1,3,5]) for c in centers] # radius numerator /2; balls cover since centers all listed.
            part=[next(i for i,(c,R) in enumerate(zip(centers,radii)) if 2*qd[q][c]<R) for q in range(len(Q))]
            eps=rng.randrange(2)
            bad={q for q in range(len(Q)) if any(abs(2*qd[q][c]-R)<=2*eps for c,R in zip(centers,radii))}
            for q,S in enumerate(Q):
                rep=min(S)
                assert sum(qg[mul[rep][inv[a]]] in bad for a in range(N))==len(bad)*len(H)
                badchecks+=1
            padded=[x for x in range(N) if min(d(x,h) for h in H)<=eps]
            same={}
            for x in padded:
                for y in range(N):
                    z=mul[x][y]
                    assert qd[qg[y]][qg[z]]<=eps
                    cnt=sum(part[qg[mul[y][inv[a]]]]==part[qg[mul[z][inv[a]]]] for a in range(N))
                    assert cnt>=N-len(bad)*len(H)
                    same[x,y]=cnt
                    pairs+=1
            f=[rng.randrange(1,11) if x in padded else 0 for x in range(N)]
            g=[rng.randrange(1,11) for y in range(N)]; w=[rng.randrange(1,11) for z in range(N)]
            raw=sum(f[x]*g[y]*w[mul[x][y]] for x,y in same)
            avg=sum(f[x]*g[y]*w[mul[x][y]]*same[x,y] for x,y in same)
            explicit=sum(f[x]*g[y]*w[mul[x][y]] for a in range(N) for x,y in same if part[qg[mul[y][inv[a]]]]==part[qg[mul[mul[x][y]][inv[a]]]])
            assert avg==explicit and avg>=(N-len(bad)*len(H))*raw
            banks+=1; weightchecks+=1
print(f"partition banks={banks}; exact quotient-close pairs={pairs}; uniform shifted-bad identities={badchecks}; weighted averaging controls={weightchecks}; MATCH")
