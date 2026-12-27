#!/usr/bin/env python3
"""Independent fixed raw owner cycle / column components / coherent all-swap replay.
No read of previous repair words. No retuning or universal claim."""
from collections import Counter,deque
from pathlib import Path
import json
R=json.loads((Path(__file__).parent/'fixed-existing-N1836-row-only.json').read_text());N=len(R);m=N//3
assert N==1836 and all(len(set(r))==3 for r in R) and len({tuple(sorted(r)) for r in R})==N
inc=[[] for _ in R]
for i,r in enumerate(R):
 for v in r:inc[v].append(i)
assert all(len(x)==3 for x in inc)
S=[];used=set()
for v in range(N):
 if not set(inc[v])&used:S.append(v);used.update(inc[v])
Sset=set(S);U=[v for v in range(N) if v not in Sset];si={v:i for i,v in enumerate(S)};D0=N-len(used)
adj={u:[] for u in U};edges=[]
for r in R:
 s=[v for v in r if v in Sset]
 if not s:continue
 assert len(s)==1;u,v=[w for w in r if w not in Sset];a=si[s[0]];edges.append((u,v,a));adj[u].append((v,a));adj[v].append((u,a))
sig={};par={};components=[]
for s in U:
 if s in sig:continue
 sig[s]=0;par[s]=0;q=deque([s]);C=[]
 while q:
  u=q.popleft();C.append(u)
  for v,a in adj[u]:
   if v not in sig:sig[v]=sig[u]^(1<<a);par[v]=1-par[u];q.append(v)
 components.append(C)
B=[sig[u]^sig[v]^(1<<a) for u,v,a in edges]
assert all(x.bit_count()%2==0 for x in B)
cols=[sum(1<<i for i,b in enumerate(B) if b>>a&1) for a in range(len(S))]
# actual column fundamental circuit components, independent bitset basis
P={};basis=[];parent=list(range(len(cols)))
def find(a):
 while parent[a]!=a:parent[a]=parent[parent[a]];a=parent[a]
 return a
def union(a,b):parent[find(a)]=find(b)
for j,col in enumerate(cols):
 v=col;rep=0
 while v:
  k=v.bit_length()-1
  if k in P:z,r=P[k];v^=z;rep^=r
  else:
   P[k]=(v,rep^(1<<len(basis)));basis.append(j);break
 else:
  for i,b in enumerate(basis):
   if rep>>i&1:union(j,b)
base=set(basis);blocks={}
for j in range(len(cols)):blocks.setdefault(find(j),[]).append(j)
hist=Counter((sum(j in base for j in C),sum(j not in base for j in C)) for C in blocks.values())
# all-swap phase: choose lower-weight side in each connected actual G_U component
x=[0]*N
for C in components:
 sides=[[v for v in C if par[v]==p] for p in (0,1)];pick=min(sides,key=lambda a:(len(a),min(a,default=N)))
 for v in pick:x[v]=1
assert all(sum(x[v] for v in r)%2==1 for i,r in enumerate(R) if i in used)
def state(x):
 h=Counter(sum(x[v] for v in r) for r in R);return [sum(x),h[0]+h[2],h[0]+h[2]+2*h[3],[h[i] for i in range(4)]]
before=state(x);T=0
while sum(x)>m:
 r=next(r for r in R if sum(x[v] for v in r)>1);v=min(v for v in r if x[v]);F0=state(x)[2];x[v]=0;T+=1;assert state(x)[2]<=F0+1
final=state(x);assert final[0]==m and final[1]<=before[2]+T and final[1]<D0
print(json.dumps({'W0':len(S),'D0':D0,'G_components':len(components),'G_max':max(map(len,components)),'rankB':len(basis),'owner_nullity':len(S)-len(basis),'matroid_components':len(blocks),'hist':sorted((r,d,k) for (r,d),k in hist.items()),'max_minrank_nullity':max(min(r,d) for r,d in hist),'pretrim_W_D_F_hist':before,'trim':T,'final_W_D_F_hist':final},sort_keys=True))
