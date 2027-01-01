from fractions import Fraction as F
from random import Random
from itertools import product
import json
rng=Random(2027010140);checks=0
def ck(v):
 global checks
 checks+=1
 assert v
stats=dict(deficit_measures=0,scale_splits=0,quantitative_algebra=0)
# Generate arbitrary measures whose positive deficit is small enough by
# construction; explicitly enforce the stronger quadratic subset test.
for _ in range(3000):
 n=rng.randrange(3,140);r=rng.randrange(1,7)
 w=[F(rng.randrange(1,30),30) for i in range(r)]
 b=[F(rng.randrange(1,20),20) for i in range(r)]
 scale=min(F(1),F(n-1)/sum(b),F(1)/sum(w[i]*b[i] for i in range(r)))
 t=[w[i]*b[i]*scale for i in range(r)];theta=sum(t);psi=sum(w[i]*t[i] for i in range(r))
 fac=F(1,16)
 while True:
  m=[(1-fac)*v for v in t]
  # add unused budget at zero or varying existing heights; permit deficit set.
  add=(1-sum(m))*F(rng.randrange(4),4)
  if add:m[rng.randrange(r)]+=add
  good=True
  for mask in range(1<<r):
   tb=sum(t[i] for i in range(r) if mask>>i&1);mb=sum(m[i] for i in range(r) if mask>>i&1);pb=sum(w[i]*t[i] for i in range(r) if mask>>i&1)
   if tb*tb-mb*mb>pb:good=False;break
  if good:break
  fac/=2
 D=[max(t[i]-m[i],0) for i in range(r)]
 for a in set(w+[F(4,n)]):
  ck(sum(D[i] for i in range(r) if w[i]<=a)<=a);stats['scale_splits']+=1
 mu=sum(w[i]*m[i] for i in range(r));y=[n*a for a in w]
 E=sum(t[i]*(y[i]+1/y[i]-2) for i in range(r));ck(E>=0)
 ck(mu>=psi-sum(w[i]*D[i] for i in range(r)))
 ck(sum(w[i]*D[i] for i in range(r) if y[i]<=4)<=F(16,n*n))
 ck(sum(w[i]*D[i] for i in range(r) if y[i]>4)<=F(16,9*n)*E)
 ck(mu>=psi-F(16,n*n)-F(16,9*n)*E)
 stats['deficit_measures']+=1
# Polynomial constants and exact lower psi bound for every n tested.
for n in range(2,1000):
 lo=(1-F(2,n))**2/(n-1);ck(lo>=F(1,n)-F(3,n*n))
 ck((2-F(16,9))*(F(1,n)-F(3,n*n))+F(16,9*n)-F(16,n*n)-F(16,3*n*n)==F(2,n)-F(22,n*n))
 ck((F(2,n)-F(16,9*n)+F(64,3*n*n))*F(9,2)==F(1,n)+F(96,n*n))
 stats['quantitative_algebra']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
