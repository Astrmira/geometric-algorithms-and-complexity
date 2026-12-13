from fractions import Fraction as F
from itertools import product
eps=F(1,128);T=14;R=16
assert F(2)*eps*T/(1-eps)<1
assert ((1+eps)/(1-eps))**2<2
cnt=0
for dx,dy in product(range(-16,17),repeat=2):
 dd=dx*dx+dy*dy
 if dd>R*R:continue
 for qx,qy in product(range(-17,18),repeat=2):
  r2=qx*qx+qy*qy;t=qx*dx+qy*dy
  if r2<=T*T or t<0 or t*t<121*r2:continue
  new2=(qx-dx)**2+(qy-dy)**2
  a=r2+1-new2
  assert a>=0 and a*a>=4*r2
  cnt+=1
rows=0
for x in range(25):
 for y,z in product(range(x,25),repeat=2):
  D=[x,y,z]
  for a in product([1-eps,1+eps],repeat=3):
   S=[p*q for p,q in zip(D,a)]
   U=min(s/(1-eps) for s in S)
   G=[r for r,s in zip(D,S) if s/(1+eps)<=U]
   assert G.count(x)==D.count(x) and all(r<=((1+eps)/(1-eps))**2*x for r in G)
   rows+=1
print('exact projection descent controls:',cnt,'relative filter bounds:',rows)
