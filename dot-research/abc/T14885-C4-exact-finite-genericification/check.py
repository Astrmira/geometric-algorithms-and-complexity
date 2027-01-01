from fractions import Fraction as F
from itertools import combinations
from math import lcm
import json
def windows(T):
 s=[T[i]+T[i+1]for i in range(len(T)-1)];R=10*(1+max(map(abs,s)));s=[-R]+s+[R]
 return {(i,j):(s[i]+s[j],s[i+1]+s[j+1])for i in range(len(T))for j in range(i+2,len(T))}
def optimum(T):
 V=windows(T);P=sorted(V,key=lambda p:(V[p][1],V[p][0],p));W=[];A=[]
 for j,p in enumerate(P):
  l,u=V[p];S=(1,-(u-l),-(2**p[0]+2**p[1]));B=[p]
  for i,q in enumerate(P[:j]):
   if V[q][1]<=l:
    a=tuple(x+y for x,y in zip(W[i],(1,-(u-l),-(2**p[0]+2**p[1]))))
    if a>S:S=a;B=A[i]+[p]
  W.append(S);A.append(B)
 idx=max(range(len(W)),key=lambda i:W[i])
 return A[idx],W[idx]
def constraints(T,P):
 V=windows(T);C=[];struct=0
 for p,q in zip(P,P[1:]):
  assert V[p][1]<=V[q][0]
  if V[p][1]!=V[q][0]:continue
  U=(p[0]+1,p[1]+1);L=q
  if U==L:struct+=1;continue
  a=[0]*(len(T)-1)
  for i in U:assert 1<=i<=len(T)-1;a[i-1]-=1
  for i in L:assert 1<=i<=len(T)-1;a[i-1]+=1
  C.append(a)
 return C,struct
def generic(T):
 return len({sum(s)for s in combinations(T,4)})==len(list(combinations(T,4)))
def actual_window(T,p):
 i,j=p;return (T[i-1]+T[i]+T[j-1]+T[j]if i else None,T[i]+T[i+1]+T[j]+T[j+1]if j+1<len(T)else None)
def before(a,b):return a[1]is not None and b[0]is not None and a[1]<=b[0]
def physical_checks(T,P):
 V=windows(T);count=0
 for i,j in P:
  l,u=V[i,j];z=(l+u)/2;assert (1+z*z/4)*1-z*z/4==1
  for o in list(range(i))+list(range(j+1,len(T))):
   for h in range(i+1,j):
    assert (T[o]-T[h])*(T[i]+T[j]+T[o]+T[h]-z)>0;count+=1
 return count
def check_stock(D):
 T=list(map(F,D['T']));assert T==sorted(set(T));P,sc=optimum(T);C,struct=constraints(T,P)
 V0=windows(T);A0={p:actual_window(T,p)for p in V0};ex=0
 for a,b in combinations(V0,2):
  assert (V0[a][1]<=V0[b][0]or V0[b][1]<=V0[a][0])==(before(A0[a],A0[b])or before(A0[b],A0[a]));ex+=1
 ds=D['direction'];assert len(ds)==len(T)-1;assert all(sum(a*b for a,b in zip(ds,row))>0 for row in C)
 dt=[0]
 for a in ds:dt.append(a-dt[-1])
 eta=F(1,1000*(1+max(map(abs,dt))));X=[t+eta*a for t,a in zip(T,dt)]
 den=lcm(*(x.denominator for x in X));delta=F(1,den*2**(len(T)+10));Y=[x+delta*2**i for i,x in enumerate(X)]
 assert Y==sorted(set(Y))and generic(Y)
 V=windows(Y)
 assert all(V[p][1]<=V[q][0]for p,q in zip(P,P[1:]))
 assert all(V[p][1]<V[q][0]or (p[0]+1,p[1]+1)==q for p,q in zip(P,P[1:]))
 M,_=optimum(Y);assert len(M)>=len(P)
 return {'n':len(T),'old_optimum':len(P),'new_optimum':len(M),'accidental_contacts_strictified':len(C),'structural_contacts':struct,'old_four_sum_generic':generic(T),'truncation_overlap_checks':ex,'physical_guard_rows':physical_checks(T,P)+physical_checks(Y,P)}
def cycle(D):
 T=D['T'];V=windows(T);P=[]
 for U,L in [((6,14),(2,18)),((2,22),(10,14)),((10,18),(6,22))]:
  P.extend([(U[0]-1,U[1]-1),L])
 assert all(V[p][1]<=V[q][0]for p,q in zip(P,P[1:])),P
 C,struct=constraints(T,P);assert len(C)==3 and struct==0;assert all(sum(row[i]for row in C)==0 for i in range(len(T)-1))
 return {'selected_pack':P,'balanced_accidental_contacts':len(C),'any_strictifying_direction_impossible':True,'actual_window_count':len(P)}
def check(d):
 C=cycle(d['cycle']);out=[check_stock(D)for D in d['stocks']]
 return {'stocks':len(out),'sites':sum(x['n']for x in out),'old_optimum_total':sum(x['old_optimum']for x in out),'new_optimum_total':sum(x['new_optimum']for x in out),'accidental_contacts_strictified':sum(x['accidental_contacts_strictified']for x in out),'structural_contacts':sum(x['structural_contacts']for x in out),'stocks_with_accidental_contacts':sum(x['accidental_contacts_strictified']>0 for x in out),'cycle_counterexample':C,'truncation_overlap_checks':sum(x['truncation_overlap_checks']for x in out),'physical_guard_rows':sum(x['physical_guard_rows']for x in out),'cases':out}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
