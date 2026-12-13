from fractions import Fraction as F
from itertools import product
alpha=(F(1,6),F(1,3),F(-1,2))
sgn=(1,1,-1)
assert sum(alpha)==0 and sum(map(abs,alpha))==1
for eps in (F(1,20),F(1,100),F(1,1000)):
 h=(0,3*eps,2*eps)
 assert sum(a*b for a,b in zip(alpha,h))==0
 assert sum(a*b*b for a,b in zip(alpha,h))==eps**2
 cap=F(2,3)+4*eps**2
 worst=F(0)
 for x,y in product(range(-1,2),repeat=2):
  prox=(x*x,F((x+y)**2,2),y*y)
  const=[x*x+y*y-v+t*t for v,t in zip(prox,h)]
  f=F(x*x-y*y+x*y,3)-eps**2
  assert f==-sum(a*v for a,v in zip(alpha,const))
  P=[cap/2+s*f for s in sgn]
  t=P[0]+const[0];z=(P[1]+const[1]-t)/(2*h[1]);R2=t+z*z
  assert R2>0
  direct=[R2-(x*x+y*y-v+(z-o)**2)for v,o in zip(prox,h)]
  assert P==direct and min(P)>0 and max(P)<cap
  worst=max(worst,max(P))
 print(f'height unit={eps}, centers=9, rails=3, cap={cap}, max squared half chord={worst}')
