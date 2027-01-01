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
 U,C=ranks(P);n=len(P);best=(0,[])
 for k in range(1,n+1):
  for J in combinations(range(n),k):
   L=max(U[i][J[0]]for i in range(J[0]+1))+sum(U[i][j]+C[i][j]-1 for i,j in zip(J,J[1:]))+max(C[J[-1]][j]for j in range(J[-1],n))
   z=L-sum(t[i]for i in J)
   if z>best[0]:best=(z,list(J))
 return best
P=[(F(i),F(y))for i,y in enumerate([9153,8738,269,9175,8268,9822])]
assert gp(P)
t=[0,1,2,1,2,1];D=Dscore(P,t);b=brute(P,t);assert D==b[0]==2 and sum(F(1,1<<q)for q in t)==3
out={'old_D':D,'old_optimal_path':b[1],'mass':'3','prunes':[]}
for i,j in [(2,4),(4,2)]:
 Q=[p for k,p in enumerate(P)if k!=j];v=[a-int(k==i)for k,a in enumerate(t)if k!=j]
 d=Dscore(Q,v);bb=brute(Q,v);assert d==bb[0]==3 and sum(F(1,1<<q)for q in v)==3
 out['prunes'].append({'survivor':i,'deleted':j,'D':d,'optimal_path_original_x':[int(Q[k][0])for k in bb[1]]})
print(json.dumps(out,sort_keys=True))
