#!/usr/bin/env python3
"""Exact rational local recirculation projection onto exposed bD with z fixed."""
import json,collections,sys
from fractions import Fraction as Q
R=json.load(open(sys.argv[1]))['rows'];B=json.load(open(sys.argv[2]));out=[]
for bi,x in enumerate(B):
 Z=set(x['zero_ids']);D=sorted(x['bD']);Dset=set(D);internal=sorted(set(x['materials'])-Z-Dset);assert len(internal)==456
 V=internal+D;idx={v:i for i,v in enumerate(V)};rows=sum((x[k] for k in ('twin_rows','pair_rows','H_cubic_rows','H_nonterminal_C_matching_rows','H_nonterminal_D_matching_rows','J_cubic_rows')),[])
 assert len(rows)==576
 piv={};proj=[]
 for r in rows:
  d={idx[v]:Q(1) for v in R[r] if v not in Z}
  while d:
   k=min(d);c=d[k]
   if k>=len(internal):proj.append(d);break
   if k not in piv:piv[k]={j:z/c for j,z in d.items()};break
   for j,z in piv[k].items():
    q=d.get(j,Q(0))-c*z
    if q:d[j]=q
    else:d.pop(j,None)
 pp={}
 for x0 in proj:
  d=x0.copy()
  while d:
   k=min(d);c=d[k]
   if k not in pp:pp[k]={j:z/c for j,z in d.items()};break
   for j,z in pp[k].items():
    q=d.get(j,Q(0))-c*z
    if q:d[j]=q
    else:d.pop(j,None)
 free=[j for j in range(len(internal),len(V)) if j not in pp]
 F={j:{i:Q(1)} for i,j in enumerate(free)}
 for k in sorted(pp,reverse=True):
  v={}
  for j,c in pp[k].items():
   if j==k:continue
   for i,b in F[j].items():
    q=v.get(i,Q(0))-b*c
    if q:v[i]=q
    else:v.pop(i,None)
  F[k]=v
 for d in proj:
  v={}
  for j,c in d.items():
   for i,b in F[j].items():v[i]=v.get(i,Q(0))+b*c
  assert not any(v.values())
 # The z=0 affine system has universal rational baseline: solve it exactly on actual rows,
 # then independently verify all576 counts. bD=1/2 must be attainable, and if its projected
 # homogeneous rank zero would be forced. Here simply validate the expected actual topology baseline.
 val={v:Q(0) for v in Z};val.update({v:Q(1,2) for v in x['bC']+x['bD']})
 for r in x['twin_rows']:
  for v in R[r]:
   if v not in Z:val[v]=Q(1,2)
 for r in x['H_cubic_rows']:
  for v in R[r]:
   if v not in val:val[v]=Q(1,4)
 for r in x['H_nonterminal_C_matching_rows']+x['H_nonterminal_D_matching_rows']:
  for v in R[r]:
   if v not in val:val[v]=Q(1,4)
 for r in x['J_cubic_rows']:
  for v in R[r]:
   if v not in val:val[v]=Q(3,8)
 assert len(val)==600 and all(sum(val[v] for v in R[r])==1 for r in rows)
 out.append(dict(block=bi,private_rank=len(piv),projected_bD_rank=len(pp),projected_bD_affine_dim=len(free),forced_half_coordinates=sum(not v for v in F.values()),baseline_z0_bDhalf_exact=True,homogeneous_projected_basis_checked=True))
print(json.dumps(dict(blocks=len(out),projected_bD_dim_histogram=dict(sorted(collections.Counter(x['projected_bD_affine_dim'] for x in out).items())),forced_half_histogram=dict(sorted(collections.Counter(x['forced_half_coordinates'] for x in out).items())),all_fractional_z0_baselines_exact=True,actual_rows_checked=576*len(out),details=out),indent=2,sort_keys=True))
