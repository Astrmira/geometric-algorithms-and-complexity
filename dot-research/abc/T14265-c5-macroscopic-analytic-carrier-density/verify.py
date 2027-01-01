#!/usr/bin/env python3
"""Exact controls for the bilocal sphere/plane tangent contact condition."""
from fractions import Fraction as F
from itertools import combinations
import random,json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sc(t,a):return tuple(t*x for x in a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def tangent(p,np,q,nq):
 v=sub(q,p)
 if norm(cross(np,nq))==0:
  plane=dot(v,np)==0
  if norm(cross(v,np))!=0:return None,plane
  center=sc(F(1,2),add(p,q))
 else:
  i,j=next((i,j) for i,j in combinations(range(3),2) if np[i]*nq[j]-np[j]*nq[i])
  D=np[i]*nq[j]-np[j]*nq[i]
  a=(v[i]*nq[j]-v[j]*nq[i])/D
  b=(np[j]*v[i]-np[i]*v[j])/D
  if sub(sc(a,np),sc(b,nq))!=v:return None,False
  center=add(p,sc(a,np));plane=False
 r=norm(sub(center,p))
 if r==0 or r!=norm(sub(center,q)):return None,plane
 return (center,r),plane
def sphere(u,v):
 D=1+u*u+v*v
 return (2*u/D,2*v/D,(1-u*u-v*v)/D)
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def check(name,P,N,expected=None):
 rows=[];ct=0;pl=0
 for i,j in combinations(range(len(P)),2):
  a,b=tangent(P[i],N[i],P[j],N[j]);ct+=bool(a);pl+=b
  if a:
   c,r=a
   assert norm(sub(P[i],c))==norm(sub(P[j],c))==r
   assert norm(cross(sub(c,P[i]),N[i]))==norm(cross(sub(c,P[j]),N[j]))==0
   rows.append([i,j,list(map(str,c)),str(r)])
  if b:assert dot(sub(P[i],P[j]),N[i])==0 and norm(cross(N[i],N[j]))==0
 if expected is not None:assert (ct,pl)==expected
 return dict(name=name,n=len(P),points=[list(map(str,p)) for p in P],normals=[list(map(str,n)) for n in N],pairs=len(P)*(len(P)-1)//2,sphere_tangent=ct,plane_tangent=pl,witnesses=rows)
def run():
 rng=random.Random(5247);Q=[]
 while len(Q)<30:
  u,v=F(rng.randrange(-20,21),rng.randrange(1,15)), F(rng.randrange(-20,21),rng.randrange(1,15))
  p=sphere(u,v)
  if p not in Q:Q.append(p)
 out=[check("unit sphere",Q,Q, (435,0))]
 scale=(F(1),F(2),F(3));axes=[tuple(s*int(i==j) for j in range(3)) for i in range(3) for s in (-1,1)]
 Q2=Q+axes;P=[tuple(a*b for a,b in zip(scale,q)) for q in Q2]
 N=[tuple(qi/a for qi,a in zip(q,scale)) for q in Q2]
 out.append(check("triple-axis ellipsoid",P,N))
 assert out[-1]["sphere_tangent"]>=3
 P=[(u,v,F(0)) for u,v in [(F(i),F(j,2)) for i in range(5) for j in range(4)]]
 out.append(check("plane",P,[(F(0),F(0),F(1))]*len(P),(0,190)))
 P=[];N=[];T=[F(i-2,2) for i in range(6)]
 for u in T:
  cu,su=circle(u)
  for v in T:
   cv,sv=circle(v)
   P.append(((3+cu)*cv,(3+cu)*sv,su));N.append((cu*cv,cu*sv,su))
 out.append(check("torus grid",P,N))
 assert out[-1]["sphere_tangent"]>=len(T)*len(T)*(len(T)-1)//2
 print(json.dumps(dict(records=out,totals={k:sum(r[k] for r in out) for k in ('n','pairs','sphere_tangent','plane_tangent')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=="__main__":run()

