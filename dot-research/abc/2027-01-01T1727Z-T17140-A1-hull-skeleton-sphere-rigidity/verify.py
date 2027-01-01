#!/usr/bin/env python3
"""Higher-dimensional strict convex hull exterior navigation rigidity controls."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
import json
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def ds(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def rank(A):
 B=[list(map(Q,r))for r in A]
 if not B:return 0
 r=0
 for j in range(len(B[0])):
  z=next((i for i in range(r,len(B))if B[i][j]),None)
  if z is None:continue
  B[r],B[z]=B[z],B[r];a=B[r][j];B[r]=[v/a for v in B[r]]
  for i in range(r+1,len(B)):
   a=B[i][j]
   if a:B[i]=[u-a*v for u,v in zip(B[i],B[r])]
  r+=1
  if r==len(B):break
 return r
def explicit(d,K):
 # Represent x normalized by major axis sqrt(K), all others actual.
 eps=(K-1)/4;s0=(Q(0),Q(-1));t0=(Q(0),Q(1));c,s=cs(Q(1,10))
 zeta=Q(1,100000)
 def pad(v):return tuple(v)+(Q(0),)*(d-len(v))
 sP=pad(s0);tP=pad(t0);Qp=pad((Q(0),eps,Q(2)))
 def dist(a,b):return K*(a[0]-b[0])**2+sum((a[i]-b[i])**2 for i in range(1,d))
 while True:
  c0,s1=cs(zeta);y=-c*c0;z=c*s1
  q1=pad((s,y,z));q2=pad((-s,y,z))
  if dist(q1,Qp)>dist(sP,Qp):break
  zeta/=2
 apex=pad((Q(0),Q(0),Q(-1)))
 P=[sP,tP,q1,q2,apex];extras=[]
 for j in range(3,d):
  a=[Q(0)]*d;a[2]=Q(-3,5);a[j]=Q(4,5)
  b=a.copy();b[j]=-b[j]
  extras+=[tuple(a),tuple(b)]
 P+=extras
 assert all(dot(p,p)==1 for p in P)
 assert sum(x*x for x in Qp)>1
 assert dist(tP,Qp)<dist(sP,Qp)<min(dist(p,Qp)for p in P[2:])
 # Positive combination certifies midpoint of s,t interior of full-dimensional hull.
 a=Q(1,10);b=a*z/(10*d);g=2*a*z-Q(6,5)*b*(d-3)
 r=(1-2*a-2*b*(d-3)-g+2*a*y)/2
 W=[r,r-2*a*y,a,a,g]+[b]*len(extras)
 assert min(W)>0 and sum(W)==1
 assert all(sum(w*p[j]for w,p in zip(W,P))==0 for j in range(d))
 assert rank([[p[i]-P[0][i]for i in range(d)]for p in P[1:]])==d
 assert Q(4)>K**3 # axis ratio³<2 iff K³<4
 return dict(d=d,squaredAxisRatio=str(K),points=len(P),midpointInterior=True,allOtherLabelsWorse=True,queryOutside=True,perturbation=str(zeta),margin=str(min(dist(p,Qp)-dist(sP,Qp)for p in P[2:])),lowerPrincipalProductSquared=str(Q(4)/K**3))
def orient(a,b,c):
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def center(a,b,c):
 p=tuple(x-y for x,y in zip(b,a));q=tuple(x-y for x,y in zip(c,a));det=p[0]*q[1]-p[1]*q[0]
 u=dot(p,p)/2;v=dot(q,q)/2
 return a[0]+(u*q[1]-p[1]*v)/det,a[1]+(p[0]*v-u*q[0])/det
def four():
 R=Random(4920);count=0
 for k in range(1000):
  n=4;t=sorted(R.sample(range(-200,201),4))
  # rational four sites on noncircular ellipse, actual full squared metric
  P=[(Q(6,5)*x,y)for x,y in [cs(Q(z,100))for z in t]]
  assert all(orient(*[P[i]for i in I])>0 for I in combinations(range(4),3))
  for s in range(4):
   a,b,c=P[s],P[(s+1)%4],P[(s-1)%4]
   q=center(a,b,c);v=P[(s+2)%4]
   assert ds(q,a)==ds(q,b)==ds(q,c)
   if ds(q,v)<ds(q,a):break
  else:continue # rare four cocircular
  e=Q(1,2)
  while True:
   z=tuple((1-e)*x+e*y for x,y in zip(q,a))
   if ds(z,v)<ds(z,a):break
   e/=2
  assert ds(z,a)<ds(z,b) and ds(z,a)<ds(z,c)
  count+=1
 return count
B=[explicit(d,K)for d in range(3,9)for K in [Q(36,25),Q(1001,1000),Q(1000001,1000000)]]
print(json.dumps(dict(banks=B,strictPlanarFourSinks=four()),sort_keys=True,indent=2))
