#!/usr/bin/env python3
"""Independent exhaustive finite GF2 list control for codimension surplus-density acquisition."""
import collections,itertools,json,math,random
from fractions import Fraction
def basis(vs):
 B={}
 for x in vs:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
 return B
def red(x,B):
 for j,v in sorted(B.items(),reverse=True):
  if x>>j&1:x^=v
 return x
def quotient(F,U):
 B=basis(U);P=[red(x,B) for x in F];return [x for x in P if x]
def cod(F):return len(F)-len(basis(F))
def all_spans(F):
 out={}
 for code in range(1<<len(F)):
  B=basis(F[i] for i in range(len(F)) if code>>i&1)
  # canonical span members of small vector space
  span={0}
  for v in B.values():span|={x^v for x in list(span)}
  out.setdefault(tuple(sorted(span)),list(B.values()))
 return list(out.values())
def run(F,q):
 c0=cod(F);spans=all_spans(F);W=min((U for U in spans if cod(quotient(F,U))<=q),key=lambda U:(len(U),U));k=len(W)
 cur=F[:];w=W[:];steps=[];rank_sum=0
 while cod(cur)>2*q:
  c=cod(cur);Delta=c-q
  assert cod(quotient(cur,w))<=q and len(basis(w))<=k
  # choose densest actual span; including all labels in span realizes objective for its rank.
  best=None
  for U in all_spans(cur):
   r=len(U)
   if not r:continue
   nxt=quotient(cur,U);D=len(cur)-len(nxt);rho=Fraction(D-r,r)
   rec=(rho,-r,U,nxt,D)
   if best is None or rec[0:2]>best[0:2]:best=rec
  rho,_,U,nxt,D=best;r=len(U);assert rho>=Fraction(Delta,k)
  assert cod(nxt)==c-(D-r) and D>=r and r<=2*k
  if cod(nxt)>2*q:
   assert Fraction(cod(nxt)-q)<=Fraction(Delta)*(1-Fraction(r,k))
  steps.append(dict(c=c,r=r,D=D,next=cod(nxt),rho=str(rho)))
  w=[red(x,basis(U)) for x in w];w=list(basis(w).values());cur=nxt;rank_sum+=r
 if k and c0>2*q:
  bound=k*math.log(c0/max(q,1))+2*k+1e-9
  assert rank_sum<=bound
 return dict(c0=c0,q=q,comparator_rank=k,branch_rank=rank_sum,remaining=cod(cur),steps=steps)
rng=random.Random(3759);out=[]
for i in range(100):
 F=[rng.randrange(1,32) for _ in range(9)]
 # List multiplicity deliberately retained, no parallel collapse.
 for q in (0,1,2):out.append(run(F,q))
# deterministic dense block with independent ambient tail
F=list(range(1,8))+[8,16,32];out.append(run(F,0))
print(dict(cases=len(out),nontrivial=sum(bool(x['steps']) for x in out),maxrank=max(x['branch_rank'] for x in out),max_comp_ratio=max((x['branch_rank']/x['comparator_rank'] for x in out if x['comparator_rank']),default=0),nonoptimal_count=sum(x['branch_rank']>x['comparator_rank'] for x in out),dense_example=out[-1]))
json.dump(out,open('graph_3759_codim_density_result.json','w'),indent=2)
