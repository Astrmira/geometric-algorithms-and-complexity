from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
from random import Random

A = Path(__file__).with_name("SEW.txt").read_text().splitlines()
m, seed, steps = map(int, A[0].split())
hist = [tuple(map(int, s.split())) for s in A[1:-1]]
groups = [set(i for i in range(seed+steps) if int(mask)>>i&1) for mask in A[-1].split()]
assert len(hist)==steps and len(groups)==5

def cyc(spine):
    return [frozenset(e) for e in zip(spine, spine[1:]+spine[:1])]

def cyclic_facets(spine):
    return {a|b for a,b in combinations(cyc(spine),2) if not a&b}

def replay(B):
    # B=1 replays the exact discovery with 3 distinct exterior guards;
    # other runs perform independent copying in a larger cyclic host.
    start = seed if B==1 else m*B
    block = {i:i//m for i in range(start)}
    spine = list(range(start))
    P = cyclic_facets(spine)
    G = []
    for b in range(B):
        M={i:b*m+i for i in range(m)}
        for j, op in enumerate(hist):
            u,v,x,y=(M[x] for x in op)
            p=start+b*steps+j
            edge=frozenset((u,v))
            keep=frozenset((u,v,x,y))
            assert edge in cyc(spine) and 0 not in op[:2] and m-1 not in op[:2]
            assert set(map(block.get, keep))=={b} and keep in P
            star={f for f in P if edge<=f}
            assert set().union(*star)==set(spine)
            visible=star-{keep}
            ridges=Counter(f-{i} for f in visible for i in f)
            assert set(ridges.values())<={1,2}
            P=(P-visible)|{t|{p} for t,k in ridges.items() if k==1}
            assert set(Counter(f-{i} for f in P for i in f).values())=={2}
            k=next(k for k in range(len(spine)-1)
                   if frozenset((spine[k],spine[k+1]))==edge)
            spine.insert(k+1,p)
            block[p]=b
            M[seed+j]=p
            def mixed(f):return len(set(map(block.get,f)))>1
            assert {f for f in P if mixed(f)}=={f for f in cyclic_facets(spine) if mixed(f)}
            assert len(P)==len(spine)*(len(spine)-3)//2
        G.append([frozenset(M[i] for i in f) for f in groups])
    selected=set()
    lines={}
    all_edges={frozenset(e) for p in P for e in combinations(p,2)}
    for b,g in enumerate(G):
        assert set(g)<=P and all(len(f)==4 for f in g)
        core=set().union(*g)
        assert len(core)==10 and not (core&selected)
        assert b*m not in core and b*m+m-1 not in core
        selected|=core
        assert all(len(g[i]&g[j])==1 for i,j in combinations(range(5),2))
        for i,j in combinations(range(5),2):
            lines[b*5+i,b*5+j]=next(iter(g[i]&g[j]))
    assert len(set(lines.values()))==10*B
    assert all(frozenset(e) in all_edges for e in combinations(selected,2))

    rng=Random(20261214)
    for repeat in range(10):
        centers=[(i+1,rng.randrange(-100000000,100000000)) for i in range(5*B)]
        L={}
        for (i,j),label in lines.items():
            x,y=centers[i]; X,Y=centers[j]
            s=F(Y-y,X-x); L[label]=s,y-s*x
        if len({s for s,_ in L.values()})!=10*B:continue
        sites=defaultdict(set)
        for i,j in combinations(sorted(selected),2):
            s,b=L[i];t,d=L[j]
            x=(d-b)/(s-t); sites[x,s*x+b].update((i,j))
        if Counter(map(len,sites.values()))=={4:5*B,2:(10*B)*(10*B-1)//2-30*B}:break
    else:raise ValueError("invalid source centers")
    for b,g in enumerate(G):
        for j,f in enumerate(g):assert sites[centers[b*5+j]]==f
    free=max(x for x,y in sites)+1
    for i,(s,b) in L.items():sites[free,s*free+b]={i}
    assert sum(len(f)==1 for f in sites.values())==10*B
    print("blocks",B,"host",len(spine),"facets",len(P),"selected",len(selected),
          "source",dict(sorted(Counter(map(len,sites.values())).items())))

for B in (1,3,5):replay(B)
