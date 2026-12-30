#!/usr/bin/env python3
from fractions import Fraction as F
from random import Random
import itertools,json
rng=Random(731)
banks=[]
for k in range(3,41):
 for M in [4,5,13]:
  banks.append([M**j for j in range(k)])
for _ in range(100):
 k=rng.randrange(3,25);b=[rng.randrange(1,10)]
 for _ in range(k-1):b.append(b[-1]*rng.randrange(4,18))
 banks.append(b)
pairs=0;residual=0;strict=0;bridges=0;slopes=0
for b in banks:
 assert all(y>=4*x>0 for x,y in zip(b,b[1:]))
 code=[]
 for j in reversed(range(1,len(b))):
  for i in reversed(range(j)):
   a,c=b[i],b[j];D=a*a+4*a*c+c*c;X=F(2*(a+c),D);Y=-F(1,D)
   L=lambda z:F(2*a*c*(a+c)*z-a*a*c*c,D)
   for k,z in enumerate(b):
    h=z*z-X*z**3-Y*z**4-L(z)
    assert h==F((z-a)**2*(z-c)**2,D)
    assert h==0 if k in (i,j)else h>0
    residual+=1;strict+=k not in (i,j)
   code.append((X,Y,i,j));pairs+=1
 assert all(p[0]<q[0]for p,q in zip(code,code[1:]))
 S=[(q[1]-p[1])/(q[0]-p[0])for p,q in zip(code,code[1:])]
 assert all(a>b for a,b in zip(S,S[1:]));slopes+=len(S)
 for j in range(2,len(b)):
  prev,cur=b[j],b[j-1];q=F(cur,prev);r=F(b[j-2],cur);u=F(b[0],prev)
  A=r*r+4*r+1;B=u*u+4*u+1;D=(1+r)*B-q*(1+u)*A;E=B-q*q*A
  Cr=r*r+2*r+3;Cu=u*u+2*u+3
  assert D>0 and E>0
  assert E*Cu-2*q*(2+u)*D==B*(q*q*r*r+4*q*q*r+q*q-2*q*r*u-4*q*r-2*q*u-4*q+u*u+2*u+3)>0
  assert 2*(2+r)*D-E*Cr==A*(q*q*r*r+2*q*q*r+3*q*q-2*q*r*u-2*q*r-4*q*u-4*q+u*u+4*u+1)>0
  bridges+=1
print(json.dumps(dict(banks=len(banks),exposed_pairs=pairs,exact_residual_equalities=residual,strict_off_contact_checks=strict,ordered_secants=slopes,bridge_factor_identities=2*bridges),indent=2,sort_keys=True))
