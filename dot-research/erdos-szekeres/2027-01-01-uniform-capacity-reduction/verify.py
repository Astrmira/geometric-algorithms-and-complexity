#!/usr/bin/env python3
"""Exact physical verification of heterogeneous-to-uniform path-dual reduction."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
from math import lcm
import json
rng=Random(831125)
def area(a,b,c):
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def slope(a,b):
 return Q(b[1]-a[1],b[0]-a[0])
def ranks(P):
 n=len(P);assert all(P[i][0]<P[i+1][0]for i in range(n-1))
 E=sorted((slope(P[i],P[j]),i,j)for i in range(n)for j in range(i+1,n))
 # Equal slopes may occur, but adjacent same slope would violate no-three-collinear.
 assert all(area(P[i],P[j],P[k])for i,j,k in combinations(range(n),3))
 def run(edges):
  R=[[-1]*n for _ in range(n)]
  for i in range(n):R[i][i]=0
  for w,i,j in edges:
   for a in range(i+1):
    if R[a][i]>=0:R[a][j]=max(R[a][j],R[a][i]+1)
  return R
 U=run(E);C=run(reversed(E))
 return U,C,[max(U[i][j]for i in range(j+1))for j in range(n)],[max(C[i][j]for j in range(i,n))for i in range(n)]
def H(R,i,j):
 return R[0][i][j]+R[1][i][j]
def L(R,J):
 return 0 if not J else R[2][J[0]]+R[3][J[-1]]+sum(H(R,i,j)-1 for i,j in zip(J,J[1:]))
def glue(A,B):
 X=max(x for x,y in A)+1-min(x for x,y in B)
 B=[(x+X,y)for x,y in B]
 internal=[slope(p,q)for V in [A,B]for p,q in combinations(V,2)]
 threshold=min(internal,default=Q(0))
 Y=1
 while max(slope(p,(x,y-Y))for p in A for x,y in B)>=threshold:Y*=2
 return A+[(x,y-Y)for x,y in B]
def tree(m):
 k=m.bit_length()-1;split=m-(1<<k)
 def rec(h,start):
  if h==k:
   if start<split:return glue([(0,0)],[(0,0)]),[h+1,h+1]
   return [(0,0)],[h]
  A,a=rec(h+1,start);B,b=rec(h+1,start+(1<<(k-h-1)))
  return glue(A,B),a+b
 P,l=rec(0,0);assert len(P)==m
 R=ranks(P);assert l==[u+v for u,v in zip(R[2],R[3])]
 cost=(k+2)*m-(1<<(k+1));assert sum(l)==cost
 return P,R,cost
def force(P,positive):
 if len(P)<2:return P
 S=[slope(p,q)for p,q in combinations(P,2)]
 k=(1-int(min(S))) if positive else (-1-int(max(S)))
 while (min(S)+k<=0 if positive else max(S)+k>=0):k+=1 if positive else -1
 return [(x,y+k*x)for x,y in P]
def centers(n):
 # Small actual general-position integer stocks, with occasional extreme orientations.
 while True:
  P=[(i,rng.randrange(-100,101))for i in range(n)]
  if all(area(a,b,c)for a,b,c in combinations(P,3)):return P
def material(P,m):
 act=[i for i in range(len(P))if m[i]];Rfull=ranks(P)
 if not act:return 0
 P=[P[i]for i in act];m=[m[i]for i in act];R=ranks(P)
 P=force(P,False)
 C=[];local=[];depth=0;cost=0
 for k in m:
  V,Ri,c=tree(k);C.append(force(V,True));local.append(Ri)
  depth+=k;cost+=c
 labels=[(i,j)for i,k in enumerate(m)for j in range(k)]
 M=1
 while True:
  V=[(P[i][0]*M+C[i][j][0],P[i][1]*M+C[i][j][1])for i,j in labels]
  # Positive integer common scaling corresponds to epsilon=1/M.
  if all(V[i][0]<V[i+1][0]for i in range(len(V)-1))and all(slope(V[a],V[b])<0 for a,b in combinations(range(len(V)),2)if labels[a][0]!=labels[b][0])and all(area(V[a],V[b],V[c])*area(P[labels[a][0]],P[labels[b][0]],P[labels[c][0]])>0 for a,b,c in combinations(range(len(V)),3)if len({labels[a][0],labels[b][0],labels[c][0]})==3):break
  M*=2;assert M<2**200
 RV=ranks(V);pairChecks=0
 for a,(i,j) in enumerate(labels):
  assert RV[2][a]==R[2][i]+local[i][2][j] and RV[3][a]==R[3][i]+local[i][3][j]
  for b in range(a+1,len(V)):
   k,l=labels[b]
   if i==k:
    assert RV[0][a][b]==local[i][0][j][l]and RV[1][a][b]==local[i][1][j][l]
   else:
    assert RV[0][a][b]==R[0][i][k]+local[k][2][l]
    assert RV[1][a][b]==R[1][i][k]+local[i][3][j]
   pairChecks+=1
 def project(J):
  D={}
  for a in J:
   i,j=labels[a];D.setdefault(i,[]).append(j)
  orig=list(D)
  lhs=L(RV,J)
  rhs=L(R,orig)+sum(L(local[i],D[i])for i in D)
  assert lhs==rhs
  originalL=L(Rfull,[act[i]for i in orig]);assert originalL>=L(R,orig)
  return lhs,originalL,orig,sum(L(local[i],D[i])for i in D)
 if len(V)<=14:
  count=0
  for n in range(len(V)+1):
   for J in combinations(range(len(V)),n):project(J);count+=1
 else:
  count=400
  for _ in range(count):project([i for i in range(len(V))if rng.random()<rng.randrange(11)/10])
 return dict(N=len(V),centers=len(P),originalCenters=len(Rfull[2]),cloneCosts=cost,scale=str(M),pairChecks=pairChecks,sequenceChecks=count,project=project,rank=RV,act=act,m=m)
def flow(R,q):
 # Independent integer min-cost flow with unit vertex capacities.
 n=len(R[2]);s=2*n;t=s+1;G=[[]for _ in range(t+1)]
 def add(i,j,w,c,tag):
  E=[j,w,c,len(G[j]),tag];G[i].append(E);G[j].append([i,-w,0,len(G[i])-1,None])
 add(s,t,0,q,"direct")
 for i in range(n):
  add(s,i,R[2][i],q,"start");add(i,n+i,0,1,"gate");add(n+i,t,R[3][i],q,"end")
  for j in range(i+1,n):add(n+i,j,H(R,i,j)-1,q,"hop")
 total=0
 for _ in range(q):
  D=[None]*len(G);D[s]=0;prev=[None]*len(G)
  for __ in range(len(G)-1):
   changed=False
   for i in range(len(G)):
    if D[i] is None:continue
    for j,e in enumerate(G[i]):
     v,w,c,b,tag=e
     if c and (D[v] is None or D[v]<D[i]+w):
      D[v]=D[i]+w;prev[v]=(i,j);changed=True
   if not changed:break
  j=t;seen=set()
  while j!=s:
   assert j not in seen;seen.add(j);i,k=prev[j];e=G[i][k];e[2]-=1;G[j][e[3]][2]+=1;j=i
  total+=D[t]
 paths=[]
 for _ in range(q):
  i=s;J=[]
  while i!=t:
   for e in G[i]:
    j,w,c,k,tag=e
    if tag and G[j][k][2]>0:
     G[j][k][2]-=1;i=j
     if j<n:J.append(j)
     break
   else:raise AssertionError("flow decomposition")
  paths.append(J)
 assert len({i for J in paths for i in J})==sum(map(len,paths))
 assert total==sum(L(R,J)for J in paths)
 return paths,total
def hnum(m,s):
 if not m:return 0
 k=m.bit_length()-1
 return (s-k-1)*m+(1<<(k+1))
def bank(n,s,m):
 P=centers(n);q=1<<s;assert all(0<=a<=q//2 for a in m)
 B=material(P,m)
 if not B:return dict(n=n,q=q,zero=True,target=-q)
 R=B.pop("rank");project=B.pop("project");act=B.pop("act");positive=B.pop("m")
 uniform=0;projected=0
 # Actual q optimal disjoint paths on this physical expanded stock.
 paths,uniform=flow(R,q)
 assert uniform>=(s+1)*B["N"]-q
 counts=[0]*len(positive);local=0
 for J in paths:
  lv,lp,O,lc=project(J);projected+=lp;local+=lc
  for i in O:counts[i]+=1
 assert all(c<=v for c,v in zip(counts,positive))
 assert local<=B["cloneCosts"] and projected>=uniform-local
 tgt=sum(hnum(v,s)for v in m)-q
 assert (s+1)*B["N"]-B["cloneCosts"]==sum(hnum(v,s)for v in m)
 assert projected>=tgt
 B.update(q=q,m=m,uniform=uniform,projected=projected,target=tgt,localTotal=local,usedCaps=counts)
 return B
banks=[]
for s in[1,2,3,4,5]:
 for n in[1,3,5,8]:
  for kind in range(2):
   q=1<<s
   # Keep all control banks of manageable physical size while including nonpowers of two.
   m=[0 if (kind and i==0)else rng.randint(1,min(q//2,9))for i in range(n)]
   banks.append(bank(n,s,m))
print(json.dumps(dict(banks=banks),indent=2,sort_keys=True))
