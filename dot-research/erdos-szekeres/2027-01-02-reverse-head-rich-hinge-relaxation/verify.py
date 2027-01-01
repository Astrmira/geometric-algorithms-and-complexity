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

from itertools import product
stats=Counter()
def check(P,t,brute=False):
 Dh,D,E,F_,r,s,I,L=table(P,t);U,C=ranks(P);n=len(P)
 u=[max(U[i][j]for i in range(j+1))for j in range(n)];v=[max(C[i][j]for j in range(i,n))for i in range(n)]
 W=[[U[i][j]+C[i][j]-1 for j in range(n)]for i in range(n)]
 J=[[max(C[i][k]+U[k][j]for k in range(i,j+1))if i<j else 0 for j in range(n)]for i in range(n)]
 K=[[max(W[i][j],J[i][j])if i<j else 0 for j in range(n)]for i in range(n)]
 assert all(e>=a and f>=b and e+f==D+t0 for e,f,a,b,t0 in zip(E,F_,u,v,t))
 assert all(F_[i]+E[j]>=D+K[i][j]for i,j in combinations(range(n),2))
 assert all(a+b>=D for a,b in zip(r,s))
 assert sum(F(1,1<<q)for q in t)<=D+1
 stats['tables']+=1;stats['relaxed_gap']+=int(D>Dh);stats['max_gap']=max(stats['max_gap'],D-Dh);stats['stabbing_failures']+=int(len(L)>Dh+1)
 def path(W):
  E=u[:];P=[[i]for i in range(n)]
  for j in range(n):
   for i in range(j):
    z=E[i]+W[i][j]-t[i]
    if z>E[j]:E[j]=z;P[j]=P[i]+[j]
  f,j=max((E[j]+v[j]-t[j],j)for j in range(n))
  return (f,P[j])if f>=0 else(0,[])
 z,P0=path(K);assert z==D
 if P0:
  Q=[P0[0]];loss=0
  for i,j in zip(P0,P0[1:]):
   if J[i][j]>W[i][j]:
    piv=[k for k in range(i+1,j)if C[i][k]+U[k][j]==J[i][j]]
    assert piv
    k=min(piv,key=lambda k:t[k]);Q.append(k);loss+=t[k];stats['real_pivots']+=1
   Q.append(j)
  assert len(Q)==len(set(Q))and Q==sorted(Q)
  val=u[Q[0]]+sum(W[i][j]for i,j in zip(Q,Q[1:]))+v[Q[-1]]-sum(t[i]for i in Q)
  assert Dh>=val>=D-loss
  stats['pivot_path_checks']+=1
 if brute and D>0:
  # Literal finite budget feasibility at D-1, independently checking stretch + leftover.
  d=D-1
  for aa in product(*[range(u[i],d+t[i]-v[i]+1)for i in range(n)]):
   bb=[d+t[i]-aa[i]for i in range(n)]
   if any(bb[i]+aa[j]<d+W[i][j]for i,j in combinations(range(n),2)):continue
   rr=[min(aa[j]-U[i][j]for j in range(i,n))for i in range(n)]
   ss=[min(bb[k]-C[k][i]for k in range(i+1))for i in range(n)]
   assert any(x+y<d for x,y in zip(rr,ss))
   stats['literal_failed_head_rich']+=1
  stats['minimal_budget_checks']+=1
 return Dh,D,E,F_,r,s,I,L
for n in range(3,11):
 for z in range(200):
  P=[(F(i),F(rng.randrange(1,10000)))for i in range(n)]
  if not gp(P):continue
  t=[rng.randrange(0,4)for i in P]
  check(P,t,brute=n<=5)
P=[(F(i),F(y))for i,y in enumerate([9221,5812,460,6887])]
assert gp(P);t=[0,1,1,0]
Dh,D,E,F_,r,s,I,L=check(P,t,True)
assert (Dh,D,E,F_,r,s)==(2,3,[0,1,2,3],[3,3,2,0],[0,1,2,3],[3,2,1,0])
assert len(L)==4 and sum(F(1,1<<q)for q in t)==Dh+1
X=E[:];Y=F_[:];Q=['']*4
for m,i,j in sorted((slope(P[i],P[j]),i,j)for i,j in combinations(range(4),2))[::-1]:
 x=min(X[i],X[j]-1);y=min(Y[j],Y[i]-1)
 Q[i]+='1'*(X[i]-x);Q[j]+='0'*(Y[j]-y);X[i]=x;Y[j]=y
Q=[('1'*r[i]+'0'*s[i])+Q[i][::-1]for i in range(4)]
assert Q==['000','1000','1100','111']
stats['explicit_stabbing_eq']=1
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
