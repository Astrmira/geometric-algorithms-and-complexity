#!/usr/bin/env python3
"""Exact replay of single-discordant insertion saturation via four projective slice chains."""
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json
rng=Random(230127)
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def gp(P):return len(set(x for x,y in P))==len(P)and all(ori(*q)for q in combinations(P,3))
def slope(a,b):return(b[1]-a[1])/(b[0]-a[0])

def ranks(P):
 E=sorted((slope(P[i],P[j]),i,j)for i,j in combinations(range(len(P)),2));n=len(P)
 def run(E):
  R=[[-1]*n for _ in P]
  for i in range(n):R[i][i]=0
  for w,i,j in E:
   for h in range(i+1):
    if R[h][i]>=0:R[h][j]=max(R[h][j],R[h][i]+1)
  return R
 return run(E),run(reversed(E))
def table(P,t):
 U,C=ranks(P);n=len(P);u=[max(U[i][j]for i in range(j+1))for j in range(n)];v=[max(C[i][j]for j in range(i,n))for i in range(n)]
 H=[[U[i][j]+C[i][j]-1 for j in range(n)]for i in range(n)]
 K=[[max(H[i][j],max(C[i][k]+U[k][j]for k in range(i,j+1)))if i<j else 0 for j in range(n)]for i in range(n)]
 def dp(W):
  E=u[:]
  for j in range(n):E[j]=max([u[j]]+[E[i]-t[i]+W[i][j]for i in range(j)])
  D=max(0,max(E[i]+v[i]-t[i]for i in range(n)))
  return D,E,[D+t[i]-E[i]for i in range(n)]
 Dh,Eh,Fh=dp(H);D,E,F=dp(K)
 r=[min(E[j]-U[i][j]for j in range(i,n))for i in range(n)];s=[min(F[k]-C[k][i]for k in range(i+1))for i in range(n)]
 assert all(x+y>=D for x,y in zip(r,s))
 I=[(max(0,D-y),min(D,x),i)for i,(x,y)in enumerate(zip(r,s))]
 J=[]
 for a,b,i in sorted(I,key=lambda q:q[1]):
  if not J or J[-1][0]<a:J.append((b,i))
 return Dh,D,E,F,r,s,I,J

def Dscore(P,t):
 U,C=ranks(P);n=len(P)
 u=[max(U[i][j]for i in range(j+1))for j in range(n)];v=[max(C[i][j]for j in range(i,n))for i in range(n)]
 E=u[:]
 for j in range(n):
  E[j]=max([u[j]]+[E[i]-t[i]+U[i][j]+C[i][j]-1 for i in range(j)])
 return max([0]+[E[i]+v[i]-t[i]for i in range(n)])

def brute(P,t):
 U,C=ranks(P);n=len(P);best=0
 for k in range(1,n+1):
  for L in combinations(range(n),k):
   v=max(U[i][L[0]]for i in range(L[0]+1))+sum(U[i][j]+C[i][j]-1 for i,j in zip(L,L[1:]))+max(C[L[-1]][j]for j in range(L[-1],n))-sum(t[i]for i in L)
   best=max(best,v)
 return best
P=[(F(i),F(y))for i,y in enumerate([1569,1521,761,7435,6401,7270])]
t=[1,2,2,2,2,1]
assert gp(P);D=Dscore(P,t);assert D==brute(P,t)==1 and sum(F(1,1<<q)for q in t)==2
expected={(1,2):[2,2,2],(1,3):[2,2,2,2,2,3,2],(1,4):[2,2,2,3,3,2,2],(2,3):[2,2,2,3,3,3,3,3,2],(2,4):[2,2,2,3,2,2,2],(3,4):[2,2,2]}
out={}
for i,j in expected:
 Q=[(p,a)for k,(p,a)in enumerate(zip(P,t))if k not in [i,j]];X=[p for p,q in Q]
 a,b=P[i],P[j];cuts={F(0),F(1)}
 for q in X:
  if a[0]<q[0]<b[0]:cuts.add((q[0]-a[0])/(b[0]-a[0]))
 for u,v in combinations(X,2):
  x=ori(u,v,a);y=ori(u,v,b)
  assert not(x==0 and y==0)
  if x*y<0:cuts.add(x/(x-y))
 C=sorted(cuts)
 vals=[];params=[]
 for z in [F(0),F(1)]+[(x+y)/2 for x,y in zip(C,C[1:])]:
  p=tuple((1-z)*x+z*y for x,y in zip(a,b));R=sorted(Q+[(p,1)])
  if not gp([x for x,y in R]):continue
  PP=[x for x,y in R];tt=[y for x,y in R];d=Dscore(PP,tt);assert d==brute(PP,tt)and sum(F(1,1<<q)for q in tt)==2
  vals.append(d);params.append(str(z))
 assert vals==expected[i,j]
 out[str(i)+','+str(j)]={'critical_parameters':[str(z)for z in C],'sample_parameters':params,'D_values':vals}
print(json.dumps({'old_D':D,'mass':'2','pairs':out},sort_keys=True))
