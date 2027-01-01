#!/usr/bin/env python3
"""Exact ellipse offset/clearance navigation controls; distances in scaled rational metric."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
from functools import cmp_to_key
import json
R=Random(7341)
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def order(P):
 def half(p):return 0 if p[1]>0 or (not p[1] and p[0]>=0)else 1
 def cmp(a,b):
  if half(a)!=half(b):return half(a)-half(b)
  d=a[0]*b[1]-a[1]*b[0];return (d<0)-(d>0)
 return sorted(set(P),key=cmp_to_key(cmp))
def ds(a,b,K):return K*(a[0]-b[0])**2+(a[1]-b[1])**2
def antipode(q,K):
 u,v=q;S=u*u+K*v*v;D=u*u+K*K*v*v
 return u*(1-2*S/D),v*(1-2*K*S/D)
def critical():
 B=[]
 for K in map(Q,["1","2","2000001/1000000","3","9","100"]):
  h=max(Q(0),K-2)
  # Check evolute diamond analytically per rational unit direction, in unit-scaled coordinates.
  for j in range(-30,31):
   u,v=cs(Q(j,31))
   x=(1-1/K)*u**3;y=-(K-1)*v**3
   if K>1:assert abs(x)/(1-1/K)+abs(y)/(K-1)<=1
  rows=queries=equal=0
  for N in range(3,70):
   P=order([cs(Q(R.randrange(-100,101),R.randrange(1,101)))for _ in range(N)]+[(Q(0),Q(1)),(Q(0),Q(-1))]);n=len(P)
   T=[]
   for j in range(4):
    q=cs(Q(R.randrange(-50,51),R.randrange(1,51)))
    # actual outward normal represented by (u/K,v) in unit coordinates.
    u,v=q;w=(u/K,v);t=K*(h+Q(R.randrange(1,1000),1000))
    z=(u+t*w[0],v+t*w[1]);assert t*t*(u*u/K+v*v)>h*h
    T.append(z)
   if h>0:T.extend([(Q(0),-(K-1)),(Q(0),K-1)])
   for z in T:
    assert z[0]**2+z[1]**2>1
    D=[ds(p,z,K)for p in P];m=min(D)
    for i,d in enumerate(D):
     if d>m:assert min(D[(i-1)%n],D[(i+1)%n])<d
     rows+=1
    queries+=1
    if z[0]==0 and abs(z[1])==K-1:equal+=1
  B.append(dict(K=str(K),clearance=str(h),queries=queries,exactBoundaryQueries=equal,rows=rows))
 return B
def fans():
 out=[]
 for K in map(Q,["2000001/1000000","21/10","3","9"]):
  crit=K-2
  for frac in map(Q,["0","1/2","9999/10000"]):
   h=crit*frac;e=(h+crit)/2
   for n in [4,8,32]:
    eta=e/2;k=2
    while True:
     step=Q(1,2**(n+k))
     P=[(s,c)for c,s in [cs(step*((1<<i)-1))for i in range(n-1)]]+[(Q(0),Q(-1))]
     good=True
     for i,q in enumerate(P[:-1]):
      p=antipode(q,K);z=tuple(x+(1+eta)*(y-x)for x,y in zip(q,p))
      D=[ds(t,z,K)for t in P]
      if not (z[1]<-1-h and D[-1]<D[i]<min(D[j]for j in range(n-1)if j!=i)):
       good=False;break
     if good:break
     k+=1;assert k<100
    out.append(dict(K=str(K),clearance=str(h),n=n,fanQueries=n-1,angularShiftBits=n+k))
 return out
def approximate():
 # Above clearance h, all local fan second-nearest ratios > lambda,
 # using vertical cusp strict threshold min(K-2,2/(lambda-1)).
 out=[]
 for K in map(Q,["2000001/1000000","21/10","3","9"]):
  for lam in [10,1000000]:
   cap=min(K-2,Q(2,lam-1));h=cap*Q(9,10);e=(h+cap)/2;eta=e/2
   n=16;k=2
   while True:
    step=Q(1,2**(n+k));P=[(s,c)for c,s in [cs(step*((1<<i)-1))for i in range(n-1)]]+[(Q(0),Q(-1))]
    good=True
    for i,q in enumerate(P[:-1]):
     a=antipode(q,K);z=tuple(x+(1+eta)*(y-x)for x,y in zip(q,a));D=[ds(t,z,K)for t in P]
     if not(z[1]<-1-h and D[-1]*lam**2<D[i]<min(D[j]for j in range(n-1)if j!=i)):
      good=False;break
    if good:break
    k+=1;assert k<100
   out.append(dict(K=str(K),lambdaValue=lam,clearance=str(h),fanQueries=n-1,angularShiftBits=n+k))
 return out
print(json.dumps(dict(exactClearance=critical(),strictBelowFans=fans(),approximateFanClearance=approximate()),sort_keys=True,indent=2))
