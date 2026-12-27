#!/usr/bin/env python3
"""Independent finite proof control for fixed 12-triple joint projection conflict closure."""
from itertools import combinations
from collections import Counter
E=[(0,3,1),(1,1,0),(2,0,3),(3,2,2),(0,2,2),(1,3,3),(2,0,0),(3,1,1),(0,0,0),(1,3,2),(2,1,3),(3,2,1)];m=4;n=len(E)
assert len(set(E))==12 and all(set(Counter(e[c] for e in E).values())=={3} for c in range(3))
projs=[(0,1),(0,2),(1,2)];raw={p for p in combinations(range(n),2) if any(E[p[0]][c]==E[p[1]][c] for c in range(3))};added=[];counts=[]
true=[S for S in combinations(range(n),m) if all(len({E[i][c] for i in S})==m for c in range(3))];assert len(true)==3
for a,b in projs:
 ms=[set(S) for S in combinations(range(n),m) if len({E[i][a] for i in S})==m and len({E[i][b] for i in S})==m];counts.append(len(ms));assert set.union(*ms)==set(range(n))
 added.append({p for p in combinations(range(n),2) if not any(set(p)<=S for S in ms)})
def odd_cycles(edges):
 result=[]
 for k in (5,7,9,11):
  for S in combinations(range(n),k):
   for inv in (False,True):
    adj={v: {w for w in S if w!=v and ((tuple(sorted((v,w))) in edges)^inv)} for v in S}
    if any(len(a)!=2 for a in adj.values()):continue
    seen={S[0]};q=list(seen)
    while q:
     for w in adj[q.pop()]-seen:seen.add(w);q.append(w)
    if len(seen)==k:result.append((inv,S))
 return result
J=raw|set.union(*added);states=[raw]+[raw|a for a in added]+[J];obs=[len(odd_cycles(g)) for g in states]
assert all(x>0 for x in obs[:-1]) and obs[-1]==0
assert len(J-raw)==10
assert all(not any(set(p)<=set(S) for p in J) for S in true)
print('actual triples',n,'PM counts',counts,'true covers',len(true),'joint new conflicts',len(J-raw),'odd holes/antiholes raw/single/joint',obs)
