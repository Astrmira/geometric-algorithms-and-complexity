#!/usr/bin/env python3
"""Independent exact FME audit, including nonsimplicial and lower-rank stocks."""
from fractions import Fraction as F
from math import gcd,lcm,prod
from itertools import combinations
from collections import Counter
import json
def subs(S):
 a=S
 while True:
  yield a
  if a==0:break
  a=(a-1)&S
def lab(S):return [i for i in range(S.bit_length()) if S>>i&1]
def norm(row):
 D=lcm(*(x.denominator for x in row))
 r=tuple(int(x*D) for x in row);g=gcd(*r)
 return tuple(x//g for x in r) if g else r
def feas(A,equalities,ineq):
 # all rows [variables,constant], equation=0 and inequalities strictly >0.
 N=len(A[0])-1
 E=[list(map(F,A[i])) for i in equalities];rank=0;piv=[]
 for k in range(N):
  j=next((j for j in range(rank,len(E)) if E[j][k]),None)
  if j is None:continue
  E[rank],E[j]=E[j],E[rank];v=E[rank][k]
  E[rank]=[x/v for x in E[rank]]
  for j in range(len(E)):
   if j!=rank and E[j][k]:
    v=E[j][k];E[j]=[a-v*b for a,b in zip(E[j],E[rank])]
  piv.append(k);rank+=1
 if any(r[-1] for r in E[rank:]):return False,rank
 free=[i for i in range(N) if i not in piv]+[N]
 L=[]
 for i,sg in ineq:
  r=[F(sg*x) for x in A[i]]
  for j,k in enumerate(piv):
   v=r[k];r=[a-v*b for a,b in zip(r,E[j])]
  L.append(norm([r[k] for k in free]))
 def clean(L):
  ans=set()
  for r in L:
   if not any(r[:-1]):
    if r[-1]<=0:return None
   else:ans.add(r)
  return list(ans)
 L=clean(L)
 if L is None:return False,rank
 while L and len(L[0])>1:
  # choose column with minimal pair explosion, independent legitimate order
  k=min(range(len(L[0])-1),key=lambda k:sum(r[k]>0 for r in L)*sum(r[k]<0 for r in L))
  P=[r for r in L if r[k]>0];M=[r for r in L if r[k]<0];Z=[r for r in L if not r[k]]
  a=[r[:k]+r[k+1:] for r in Z]
  for p in P:
   for m in M:
    t=tuple(p[k]*y-m[k]*x for j,(x,y) in enumerate(zip(p,m)) if j!=k);g=gcd(*t)
    a.append(tuple(x//g for x in t) if g else t)
  L=clean(a)
  if L is None:return False,rank
 return True,rank
def audit(P):
 d=len(P[0]);n=len(P);U=(1<<n)-1
 A=[p+[1,-sum(x*x for x in p)] for p in P]
 M=[]
 for I in range(1<<n):
  q,_=feas(A,[],[(i,1 if I>>i&1 else -1) for i in range(n)])
  if q:M.append(I)
 L=Counter()
 for I in M:
  for S in subs(U^I):L[S]+=1
 R=Counter();weights=Counter();faces=0;negative_examples=[];weighted_R=0
 ai=[1+i%3 for i in range(n)];bi=[5+i%4 for i in range(n)];qi=[b-a for a,b in zip(ai,bi)]
 pn=lambda S,ar:prod(ar[i] for i in lab(S))
 weighted_L=sum(pn(I,qi)*pn(U^I,bi) for I in M)
 for T in range(1<<n):
  for I in subs(T):
   S=T^I;ok,r=feas(A,lab(I),[(i,-1) for i in lab(S)])
   if not ok:continue
   w=(-1)**(I.bit_count()-r);assert w in (-1,1)
   R[S]+=w;weights[w]+=1;faces+=1
   weighted_R+=w*pn(S,ai)*pn(U^S,qi)
   if w<0 and len(negative_examples)<3:negative_examples.append(dict(sample=lab(T),contact=lab(I),rank=r))
 assert R==L and weighted_R==weighted_L
 b=Counter(I.bit_count() for I in M)
 return dict(d=d,n=n,P=P,traces=len(M),spectrum=[b[k] for k in range(n+1)],signed_cell_entries=faces,positive=weights[1],negative=weights[-1],coefficients=1<<n,all_T_I_cases=3**n,weighted_numerator=str(weighted_L),negative_examples=negative_examples)
def run():
 stocks=[
 [[-2],[-1],[0],[1],[4]],
 [[i,0] for i in range(-2,3)],
 [[-1,-1],[-1,1],[1,-1],[1,1]],
 [[-1,-1],[-1,1],[1,-1],[1,1],[0,0]],
 [[5,0],[3,4],[-3,4],[-5,0],[-3,-4],[3,-4]],
 [[5,0],[3,4],[-3,4],[-5,0],[-3,-4],[3,-4],[0,0]],
 [[i,j] for i in range(3) for j in range(3)],
 [[-1,-1,0],[-1,1,0],[1,-1,0],[1,1,0],[0,0,0]],
 [[i,j,k] for i in (-1,1) for j in (-1,1) for k in (-1,1)],
 [[s*int(i==j) for j in range(3)] for i in range(3) for s in (-1,1)],
 [[i,0,0] for i in range(-2,3)]+[[0,2,0],[0,0,3]],
 [[s*int(i==j) for j in range(4)] for i in range(4) for s in (-1,1)],
 [[i,j,0,0,0] for i in (-1,0,1) for j in (-1,1)],
 [[-2,2],[1,-5],[5,2],[-3,-1],[0,0],[1,3]]
 ]
 out=[audit(P) for P in stocks]
 print(json.dumps(dict(records=out,totals={k:sum(r[k] for r in out) for k in ('traces','signed_cell_entries','positive','negative','coefficients','all_T_I_cases')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()
