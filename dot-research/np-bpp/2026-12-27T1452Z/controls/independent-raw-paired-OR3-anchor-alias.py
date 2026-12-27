#!/usr/bin/env python3
"""Actual paired OR3 aggregate alias control. No generic decomposition claim."""
from itertools import product,combinations
from collections import Counter
from random import Random
rng=Random(20261227)

def defect(R,w):return sum(not any(w[abs(l)-1]==(l>0) for l in row) for row in R)
# Local aggregate identity and arbitrary two external literal signs/contexts.
count=0
for s,t in product((-1,1),repeat=2):
 R=[(-1,2,3),(-1,2,-3),(1,-2,4),(1,-2,-4),(s*1,5,6),(t*2,7,8)]
 for w in product((0,1),repeat=8):
  assert defect(R[:4],w)==(w[0]!=w[1]);z=list(w);z[1]=z[0];assert defect(R,z)<=defect(R,w);count+=1
# Proper connected cubic K4 source skeleton with arbitrary crossing literal signs.
V=range(4);E=list(combinations(V,2));F=[];nv=0;copies=[];endpoint={}
for j,(u,v) in enumerate(E):
 a,b,q,r=range(nv+1,nv+5);nv+=4;copies.append((a,b));endpoint[u,j]=a;endpoint[v,j]=b
 F.extend([(-a,b,q),(-a,b,-q),(a,-b,r),(a,-b,-r)])
rows=[]
for u in V:
 row=tuple((1 if rng.randrange(2) else -1)*endpoint[u,j] for j,e in enumerate(E) if u in e);rows.append(row)
F+=rows;old=nv;O=Counter(l for r in F for l in r);fresh=[]
for v in range(1,old+1):
 P,Q=(3,2) if O[v]>2 else (2,3);assert O[v]<=P and O[-v]<=Q
 for l,k in ((v,P-O[v]),(-v,Q-O[-v])):
  for _ in range(k):
   a,b=nv+1,nv+2;nv+=2;fresh.extend((a,b));F.append((l,-a,-b))
for i in range(0,len(fresh),3):
 a,b,c=fresh[i:i+3];F.extend([(a,b,-c),(-a,b,c),(a,-b,-c),(-a,-b,c)])
O=Counter(l for r in F for l in r);assert (nv,len(F))==(96,160) and all(sorted((O[v],O[-v]))==[2,3] for v in range(1,nv+1))
# After alias, crossing edge-phase satisfiability via distinct actual edge provider.
matched={}
def dfs(u,seen):
 for j,e in enumerate(E):
  if u not in e or j in seen:continue
  seen.add(j)
  if j not in matched or dfs(matched[j],seen):matched[j]=u;return True
 return False
assert all(dfs(u,set()) for u in V);w=[0]*nv
for j,u in matched.items():
 v=endpoint[u,j];b=next(l>0 for l in rows[u] if abs(l)==v)
 for q in copies[j]:w[q-1]=int(b)
assert defect(F,w)==0
for _ in range(300):
 x=[rng.randrange(2) for _ in range(nv)];before=defect(F,x)
 for a,b in copies:x[b-1]=x[a-1]
 assert defect(F,x)<=before
print('local arbitrary-context alias checks',count,'physical source n/m',nv,len(F),'all rows exact after matching backfill',defect(F,w)==0,'random global clamp checks',300)
