#!/usr/bin/env python3
"""Standard-library exact verifier. Usage: script certificate.json [raw.json branch_map.json].
The optional files verify the exported normal-form provenance; no target words or solver are read."""
import collections,json,hashlib,sys
from fractions import Fraction as Q
def verify(path,rawpath=None,mappath=None):
 C=json.load(open(path));N=C['N']; initial={tuple(r):w for r,w in C['initial_rows']};mass=dict(C['class_mass'])
 assert sum(initial.values())==N and sum(mass.values())==N
 actual=collections.Counter()
 for r,w in initial.items():
  assert len(r)==3 and w>0
  for v in r:actual[v]+=w
 assert dict(actual)=={v:3*w for v,w in mass.items()}
 if rawpath:
  assert hashlib.sha256(open(rawpath,'rb').read()).hexdigest()==C['raw_input_sha']
  assert hashlib.sha256(open(mappath,'rb').read()).hexdigest()==C['map_input_sha']
  R=json.load(open(rawpath))['rows'];rd=json.load(open(mappath))['read'];signs=collections.defaultdict(set)
  for v,b in rd:
   if v>=0:signs[v].add(b)
  assert all(len(s)==1 for s in signs.values())
  norm=[v if v>=0 else -2+b for v,b in rd];assert dict(collections.Counter(norm))==mass
  assert dict(collections.Counter(tuple(sorted(norm[j] for j in r)) for r in R))==initial
 pin={-2:0,-1:1}
 while True:
  new={}
  def force(v,b):
   assert v not in pin or pin[v]==b
   assert v not in new or new[v]==b
   new[v]=b
  for r in initial:
   a=sum(pin.get(v,0) for v in r);assert a<=1
   rem=collections.Counter(v for v in r if v not in pin)
   for v,c in list(rem.items()):
    if c>1:force(v,0);del rem[v]
   if a==1:
    for v in rem:force(v,0)
   else:
    assert rem
    if len(rem)==1:force(next(iter(rem)),1)
  fresh={v:b for v,b in new.items() if v not in pin}
  if not fresh:break
  pin.update(fresh)
 assert pin==dict(C['pins'])
 rr=[tuple(r) for r,w in C['residual_rows']];weight={tuple(r):w for r,w in C['residual_rows']};rem=collections.Counter();fixed=0
 for r,w in initial.items():
  a=sum(pin.get(v,0) for v in r)
  if a==1:fixed+=w
  else:rem[tuple(v for v in r if v not in pin)]+=w
 assert dict(rem)==weight
 F=collections.defaultdict(set)
 for r in rr:
  for v in r:F[v].add(r)
 vv=C['active'];L=set(C['low']);H=set(C['high']);hv=C['high'];assert set(vv)==set(F) and L=={v for v in F if len(F[v])<=2} and H==set(F)-L
 d=dict(C['deficit']);all_local_opt=True
 for v,bank in C['contained_witness']:
  assert v in H and set(bank)<=L
  allowed={u for u in L if F[u]<=F[v]}
  assert set(bank)<=allowed
  U=set().union(*(F[u] for u in bank))
  assert len(U)==sum(len(F[u]) for u in bank)
  assert d[v]==sum(weight[r] for r in F[v]-U)
  # This independent upper certificate establishes measured local optimality on these controls.
  all_local_opt &= (U==set().union(*(F[u] for u in allowed)))
 assert set(d)==H
 bank=set(C['packing']);assert bank<=L and sum(len(F[v]) for v in bank)==len(set().union(*(F[v] for v in bank)))
 psel={v for v,b in pin.items() if b}|bank
 counts={r:sum(v in psel for v in r) for r in initial};assert max(counts.values())<=1
 W=sum(mass.get(v,0) for v in psel);D=sum(initial[r] for r,c in counts.items() if c==0);assert 3*W==N-D
 global_opt=(set().union(*(F[v] for v in bank))==set().union(*(F[v] for v in L)))
 # Exact max target LP primal/dual certificate.
 x={v:Q(t) for v,t in C['original_loss_primal']};y=dict(zip(rr,map(Q,C['original_loss_dual'])))
 assert set(x)==set(vv) and all(t>=0 for t in x.values()) and all(sum(x[v] for v in r)==1 for r in rr)
 assert all(sum(y[r] for r in F[v])>=d.get(v,0) for v in vv)
 loss=sum(d.get(v,0)*x[v] for v in vv);assert loss==sum(y.values())
 # Exact joint retention primal/dual certificate.
 b=Q(C['joint_b']);assert b==Q(N,200)
 z={v:Q(t) for v,t in C['joint_z']};y=dict(zip(rr,map(Q,C['joint_y'])))
 assert set(z)==H and all(0<=t<=1 for t in z.values()) and all(sum(y[r] for r in F[v])>=d.get(v,0)*(1-z.get(v,0)) for v in vv) and sum(y.values())<=b
 u=list(map(Q,C['joint_dual_u']));t=list(map(Q,C['joint_dual_t']));uv=dict(zip(vv,u[:-1]));ul=u[-1]
 assert len(u)==len(vv)+1 and len(t)==len(hv) and all(a<=0 for a in u+t)
 assert all(-d[v]*uv[v]+t[i]<=1 for i,v in enumerate(hv))
 assert all(-sum(uv[v] for v in r)+ul==0 for r in rr)
 opt=-sum(d.get(v,0)*uv[v] for v in vv)+b*ul+sum(t);assert opt==sum(z.values())
 out=dict(name=C['name'],N=N,local_optimal_via_union=all_local_opt,global_low_optimal_via_union=global_opt,fixed_mass=fixed,physical_W=W,physical_D=D,loss_LP=str(loss),retention_LP_opt=str(opt),retained_ge_half=sum(t>=Q(1,2) for t in z.values()),provenance_checked=bool(rawpath))
 print(json.dumps(out));return out
if __name__=='__main__':verify(*sys.argv[1:])
