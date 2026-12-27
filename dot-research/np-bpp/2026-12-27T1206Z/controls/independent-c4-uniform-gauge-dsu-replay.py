"""Actual previous 150-row base. Randomly relabel materials/rows, preserve only verified PM.
Fixed 20 label permutations, don't use hidden class labels/gauge for solving.
"""
import json
from pathlib import Path
from itertools import product
from random import Random
from collections import defaultdict,deque
P=Path(__file__).parent.parent.parent/'2026-12-27T1150Z'/'controls'
data=json.loads(next(P.glob('c4-benign*control.json')).read_text())
N=data['N'];old_rows=data['rows']
for seed in range(20):
    rng=Random(seed);mp=list(range(N));rp=list(range(N));rng.shuffle(mp);rng.shuffle(rp)
    rows=[None]*N;owner=[None]*N
    for i,r in enumerate(old_rows):
        rows[rp[i]]=tuple(mp[v] for v in r);owner[rp[i]]=mp[i]
    assert set(owner)==set(range(N)) and all(o in r for o,r in zip(owner,rows))
    adj=defaultdict(list)
    for o,r in zip(owner,rows):
        a,b=[v for v in r if v!=o];adj[a].append(b);adj[b].append(a)
    comp={};sign={}
    for v in range(N):
        if v in comp:continue
        sign[v]=rng.choice((-1,1));comp[v]=v;q=deque([v])
        while q:
            x=q.popleft()
            for y in adj[x]:
                if y in comp:assert comp[y]==v and sign[x]==-sign[y]
                else:comp[y]=v;sign[y]=-sign[x];q.append(y)
    groups=defaultdict(set);arc=[]
    for o,r in zip(owner,rows):
        a,b=[v for v in r if v!=o];C=comp[a];D=comp[o];assert C==comp[b]
        groups[D,sign[o]].add(C);arc.append((C,D,sign[o]))
    ds={v:v for v in set(comp.values())}
    def find(v):
        while ds[v]!=v:v=ds[v]
        return v
    for vs in groups.values():
        v=min(vs)
        for w in vs:ds[find(w)]=find(v)
    edges=set()
    for D in ds:
        pp=[find(min(groups[D,s])) for s in (-1,1) if groups[D,s]]
        E=[(find(D),a) for a in pp]
        if len(pp)==2:E.append(tuple(pp))
        assert all(a!=b for a,b in E)
        edges.update(tuple(sorted((a,b))) for a,b in E)
    roots=sorted({find(v) for v in ds});assert len(roots)==3
    color=next(dict(zip(roots,vals)) for vals in product(range(3),repeat=len(roots)) if all(vals[roots.index(a)]!=vals[roots.index(b)] for a,b in edges))
    flip={}
    for C,D,s in arc:
        e=(color[find(D)]-color[find(C)])*s%3
        assert e in (1,2)
        if D in flip:assert flip[D]==e
        flip[D]=e
    # Verify actual material sectors, independent of stored planted word.
    cs={v:(color[find(comp[v])]+(0 if sign[v]*(1 if flip[comp[v]]==1 else -1)==1 else 2))%3 for v in range(N)}
    for r in rows:assert len({cs[v] for v in r})==3
    for c in range(3):assert sum(x==c for x in cs.values())==50
print("PASS: 20 raw relabels/initial alternating gauges, each DSU quotient has 3 vertices; 3,000 actual triples plus all exact class cardinalities checked. Correct fixed PM supplied/verified; no arbitrary PM claim.")
