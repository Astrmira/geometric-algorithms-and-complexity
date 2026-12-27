#!/usr/bin/env python3
"""Independently reconstruct actual physical witness row counts from sweep output."""
import json,sys,collections,hashlib
R=json.load(open(sys.argv[1]))['rows'];regions=json.load(open(sys.argv[2]));rows={x['start']:x for x in regions}
hist=collections.Counter();menus=collections.Counter();common=collections.Counter();patterns=0;checks=0;cur=None;seen=set();details=[];allowned=set();local=set();actseen=set()
for line in open(sys.argv[3]):
 if line.startswith('REGION'):
  if cur is not None:assert len(actseen)==expected and local==claimhist
  z=line.split();cur=rows[int(z[1])];assert cur['start'] not in seen;seen.add(cur['start'])
  assert z[3]=='24' and z[5]=='16777216' and z[7]=='1'
  expected=int(z[11]);patterns+=expected;menus[expected]+=1;common[int(z[9])]+=1;claimhist=collections.Counter({int(s.split(':')[0]):int(s.split(':')[1]) for s in z[13:]});local=collections.Counter();actseen=set()
  physical=set(r for es in cur['E'] for u,v,r in es);assert len(physical)==144 and not allowned&physical;allowned|=physical
  for j,es in enumerate(cur['E']):
   for u,v,r in es:assert set(R[r])=={cur['materials'][u],cur['materials'][v],cur['zero_ids'][j]}
  details.append(dict(region=cur['start'],menu=expected,common_stars=int(z[9]),hist=dict(sorted(claimhist.items()))))
 elif line.strip():
  _,w,_,active=line.split();w=int(w,16);active=int(active,16);assert active not in actseen;actseen.add(active);d=0
  for j,es in enumerate(cur['E']):
   zbit=1-(active>>j&1)
   for u,v,r in es:
    assert (w>>u&1)+(w>>v&1)+zbit==1;checks+=1
   d+=1-zbit
  local[d]+=1;hist[d]+=1
assert cur is not None and len(actseen)==expected and local==claimhist
assert len(seen)==24 and checks==patterns*144 and len(allowned)==24*144
res=dict(regions=len(seen),all_dim24=True,total_patterns_enumerated=24*(1<<24),all_complete=True,distinct_activation_masks=patterns,menu_size_histogram=dict(sorted(menus.items())),common_star_histogram=dict(sorted(common.items())),active_count_histogram=dict(sorted(hist.items())),actual_row_witness_checks=checks,physical_twin_rows_owned=len(allowned),disjoint_actual_row_ownership=True,exact_local_menus_not_global_gap=True,details=details,raw_sha256=hashlib.sha256(open(sys.argv[1],'rb').read()).hexdigest())
print(json.dumps(res,sort_keys=True,indent=2))
