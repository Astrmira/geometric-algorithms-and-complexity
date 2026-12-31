"""Full exact signed-circuit and score-ray ordinary trace catalogue across all target cardinalities."""
import itertools as I,json,collections
from pathlib import Path
from core import dot,mask,kernel
from circuits import circuits
D=Path(__file__).parent
C=I.combinations
def submasks(m):
 s=m
 while True:
  yield s
  if not s:return
  s=(s-1)&m
def run():
 O=[];tot=collections.Counter()
 for x in json.load(open(D/'banks.json')):
  P=x['P'];n=len(P);B=1<<n;M=B-1;N=(1<<(n+1))-1;Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]]
  # Direct raw score ray union, all 2^n cardinalities.
  R=[0]*B
  for I0 in C(range(n+1),4):
   w=kernel([Y[i]for i in I0]);assert any(w);z=[dot(w,p)for p in Y];a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0);assert (a|b).bit_count()==n-3
   for u,v in ((a,b),(b,a)):
    if u&B:continue
    for s in submasks(M&~(u|v)):R[u|s]|=u|v
  # Every compatible block from every signed minimal dependency, and intersection of all blocker supports.
  count=[0]*B;common=[M]*B;C0=circuits(Y);assign=0
  for a,b in C0:
   assert (a|b).bit_count()==6
   for u,v in ((a,b),(b,a)):
    if u&B:continue
    c=(u|v)&M
    for s in submasks(M&~c):
     t=u|s;count[t]+=1;common[t]&=c;assign+=1
  A=collections.Counter();H=collections.Counter();stat=collections.Counter();repair_sets={}
  for t in range(B):
   k=t.bit_count();assert ((R[t]==N)==(count[t]==0));stat['all_target_masks']+=1
   if not count[t]:A[k]+=1;continue
   r=common[t]&~t;pc=r.bit_count();assert pc<=3
   H[k,pc]+=1;stat['absent']+=1
   # Every one-site repair iff the enlarged actual target exists.
   assert r==mask(i for i in range(n)if not t>>i&1 and count[t|(1<<i)]==0)
   # All nonempty repair subsets must yield true supertraces in this uniform GP.
   for s in submasks(r):
    if s:assert count[t|s]==0;stat['supertraces']+=1
   if r:repair_sets[t]=r
  stat['conformal_circuit_assignments']=assign;tot.update(stat);print(x['name'],'true by size',sorted(A.items()),'max repair per size',[(k,max(pc for (j,pc)in H if j==k))for k in sorted({j for j,pc in H})],dict(stat),flush=True)
  O.append(dict(name=x['name'],true_by_size=sorted(A.items()),absent_repair_hist=[[list(k),v]for k,v in sorted(H.items())],repair_sets=repair_sets,stats=dict(stat)))
 print('TOTAL',dict(tot),flush=True)
 (D/'all-replay.json').write_text(json.dumps(dict(controls=O,total=dict(tot)),indent=2,sort_keys=True))
if __name__=='__main__':run()
