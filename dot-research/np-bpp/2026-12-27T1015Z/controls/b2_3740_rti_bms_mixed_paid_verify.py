import json,collections
raw={p['pair']:p for p in json.load(open('b2_3729_rti_bms_pairs.json'))};rs=json.load(open('b2_3740_rti_bms_mixed_paid_result.json'));assert len(rs)==32
checks=0;edges=0
for r in rs:
 rows=raw[r['pair']][r['side']]['rows'];active=set(range(len(rows)));P=set();Q=set();cost={('r',i):1 for i in active}
 if r['mode']=='joint':cost.update({('v',v):4 for v in range(100)})
 dual=0
 for c in r['certificates']:
  W=[tuple(z) for z in c['witness']];rowids=[i for t,i in W if t=='r'];varids=[i for t,i in W if t=='v']
  assert len(rowids)==3 and len(set(rowids))==3 and set(rowids)<=active and not set(varids)&P
  common=set.intersection(*[{v for v,b in rows[i] if v not in P} for i in rowids]);valid=[]
  for v in common:
   signs=[next(b for w,b in rows[i] if w==v) for i in rowids]
   if 0<sum(signs)<3:valid.append(v)
  assert valid and (not varids or varids[0] in valid)
  d=c['dual'];assert d==min(cost[z] for z in W);dual+=d
  for z in W:cost[z]-=d
  t,i=tuple(c['deleted']);assert cost[t,i]==0 and (t,i) in W
  if t=='r':active.remove(i);Q.add(i)
  else:P.add(i)
  checks+=1
 assert sorted(Q)==r['paid_owners'] and sorted(P)==r['pinned'] and dual==r['dual'] and min(cost.values())>=0
 occ=collections.defaultdict(lambda:[0,0])
 for i in active:
  for v,b in rows[i]:
   if v not in P:occ[v][b]+=1
 assert all(not(a and b) or (a,b)==(1,1) for a,b in occ.values())
 if r['best']:
  x=r['best']['word'];assert len(x)==100 and all(x[int(v)]==b for v,b in r['best']['pins'].items())
  assert all(any(x[v]==b for v,b in rows[i]) for i in active)
  assert sum(all(x[v]!=b for v,b in row) for row in rows)==r['best']['U'];edges+=len(rows)
print('verified',checks,'actual paid triple/quad witnesses,',edges,'true row checks on 32 final words')
