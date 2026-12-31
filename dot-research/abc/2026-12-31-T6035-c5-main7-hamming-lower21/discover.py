# Produce an explicit finite coverage proof tree for lower bound 21.
import json,collections
from functools import lru_cache
from pathlib import Path
from core import build
D=Path(__file__).resolve().parent;R=build();H=R['H'];E=R['E'];ED=R['edges'];C=R['C'];full=127;opts=[[t for t in E if C[t]>>i&1]for i in range(7)]
@lru_cache(maxsize=None)
def pack(fam):
 es=sorted(fam);deg=collections.Counter(j for e in es for j in ED[e]);best=[]
 for order in [es,es[::-1],sorted(es,key=lambda e:(sum(deg[j]for j in ED[e]),e)),sorted(es,key=lambda e:(max(deg[j]for j in ED[e]),sum(deg[j]for j in ED[e]),e))]:
  picked=[];used=set()
  for e in order:
   if not used.intersection(ED[e]):used.update(ED[e]);picked.append(e)
  if len(picked)>len(best):best=picked
 return tuple(best)
nodes=[]
def search(cov,fam,targets):
 assert cov!=full and len(pack(fam))<=20
 rows=[]
 for i in range(7):
  if cov>>i&1:continue
  ps=[(t,pack(fam|E[t]))for t in opts[i]]
  rows.append((sum(len(p)<=20 for t,p in ps),i,ps))
 _,i,rows=min(rows);k=len(nodes);d=dict(covered=cov,selected=list(targets),hole=i,branches=[]);nodes.append(d)
 for t,p in rows:
  if len(p)>=21:d['branches'].append({'target':t,'packing':list(p[:21])})
  else:
   child=search(cov|C[t],fam|E[t],targets+(t,));d['branches'].append({'target':t,'child':child})
 return k
assert search(0,frozenset(),())==0
# The relaxed hitting number 21 really is attainable (not a realizable sign type).
targets=[16393,193,12544,2096,10304,1044]
witness=[1501,2624,2626,5296,5301,3661,1945,3664,3516,1145,4226,4642,4657,945,1512,4593,1306,872,927,1086,4552]
assert len(set(witness))==21 and {i for i,f in enumerate(H)if any(f&t==t for t in targets)}==set(range(7))
assert all(set(witness)&ED[e]for t in targets for e in E[t])
(D/'certificate.json').write_text(json.dumps(dict(bound=20,nodes=nodes,relax_upper_targets=targets,relax_upper_witness=witness),separators=(',',':'))+'\n')
print('nodes',len(nodes),'prunes',sum('packing'in b for n in nodes for b in n['branches']))
