#!/usr/bin/env python3
"""Independent one-pass replay ONLY on the fixed prior n120 actual rows.
No tuning, no old solution words, no inference of YES/NO.
"""
import json,pathlib
from collections import Counter
rows=json.loads((pathlib.Path(__file__).parent/'fixed-existing-n120-source-rows.json').read_text());n=120
assert len(rows)==200 and all(len({v for v,b in r})==3 for r in rows)
assert len({tuple(sorted(map(tuple,r))) for r in rows})==200
O=Counter((v,b) for r in rows for v,b in r);assert all(O[v,1]==3 and O[v,0]==2 for v in range(n));w=[1]*n
h0=sum(not any(w[v]==b for v,b in r) for r in rows);assert h0==12
U=set(range(n))
while True:
 bad={v for r in rows if any(v in U for v,b in r) and not any(v in U and w[v]==b for v,b in r) for v,b in r if v in U}
 if not bad:break
 U-=bad
assert not U
L=[[2*v+b for v,b in r] for r in rows];base=[]
for r in rows:
 true=[i for i,(v,b) in enumerate(r) if w[v]==b];false=[i for i,(v,b) in enumerate(r) if w[v]!=b]
 base.append(true[0] if len(true)==1 else false[0] if len(true)==2 else min(range(3),key=lambda i:r[i][0]))
# Verify no leaf detector on actual opposite row words with two variables private.
rowmap={tuple(sorted((v,b) for v,b in r)):i for i,r in enumerate(rows)};detected=[]
for i,r in enumerate(rows):
 j=rowmap.get(tuple(sorted((v,1-b) for v,b in r)))
 if j is not None and sum(O[v,0]+O[v,1]==2 for v,b in r)>=2:detected.append((i,j))
assert not detected

def metric(policy):
 G=[[] for _ in range(2*n)];H=[[] for _ in G];pairrows=[]
 for i,r in enumerate(L):
  p=policy[i];pairs=[(r[a],r[b]) for a,b in ((0,1),(0,2),(1,2)) if p<0 or p in (a,b)];pairrows.append(pairs)
  for a,b in pairs:
   G[a^1].append(b);H[b].append(a^1);G[b^1].append(a);H[a].append(b^1)
 seen=set();order=[]
 def dfs(v):
  seen.add(v)
  for u in G[v]:
   if u not in seen:dfs(u)
  order.append(v)
 for v in range(2*n):
  if v not in seen:dfs(v)
 comp=[-1]*(2*n)
 def rev(v,c):
  comp[v]=c
  for u in H[v]:
   if comp[u]<0:rev(u,c)
 c=0
 for v in reversed(order):
  if comp[v]<0:rev(v,c);c+=1
 bad=Counter(comp[2*v] for v in range(n) if comp[2*v]==comp[2*v+1]);owned=Counter()
 for pairs in pairrows:
  ids=[comp[a^1] for a,b in pairs if comp[a^1]==comp[b] and comp[a^1] in bad]
  if len(ids)==len(pairs):assert len(set(ids))==1;owned[ids[0]]+=1
 return max(owned.values(),default=0),max(bad.values(),default=0),sum(v*v+owned[i]**2 for i,v in bad.items())
full=metric([-1]*200);star=metric(base);hist=Counter()
for i,p in enumerate(base):
 for q in range(3):
  if p!=q:
   altered=base[:];altered[i]=q;hist[metric(altered)]+=1
assert full==star==(200,120,54400) and hist=={(200,120,54400):400}
print('full',full,'star',star,'single switches',dict(hist),'majority defect',h0,'UNKNOWN')
