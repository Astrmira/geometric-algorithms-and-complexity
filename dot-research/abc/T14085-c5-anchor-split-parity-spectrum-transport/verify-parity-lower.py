#!/usr/bin/env python3
from itertools import product,combinations
from fractions import Fraction as F
from math import prod
import json
def mul(A,B):
 C=[0]*(len(A)+len(B)-1)
 for i,a in enumerate(A):
  for j,b in enumerate(B):C[i+j]+=a*b
 return C
def poly(I):
 c=[1]
 for t in I:c=mul(c,[t*t,-2*t,1])
 return c
def val(c,q):return c[0]+sum(a*b for a,b in zip(c[1:],q))
def norm(q):return sum(x*x for x in q)
def split_control(d,k):
 a=min(k,d//2);g=3
 ts=list(range(1,a*g+1));raw=[[F(t**j) for j in range(1,d+1)] for t in ts]
 o=[sum(q[j] for q in raw)/len(raw) for j in range(d)]
 assert all(any(x!=y for x,y in zip(q,o)) for q in raw)
 groups=[ts[i*g:(i+1)*g] for i in range(a)]
 mult=[1]*(a-1)+[k-a+1]
 # make rational tiny displacements in one coordinate to get distinct physical stock,
 # preserving all finite strict cap inequalities against nonchosen clusters and origin.
 cuts=[]
 for I in product(*groups):
  c=poly(I);gap=min([val(c,q) for t,q in zip(ts,raw) if t not in I]+[val(c,o)])
  assert gap>0
  cuts.append((I,c,gap/2))
 eps=min([F(1,1000)]+[delta/(10*(abs(c[1])+1)*max(mult)) for I,c,delta in cuts])
 Q=[];parent=[]
 for h,G in enumerate(groups):
  for t in G:
   q=[F(t**j)-o[j-1] for j in range(1,d+1)]
   for m in range(mult[h]):
    z=q.copy();z[0]+=eps*m;assert norm(z)>0
    Q.append(z);parent.append(t)
 P=[[x/norm(q) for x in q] for q in Q]
 assert len({tuple(p) for p in P})==len(P)
 witnesses=[];power_checks=0;minmargin=None
 for I,c,delta in cuts:
  const=val(c,o)-delta;assert const>0
  u=[-F(c[i+1],1)/const if i+1<len(c) else F(0) for i in range(d)]
  center=[x/2 for x in u];rho=norm(center);assert rho>0
  hit=[]
  for j,p in enumerate(P):
   power=norm([x-y for x,y in zip(p,center)])-rho
   assert power and (power<0)==(parent[j] in I)
   if power<0:hit.append(j)
   power_checks+=1
   mm=abs(power);minmargin=mm if minmargin is None else min(minmargin,mm)
  assert len(hit)==k
  # Strict ball with anchor excluded and included via tiny radius^2 perturbation
  marg=min([rho]+[abs(norm([x-y for x,y in zip(p,center)])-rho) for p in P])/2
  assert marg>0
  for rr in [rho-marg,rho+marg]:
   assert rr>0 and (norm(center)<rr)==(rr>rho)
   assert all((norm([x-y for x,y in zip(p,center)])<rr)==(parent[j] in I) for j,p in enumerate(P))
  witnesses.append(dict(I=I,hit=hit,center=list(map(str,center)),rho=str(rho),radius_squared_delta=str(marg)))
 assert len({tuple(w['hit']) for w in witnesses})==g**a
 return dict(d=d,k=k,a=a,n=len(P),groups=groups,multiplicities=mult,centroid=list(map(str,o)),epsilon=str(eps),P=[list(map(str,p)) for p in P],witnesses=witnesses,power_checks=power_checks,minmargin=str(minmargin))
def run():
 out=[]
 for d in range(2,8):
  a=d//2
  for k in sorted(set([max(1,a-1),a,a+1,a+3])):
   out.append(split_control(d,k))
 print(json.dumps(dict(records=out,totals={'stocks':len(out),'witnesses':sum(len(x['witnesses']) for x in out),'power_checks':sum(x['power_checks'] for x in out)}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()
