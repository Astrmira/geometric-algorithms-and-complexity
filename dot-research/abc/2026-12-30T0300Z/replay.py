#!/usr/bin/env python3
"""Exact rational quartic complete-trace palette lower: doubled, separated convex stock."""
from fractions import Fraction as F
from itertools import combinations
from math import comb
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def qv(p,rho):return p[0]**2+rho*p[1]**2
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sg(x):return (x>0)-(x<0)
def poly(roots):
 c=[F(1)]
 for r in roots:
  d=[F(0)]*(len(c)+1)
  for j,v in enumerate(c):d[j]-=r*v;d[j+1]+=v
  c=d
 return c
def solve(M,rhs):
 n=len(M);a=[list(row)+[v] for row,v in zip(M,rhs)]
 for i in range(n):
  p=next((k for k in range(i,n) if a[k][i]),None)
  if p is None:return None
  if p!=i:a[i],a[p]=a[p],a[i]
  z=a[i][i]
  a[i]=[v/z for v in a[i]]
  for j in range(i+1,n):
   z=a[j][i]
   if z:a[j]=[u-z*v for u,v in zip(a[j],a[i])]
 y=[F(0)]*n
 for i in range(n-1,-1,-1):y[i]=a[i][-1]-sum(a[i][j]*y[j] for j in range(i+1,n))
 assert all(dot(r,y)==v for r,v in zip(M,rhs))
 return y
def actual(m,E,eta,tau):
 d=E**6;X=[F(2)**(i-m-1) for i in range(1,m+1)]
 D={};W={}
 for i,x in enumerate(X):
  for s in (-1,1):
   xx=x+s*tau;A0=x**4+s*eta
   q=(2*E*xx/(1+E**2*xx*xx),(1-E**2*xx*xx)/(1+E**2*xx*xx))
   L=tuple((1+d*A0)*v for v in q)
   w=(L[0]-L[1],L[0]+L[1])
   u=L[0]/(2*E);v=(1-L[1])/(2*E**2)
   A=(qv(L,F(1))-1)/(2*d);b=(1+4*E*u-w[1]**2)/(8*E**3)
   assert A==A0+d*A0*A0/2 and b==u*v-E**3*A/4
   D[i,s]=(A,(b,v,u,F(1)));W[i,s]=w
 order=[(i,s) for i in range(m) for s in (-1,1)]
 uv={k:(r[2],r[1]) for k,(A,r) in D.items()}
 assert all(det(sub(uv[j],uv[i]),sub(uv[k],uv[i]))>0 for i,j,k in combinations(order,3))
 e0=max(abs(A-X[i]**4-s*eta) for (i,s),(A,row) in D.items())
 e1=max(sum(abs(v-w) for v,w in zip(row,(X[i]**3,X[i]**2,X[i],F(1)))) for (i,s),(A,row) in D.items())
 return X,D,W,e0,e1
def full_interval(D,vals):
 # Full strict trace closure is bounded by the independently certified 8 signs.
 rows=[];C0=[]
 for k,(A,row) in D.items():
  w=sg(vals[k]);assert w
  rows.append(tuple(w*x for x in row));C0.append(w*A)
 vertices=[]
 for inds in combinations(range(len(rows)),4):
  z=solve([rows[i] for i in inds],[-C0[i] for i in inds])
  if z is None:continue
  if all(dot(r,z)+h>=0 for r,h in zip(rows,C0)):vertices.append(z[0])
 assert vertices
 return min(vertices),max(vertices)
def prove(m):
 E=F(1,2**(20*m));eta=F(1,2**(8*m));tau=F(1,2**(12*m));d=E**6;g=F(1,2**m)
 X,D,W,e0,e1=actual(m,E,eta,tau)
 K=F(16*2**(3*m));assert e0<=tau and e1<=7*tau and K*e1<1
 bound=K*(eta+e0+2*e1)/(1-K*e1);assert bound<=F(64,2**(5*m))<g/8
 assert eta>e0+2*e1
 centers=set();masks=set();intervals=[];tight=[];heavy50=heavy75=0
 for Q in combinations(range(m),4):
  gamma,alpha,beta,t,lead=poly([X[i] for i in Q]);assert lead==1
  y=(t,beta,alpha,gamma);assert max(map(abs,y))<=2 and t not in centers;centers.add(t)
  vals={k:A+dot(row,y) for k,(A,row) in D.items()}
  assert all(vals.values())
  for (i,s),v in vals.items():
   if i in Q:assert sg(v)==s
   else:
    E0=F(1)
    for j in Q:E0*=X[i]-X[j]
    assert sg(v)==sg(E0)
  want=frozenset(k for k,v in vals.items() if v<0);assert want not in masks;masks.add(want)
  intervals.append((t-bound,t+bound))
  if len(want)>=m:heavy50+=1
  if 2*len(want)>=3*m:heavy75+=1
  rho=1-E**3*t/2;assert rho>1
  KU=2*d*t/E**2+4*d*alpha;KV=4*d*beta
  linx=KU/(4*E)+KV/(4*E**2);liny=KU/(4*E)-KV/(4*E**2)
  ctr=(-linx/2,-liny/(2*rho))
  dd={k:qv(sub(w,ctr),rho) for k,w in W.items()}
  i=next(iter(want));R=dd[i]-4*d*vals[i];assert R>0
  assert all(dd[k]-R==4*d*vals[k] for k in W)
  assert want==frozenset(k for k,v in dd.items() if v<R)
  if m<=5:
   lo,hi=full_interval(D,vals)
   assert t-bound<=lo<t<hi<=t+bound
   tight.append((lo,hi))
 intervals.sort();assert all(h<l for (_,h),(l,_) in zip(intervals,intervals[1:]))
 assert len(intervals)==comb(m,4)
 tight.sort();assert all(h<l for (_,h),(l,_) in zip(tight,tight[1:]))
 print('m',m,'sites',2*m,'all disjoint trace t enclosures',len(intervals),'exact full trace endpoint intervals',len(tight),'heavy>=n/2',heavy50,'heavy>=3n/4',heavy75,'all actual circles and strict convexity verified',flush=True)
for m in (4,5,6,8,10,12,16):prove(m)
# Independent exact combinatorial heavy-window count (not claimed as physical trace replay at these larger n).
for m in (80,160,240):
 for alpha in (F(1,2),F(3,4)):
  r=int((1-alpha)*m/20);assert r>=1
  c=m//2
  lo=(c-r+1-r-1)+(m-r+1-(c+r)-1)
  assert lo>=m-4*r and 2*lo>=alpha*2*m
  print('heavy-window m',m,'alpha',alpha,'quadruple count',r**4,'guaranteed negative duplicated sites',2*lo,flush=True)
