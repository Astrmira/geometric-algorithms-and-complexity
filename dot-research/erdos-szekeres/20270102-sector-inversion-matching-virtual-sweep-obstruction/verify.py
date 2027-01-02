#!/usr/bin/env python3
from itertools import combinations,product
from functools import lru_cache
from fractions import Fraction
from math import comb
import json
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def rank(P,kind=0):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 O={(i,j,k):orient(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)}
 assert all(O.values())
 def edge(i,j):return kind==0 or ((P[j][1]>P[i][1]) if kind==1 else (P[j][1]<P[i][1]))
 for s in range(n):
  a=[[0]*n for _ in P];b=[[0]*n for _ in P]
  for j in range(s+1,n):
   if edge(s,j):a[s][j]=b[s][j]=U[s][j]=V[s][j]=1
  for i in range(s+1,n):
   for j in range(i+1,n):
    if not edge(i,j):continue
    a[i][j]=max([0]+[a[k][i]+1 for k in range(s,i) if a[k][i] and O[k,i,j]>0])
    b[i][j]=max([0]+[b[k][i]+1 for k in range(s,i) if b[k][i] and O[k,i,j]<0])
    U[s][j]=max(U[s][j],a[i][j]);V[s][j]=max(V[s][j],b[i][j])
 return U,V
def maxr(M):return max(map(max,M),default=0)
def maxh(U,V):return max([1]+[U[i][j]+V[i][j] for i,j in combinations(range(len(U)),2)])

import random
def long(P):
 n=len(P);u=[[0]*n for _ in P];v=[[0]*n for _ in P]
 for j in range(n):
  for i in range(j):
   u[i][j]=max([1]+[u[k][i]+1 for k in range(i) if orient(P[k],P[i],P[j])>0])
   v[i][j]=max([1]+[v[k][i]+1 for k in range(i) if orient(P[k],P[i],P[j])<0])
 return maxr(u),maxr(v)
def info(P,a,b):
 C=[(i,j) for i,j in combinations(range(len(P)),2) if P[i][1]>P[j][1]]
 assert all(j==i+1 for i,j in C) and len(set(t for e in C for t in e))==2*len(C)
 U,V=rank(P,1)
 unitsF={i for i,(p,q) in enumerate(C) if max(U[j][q] for j in range(len(P)))+1>a}
 unitsR={i for i,(p,q) in enumerate(C) if max(V[j][p] for j in range(len(P)))+1>b}
 arcs=set()
 for i,(p,q) in enumerate(C):
  assert max(U[q])+1<=a and max(V[p])+1<=b
  for j,(r,s) in enumerate(C):
   if i<j:
    if U[q][s]+2>a:arcs.add((i,j))
    if V[p][r]+2>b:arcs.add((j,i))
 return C,unitsF,unitsR,arcs
def reachable(F,R,A,delete=()):
 S=set(F)-set(delete)
 while True:
  T=S|{j for i,j in A if i in S and j not in delete}
  if T==S:break
  S=T
 return S,bool(S&(R-set(delete)))
def run(P,a,b,repair=True):
 C,F,R,A=info(P,a,b);m=len(C)
 n=0;good=0
 for z in product([0,1],repeat=m):
  Q=P[:]
  for t,(i,j) in zip(z,C):
   if not t:Q[i],Q[j]=Q[j],Q[i]
  u,v=long(Q);g=u<=a and v<=b
  h=all(z[i] for i in F) and all(not z[i] for i in R) and all(not z[i] or z[j] for i,j in A)
  assert g==h
  n+=1;good+=g
 S,conflict=reachable(F,R,A)
 assert conflict==(good==0)
 k=0
 if conflict and repair:
  for k in range(1,m+1):
   J=next((I for I in combinations(range(m),k) if not reachable(F,R,A,I)[1]),None)
   if J is not None:break
  rem={C[i][1] for i in J};T=[p for i,p in enumerate(P) if i not in rem]
  assert run(T,a,b,False)[1]>0
  assert len(T)<=comb(a+b,a)
 return n,good,k,len(A),len(F),len(R)
P=[(0,0),(1,1),(2,5),(3,8),(4,6)]
U,V=rank(P);Y,_=rank(sorted((-y,x) for x,y in P));W,_=rank(P,-1)
assert (maxr(U),maxr(V),maxr(Y),maxr(W),maxh(U,V))==(2,3,2,1,4)
assert long(P)==(2,3) and long(P[:3]+[P[4],P[3]])==(3,2)
assert run(P,2,2)==(2,0,1,0,1,1)
assert orient(P[1],P[2],P[3])<0 and orient(P[2],P[3],P[4])<0
assert orient(P[0],P[1],P[4])>0 and orient(P[1],P[4],P[3])>0
r=random.Random(870123)
stats={'stocks':0,'orders':0,'conflicts':0,'arcs':0,'units':0,'cut_total':0,'max_cut':0,'physical_capped_sector':0}
for t in range(2500):
 n=r.randrange(3,14);X=sorted(r.sample(range(100000),n));Y=sorted(r.sample(range(100000),n))
 i=0
 while i<n-1:
  if r.randrange(2):Y[i],Y[i+1]=Y[i+1],Y[i];i+=2
  else:i+=1
 P=list(zip(X,Y))
 if any(not orient(*T) for T in combinations(P,3)):continue
 a,c=long(P);_,b=long(sorted(P,key=lambda x:x[1]))
 # Sometimes loosen budgets to exercise all clauses and units.
 a+=r.randrange(2);b+=r.randrange(2)
 n,g,k,e,f,h=run(P,a,b)
 stats['stocks']+=1;stats['orders']+=n;stats['conflicts']+=not g;stats['arcs']+=e;stats['units']+=f+h;stats['cut_total']+=k;stats['max_cut']=max(stats['max_cut'],k)
 U,V=rank(P)
 stats['physical_capped_sector']+=int(maxr(V)<=b+1 and maxh(U,V)<=a+b)
print(json.dumps({'counter':{'points':[[0,0],[1,1],[2,5],[3,8],[4,6]],'x':[2,3],'swapped':[3,2],'chi':4,'forced_both':True},'controls':stats},sort_keys=True,separators=(',',':')))
