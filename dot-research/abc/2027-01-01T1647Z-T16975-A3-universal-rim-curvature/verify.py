#!/usr/bin/env python3
"""Exact rational witnesses for universal rim-navigation curvature theorem."""
from fractions import Fraction as Q
from math import comb
from random import Random
from itertools import combinations
import json
R=Random(1935)
def cs(t):
 return (1-t*t)/(1+t*t),2*t/(1+t*t)
def order(P):
 # Starts at unit-circle point (1,0), then CCW; rational cross order.
 from functools import cmp_to_key
 def half(p):return 0 if p[1]>0 or (not p[1] and p[0]>=0)else 1
 def cmp(a,b):
  if half(a)!=half(b):return half(a)-half(b)
  d=a[0]*b[1]-a[1]*b[0]
  return 0 if not d else -1 if d>0 else 1
 return sorted(set(P),key=cmp_to_key(cmp))
def ds(p,q,K=Q(1)):return K*(p[0]-q[0])**2+(p[1]-q[1])**2
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def rows(P,K=Q(1)):
 n=len(P)
 assert all(ori(P[i],P[j],P[k])>0 for i,j,k in combinations(range(n),3))
 D=[[ds(x,y,K)for y in P]for x in P]
 failed=[(i,j)for i in range(n)for j in range(n)if i!=j and min(D[(i-1)%n][j],D[(i+1)%n][j])>=D[i][j]]
 return failed,n*(n-1)
def ellipse():
 # a/b=sqrt(K). Coordinates represented by unscaled rational circle points;
 # squared distances and oriented signs are exact because x stretch is positive.
 out=[];total=0
 for K in map(Q,["1","5/4","49/25","1999/1000","2"]):
  nu=0;cnt=0
  for run in range(130):
   P=order([cs(Q(R.randrange(-50,51),R.randrange(1,51)))for _ in range(R.randrange(4,23))]+[(Q(-1),Q(0))])
   bad,nr=rows(P,K);assert not bad
   nu+=len(P);cnt+=nr
  total+=cnt;out.append(dict(K=str(K),stocks=130,vertices=nu,rows=cnt))
 bad=[]
 for K in map(Q,["2000001/1000000","201/100","9/4","9","100"]):
  m=2
  while True:
   c,s=cs(Q(1,m))
   if K*(1+c)>3+c:break
   m*=2
  # CCW order starting at the top q, left tilted q-, bottom p, right tilt q+.
  P=[(Q(0),Q(1)),(-s,c),(Q(0),Q(-1)),(s,c)]
  B,nr=rows(P,K)
  assert (0,2)in B and ds(P[0],P[2],K)==4
  assert ds(P[1],P[2],K)-4==(1-c)*(K*(1+c)-3-c)>0
  assert ds(P[3],P[2],K)==ds(P[1],P[2],K)
  bad.append(dict(K=str(K),m=m,margin=str(ds(P[1],P[2],K)-4),failures=B))
  total+=nr
 return dict(universal=out,counterexamples=bad,totalRows=total)
def curve(c,s,d,m):
 # Outward-normal angle coordinates for analytic rho=1+(1+d) cos^(2m).
 return c+(1+d)*c**(2*m+1)/(2*m+1),s+(1+d)*sum(Q((-1)**j*comb(m,j),2*j+1)*s**(2*j+1)for j in range(m+1))
def pinching():
 out=[]
 for d in map(Q,["1","1/2","1/8","1/20","1/100","1/200"]):
  m=1
  while Q(2)*(1+d)/(2*m+1)>=d:m+=1
  rho=2+d
  q=curve(Q(1),Q(0),d,m);p=curve(Q(-1),Q(0),d,m)
  L=q[0]-p[0]
  assert L==2+2*(1+d)/(2*m+1)<rho and p[1]==q[1]==0
  j=2
  while True:
   c,s=cs(Q(1,j));a=curve(c,s,d,m);b=curve(c,-s,d,m)
   if ds(a,p)>L*L:break
   j*=2
  P=[q,a,p,b];bad,n=rows(P)
  assert (0,2)in bad and ds(a,p)==ds(b,p)>ds(q,p)
  # Exact tangent derivative identities from the polynomial basis:
  # x_c=1+(1+d)c^(2m); y_s=1+(1+d)(1-s²)^m.
  # They agree on every rational unit point and equal the prescribed rho.
  tests=0
  for z in range(-12,13):
   c0,s0=cs(Q(z,13));r0=1+(1+d)*c0**(2*m)
   yprime=1+(1+d)*sum(Q((-1)**k*comb(m,k))*s0**(2*k)for k in range(m+1))
   assert yprime==r0
   assert 1<=r0<=rho;tests+=1
  out.append(dict(delta=str(d),m=m,rhoMax=str(rho),normalLength=str(L),normalProduct=str(L/rho),angleDenom=j,marginPositive=True,marginNumeratorBits=(ds(a,p)-L*L).numerator.bit_length(),failures=bad,derivativeTests=tests))
 return out
print(json.dumps(dict(ellipse=ellipse(),analyticPinching=pinching()),sort_keys=True,indent=2))
