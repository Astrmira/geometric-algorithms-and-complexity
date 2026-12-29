from fractions import Fraction as F
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def d2(a,b):
 d=sub(a,b);return dot(d,d)
banks=[];checks=0;rankchecks=0
for q in list(range(3,33))+[48,64,96,128]:
 for kind in ('uniform','dyadic'):
  T=[F(i,q+1) if kind=='uniform' else 1-F(1,2**i) for i in range(1,q+1)]
  g=min(T[i+1]-T[i]for i in range(q-1));S=[[(t,0,0)for t in T],[(0,1-t,1)for t in T],[(1,1,t)for t in T]]
  assert len(set(p for row in S for p in row))==3*q
  sl=None
  for i,t in enumerate(T):
   z=(t,1-t,t);d=t*t+(1-t)**2;R=d+g*g/4
   assert R>0
   feet=[s[i]for s in S];assert all(d2(z,p)==d for p in feet)
   r=cross(sub(feet[0],feet[1]),sub(feet[0],feet[2]));assert all(x!=0 for x in r)
   rankchecks+=1
   # Exact derivative toward each omitted group's projection axis is nonzero.
   for axis,(g1,g2)in enumerate(((1,2),(0,2),(0,1))):assert feet[g1][axis]!=feet[g2][axis]
   for row in S:
    for j,p in enumerate(row):
     v=R-d2(z,p);v=v if i==j else -v
     assert v>0;checks+=1;sl=v if sl is None else min(sl,v)
  assert sl==g*g/4
  banks.append(dict(q=q,mesh=kind,slack=str(sl)))
intervals=[];ich=0
for m in range(1,13):
 h=[F(1,4)]
 for _ in range(m-1):h.append(h[-1]**2/4)
 h.reverse();a=F(0);rho=h[0]
 for i,x in enumerate(h):
  assert x>=rho and a<=x*x/2;ich+=1
  if i:assert h[i-1]<=x*x/4;ich+=1
  a+=x
 intervals.append(dict(intervals=m,min_length_denominator_bits=rho.denominator.bit_length()))
print(json.dumps(dict(banks=len(banks),signed_checks=checks,rank_checks=rankchecks,interval_checks=ich,meshes=banks,packing=intervals),separators=(',',':')))
