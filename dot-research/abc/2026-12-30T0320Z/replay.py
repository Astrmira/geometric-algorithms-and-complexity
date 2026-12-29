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
import random
def actual_cluster(n,m,E,eta,tau):
 d=E**6;X=[F(2)**(i-m-1) for i in range(1,m+1)];D={};W={};G={}
 groups=[(i,s) for i in range(m) for s in (-1,1)];q,r=divmod(n,len(groups))
 order=[]
 for c,(i,s) in enumerate(groups):
  B=q+(c<r);G[i,s]=[]
  for j in range(1,B+1):
   xx=X[i]+s*tau+tau*F(j,4*(B+1));A0=X[i]**4+s*eta
   qv0=(2*E*xx/(1+E**2*xx*xx),(1-E**2*xx*xx)/(1+E**2*xx*xx))
   L=tuple((1+d*A0)*v for v in qv0);w=(L[0]-L[1],L[0]+L[1])
   u=L[0]/(2*E);v=(1-L[1])/(2*E**2)
   A=(qv(L,F(1))-1)/(2*d);b=(1+4*E*u-w[1]**2)/(8*E**3)
   assert A==A0+d*A0*A0/2 and b==u*v-E**3*A/4
   k=(i,s,j);order.append(k);G[i,s].append(k);D[k]=(A,(b,v,u,F(1)));W[k]=w
 uv=[(D[k][1][2],D[k][1][1]) for k in order]
 assert all(a[0]<b[0] for a,b in zip(uv,uv[1:]))
 assert all(det(sub(b,a),sub(c,b))>0 for a,b,c in zip(uv,uv[1:],uv[2:]))
 e0=max(abs(A-X[i]**4-s*eta) for (i,s,j),(A,row) in D.items())
 e1=max(sum(abs(v-w) for v,w in zip(row,(X[i]**3,X[i]**2,X[i],F(1)))) for (i,s,j),(A,row) in D.items())
 return X,D,W,G,e0,e1
def prove(n,toler):
 m=int(min(F(n),1/toler)/4);assert m>=4
 eta=F(1,2**(8*m));tau=F(1,2**(12*m));E=min(F(1,2**(20*m)),tau*tau/(100*(n+1)**2));d=E**6;g=F(1,2**m)
 X,D,W,G,e0,e1=actual_cluster(n,m,E,eta,tau)
 assert min(map(len,G.values()))>toler*n
 K=F(16*2**(3*m));assert e0<=tau and e1<=13*tau and K*e1<1
 bound=K*(eta+e0+2*e1)/(1-K*e1);assert bound<=F(64,2**(5*m))<g/8
 rng=random.Random(192381);intervals=[];masks=set();heavy=0;mutantchecks=0
 for Q in combinations(range(m),4):
  gamma,alpha,beta,t,lead=poly([X[i] for i in Q]);y=(t,beta,alpha,gamma);assert lead==1 and max(map(abs,y))<=2
  vals={k:A+dot(row,y) for k,(A,row) in D.items()};assert all(vals.values())
  for (i,s),G0 in G.items():
   if i in Q:assert all(sg(vals[k])==s for k in G0)
   else:
    v=F(1)
    for j in Q:v*=X[i]-X[j]
    assert all(sg(vals[k])==sg(v) for k in G0)
  want=frozenset(k for k,v in vals.items() if v<0);assert want not in masks;masks.add(want)
  intervals.append((t-bound,t+bound));heavy+=len(want)*2>=n
  rho=1-E**3*t/2;KU=2*d*t/E**2+4*d*alpha;KV=4*d*beta
  linx=KU/(4*E)+KV/(4*E**2);liny=KU/(4*E)-KV/(4*E**2);ctr=(-linx/2,-liny/(2*rho))
  dd={k:qv(sub(w,ctr),rho) for k,w in W.items()};i=next(iter(want));R=dd[i]-4*d*vals[i];assert R>0
  assert all(dd[k]-R==4*d*vals[k] for k in W) and want==frozenset(k for k,v in dd.items() if v<R)
  # Adversarial sign mutations (not assumed realizable) within the Hamming error budget
  # must leave at least one matching site in each cluster, in particular the 8 selected ones.
  for rep in range(3):
   f=set(rng.sample(list(D),int(toler*n)))
   mutant=want^f
   assert len(want^mutant)<=toler*n
   for i in Q:
    for s in (-1,1):
     assert any((k in want)==(k in mutant) for k in G[i,s])
   mutantchecks+=1
 intervals.sort();assert all(h<l for (_,h),(l,_) in zip(intervals,intervals[1:]))
 print('n',n,'Hamming fraction',toler,'base clusters',2*m,'minimum cluster size',min(map(len,G.values())),'exact disjoint certified approximation neighborhoods',len(intervals),'heavy>=half',heavy,'mutant controls',mutantchecks,flush=True)
for n,tol in ((16,F(1,20)),(40,F(1,16)),(48,F(1,24)),(80,F(1,40)),(101,F(1,36)),(120,F(1,48))):
 prove(n,tol)
