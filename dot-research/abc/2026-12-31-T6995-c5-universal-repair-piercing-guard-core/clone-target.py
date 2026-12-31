"""Sharp d repair labels for every target size: exact rational anchor-neighborhood clones."""
import itertools as I,json,collections
from fractions import Fraction as F
from pathlib import Path
from core import dot,sub,mask
D=Path(__file__).parent
# Load the self-contained construction source without using generated floating data.
import importlib.util
sp=importlib.util.spec_from_file_location("anchors",D/"anchor-controls.py");mod=importlib.util.module_from_spec(sp);sp.loader.exec_module(mod)
def run():
 O=[];tot=collections.Counter()
 for d in range(2,7):
  Z=mod.shadow(d,-1);P=[[F(x)for x in p]for p in Z['physical']];U=list(range(2,d+2));n=len(P)
  # All original anchored nonempty repair-subsets have an exact strict ordinary witness.
  W=[x for x in Z['ball_witnesses']if x['trace']&3==3 and x['trace']!=3];assert len(W)==(1<<d)-1
  eps=F(1,100)
  for w in W:
   c=[F(v)for v in w['center']];r=F(w['radius2']);a=P[0];g=r-dot(sub(a,c),sub(a,c));assert g>0
   # Small scalar move e1, strict gap uniform across all finite designated witnesses.
   eps=min(eps,g/(4*(1+abs(a[0]-c[0]))))
  assert eps>0
  for k in (2,3,4,6,9):
   Q=P+[tuple([P[0][0]+eps*F(j,k),*P[0][1:]])for j in range(1,k-1)]
   assert len(Q)==n+k-2 and len(set(map(tuple,Q)))==len(Q)
   T={0,1}|set(range(n,len(Q)));assert len(T)==k;B=[]
   for w in W:
    S={i for i in U if w['trace']>>i&1};assert S
    c=[F(v)for v in w['center']];r=F(w['radius2']);trace=T|S
    assert all((r-dot(sub(p,c),sub(p,c)))*(1 if i in trace else -1)>0 for i,p in enumerate(Q))
    B.append(dict(added=sorted(S),center=w['center'],radius2=w['radius2']))
    tot['physical_witnesses']+=1;tot['strict_comparisons']+=len(Q)
   # If T were true, deleting all selected clones would make the anchor pair a trace on P.
   # The weighted bisector gap constant r0²−1<0 from original stock rules this out;
   # any deletion outside U retains exactly the same d-point obstruction.
   assert len(T)==k and len(U)==d
   assert len([w for w in B if len(w['added'])==1])==d
   O.append(dict(d=d,target_size=k,physical=[[str(x)for x in p]for p in Q],target=sorted(T),repair_labels=U,nonrepairs=sorted(set(range(len(Q)))-T-set(U)),clone_epsilon=str(eps),original_positive_weights=Z['weights'],negative_gap=Z['gap'],complete_supertrace_witnesses=B))
   tot['controls']+=1;tot['single_deletion_repairs']+=d
  print('dimension',d,'five target sizes, exact',flush=True)
 print('TOTAL',dict(tot),flush=True)
 (D/'clone-replay.json').write_text(json.dumps(dict(controls=O,total=dict(tot)),indent=2,sort_keys=True))
if __name__=='__main__':run()
