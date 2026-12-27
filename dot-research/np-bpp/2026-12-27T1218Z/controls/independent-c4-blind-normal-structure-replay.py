"""Independent exact raw recovery, one fixed 150-row relabeled base.
Uses SymPy rational nullspace. No saved owner, source, F or planted word fed to solver.
"""
import json
from pathlib import Path
from collections import Counter,defaultdict,deque
from itertools import combinations,permutations
import sympy as S
d=json.loads(next(Path(__file__).parent.glob('c4-benign*control.json')).read_text());R=d['rows'];n=len(R)
A=S.Matrix([[int(i in r) for i in range(n)] for r in R]);K=A.nullspace();assert len(K)==14
F=[tuple(k[i] for k in K) for i in range(n)]
groups=defaultdict(list)
for i,f in enumerate(F):groups[f].append(i)
assert len(groups)==75 and all(len(x)==2 for x in groups.values())
norms=list(groups);ids={f:i for i,f in enumerate(norms)};classof={v:ids[f] for f,vs in groups.items() for v in vs}
T=[set() for _ in norms];tri=set()
for i,j in combinations(range(75),2):
    z=ids.get(tuple(-a-b for a,b in zip(norms[i],norms[j])))
    if z is not None and z not in (i,j):T[i].add(j);T[j].add(i);tri.add(tuple(sorted((i,j,z))))
assert len(tri)==125 and sum(map(len,T))==750
hist=Counter(len(T[i]&T[j]) for i,j in combinations(range(75),2));assert hist=={0:600,1:1875,5:300}
typ={};types=[]
for e in range(75):
    if e in typ:continue
    part=[j for j in range(75) if j==e or len(T[e]&T[j])!=1]
    assert len(part)==25 and all(j not in typ for j in part)
    assert all(len(T[i]&T[j])!=1 for i,j in combinations(part,2))
    k=len(types);types.append(part);typ.update({j:k for j in part})
assert len(types)==3
vtypes=[];endpoints=defaultdict(list)
for a,b in combinations(range(3),2):
    rest=set(types[a]+types[b])
    while rest:
        x=next(iter(rest));q=deque([x]);part={x}
        while q:
            u=q.popleft()
            for v in T[u]:
                if typ[v] in (a,b) and v not in part:part.add(v);q.append(v)
        assert len(part)==10 and Counter(typ[z] for z in part)=={a:5,b:5}
        k=len(vtypes);vtypes.append((a,b))
        for z in part:endpoints[z].append(k)
        rest-=part
assert len(vtypes)==15 and all(len(endpoints[e])==2 for e in range(75))
rt=[tuple(sorted(classof[v] for v in r)) for r in R];assert set(rt)<=tri
mult=Counter(rt);assert Counter(mult.values())=={1:25,2:25,3:25}
fwdcount=Counter(v for t,r in zip(rt,R) if mult[t]==3 for v in r)
assert Counter(fwdcount.values())=={1:75,2:75}
G=sorted(set(vtypes));checks=0
for order in permutations(G):
    col={v:order.index(t) for v,t in enumerate(vtypes)};arcs={}
    for m in range(n):
        a,b=endpoints[classof[m]]
        if (col[b]-col[a])%3!=1:a,b=b,a
        assert (col[b]-col[a])%3==1
        if fwdcount[m]==1:a,b=b,a
        arcs[m]=(a,b)
    owners=[]
    for r in R:
        c=Counter(arcs[v][0] for v in r)
        src=[x for x,k in c.items() if k==2];assert len(src)==1
        o=[v for v in r if arcs[v][0]!=src[0]];assert len(o)==1
        owners.append(o[0])
    assert len(set(owners))==n
    color={m:(col[arcs[m][0]]+(0 if fwdcount[m]==2 else 2))%3 for m in range(n)}
    assert Counter(color.values())=={0:50,1:50,2:50}
    for word in range(3):
        for r in R:assert sum(color[v]==word for v in r)==1;checks+=1
print(f"PASS: exact nullity14, 75 normal classes, 125 triangles, 15 recovered vertices, six raw owner PMs, {checks} exact physical row checks.")
