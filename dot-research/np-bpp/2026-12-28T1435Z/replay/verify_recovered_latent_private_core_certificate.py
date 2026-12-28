# Independent explicit complete proof checker for latent exact reduction; no primary solver imported.
import json,sys,itertools,collections
D=json.load(open(sys.argv[1]));P=json.load(open(sys.argv[2]));assert D['raw_sha256']==P['raw_sha256'];C=[tuple(c) for c in D['clauses']]
def okay(rows,x):return all(any((l>0)==bool(x[abs(l)]) for l in c) for c in rows)
owner=set();private=set();pins={}
for g in P['pair_records']:
 ids=set(g['owned_clause_ids']);a,b=g['private'];ext=g['boundary'];assert not owner&ids and not private&{a,b};owner|=ids;private|={a,b}
 assert ids=={i for i,c in enumerate(C) if a in map(abs,c)}=={i for i,c in enumerate(C) if b in map(abs,c)}
 assert set(ext)=={abs(l) for i in ids for l in C[i]}-{a,b}
 table={}
 for v in itertools.product((0,1),repeat=2):
  w=[]
  for y in itertools.product((0,1),repeat=2):
   x=dict(zip(ext,v));x[a]=y[0];x[b]=y[1]
   if okay([C[i] for i in ids],x):w.append(y)
  if w:table[v]=w
 assert table=={tuple(e['boundary']):list(map(tuple,e['private_witnesses'])) for e in g['allowed']}
 p,q=g['pin'];assert set(table)=={v for v in itertools.product((0,1),repeat=2) if v[ext.index(p)]==q};assert p not in pins or pins[p]==q;pins[p]=q
assert not private&set(pins)
for g in P['pair_records']:assert not private&set(g['boundary'])
R=[]
for i,c in enumerate(C):
 if i in owner:continue
 if any((l>0)==bool(pins[abs(l)]) for l in c if abs(l) in pins):continue
 R.append(tuple(l for l in c if abs(l) not in pins))
assert not any(not c for c in R)
owner=set();priv3=set();connector={}
for g in P['triple_records']:
 V=g['private'];js=set(g['internal_clause_ids']);ext=g['external_clause_id'];q=g['connector_literal'];assert not owner&js and not priv3&set(V);owner|=js;priv3.update(V)
 assert {i for i,c in enumerate(R) if any(abs(l) in V for l in c)}==js|{ext}
 assert all(set(map(abs,R[i]))==set(V) for i in js)
 assert [l for l in R[ext] if abs(l) in V]==[q]
 allowed=[x for x in itertools.product((0,1),repeat=3) if okay([R[i] for i in js],dict(zip(V,x)))];assert allowed==list(map(tuple,g['local_allowed'])) and allowed
 assert all(bool(x[V.index(abs(q))])!=(q>0) for x in allowed);assert ext not in connector;connector[ext]=q
Q=[tuple(l for l in c if abs(l) not in priv3) for i,c in enumerate(R) if i not in owner];assert Q==list(map(tuple,P['core_clauses']))
allv=set(abs(l) for c in Q for l in c);covered=set();binids=set();banks=[]
for g in P['clusters']:
 V=g['variables'];ids=set(g['binary_clause_ids']);assert not covered&set(V) and not binids&ids;covered.update(V);binids|=ids
 assert all(len(Q[j])==2 and set(map(abs,Q[j]))<=set(V) for j in ids)
 W=[z for z in itertools.product((0,1),repeat=len(V)) if okay([Q[j] for j in ids],dict(zip(V,z)))];assert W==list(map(tuple,g['allowed']));banks.append((V,W))
assert covered==allv and binids=={j for j,c in enumerate(Q) if len(c)==2}
cross=[c for j,c in enumerate(Q) if j not in binids];num=0;rows=[]
for a in itertools.product(*(range(len(W)) for V,W in banks)):
 x={v:b for (V,W),i in zip(banks,a) for v,b in zip(V,W[i])};bad=[j for j,c in enumerate(cross) if not okay([c],x)];num+=not bad;rows.append({'slots':list(a),'bad_cross_clauses':bad})
assert rows==P['joint_records'] and num==P['core_solutions'];assert (num>0)==(P['status']=='exact_YES')
if num:assert okay(C,{int(k):v for k,v in P['source_assignment'].items()})
print(json.dumps({'raw_sha256':P['raw_sha256'],'latent_status':P['status'],'verified_pair_gadgets':len(P['pair_records']),'verified_triple_gadgets':len(P['triple_records']),'verified_binary_components':len(banks),'all_joint_trials':len(rows),'accepted_joint_trials':num}))
