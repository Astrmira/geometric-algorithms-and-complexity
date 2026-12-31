# Proof checker: no search heuristic, only independent exact physical circuit
# construction and every explicit target branch / disjoint obstruction packing.
import json,itertools
from pathlib import Path
from core import build,lab,det,dot,mask
D=Path(__file__).resolve().parent;R=build();C0=json.loads((D/'certificate.json').read_text());K=C0['bound'];assert K==20;H=R['H'];E=R['E'];ED=R['edges'];C=R['C'];nodes=C0['nodes'];full=127;seen=set();packings=0;used_checks=0;edge_checks=0
def check_node(k,cov,fam,targets):
 global packings,used_checks,edge_checks
 assert k not in seen and 0<=k<len(nodes);seen.add(k);n=nodes[k]
 assert n['covered']==cov and n['selected']==list(targets) and cov!=full and not(cov>>n['hole']&1)
 i=n['hole'];assert 0<=i<7
 bs=n['branches'];want={t for t in E if C[t]>>i&1}
 assert {b['target']for b in bs}==want and len(bs)==len(want)==10
 for b in bs:
  t=b['target'];nf=fam|E[t];nc=cov|C[t]
  if 'packing'in b:
   pk=b['packing'];assert len(pk)==K+1 and len(set(pk))==K+1;packings+=1
   U=set()
   for e in pk:
    assert e in nf and 0<=e<len(ED);edge_checks+=1
    v=ED[e];assert len(v)==6 and not U.intersection(v);U.update(v);used_checks+=6
   assert len(U)==6*(K+1)
  else:
   assert 'child'in b and nc!=full
   check_node(b['child'],nc,nf,targets+(t,))
check_node(0,0,set(),())
assert len(seen)==len(nodes)
# A matching 21-change witness ONLY for the obstruction hitting relaxation.
targets=C0['relax_upper_targets'];D1=set(C0['relax_upper_witness']);assert len(D1)==21 and all(0<=e<len(R['J5'])for e in D1)
cov=0;fam=set()
for t in targets:assert t in E;cov|=C[t];fam.update(E[t])
assert cov==full and all(D1&ED[e]for e in fam)
# Sharpness is ONLY the initial-obstruction hitting relaxation. Independently
# demonstrate that flipping this particular D also creates new obstructions
# and violates a literal Grassmann-Plucker relation.
Y=[[*p,1,dot(p,p)]for p in R['P']]+[[0,0,0,0,1]]
sg={I:(1 if det([Y[i]for i in I])>0 else -1)*(-1 if k in D1 else 1)for k,I in enumerate(R['J5'])}
new={t:[]for t in targets}
for J in R['J6']:
 c=[(-1)**i*sg[J[:i]+J[i+1:]]for i in range(6)]
 for d in (-1,1):
  p=mask(i for i,x in zip(J,c)if x*d>0);n=mask(i for i,x in zip(J,c)if x*d<0)
  for t in new:
   if p&t==p and not n&t:new[t].append((J,d))
assert [len(new[t])for t in targets]==[0,0,11,20,1,10]
def os(I):return sg[tuple(sorted(I))]*(-1)**sum(i>j for i,j in itertools.combinations(I,2))
K3=(0,3,7);a,b,c,d=1,6,9,13
gp=[os((*K3,a,b))*os((*K3,c,d)),-os((*K3,a,c))*os((*K3,b,d)),os((*K3,a,d))*os((*K3,b,c))]
assert gp==[-1,-1,-1]
print(json.dumps(dict(true_strict_triples=len(R['T']),safe_fives=[lab(f)for f in H],physical_ball_scores=R['checks'],rank5_minor_count=len(R['J5']),physical_six_circuit_count=len(R['J6']),circuit_cofactor_coordinate_checks=R['co_checks'],target_count=len(E),obstruction_incidence=sum(len(v)for v in E.values()),distinct_obstruction_circuits=len(set.union(*E.values())),proof_nodes=len(seen),pruned_target_branches=packings,packing_edge_checks=edge_checks,packing_determinant_distinctness_checks=used_checks,lower_bound=K+1,relax_upper_targets=[lab(t)for t in targets],relax_upper_minors=[list(R['J5'][e])for e in sorted(D1)],relax_upper_obstructions=len(fam),new_conformal_counts=[len(new[t])for t in targets],new_conformal_first=[new[t][:1]for t in targets],relax_gp_violation={'common':K3,'other':[a,b,c,d],'signs':gp}),indent=2,sort_keys=True))
