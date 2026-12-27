#!/usr/bin/env python3
"""Independent fixed raw owner cycle / column components / coherent all-swap replay.
No read of previous repair words. No retuning or universal claim."""
from collections import Counter,deque
from itertools import combinations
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

# Forced pair fusion under same fixed chart: no word changes or optimization.
groups=[(mask,len(C),sum(j in base for j in C)) for root,C in blocks.items() for mask in [block_masks[root]]]
def active(C,groups):return [j for j,(mask,sz,r) in enumerate(groups) if mask and any(read[u]&mask for u in C)]
def incompatible(C,m1,m2):
 pairs={(read[u]&m1,read[u]&m2) for u in C};a,b=min(pairs)
 return len({y for x,y in pairs if x!=a})>1 and len({x for x,y in pairs if y!=b})>1
rounds=[]
while True:
 bad=set()
 for C in components:
  A=active(C,groups)
  for i,j in combinations(A,2):
   if incompatible(C,groups[i][0],groups[j][0]):bad.add((i,j))
 if not bad:break
 par0=list(range(len(groups)))
 def ff(i):
  while par0[i]!=i:par0[i]=par0[par0[i]];i=par0[i]
  return i
 for i,j in bad:par0[ff(i)]=ff(j)
 new={}
 for i,(mask,sz,r) in enumerate(groups):
  k=ff(i);a,b,c=new.get(k,(0,0,0));new[k]=(a|mask,b+sz,c+r)
 rounds.append((len(bad),len(groups),len(new)));groups=list(new.values())
# Independent radius-one complete test after forced closure.
def radius1(C):
 A=active(C,groups);W=[tuple(read[u]&groups[i][0] for i in A) for u in C]
 supports=[sum(v!=0 for v in w) for w in W]
 if max(supports,default=0)>2:return False,'root-support>2'
 if max(supports,default=0)<=1:return True,'root-zero'
 w=W[supports.index(2)];i,j=[i for i,v in enumerate(w) if v]
 for k in (i,j):
  z=tuple(w[k] if x==k else 0 for x in range(len(A)))
  if all(sum(a!=b for a,b in zip(z,X))<=1 for X in W):return True,'single-coordinate'
 return False,'both-centers-rejected'
res=[radius1(C) for C in components];safe={v for C,a in zip(components,res) if a[0] for v in C}
print('rounds',rounds,'groups',len(groups),'max rank',max(r for m,s,r in groups),'max nullity',max(s-r for m,s,r in groups),'max min',max(min(r,s-r) for m,s,r in groups),'max block',max(s for m,s,r in groups))
print('status',Counter(res),'safe U',len(safe),'safe good',sum(i in used and all(v in safe or v in Sset for v in r) for i,r in enumerate(R)),'safe holes',sum(i not in used and all(v in safe for v in r) for i,r in enumerate(R)))
