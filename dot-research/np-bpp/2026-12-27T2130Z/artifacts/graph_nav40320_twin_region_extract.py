#!/usr/bin/env python3
"""Extract actual paired twin regions, from raw and raw-derived right signature only."""
import json,collections,sys
R=json.load(open(sys.argv[1]))['rows'];a=json.load(open(sys.argv[2]))['read'];adj=collections.defaultdict(list);Z=collections.defaultdict(list)
for r,row in enumerate(R):
 zz=[v for v in row if a[v][0]<0]
 if zz:
  assert len(zz)==1;z=zz[0];u,v=[v for v in row if v!=z];adj[u].append((v,z));adj[v].append((u,z));Z[z].append((u,v,r))
H=collections.defaultdict(set)
for z,es in Z.items():
 assert len(es)==3
 for u,v,r in es:
  assert len(adj[u])==len(adj[v])
  if len(adj[u])==3:H[z].update((u,v));H[u].add(z);H[v].add(z)
  else:assert len(adj[u])==1
 assert len(H[z])==4
seen=set();regions=[]
for start in sorted(Z):
 if start in seen:continue
 q=[start];seen.add(start)
 for u in q:
  for v in H[u]:
   if v not in seen:seen.add(v);q.append(v)
 zs=sorted(v for v in q if v in Z);ms=sorted(v for v in q if v not in Z);idx={v:i for i,v in enumerate(ms)}
 assert len(zs)==72 and len(ms)==96
 E=[];A=[[] for _ in ms]
 for z in zs:
  e=[(idx[u],idx[v],r) for u,v,r in Z[z] if len(adj[u])==3];assert len(e)==2;E.append(e)
  for u,v,r in e:A[u].append(v);A[v].append(u)
 comps=[];seen2=set()
 for v in range(len(ms)):
  if v in seen2:continue
  q=[v];seen2.add(v)
  for u in q:
   for w in A[u]:
    if w not in seen2:seen2.add(w);q.append(w)
  comps.append(sorted(q))
 assert list(map(len,comps))==[48,48]
 W=[0]*96
 for j,c in enumerate(comps):
  for v in c:W[v]=j
 assert all(W[u]!=W[w] for (u,v,r),(w,x,s) in E)
 stars=[collections.defaultdict(list),collections.defaultdict(list)]
 for v in range(96):
  sig=tuple(i for i,e in enumerate(E) if any(v in (u,w) for u,w,r in e))
  assert len(sig)==3;stars[W[v]][sig].append(v)
 common=sorted(set(stars[0])&set(stars[1]))
 regions.append(dict(start=start,zero_ids=zs,materials=ms,E=E,components=comps,common_stars=[[list(sig),stars[0][sig],stars[1][sig]] for sig in common]))
assert len(regions)==48
json.dump(regions,open(sys.argv[3],'w'),separators=(',',':'))
with open(sys.argv[4],'w') as f:
 print(len(regions),file=f)
 for x in regions:
  print(x['start'],len(x['common_stars']),file=f)
  print(*[min(c) for c in x['components']],file=f)
  for es in x['E']:
   print(*[v for u,w,r in es for v in (u,w)],file=f)
