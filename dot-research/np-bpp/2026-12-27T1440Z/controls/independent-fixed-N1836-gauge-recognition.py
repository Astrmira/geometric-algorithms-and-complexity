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
P={};basis=[];expr={};parent=list(range(len(cols)))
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
  expr[j]=rep
  for i,b in enumerate(basis):
   if rep>>i&1:union(j,b)
base=set(basis);blocks={}
for j in range(len(cols)):blocks.setdefault(find(j),[]).append(j)
hist=Counter((sum(j in base for j in C),sum(j not in base for j in C)) for C in blocks.values())
# Actual homogeneous q code as free nonbasis bits (here B1=0).
forms=[0]*len(cols)
for j,rep in expr.items():
 forms[j]=1<<j
 for i,b in enumerate(basis):
  if rep>>i&1:forms[b]^=1<<j
block_masks={root:sum(1<<j for j in C if j not in base) for root,C in blocks.items()}
read={}
for u,path in sig.items():
 v=0
 while path:
  bit=path&-path;v^=forms[bit.bit_length()-1];path^=bit
 read[u]=v

def test(C):
 active=[mask for mask in block_masks.values() if mask and any(read[u]&mask for u in C)]
 vals=[sorted({read[u]&mask for u in C}) for mask in active];X={};nv=0
 for j,aa in enumerate(vals):
  for a in aa:X[j,a]=nv;nv+=1
 clauses=[]
 for j,aa in enumerate(vals):
  for ai,a in enumerate(aa):
   for b in aa[ai+1:]:clauses.append((2*X[j,a],2*X[j,b])) # negative literal
 for u in C:
  for j in range(len(active)):
   for k in range(j+1,len(active)):
    clauses.append((2*X[j,read[u]&active[j]]+1,2*X[k,read[u]&active[k]]+1))
 G=[[] for _ in range(2*nv)];H=[[] for _ in G]
 for a,b in clauses:G[a^1].append(b);H[b].append(a^1);G[b^1].append(a);H[a].append(b^1)
 seen=set();order=[]
 def dfs(v):
  seen.add(v)
  for u in G[v]:
   if u not in seen:dfs(u)
  order.append(v)
 for v in range(2*nv):
  if v not in seen:dfs(v)
 co=[-1]*(2*nv)
 def rev(v,i):
  co[v]=i
  for u in H[v]:
   if co[u]<0:rev(u,i)
 i=0
 for v in reversed(order):
  if co[v]<0:rev(v,i);i+=1
 sat=all(co[2*v]!=co[2*v+1] for v in range(nv))
 return sat,nv,len(clauses),len(active)
res=[test(C) for C in components];safe={v for C,a in zip(components,res) if a[0] for v in C}
print('component SAT/UNSAT',sum(a[0] for a in res),sum(not a[0] for a in res),'safe U',len(safe),'good rows entirely safe',sum(i in used and all(v in safe or v in Sset for v in r) for i,r in enumerate(R)),'holes entirely safe',sum(i not in used and all(v in safe for v in r) for i,r in enumerate(R)),'max owner blocks',max(a[3] for a in res))
assert sum(a[0] for a in res)==21 and len(safe)==240
