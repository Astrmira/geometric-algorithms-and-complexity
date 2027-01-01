#!/usr/bin/env python3
"""Sharp exterior exact/approximate graph size and degree phase near curvature threshold."""
from fractions import Fraction as Q
from itertools import combinations
import json
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def ds(a,b,K):return K*(a[0]-b[0])**2+(a[1]-b[1])**2
def antipode(q,K):
 u,v=q;S=u*u+K*v*v;D=u*u+K*K*v*v
 return u*(1-2*S/D),v*(1-2*K*S/D)
def edge(i,j):return min(i,j),max(i,j)
def check(K,lam,n):
 eta=min((K-2)/8,Q(1,8*lam));k=2
 while True:
  h=Q(1,2**(n+k))
  P=[(s,c)for c,s in [cs(h*((1<<i)-1))for i in range(n-1)]]+[(Q(0),Q(-1))]
  # P indexed top cluster in increasing small angular offsets, then p.
  L=[[ds(a,b,K)for b in P]for a in P];good=True;ratio=None
  for i,q in enumerate(P[:-1]):
   a=antipode(q,K)
   assert a[0]**2+a[1]**2==1
   z=tuple(p+(1+eta)*(r-p)for p,r in zip(q,a))
   assert z[0]**2+z[1]**2>1
   D=[ds(t,z,K)for t in P]
   if not (D[n-1]*lam**2<D[i] and D[i]<min((D[j]for j in range(n-1)if j!=i),default=D[i]+1)):
    good=False;break
   qratio=D[i]/D[-1]
   if ratio is None or qratio<ratio:ratio=qratio
  # Strict increasing Euclidean adjacent nearest-other chain.
  if good:
   for i in range(1,n-1):
    if not all(L[i][i-1]<L[i][j]for j in range(n)if j!=i and j!=i-1):good=False;break
  if good:break
  k+=1;assert k<100
 forced={edge(i,n-1)for i in range(n-1)}
 # Outside very-near queries force top chain edges, with arbitrary lambda.
 maxbeta=0
 for i in range(1,n-1):
  q=P[i];t=Q(1)
  while True:
   z=(q[0]+t*q[0]/K,q[1]+t*q[1])
   assert z[0]**2+z[1]**2>1
   D=[ds(p,z,K)for p in P]
   if D[i]*lam**2<D[i-1] and D[i-1]<min(D[j]for j in range(n)if j not in [i-1,i]):break
   t/=2
  forced.add(edge(i-1,i))
  maxbeta=max(maxbeta,t.denominator.bit_length())
 assert len(forced)==2*n-3
 assert sum(n-1 in e for e in forced)==n-1
 return dict(K=str(K),lambdaValue=lam,n=n,angularShiftBits=n+k,fanQueries=n-1,adjacentQueries=n-2,forcedEdges=len(forced),hubDegree=n-1,hubRatioSquaredFloor=int(ratio),maxAdjQueryDenomBits=maxbeta)
def run():
 B=[check(K,lam,n)for K in map(Q,["2000001/1000000","201/100","3","9"])for lam in [1,10,1000000]for n in [4,8,16,32,64]]
 return dict(banks=B,forcedEdgeChecks=sum(x["forcedEdges"]for x in B),actualQueries=sum(x["fanQueries"]+x["adjacentQueries"]for x in B))

def subcritical():
 out=[]
 for K in map(Q,["1","5/4","49/25","2"]):
  # Actual square inscribed in the ellipse (normalize common half side to one);
  # ellipse equation x²/K+y²=1+1/K in these square coordinates.
  banks=[(Q(1),Q(1)/K,1+Q(1)/K,[(1,1),(-1,1),(-1,-1),(1,-1)])]
  # Symmetric exact equilateral hexagon on the true ellipse b=1:
  # x is scaled by u, where u²=K(1-v²), v=(K+1)/(K+3).
  v=(K+1)/(K+3);u2=K*(1-v*v)
  banks.append((u2,u2/K,Q(1),[(1,v),(0,Q(1)),(-1,v),(-1,-v),(0,Q(-1)),(1,-v)]))
  for W,A,B,P in banks:
   P=[tuple(map(Q,p))for p in P];n=len(P);forced=set();maxbet=0
   D=[[ds(p,q,W)for q in P]for p in P]
   assert len({D[i][(i+1)%n]for i in range(n)})==1
   for i,p in enumerate(P):
    assert A*p[0]**2+p[1]**2==B
    m=min(D[i][j]for j in range(n)if j!=i)
    assert D[i][(i+1)%n]==m and D[i][(i-1)%n]==m
    j=(i+1)%n
    for sign in [1,-1]:
     t=Q(1)
     for _ in range(200):
      z=(p[0]+sign*t*p[1],p[1]-sign*t*A*p[0])
      assert A*z[0]**2+z[1]**2>B
      L=[ds(a,z,W)for a in P]
      if L[i]*10**12<L[j] and L[j]<min(L[k]for k in range(n)if k not in [i,j]):
       forced.add(edge(i,j));maxbet=max(maxbet,t.denominator.bit_length());break
      t/=2
     if edge(i,j) in forced:break
    assert edge(i,j) in forced
   assert len(forced)==n
   out.append(dict(K=str(K),n=n,lambdaValue=1000000,forcedEdges=n,maxTangentQueryDenomBits=maxbet))
 return out
r=run();r["subcriticalEquilateral"]=subcritical()
print(json.dumps(r,sort_keys=True,indent=2))
