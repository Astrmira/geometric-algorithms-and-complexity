from fractions import Fraction as F
from math import tan, pi, sqrt
import json
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def unit(t): return ((1-t*t)/(1+t*t),2*t/(1+t*t))
banks=[]
for m in [3,4,5,9,16,32,64]:
 U=[unit(F(round(tan(pi*i/(2*m))*10**10),10**10)) for i in range(m)]
 assert all(dot(x,x)==1 for x in U)
 V=U+[tuple(-x for x in U[0])]
 # Half-circle order, including the last gap to -u0.
 assert all(V[i][0]*V[i+1][1]-V[i][1]*V[i+1][0]>0 for i in range(m))
 bis=min((1+dot(V[i],V[i+1]))/2 for i in range(m))
 for a in [F(1,4),F(99,100),F(1,1024)]:
  b=F(1); near=a+(b-a)*bis
  far=max(a+(b-a)*dot(U[i],U[j])**2 for i in range(m) for j in range(m) if i!=j)
  assert near>far
  rho=F(round(sqrt(float(2/(near+far)))*10**12),10**12)
  eps=(1-a)/(10*m*m)
  assert rho*rho*near>(1+eps)**2
  checks=0
  for i in range(m):
   for j in range(m):
    if j==i: continue
    for sign in [-1,1]:
     assert rho*rho*(a+(b-a)*dot(U[i],U[j])**2)<1
     checks+=1
  banks.append(dict(m=m,a=str(a),rho=str(rho),eps=str(eps),bisector_checks=m,deleted_pair_fit_checks=checks,strict_fail=str(rho*rho*near-(1+eps)**2),strict_fit=str(1-rho*rho*far)))
print(json.dumps(dict(banks=banks,totals=dict(banks=len(banks),bisectors=sum(b['bisector_checks'] for b in banks),fits=sum(b['deleted_pair_fit_checks'] for b in banks))),indent=2))