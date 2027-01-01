from fractions import Fraction as F
from itertools import combinations
import json
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def mst(P):
 n=len(P);A=[{i}for i in range(n)];T=[]
 for i,j in sorted(combinations(range(n),2),key=lambda e:(d2(P[e[0]],P[e[1]]),e)):
  B,C=A[i],A[j]
  if B is C:continue
  T.append((i,j));D=B|C
  for k in D:A[k]=D
 return set(T)
def E(i,j):return tuple(sorted((i,j)))
def audit(m):
 tm=10*3**(m-1);eps=F(1,10**6*tm**4);alpha=F(1,10);gamma=F(1,4*tm)
 a,b,d,bp=(F(0),F(0)),(F(0),F(1)),(2*eps,F(3,2)*eps*eps),(eps*eps/4,F(5,4))
 P=[a,b,d,bp]
 for i in range(1,m+1):
  r=1+F(i*(i-1),m*(m-1))if m>=2 else F(1)
  P.append((-r*eps,(alpha*r+gamma*r*r)*eps*eps))
 for i in range(1,m+1):
  t=10*3**(i-1);r=1+F(i*(i-1),m*(m-1))if m>=2 else F(1)
  A=t*alpha-(1-2*t*gamma)*r
  P.append((A*eps,F(t)))
 n=len(P);M=set()
 for i in range(n):
  v=sorted((d2(P[i],P[j]),j)for j in range(n)if j!=i)
  assert v[0][0]<v[1][0];M.add(E(i,v[0][1]))
 low=[*range(m+3,3,-1),0,2];up=[1,3,*range(m+4,2*m+4)]
 M0={E(a,b)for V in(low,up)for a,b in zip(V,V[1:])}
 assert M==M0 and mst(P)==M|{(0,1)}
 LC=[0,2,*range(4,m+4)];UC=[1,3,*range(m+4,n)]
 assert min((d2(P[i],P[j]),i,j)for i in LC for j in UC)==(F(1),0,1)
 A= M|{(0,1),(1,2)}|{(2,j)for j in range(4,m+4)}
 C= M|{(0,1),(1,2)}|{(1,j)for j in range(4,m+4)}
 D=[[d2(a,b)for b in P]for a in P]
 assert all(any(E(s,u)in G and D[u][t]<D[s][t]for u in range(n)if s!=u)for G in(A,C)for s in range(n)for t in range(n)if s!=t)
 assert len(A)-n+1==m+1
 # Lower proof of exact optima is T11730. This script independently verifies the MST baseline and actual candidate rows.
 return dict(m=m,n=n,beta=m+1,epsilon=str(eps),nearest_edges=len(M),MST_unique_min_cross='ab',cross_pair_rank_tests=len(LC)*len(UC),actual_nav_rows=2*n*(n-1),limit_residual_U_minus_MST=1,limit_residual_C_minus_MST=m+1)
print(json.dumps([audit(m)for m in (1,2,3,4,8,16,32)],indent=2,sort_keys=True))