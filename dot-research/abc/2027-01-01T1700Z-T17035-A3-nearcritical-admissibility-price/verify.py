#!/usr/bin/env python3
"""Exact near-critical ellipse inadmissible witness/price replacement controls."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
from functools import cmp_to_key
from math import isqrt
import json
R=Random(7717)
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def rot(a,b):return a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1]
def order(P):
 def half(p):return 0 if p[1]>0 or (not p[1] and p[0]>=0)else 1
 def cmp(a,b):
  if half(a)!=half(b):return half(a)-half(b)
  d=a[0]*b[1]-a[1]*b[0]
  return (d<0)-(d>0)
 return sorted(set(P),key=cmp_to_key(cmp))
def ds(a,b,K):return K*(a[0]-b[0])**2+(a[1]-b[1])**2
def check(P,delta):
 n=len(P);K=2+delta;D=[[ds(a,b,K)for b in P]for a in P]
 E=list(combinations(range(n),2));bad={}
 def edge(i,j):return min(i,j),max(i,j)
 for a,b in E:
  A=list(range(a+1,b));B=list(range(b+1,n))+list(range(a))
  Qw=[(v,t)for S,T in [(A,B),(B,A)]for v in S for t in T if D[v][t]<=min(D[a][t],D[b][t])]
  if not Qw:continue
  bad[(a,b)]=Qw
  for v,t in Qw:
   sg=1 if P[t][1]<0 else -1
   assert sg*P[t][1]<0 and P[t][0]**2<=delta**3
   for i in [a,b,v]:
    assert 0<sg*P[i][1] and 1-sg*P[i][1]<8*delta
   assert D[a][v]<D[a][b] and D[b][v]<D[a][b]
   for z in range(n):
    if D[b][z]<D[a][z]:assert D[v][z]<D[a][z]
    if D[a][z]<D[b][z]:assert D[v][z]<D[b][z]
 def split(a,b):
  e=edge(a,b)
  if e not in bad:return [a,b]
  v,t=bad[e][0];sg=1 if P[t][1]<0 else -1
  assert min(P[a][0],P[b][0])<P[v][0]<max(P[a][0],P[b][0])
  A=split(a,v);B=split(v,b)
  return A+B[1:]
 tot=0;mx=0;witness=0
 for a,b in bad:
  path=split(a,b);tot+=len(path)-1;mx=max(mx,len(path)-1)
  assert all(edge(i,j)not in bad for i,j in zip(path,path[1:]))
  # Exact cost proof for generated path: monotone horizontal coordinate
  # and every local graph slope² ≤11δ in actual scaled coordinates.
  X=[P[i][0]for i in path]
  assert X==sorted(X)or X==sorted(X,reverse=True)
  for i,j in zip(path,path[1:]):
   dx=P[i][0]-P[j][0];dy=P[i][1]-P[j][1]
   assert dx and dy*dy<=11*delta*K*dx*dx
  # Ordinary actual row inheritance at both initial endpoints from the terminal spokes.
  for z in range(n):
   if D[b][z]<D[a][z]:assert D[path[1]][z]<D[a][z]
   if D[a][z]<D[b][z]:assert D[path[-2]][z]<D[b][z]
  witness+=len(bad[(a,b)])
 return dict(sites=n,badChords=len(bad),witnesses=witness,splitSegments=tot,maxSegments=mx)
def macro_stock(delta):
 K=2+delta;a=(3-K)/(K-1);b=1/(K-1);lo,hi=Q(0),Q(1)
 while True:
  t=(lo+hi)/2;q,c=cs(t)
  if a<c<b:break
  if c<(a+b)/2:lo=t
  else:hi=t
 k=1
 while Q(1,2**k)>delta*delta/100:k+=1
 e=Q(1,2**k);R0=cs(e);R2=rot(R0,R0);r=(q,c);l=(-q,c)
 return order([rot(r,R0),rot(r,R2),rot((Q(0),Q(1)),(R0[0],-R0[1])),(Q(0),Q(1)),l,rot(l,R0),(Q(0),Q(-1))])
def run():
 records=[]
 for delta in map(Q,["1/64","1/100","1/1000","1/10000","1/1000000"]):
  k=isqrt(delta.denominator//delta.numerator)+1
  bank=[macro_stock(delta)]
  for j in range(40):
   sg=1 if j%2 else -1
   top=(Q(0),Q(sg));bot=(Q(0),Q(-sg))
   P=[rot(top,cs(Q(R.randrange(-12,13),16*k)))for _ in range(8)]
   P +=[rot(bot,cs(Q(R.randrange(-7,8),16*k**3)))for _ in range(5)]
   P +=[cs(Q(R.randrange(-10,11),R.randrange(1,11)))for _ in range(4)]
   bank.append(order(P))
  rec=[check(P,delta)for P in bank]
  assert rec[0]["badChords"]>0
  records.append(dict(delta=str(delta),banks=len(bank),sites=sum(x["sites"]for x in rec),badChords=sum(x["badChords"]for x in rec),witnesses=sum(x["witnesses"]for x in rec),splitSegments=sum(x["splitSegments"]for x in rec),maxSegments=max(x["maxSegments"]for x in rec)))
 return records
print(json.dumps(dict(records=run()),sort_keys=True,indent=2))
