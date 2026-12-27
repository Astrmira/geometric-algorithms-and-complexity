#!/usr/bin/env python3
"""Independent small actual balanced source nearest-majority canonical matching check."""
from itertools import product
from collections import Counter

def run(t):
 F=[];cross=[[] for _ in range(t)]
 for j in range(t):
  ids=[3*j+i+1 for i in range(3)]
  for z in product((0,1),repeat=3):
   if sum(z)%2==0:F.append(tuple(-v if b else v for v,b in zip(ids,z)))
  for s,v in enumerate(ids):cross[(j+s)%t].append(-v if s==0 else v)
 F+=list(map(tuple,cross));N=3*t;O=Counter(l for c in F for l in c);maj=[int(O[i]>O[-i]) for i in range(1,N+1)];assert all(sorted((O[i],O[-i]))==[2,3] for i in range(1,N+1))
 local=[v for v in product((0,1),repeat=3) if sum(v)%2==1]
 best=N+1;targets=[];total=0
 for p in product(local,repeat=t):
  w=tuple(v for a in p for v in a)
  if not all(any(w[abs(l)-1]==(l>0) for l in r) for r in cross):continue
  total+=1;k=sum(a!=b for a,b in zip(w,maj))
  if k<best:best=k;targets=[w]
  elif k==best:targets.append(w)
 assert targets
 for w in targets:
  owners={};minor={i for i in range(N) if w[i]!=maj[i]}
  for v in minor:
   valid=[i for i,r in enumerate(F) if len([l for l in r if w[abs(l)-1]==(l>0)])==1 and any(abs(l)-1==v and w[v]==(l>0) for l in r)]
   assert valid;owners[valid[0]]=v
  assert len(owners)==len(minor)
  fixed=set(owners)
  adj={v:[i for i,r in enumerate(F) if i not in fixed and any(abs(l)-1==v and w[v]==(l>0) for l in r)] for v in range(N) if v not in minor}
  assert all(len(a)==3 for a in adj.values())
  def dfs(v,seen):
   for i in adj[v]:
    if i in seen:continue
    seen.add(i)
    if i not in owners or dfs(owners[i],seen):owners[i]=v;return True
   return False
  assert all(dfs(v,set()) for v in adj);assert len(owners)==N and len(set(owners.values()))==N
  assert all(any(abs(l)-1==v and w[v]==(l>0) for l in F[i]) for i,v in owners.items())
 print('blocks',t,'actual n/m',N,len(F),'exact targets',total,'minimum minority count',best,'canonical all witnesses checked',len(targets))
for t in (4,7,8):run(t)
