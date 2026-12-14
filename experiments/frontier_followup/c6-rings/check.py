from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
from random import Random
P=Path(__file__).resolve().parent
R={}
for mode in (3,):
    raw=(P/f"P{mode}.txt").read_text().splitlines()
    m,s,t=map(int,raw[0].split()); assert m==8 and s==11
    H=[tuple(map(int,row.split())) for row in raw[1:-1]]
    G=[frozenset(i for i in range(s+t) if int(x)>>i&1) for x in raw[-1].split()]
    assert len(G)==5 and len(H)==t and all(len(g)==4 for g in G)
    guards=(set((0,1)) if mode&1 else {0})|(set((6,7)) if mode&2 else {7})
    aliases={**({1:0} if mode&1 else {}),**({7:6} if mode&2 else {})}
    Q=[{aliases.get(x,x) for x in g} for g in G]
    assert all(len(g)==4 for g in Q)
    assert len(set().union(*Q))==10
    assert len({next(iter(Q[i]&Q[j])) for i,j in combinations(range(5),2) if len(Q[i]&Q[j])==1})==10
    C=Counter(x for f in G for x in f)
    active=(set((0,1)) if mode&1 else set())|(set((6,7)) if mode&2 else set())
    assert {x for x,n in C.items() if n==1}==active and max(C.values())==2
    assert not ({8,9,10}&C.keys())
    assert all(not set(h[:2])&guards and not set(h)&{8,9,10} for h in H)
    R[mode]=(H,G)

def cyclic(S):
    E=[frozenset((i,j)) for i,j in zip(S,S[1:]+S[:1])]
    return {a|b for a,b in combinations(E,2) if not a&b}

def maps(chains):
    M=[]; initial=0
    for B in chains:
        local=[]
        for j in range(B):
            mode=3
            if j:
                overlap=[local[-1][1][i] for i in (6,7)]
            else:overlap=[]
            q=8-len(overlap)
            U=overlap+list(range(initial,initial+q));initial+=q
            local.append((mode,dict(enumerate(U))))
        M.append(local)
    return M,initial

def independent(chains, standalone=0):
    if standalone:
        GG=[[(standalone,dict(enumerate(range(8))))]];start=11
    else:
        GG,start=maps(chains)
    S=list(range(start)); F0=cyclic(S); n=start
    for chain in GG:
        for mode,M in chain:
            H,G=R[mode]
            local=set(M.values())
            for j,h in enumerate(H,11):
                keep=frozenset(M[i] for i in h)
                e=frozenset(M[i] for i in h[:2])
                assert keep in F0 and keep<=local
                E=[frozenset((a,b)) for a,b in zip(S,S[1:]+S[:1])]
                assert e in E[:-1]
                star={f for f in F0 if e<=f}
                assert set().union(*star)==set(S)
                visible=star-{keep}
                R0=Counter(f-{i} for f in visible for i in f)
                assert set(R0.values())<={1,2}
                # Independent mixed-update check for this operation.
                predicted=set()
                for f in visible:
                    if not f<=local:
                        assert f-e in E
                        predicted.update((f-{i})|{n} for i in e)
                assert {t|{n} for t,c in R0.items() if c==1 and not t<=local}==predicted
                F0=(F0-visible)|{t|{n} for t,c in R0.items() if c==1}
                S.insert(E.index(e)+1,n);M[j]=n;local.add(n);n+=1
                assert len(F0)==n*(n-3)//2
            assert all(frozenset(M[i] for i in G0) in F0 for G0 in G)
    picked=set()
    for chain in GG:
        for mode,M in chain:
            for f in R[mode][1]:
                G=frozenset(M[v] for v in f)
                assert G in F0;picked.update(G)
        if not standalone:
            assert frozenset([chain[0][1][0],chain[0][1][1],chain[-1][1][6],chain[-1][1][7]]) in F0
    E0={frozenset(e) for f in F0 for e in combinations(f,2)}
    assert len(E0)==n*(n-1)//2
    assert set(Counter(f-{i} for f in F0 for i in f).values())=={2}
    print("host",standalone or chains,"vertices",n,"facets",len(F0),"selected",len(picked))

for mode in (3,):independent([],mode)
independent([1,1,1])
independent([2,2,2])

def make_graph(sizes):
    GG,n=maps(sizes)
    start=0; W={}; chains=[]
    for chain in GG:
        ctrs=[]
        for mode,M in chain:
            H,G=R[mode]
            for j in range(11,11+len(H)):
                M[j]=n;n+=1
            for f in G:
                W[start]={M[v] for v in f}
                ctrs.append(start);start+=1
        W[start]={chain[0][1][0],chain[0][1][1],chain[-1][1][6],chain[-1][1][7]}
        ctrs.append(start);start+=1
        chains.append(set(ctrs))
    lab=defaultdict(set)
    for v,f in W.items():
        for x in f:lab[x].add(v)
    assert all(len(y)==2 for y in lab.values())
    edges={tuple(sorted(y)):x for x,y in lab.items()}
    assert len(edges)==len(lab)
    assert len(lab)==10*sum(sizes)+2*len(sizes)
    A=defaultdict(set)
    for i,j in edges:
        A[i].add(j);A[j].add(i)
    assert all(len(y)==4 for y in A.values())
    for C in chains:
        seen={min(C)}
        while True:
            q=set.union(*(A[x] for x in seen))|seen
            if q==seen:break
            seen=q
        assert q==C
        for k in range(5):
            for D in combinations(C,k):
                seen={min(C-set(D))}
                while True:
                    q=(set.union(*(A[x] for x in seen))|seen)-set(D)
                    if q==seen:break
                    seen=q
                if seen!=C-set(D):break
            if seen!=C-set(D):break
        assert k==(4 if len(C)==6 else 3) and seen!=C-set(D)
        print("order", len(C), "vertex connectivity", k,"cut", D)
    rng=Random(20261214)
    for trial in range(10):
        centers=[(i+1,rng.randrange(-10**12,10**12)) for i in range(start)]
        L={}
        for (i,j),v in edges.items():
            x,y=centers[i];u,w=centers[j]
            s=F(w-y,u-x); L[v]=s,y-s*x
        if len({s for s,_ in L.values()})!=len(L):continue
        sites=defaultdict(set)
        for i,j in combinations(sorted(L),2):
            s,b=L[i];t,c=L[j];x=(c-b)/(s-t)
            sites[x,s*x+b].update((i,j))
        intended={4:start,2:len(L)*(len(L)-1)//2-6*start}
        if Counter(map(len, sites.values()))==intended:break
    else:raise ValueError("no generic physical roster")
    for i,w in W.items():assert sites[centers[i]]==w
    private=max(x for x,y in sites)+1
    for x,(s,b) in L.items(): sites[private,s*private+b]={x}
    print("physical components",list(map(len,chains)),"line labels",len(L),
          "sites",dict(sorted(Counter(map(len,sites.values())).items())))
make_graph([1,2,3,4])
