#!/usr/bin/env python3
"""Finite exact abstract critical-Hall and near-star price controls."""
from fractions import Fraction as F
from math import isqrt
from random import Random
from collections import Counter
import json
rng=Random(274021)
EX=[
 [[0,1],[1,2],[0,2]],
 [[2,3],[0,2],[1,3],[0,3]],
 [[2,4],[1,3],[2,4],[0,2],[0,4]],
 [[3,5],[2,4],[3,5],[0,3],[1,4],[0,5]],
 [[2,4],[1,4],[0,4],[0,5],[1,6],[0,1],[0,6]],
 [[2,3],[6,7],[5,6],[3,4],[1,3],[1,5],[0,4],[4,7],[0,1],[0,7]],
 [[1,4],[0,3],[2,4],[4,6],[4,7],[2,6],[0,5],[3,8],[0,8]],
 [[1,3],[7,9],[8,9],[1,5],[4,8],[0,3],[0,2],[6,9],[4,7],[2,4],[0,9]]]
def flow(L,B,atoms,r0):
 n=len(atoms);S=n+L;Z=S+1;G=[[]for _ in range(Z+1)];inf=L*B+1
 def edge(i,j,c):G[i].append([j,c,len(G[j])]);G[j].append([i,0,len(G[i])-1])
 for i,(A,w)in enumerate(atoms):
  edge(S,i,w)
  for r in A:edge(i,n+r,inf)
 for r in range(L):edge(n+r,Z,B-(r==r0))
 f=0
 while 1:
  par=[None]*len(G);par[S]=(-1,-1);todo=[S]
  for i in todo:
   for k,(j,c,h)in enumerate(G[i]):
    if c and par[j] is None:par[j]=(i,k);todo.append(j)
   if par[Z]is not None:break
  if par[Z]is None:break
  x=Z;d=inf
  while x!=S:
   i,k=par[x];d=min(d,G[i][k][1]);x=i
  x=Z
  while x!=S:
   i,k=par[x];e=G[i][k];e[1]-=d;G[x][e[2]][1]+=d;x=i
  f+=d
 assert f==L*B-1
 load=[0]*L
 for i,(A,w)in enumerate(atoms):
  ass=[(j-n,G[j][k][1])for j,c,k in G[i]if n<=j<n+L and G[j][k][1]]
  assert sum(ww for r,ww in ass)==w
  for r,ww in ass:assert r in A;load[r]+=ww
 assert load==[B-(r==r0)for r in range(L)]
 return f
def touch(atoms,R):return sum(w for A,w in atoms if any(r in R for r in A))
def sqrtint(x):
 M=10**10;k=isqrt(x*M*M);return F(k,M),F(k,M)if k*k==x*M*M else F(k+1,M)
def add(a,b):return a[0]+b[0],a[1]+b[1]
def mul(a,k):return a[0]*k,a[1]*k
def cross(a,b,c):return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def width(P):
 P=sorted(set(P))
 if len(P)<2:return F(0),F(0)
 def hull(P):
  H=[]
  for v in P:
   while len(H)>=2 and cross(H[-2],H[-1],v)<=0:H.pop()
   H.append(v)
  return H
 H=hull(P)[:-1]+hull(P[::-1])[:-1];W=(F(0),F(0))
 for p,q in zip(H,H[1:]+H[:1]):W=add(W,sqrtint(sum((a-b)**2 for a,b in zip(p,q))))
 return mul(W,F(1,2))
stats=Counter();out=[]
for T,I in enumerate(EX,2):
 L=T;B=1<<T;atoms=[]
 for a,b in I:
  ell=b-a
  assert 0<=a<b<=L
  for m in range(1,1<<ell):atoms.append((tuple(a+r for r in range(ell)if m>>r&1),1<<(T-ell)))
 assert sum(w for A,w in atoms)==L*B-1
 for m in range(1<<L):
  R={r for r in range(L)if m>>r&1};z=touch(atoms,R)
  assert z==L*B-1 if len(R)==L else z>=B*len(R)
  G=sum(w for A,w in atoms if set(A)<=R)
  if R:assert G<=B*len(R)-1
  stats['binary_cuts']+=1
 for r0 in range(L):stats['assigned_micro_units']+=flow(L,B,atoms,r0);stats['alternative_deficit_locations']+=1
 for k in range(20):
  rho=[rng.randrange(8)for _ in range(L)]
  lhs=sum(F(w,B)*max(rho[r]for r in A)for A,w in atoms);g=lhs-sum(rho)
  values=sorted(set(rho));d=F(-min(rho),B)
  for a,b in zip(values,values[1:]):
   R={r for r in range(L)if rho[r]>a};assert R and len(R)<L
   d+=(b-a)*(F(touch(atoms,R),B)-len(R))
  assert d==g and g>=-F(min(rho),B)
  stats['exact_near_star_collinear']+=1
 for k in range(20):
  X=[(rng.randrange(-8,9),rng.randrange(-8,9))for _ in range(L)]
  N=(F(0),F(0));W=(F(0),F(0));norm=[sqrtint(x*x+y*y)for x,y in X]
  for a,b in norm:N=add(N,(a,b))
  for A,w in atoms:W=add(W,mul(width([(0,0)]+[X[r]for r in A]),F(w,B)))
  lo,hi=min(a for a,b in norm),min(b for a,b in norm)
  # W >= N - min norm / B. Check outward intervals, record strict certificates.
  lower=W[0]-N[1]+lo/B;upper=W[1]-N[0]+hi/B
  assert upper>=0
  stats['planar_interval_certified']+=int(lower>=0);stats['planar_interval_overlap']+=int(lower<0)
 out.append({'T':T,'L':L,'intervals':I,'types':len(atoms),'total_units':L*B-1})
print(json.dumps({'abstract_examples':out,'controls':dict(sorted(stats.items()))},sort_keys=True,separators=(',',':')))
