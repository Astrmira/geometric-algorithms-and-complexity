#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from math import isqrt
from sympy import Symbol,Rational,sqrt as S,simplify,Matrix
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sc(k,a):return k*a[0],k*a[1]
def mv(G,a):return dot(G[0],a),dot(G[1],a)
def norm(G,a):return dot(a,mv(G,a))
def edges(P):return zip(P,P[1:]+P[:1])
def clip(P,a,b):
 O=[]
 for p,q in edges(P):
  f=b-dot(a,p);g=b-dot(a,q)
  if f>=0:O.append(p)
  if f*g<0:O.append(add(p,sc(f/(f-g),sub(q,p))))
 return O
def gram(a,b,ori):
 # physical equilateral basis, orientation 0 or 30 degrees.
 if ori==0:return ((3*a,F(3,2)*a),(F(3,2)*a,F(3,4)*a+F(9,4)*b))
 return ((F(9,4)*a+F(3,4)*b,F(3,2)*b),(F(3,2)*b,3*b))
def vor(G):
 # Exactly certify finite neighbor extent using rough metric norm bounds:
 # trace upper L, determinant / trace lower m, any physical x in axial
 # coordinates can round both coords to within 1/2, giving norm²≤L/2.
 tr=G[0][0]+G[1][1];det=G[0][0]*G[1][1]-G[0][1]**2
 low=det/tr
 C=0
 while low*C*C<=2*tr:C+=1
 # Any Voronoi vertex lies inside Euclidean axial norm² ≤ (tr/2)/low.
 P=[(-F(C),-F(C)),(F(C),-F(C)),(F(C),F(C)),(-F(C),F(C))]
 for i,j in product(range(-C,C+1),repeat=2):
  if i==j==0:continue
  p=(F(i),F(j));P=clip(P,sc(2,mv(G,p)),norm(G,p))
 assert all(norm(G,p)<=tr/2 for p in P)
 return max(norm(G,p) for p in P),len(P),C
def radius2(G):
 A,B=G[0];C=G[1][1]
 return A*C*(A+C-2*B)/(4*(A*C-B*B))
# Actual equal-size-near/unequal-size cases in fixed circular normalization.
banks=[
 ('base',F(1),F(1)),
 ('near compatible nonredundant',F(101,100),F(247,250)), # high 1.01, small axis larger area
 ('near incompatible nonredundant',F(1001,1000),F(999,1000)),
 ('far size slack compatible',F(11,10),F(22,25)),
 ('redundant very flat metric',F(1),F(1,1000))]
for name,a,b in banks:
 for ori in [0,30]:
  G=gram(a,b,ori);r,v,C=vor(G)
  simple=radius2(G)
  if ori==30 and a/b<F(3,2):assert r==simple
  print(name,'Q diag',(a,b),'orientation',ori,'exact actual lattice covering radius²',r,'one fixed primitive R²',simple,'Voronoi vertices',v,'safe bound',C)
 # best equilateral orientation triangle formula; if <1, covers all actual ellipses via that lattice.
 best=(3*a+b)**2/(16*a)
 if 'compatible nonredundant' in name and 'incompatible' not in name:assert best<1 and a>1 and a*b<1
 if 'incompatible' in name:assert best>1 and a>1 and a*b<1
 if name.startswith('redundant'):assert a<=1 and b<=1 and radius2(gram(a,b,0))>1 and vor(gram(a,b,0))[0]<=1
 print('best ordinary-midpoint equilateral primitive metric multiplier',best)
# Exact near-volume operator range: choose r=log(sqrt(kstar)) as a limiting bound.
K=F(209,200)
# e^r=sqrt(K). Shape relative eigen bound K; active sigma>1/K.
# Thus all relative metric eigenvalues strictly >1/K^2 and at most K.
for sigma,s in [(F(99,100),F(101,99)),(F(98,100),F(103,100)),(F(1,1000),F(101,100)),(F(999,1000),K)]:
 assert s<=K
 active=sigma>1/s
 if active:
  assert sigma/s>1/(K*K) and sigma*s<=K
 else:assert sigma*s<=1
 print('near-volume active-filter',sigma,s,active)
print('PASS exact actual unequal-area weak piercing controls')
