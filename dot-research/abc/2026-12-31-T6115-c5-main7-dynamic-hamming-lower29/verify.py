# Independent proof checker for finite initial-target and dynamic determinant
# sign-defect packing. Python standard library only; no discovery search.
import itertools,json
from pathlib import Path
from core import build,det,mask,dot,lab
D=Path(__file__).resolve().parent;R=build();cert=json.loads((D/'certificate.json').read_text());K=cert['K'];targetnodes=cert['targets'];defnodes=cert['defects'];C=R['C'];E=R['E'];H=R['H'];ED=R['edges'];J5=R['J5'];J6=R['J6'];id5={I:i for i,I in enumerate(J5)};P=R['P'];Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]];sg0=[1 if det([Y[i]for i in I])>0 else -1 for I in J5]
tv=set();dv={};stats={k:0 for k in ('target_packings','target_pack_edges','target_leaves','dynamic_packings','dynamic_tight_packings','dynamic_pack_supports','dynamic_pack_distinctness','dynamic_permanent','dynamic_tight_blocked','dynamic_branch_nodes','dynamic_branch_edges','dynamic_reused','conformal_validations','plucker_validations')}
def sg(I,D1):
 k=id5[tuple(sorted(I))];return sg0[k]*(-1 if k in D1 else 1)*(-1)**sum(a>b for a,b in itertools.combinations(I,2))
def supp(tag,D1,Q):
 # Return actual set of still unflipped minors that a valid endpoint must hit.
 if tag[0]==0:
  assert len(tag)==2 and 0<=tag[1]<len(J6);J=J6[tag[1]];co=[(-1)**i*sg(J[:i]+J[i+1:],D1)for i in range(6)];ok=False
  for t in Q:
   s=[1 if t>>i&1 else -1 for i in J]
   if s==co or s==[-x for x in co]:ok=True;break
  assert ok;stats['conformal_validations']+=1
  U={id5[J[:i]+J[i+1:]]for i in range(6)}
 else:
  assert tag[0]==1 and len(tag)==8;B=tuple(tag[1:4]);a,b,c,d=tag[4:];Z=(a,b,c,d);assert tuple(sorted(B))==B and tuple(sorted(Z))==Z and len(set(B+Z))==7 and all(0<=i<17 for i in B+Z)
  v=[sg((*B,a,b),D1)*sg((*B,c,d),D1),-sg((*B,a,c),D1)*sg((*B,b,d),D1),sg((*B,a,d),D1)*sg((*B,b,c),D1)]
  assert len(set(v))==1;stats['plucker_validations']+=1
  U={id5[tuple(sorted(B+p))]for p in itertools.combinations(Z,2)}
 assert len(U)==6
 return U-D1
def pack_check(pk,D1,Q):
 U=set()
 for tag in pk:
  A=supp(tag,D1,Q);assert A and not(A&U);U|=A;stats['dynamic_pack_supports']+=1;stats['dynamic_pack_distinctness']+=len(A)
 return U
def dynamic(i,Q,D1):
 assert 0<=i<len(defnodes);n=defnodes[i];assert n['D']==sorted(D1) and len(D1)<=K
 if i in dv:
  assert dv[i]==(Q,tuple(sorted(D1)));stats['dynamic_reused']+=1;return
 dv[i]=(Q,tuple(sorted(D1)));rem=K-len(D1)
 if 'permanent'in n:
  assert not supp(n['permanent'],D1,Q);stats['dynamic_permanent']+=1;return
 if 'pack'in n:
  assert len(n['pack'])>rem
  pack_check(n['pack'],D1,Q);stats['dynamic_packings']+=1;return
 U=None
 if 'tight'in n:
  assert len(n['tight'])==rem
  U=pack_check(n['tight'],D1,Q);stats['dynamic_tight_packings']+=1
 if 'blocked'in n:
  assert U is not None and not(supp(n['blocked'],D1,Q)&U);stats['dynamic_tight_blocked']+=1;return
 e=supp(n['obligation'],D1,Q)
 if U is not None:e&=U
 assert e and rem>0;bs=n['branches'];assert {b[0]for b in bs}==e and len(bs)==len(e);stats['dynamic_branch_nodes']+=1
 for j,h in bs:stats['dynamic_branch_edges']+=1;dynamic(h,Q,D1|{j})
def target(i,cov,Q,fam):
 assert 0<=i<len(targetnodes)and i not in tv;tv.add(i);n=targetnodes[i];assert n['cover']==cov and n['targets']==list(Q)
 if cov==127:
  assert 'dynamic'in n;stats['target_leaves']+=1;dynamic(n['dynamic'],Q,set());return
 h=n['hole'];assert 0<=h<7 and not(cov>>h&1);bs=n['branches'];want={t for t in E if C[t]>>h&1};assert {b['t']for b in bs}==want and len(bs)==len(want)==10
 for b in bs:
  t=b['t'];nf=fam|E[t];nc=cov|C[t]
  if 'pack'in b:
   pk=b['pack'];assert len(pk)==K+1;U=set()
   for j in pk:
    assert j in nf and not(U&ED[j]);U|=ED[j];stats['target_pack_edges']+=1
   assert len(U)==6*(K+1);stats['target_packings']+=1
  else:target(b['child'],nc,Q+(t,),nf)
target(0,0,(),set());assert len(tv)==len(targetnodes) and len(dv)==len(defnodes)
print(json.dumps(dict(stock_triples=len(R['T']),safe_fives=[lab(f)for f in H],physical_ball_scores=R['checks'],rank5_minors=len(J5),six_circuit_count=len(J6),actual_circuit_cofactor_checks=R['co_checks'],candidate_targets=len(E),initial_circuit_incidence=sum(len(v)for v in E.values()),bound=K+1,excluded_budget=K,target_nodes=len(tv),dynamic_nodes=len(dv),**stats),indent=2,sort_keys=True))
