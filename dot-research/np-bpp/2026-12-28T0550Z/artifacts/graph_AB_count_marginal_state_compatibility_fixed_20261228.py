# Exact compatibility check only on existing rational LP certificate parts.
import json,math,collections,hashlib
from fractions import Fraction as F
stem='graph_AB_actual_count_marginal_LP_fixed_20261228';M=json.load(open(stem+'_manifest.json'));out=[]
for i,e in enumerate(M['parts']):
 data=open(e['file'],'rb').read();assert len(data)==e['bytes'] and hashlib.sha256(data).hexdigest()==e['sha256'];r=json.loads(data);P={j:F(v) for j,v in r['primal']};assert all(v>0 for v in P.values());den=math.lcm(*(v.denominator for v in P.values()));G={(o,c):V for o,c,V in r['groups']};J={o:sorted(c for oo,c in G if oo==o) for o in map(int,r['owners'])};I={c:sorted(o for o,cc in G if cc==c) for c in r['C']};core=[c for c in I if len(I[c])>1];states=collections.defaultdict(list)
 for j in P:
  a=r['vars'][j];states[a[0],a[1]].append(j)
 V=set(j for j in P if r['vars'][j][0]=='owner' or r['vars'][j][1] in core);adj={j:set() for j in V}
 for c in core:
  for o in I[c]:
   for j in states['owner',o]:
    for k in states['color',c]:
     if r['vars'][j][2][J[o].index(c)]==r['vars'][k][2][I[c].index(o)]:adj[j].add(k);adj[k].add(j)
 comps=[];todo=set(V)
 while todo:
  a=min(todo);S={a};q=[a]
  for x in q:
   for y in adj[x]-S:S.add(y);q.append(y)
  todo-=S;comps.append(sorted(S))
 assert len(comps)==1
 out.append(dict(part=i,objective=r['objective'],types=r['types'],denominator=den,positive=len(P),core_vertices=len(V),core_edges=sum(map(len,adj.values()))//2,components=comps,weight=r['weight'],opt=r['opt']))
json.dump(out,open('graph_AB_count_marginal_state_compatibility_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'));print(out)
