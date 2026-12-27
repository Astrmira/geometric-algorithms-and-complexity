#!/usr/bin/env python3
"""Independent physical balanced exact5 parity carrier: every <=2 root pin extends.
Actual cap2 row-matroid matching covers all cross rows; no general decomposition claim."""
from itertools import combinations,product
from collections import Counter

def run(t):
 F=[];cross=[[] for _ in range(t)]
 for j in range(t):
  ids=[3*j+i+1 for i in range(3)]
  for z in product((0,1),repeat=3):
   if sum(z)%2==0:F.append(tuple(-v if b else v for v,b in zip(ids,z)))
  for s,v in enumerate(ids):cross[(j+s)%t].append(-v if s==0 else v)
 F+=list(map(tuple,cross));N=3*t;O=Counter(l for c in F for l in c)
 assert len(F)==5*t and len({tuple(sorted(c)) for c in F})==len(F) and all(len(set(map(abs,c)))==3 for c in F)
 assert all(sorted((O[v],O[-v]))==[2,3] for v in range(1,N+1))
 def extend(pins):
  blocked={(v-1)//3 for v in pins};slots={}
  def dfs(r,seen):
   for l in cross[r]:
    j=(abs(l)-1)//3
    if j in blocked:continue
    for cap in (0,1):
     k=(j,cap)
     if k in seen:continue
     seen.add(k)
     if k not in slots or dfs(slots[k],seen):slots[k]=r;return True
   return False
  assert all(dfs(r,set()) for r in range(t))
  assigned={j:[] for j in range(t)}
  for (j,c),r in slots.items():assigned[j].append(next(l for l in cross[r] if (abs(l)-1)//3==j))
  w={}
  for j in range(t):
   ids=[3*j+i+1 for i in range(3)];ext=[-ids[0],ids[1],ids[2]]
   for b in product((0,1),repeat=3):
    if sum(b)%2!=1:continue
    x=dict(zip(ids,b));
    if any(v in pins and x[v]!=pins[v] for v in ids):continue
    if any(x[abs(l)]!=(l>0) for l in assigned[j]):continue
    w.update(x);break
   else:raise AssertionError('local true menu absent')
  assert all(any(w[abs(l)]==(l>0) for l in c) for c in F) and all(w[v]==b for v,b in pins.items())
 count=0
 for k in (0,1,2):
  for V in combinations(range(1,N+1),k):
   for x in product((0,1),repeat=k):extend(dict(zip(V,x)));count+=1
 print('blocks',t,'actual n',N,'m',len(F),'all <=2 pin profiles verified',count)
for t in (4,7,12):run(t)
