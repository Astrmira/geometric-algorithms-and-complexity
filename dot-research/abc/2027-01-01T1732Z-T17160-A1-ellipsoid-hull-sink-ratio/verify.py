#!/usr/bin/env python3
"""Exact physical ellipsoid-hull false-sink approximation lower controls."""
from fractions import Fraction as Q
import json
def construct(K,J,c,eta,d,goal=None):
 # actual squared metric diag(K,1,J,...), normalized points on unit sphere.
 w=Q(1,1000);M=100
 while True:
  p=Q(1,M);k=2*p/(1-p*p);root=(1+p*p)/(1-p*p)
  t=2*k/(1+k*k);v_z=(1-k*k)/(1+k*k)
  # eta itself parametrized as u²/(1+u²), whose product sqrt rational.
  u=eta
  y_frac=u*u/(1+u*u);xyroot=u/(1+u*u)
  x=root*xyroot*t
  def pad(v):return tuple(v)+(Q(0),)*(d-len(v))
  s=pad((Q(0),Q(0),Q(1)));v=pad((Q(0),t,v_z))
  a=pad((x,y_frac*t,1-k*y_frac*t));b=pad((-x,y_frac*t,1-k*y_frac*t))
  ap=[pad((Q(0),Q(0),Q(-1)))]
  for j in range(3,d):
   x0=[Q(0)]*d;x0[2]=Q(-3,5);x0[j]=Q(4,5);ap.append(tuple(x0))
  q=pad((Q(0),c*t,1-c*c*t*t/2))
  P=[s,a,v,b]+ap
  def dist(p,q):return K*(p[0]-q[0])**2+(p[1]-q[1])**2+J*(p[2]-q[2])**2+sum((p[i]-q[i])**2 for i in range(3,d))
  assert all(sum(x0*x0 for x0 in p)==1 for p in P)
  assert all(p[2]+k*p[1]==1 for p in [s,a,v,b])
  assert all(p[2]+k*p[1]<1 for p in ap)
  assert all(a[i]+b[i]-2*s[i]==2*y_frac*(v[i]-s[i])for i in range(d))
  assert sum(x0*x0 for x0 in q)>1
  ds=dist(s,q);dv=dist(v,q)
  if dv<ds<min(dist(z,q)for z in [a,b]+ap):
   rr=ds/dv;nom=c/(1-c)
   # close to intended limit, uniformly even for near-unit target factor.
   if rr>(nom-(nom-1)/1000)**2 and (goal is None or rr>goal**2):break
  M*=2;assert M<2**200
 # The first four are exposed proper quadrilateral face and s-v diagonal:
 # x_a=-x_b>0,y_a=y_b in (0,t), s and v at zero x distinct,
 # through physical segment midpoint the two diagonals meet strictly.
 assert x>0 and 0<y_frac<1
 assert 2*c<K*(1-y_frac)+y_frac
 return dict(K=str(K),normalAxisSquared=str(J),d=d,c=str(c),eta=str(y_frac),t=str(t),points=len(P),ratioSquaredFloor1000000=int(rr*10**6),nominalRatio=str(nom),requestedGoal=goal,strictUniqueImprovement=True)
def run():
 B=[]
 for K in map(Q,["1000001/1000000","11/10","3/2","199/100","2","3","9"]):
  for d in [3,5]:
   J=(1+K)/2
   if K<2:
    c=K/2-(K-1)/1000;u=Q(1,100);goal=None
   else:
    goal=1000000 if K==2 else 10000
    c=1-Q(1,2*(goal+1));u=Q(1,10000)
   B.append(construct(K,J,c,u,d,goal))
 return dict(banks=B)
print(json.dumps(run(),sort_keys=True,indent=2))
