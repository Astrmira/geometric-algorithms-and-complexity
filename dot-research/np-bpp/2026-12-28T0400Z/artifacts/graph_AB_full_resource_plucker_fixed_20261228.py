from collections import Counter
from itertools import product
import json
Ae=[(0,2),(0,2),(0,3),(1,2),(1,3),(1,3)]
Be=[(0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4)]
types={'A':(Ae,[0,0,1,2,1,2],[0,1,2],[]),'Bg':(Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]),'Bf':(Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1])}
res={}
for name,(E,col,act,priv) in types.items():
 R=[sum(1<<i for i,e in enumerate(E) if v in e) for v in range(max(max(e) for e in E)+1)]+[sum(1<<i for i,c in enumerate(col) if c==v) for v in priv]
 P=[sum(1<<i for i,c in enumerate(col) if c==v) for v in act]
 T=[Counter() for _ in range(8)];clean=Counter();dirty=[Counter() for _ in range(8)]
 for x in range(1<<len(E)):
  l=sum(((x&p).bit_count()%2)<<j for j,p in enumerate(P));w=x.bit_count();d=sum((x&r).bit_count()%2==0 for r in R);T[l][w,d]+=1
  if all((x&r).bit_count()==1 for r in R):clean[l,w,d]+=1
  else:dirty[l][w,d]+=1
 C=[]
 for l in range(4):
  co=Counter()
  for (w,d),a in T[l].items():
   for (v,e),b in T[l^7].items():co[w+v,d+e]+=a*b
  C.append(co)
 keys=sorted(set.union(*(set(c) for c in C)))
 signed=[(1,)+s for s in product((-1,1),repeat=3)]
 feasible=[s for s in signed if all(sum(a*c[k] for a,c in zip(s,C))==0 for k in keys)]
 obstruct=[(k,[c[k] for c in C]) for k in keys if all(sum(a*c[k] for a,c in zip(s,C))!=0 for s in signed)]
 ws=sorted({w for w,d in keys});V=[[min([d for w1,d in c if w1==w]+[100]) for c in C] for w in ws]
 unique=[(w,v) for w,v in zip(ws,V) if v.count(min(v))==1]
 singleton=[i for i,c in enumerate(T) if len({w for w,d in c})==1]
 k4=[i for i in singleton if all(v[min(i,i^7)]==min(v[j] for j in range(4) if j!=min(i,i^7)) for v in V)]
 D=[Counter() for _ in range(4)]
 for (l,w,d),a in clean.items():
  for (v,e),b in dirty[l^7].items():D[min(l,l^7)][w+v,d+e]+=a*b
 dkeys=sorted(set.union(*(set(c) for c in D)))
 derivative_signs=[s for s in signed if all(sum(a*c[k] for a,c in zip(s,D))==0 for k in dkeys)]
 derivative_obstructions=[(k,[c[k] for c in D]) for k in dkeys if all(sum(a*c[k] for a,c in zip(s,D))!=0 for s in signed)]
 dws=sorted({w for w,d in dkeys});DV=[[min([d for w1,d in c if w1==w]+[100]) for c in D] for w in dws]
 derivative_unique=[(w,v) for w,v in zip(dws,DV) if v.count(min(v))==1]
 res[name]=dict(clean=[(l,w,d,n) for (l,w,d),n in sorted(clean.items())],derivative_signs=derivative_signs,derivative_obstructions=derivative_obstructions,derivative_unique=derivative_unique,mask_count=sum(sum(c.values()) for c in T),signed_plucker=feasible,coefficient_obstructions=obstruct,minplus_products=list(zip(ws,V)),unique_minplus=unique,singleton_weight_states=singleton,constant_base_K4=k4,menus=[[(w,d,n) for (w,d),n in sorted(c.items())] for c in T])
assert res['A']['coefficient_obstructions'][0]==((3,2),[0,2,4,4])
assert res['Bf']['unique_minplus'][0]==(6,[5,1,3,5])
assert len(res['Bg']['signed_plucker'])==2
assert all(not r['derivative_signs'] for r in res.values())
assert res['Bg']['derivative_unique']==[(10,[100,1,3,3])]
json.dump(res,open('/tmp/graph_AB_full_resource_plucker_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'))
