#!/usr/bin/env python3
"""Extract terminal-facing paired K regions from verified actual layer map."""
import json,collections,sys
x=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]))['rows'];E=x['E3'];G=x['graphs'][3];comp={v:i for i,c in enumerate(G) for v in c['vertices']}
D=collections.defaultdict(list)
for r,u,v,b in E:
 assert set(R[r])=={u,v,b} and comp[u]==comp[v];D[b].append((u,v,r))
Q=collections.defaultdict(list)
for b,es in D.items():
 if len(es)==2:
  q=tuple(sorted(comp[u] for u,v,r in es));assert q[0]!=q[1];Q[q].append(b)
 else:assert len(es)==1
regions=[]
for q,zs in Q.items():
 zs=sorted(zs);assert len(zs)==72
 ms=sorted(v for c in q for v in G[c]['vertices']);assert len(ms)==96
 idx={v:i for i,v in enumerate(ms)};es=[[(idx[u],idx[v],r) for u,v,r in D[z]] for z in zs]
 comps=[sorted(idx[v] for v in G[c]['vertices']) for c in q];W={v:i for i,c in enumerate(comps) for v in c};assert all(len(c)==48 for c in comps)
 stars=[collections.defaultdict(list),collections.defaultdict(list)]
 for v in range(96):
  s=tuple(i for i,e in enumerate(es) if any(v in (u,w) for u,w,r in e));assert len(s)==3;stars[W[v]][s].append(v)
 common=sorted(set(stars[0])&set(stars[1]))
 regions.append(dict(start=min(zs),zero_ids=zs,materials=ms,E=es,components=comps,common_stars=[[list(s),stars[0][s],stars[1][s]] for s in common],K_comp_ids=list(q)))
regions.sort(key=lambda x:x['start']);assert len(regions)==24 and len({v for x in regions for v in x['materials']})==24*96 and len({v for x in regions for v in x['zero_ids']})==24*72
json.dump(regions,open(sys.argv[3],'w'),separators=(',',':'))
with open(sys.argv[4],'w') as f:
 print(len(regions),file=f)
 for x in regions:
  print(x['start'],len(x['common_stars']),file=f);print(*[min(c) for c in x['components']],file=f)
  for es in x['E']:print(*[v for u,w,r in es for v in (u,w)],file=f)
