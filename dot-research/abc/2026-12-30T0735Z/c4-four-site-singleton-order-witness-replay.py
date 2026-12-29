#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
def det(p,q,r):return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
def norm2(p):return p[0]**2+p[1]**2
def control(K,L):
 K=tuple(map(F,K));L=tuple(map(F,L))
 A=L[0]/K[0];B=L[1]/K[1];swap=False
 if B/A**2<=1:A,B=B,A;swap=True
 kap=B/A**2;assert kap>1
 kp=(kap+1)/2;gam=(kp-1)/4;beta=kp/2-gam;assert beta>F(1,2)
 t=F(1,2)
 while True:
  h=2*gam*t*t;Q2=t*t+beta*beta*t**4
  upper=t*(1-h*h/4)-beta*t*t*h/2
  if t<A and gam*t*t<2*B and beta*t*t<t and beta*t*t>Q2/2 and upper>Q2/2 and Q2<1 and h<1:break
  t/=2
 p=(0,-gam*t*t);Qs=[(0,gam*t*t),(t,-kp*t*t/2),(-t,-kp*t*t/2)]
 def ell(z):return (z[0]/A)**2+((z[1]+B)/B)**2
 val=[ell(p)]+[ell(q) for q in Qs]
 assert val[0]<1<min(val[1:])
 PP=[p]+Qs;assert all(det(*z) for z in combinations(PP,3))
 rel=[(q[0]-p[0],q[1]-p[1]) for q in Qs]
 assert rel[0]==(0,h) and rel[1]==(t,-beta*t*t) and rel[2]==(-t,-beta*t*t)
 assert all(norm2(q)<1 for q in rel)
 assert beta*t*t>Q2/2 and upper>Q2/2
 # affine inverse to original axes, using coordinate swap if necessary
 def inv(z):
  x,y=z if not swap else z[::-1]
  return K[0]*x,K[1]*y
 R=[inv(z) for z in PP]
 assert all(det(*z) for z in combinations(R,3))
 print('K',tuple(map(str,K)),'L',tuple(map(str,L)),'swap',swap,'curvature',kap,'t',t,'actual points',list(tuple(map(str,z)) for z in R),'strict L margin',min([1-val[0]]+[v-1 for v in val[1:]]),'uniform cover lower-half slack',beta*t*t-Q2/2)
for K,L in [((1,1),(1,2)),((2,3),(F(9,4),4)),((3,2),(4,F(9,4))),((1,1),(F(1,2),F(1,2))),((1,1),(4,F(16001,1000)))]:control(K,L)
