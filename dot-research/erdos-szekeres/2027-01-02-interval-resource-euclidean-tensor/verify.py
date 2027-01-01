#!/usr/bin/env python3
from fractions import Fraction as F
from math import isqrt
from itertools import combinations
from random import Random
from collections import Counter
import json
rng=Random(927160);Q=10**12
def atom_bank(I):
 T=max((b-a for a,b in I),default=0);B=1<<T;atoms=[]
 for i,(a,b)in enumerate(I):
  t=b-a
  for mask in range(1,1<<t):atoms.append((i,tuple(r for r in range(a,b)if mask>>(r-a)&1),1<<(T-t)))
 return B,atoms
def flow(L,B,atoms):
 n=len(atoms);S=n+L;Z=S+1;G=[[]for _ in range(Z+1)];inf=L*B+1
 def edge(i,j,c):G[i].append([j,c,len(G[j])]);G[j].append([i,0,len(G[i])-1])
 for i,(_,A,w)in enumerate(atoms):
  edge(S,i,w)
  for r in A:edge(i,n+r,inf)
 for r in range(L):edge(n+r,Z,B)
 v=0
 while True:
  p=[None]*len(G);p[S]=(-1,-1);todo=[S]
  for i in todo:
   for k,(j,c,l)in enumerate(G[i]):
    if c and p[j] is None:p[j]=(i,k);todo.append(j)
   if p[Z]is not None:break
  if p[Z]is None:break
  d=inf;j=Z
  while j!=S:
   i,k=p[j];d=min(d,G[i][k][1]);j=i
  j=Z
  while j!=S:
   i,k=p[j];e=G[i][k];e[1]-=d;G[j][e[2]][1]+=d;j=i
  v+=d
 out=[]
 for i,(_,A,w)in enumerate(atoms):
  ass=[(j-n,G[j][k][1])for j,c,k in G[i]if n<=j<n+L and G[j][k][1]]
  if v==L*B:assert sum(w0 for _,w0 in ass)==w
  out.append(ass)
 return v,out
def sq(P):return sum(x*x for x in P)
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def root(n):
 k=isqrt(n*Q*Q)
 return (F(k,Q),F(k,Q)if k*k==n*Q*Q else F(k+1,Q))
def plus(a,b):return a[0]+b[0],a[1]+b[1]
def minus(a,b):return a[0]-b[1],a[1]-b[0]
def times(a,k):return a[0]*k,a[1]*k
def turn(a,b,c):return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P):
 P=sorted(set(P))
 if len(P)<2:return P
 def scan(P):
  H=[]
  for x in P:
   while len(H)>=2 and turn(H[-2],H[-1],x)<=0:H.pop()
   H.append(x)
  return H
 return scan(P)[:-1]+scan(P[::-1])[:-1]
def width(P):
 H=hull(P)
 if len(H)<2:return F(0),F(0)
 W=(F(0),F(0))
 for a,b in zip(H,H[1:]+H[:1]):W=plus(W,root(d2(a,b)))
 return times(W,F(1,2))
def segdist2(v,u):
 n=sq(u)
 if not n:return F(sq(v))
 dot=sum(a*b for a,b in zip(v,u))
 if dot<=0:return F(sq(v))
 if dot>=n:return F(d2(v,u))
 return F(sq(v))-F(dot*dot,n)
def touch(atoms,R):return sum(w for i,A,w in atoms if any(r in R for r in A))
def check(I,L,stats):
 B,atoms=atom_bank(I);assert sum(w for i,A,w in atoms)==B*L
 v,ass=flow(L,B,atoms);bad=[]
 for mask in range(1<<L):
  R={r for r in range(L)if mask>>r&1}
  inside=sum(w for i,A,w in atoms if set(A)<=R)
  assert inside+B*0==B*L-touch(atoms,set(range(L))-R)
  if inside>B*len(R):bad.append(mask)
  stats['binary_cuts']+=1
 assert (v==B*L)==(not bad)
 if bad:stats['invalid_banks']+=1;return
 loads=[0]*L
 for A in ass:
  for r,w in A:loads[r]+=w
 assert loads==[B]*L
 stats['valid_banks']+=1;stats['atom_types']+=len(atoms);stats['unit_atoms']+=B*L
 for z in range(30):
  rho=[rng.randrange(6)for r in range(L)]
  price=sum(F(w,B)*max(rho[r]for r in A)for i,A,w in atoms)
  g=price-sum(rho);layer=F(0)
  H=sorted(set([0]+rho))
  for a,b in zip(H,H[1:]):
   R={r for r in range(L)if rho[r]>a}
   layer+=(b-a)*(F(touch(atoms,R),B)-len(R))
  assert g==layer>=0
  stats['rational_layer_cake']+=1;stats['zero_gap_collinear']+=int(g==0)
 for z in range(45):
  X=[(rng.randrange(-10,11),rng.randrange(-10,11))for r in range(L)]
  if not any(sq(x)for x in X):continue
  R0=max(sq(x)for x in X);Rlo,Rhi=root(R0);P=(F(0),F(0));M=(F(0),F(0));N=(F(0),F(0))
  for x in X:N=plus(N,root(sq(x)))
  dist=F(0)
  for (i,A,w),assigned in zip(atoms,ass):
   P=plus(P,times(width([(0,0)]+[X[r]for r in A]),F(w,B)))
   M=plus(M,times(root(max(sq(X[r])for r in A)),F(w,B)))
   for r,ww in assigned:
    dist+=F(ww,B)*max(segdist2(X[s],X[r])for s in A)/(4*Rhi)
  gap=minus(P,N);angular=minus(P,M);radial=minus(M,N);both=plus(angular,radial)
  assert gap[0]<=both[1]and both[0]<=gap[1]
  # Nonnegative gaps can be zero; exact integer collinear tests above handle zero fully.
  assert gap[1]>=dist
  stats['distance_interval_certified']+=int(gap[0]>=dist)
  stats['distance_interval_overlap']+=int(gap[0]<dist)
  stats['positive_distance_certified']+=int(dist>0 and gap[0]>=dist)
  ag=F(0);aglo=F(0)
  for a,b in I:
   best=F(0);bestlo=F(0)
   for r,s in combinations(range(a,b),2):
    d1,d2_=sq(X[r]),sq(X[s])
    if not d1 or not d2_:continue
    dot=sum(x*y for x,y in zip(X[r],X[s]))
    lo,hi=root(d1*d2_)
    coslo=F(dot,1)/(hi if dot>=0 else lo)
    coshi=F(dot,1)/(lo if dot>=0 else hi)
    best=max(best,F(min(d1,d2_),2)*(1-coslo))
    bestlo=max(bestlo,F(min(d1,d2_),2)*(1-coshi))
   ag+=best/(16*Rlo);aglo+=bestlo/(16*Rhi)
  stats['angle_interval_certified']+=int(gap[0]>=ag)
  stats['angle_interval_overlap']+=int(gap[0]<ag)
  stats['positive_angle_certified']+=int(aglo>0 and gap[0]>=ag)
  assert gap[1]>=aglo
  stats['planar_prices']+=1;stats['positive_distance_bound']+=int(dist>0)
  stats['positive_angle_bound']+=int(ag>0)
stats=Counter();I=[(0,2),(0,2),(1,3),(2,4),(2,4),(3,5),(4,6),(4,6)]
check(I,6,stats)
check(I[:-1]+[(0,2)],6,stats)
for L in range(1,8):check([(r,r+1)for r in range(L)for _ in range(2)],L,stats)
for z in range(4):
 I0=[(a+z,b+z)for a,b in I]+[(r,r+1)for r in range(z)for _ in range(2)]
 check(I0,6+z,stats)
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
