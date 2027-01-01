from fractions import Fraction as F
from itertools import combinations
from math import isqrt
import json
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def E(a,b):return tuple(sorted((a,b)))
def cross(P,e,f):
 a,b=e;c,d=f
 return len({a,b,c,d})==4 and ori(P[a],P[b],P[c])*ori(P[a],P[b],P[d])<0 and ori(P[c],P[d],P[a])*ori(P[c],P[d],P[b])<0
def mst(P):
 T=set();A=[{i}for i in range(len(P))]
 for a,b in sorted(combinations(range(len(P)),2),key=lambda e:(d2(P[e[0]],P[e[1]]),e)):
  if A[a] is A[b]:continue
  T.add((a,b));C=A[a]|A[b]
  for x in C:A[x]=C
 return T
SCALE=10**60
def bounds(x):
 k=isqrt(x.numerator*SCALE*SCALE//x.denominator)
 return k,k if k*k*x.denominator==x.numerator*SCALE*SCALE else k+1
def ordcost(X,D):
 V=[bounds(D[e[0]][e[1]])for e in X];return sum(v[0]for v in V),sum(v[1]for v in V)
def costs(P,M,G,plane):
 n=len(P);D=[[d2(a,b)for b in P]for a in P];Q=set(combinations(range(n),2))-M;R=[{E(s,u)for u in range(n)if D[u][t]<D[s][t]}for s in range(n)for t in range(n)if s!=t];R=[r for r in R if not r&M];L=set(G)-M
 a,b=ordcost(L,D);assert b<10*SCALE
 core={0,1,2,3,7};remote=[e for e in Q if not set(e)<=core]
 assert all(bounds(D[e[0]][e[1]])[0]>100*SCALE for e in remote)
 cand=sorted(Q-set(remote));num=0;valid=0
 for j in range(len(cand)+1):
  for S in combinations(cand,j):
   num+=1;S=set(S)
   if not all(S&r for r in R):continue
   if plane and any(cross(P,e,f)for e,f in combinations(S|M,2)):continue
   valid+=1
   if S!=L:assert ordcost(S,D)[0]>b
 return num,valid,[str(F(a,SCALE)),str(F(b,SCALE))]
def audit(k):
 de=F(1,k);eta=de*de;h=F(isqrt(3*k**6)//2,k**3)
 a=(F(0),F(0));b=(F(1),F(0));c=(F(1,2)-de,h);d=(c[0]+eta,c[1]-eta)
 p=(c[0]-1000,c[1]+1200);q=(F(-1001),-F(4004,5));r=(d[0]+1002,d[1]+F(4008,5));bp=(1+eta,-2*eta)
 P=[a,b,c,d,p,q,r,bp];n=len(P)
 M=set()
 for i in range(n):
  z=sorted((d2(P[i],P[j]),j)for j in range(n)if i!=j);assert z[0][0]<z[1][0];M.add(E(i,z[0][1]))
 assert M=={(0,3),(0,5),(1,7),(2,3),(2,4),(3,6)}
 T=mst(P);U=M|{(0,7),(1,2)};C=M|{(0,7),(1,3),(0,2)}
 assert T==M|{(0,1)}and len(U)-n+1==1 and T-U=={(0,1)}
 R={(s,t):{E(s,u)for u in range(n)if d2(P[u],P[t])<d2(P[s],P[t])}for s in range(n)for t in range(n)if s!=t}
 assert R[(7,5)]=={(0,7),(5,7)}and R[(1,6)]=={(1,2),(1,3),(1,6)}and R[(2,5)]=={(0,2),(1,2),(2,5),(2,7)}
 assert all(R[st]&U and R[st]&C for st in R)
 assert not any(cross(P,e,f)for e,f in combinations(C,2))
 assert cross(P,(1,2),(0,3)) and cross(P,(2,7),(0,3))
 x,y,up=costs(P,M,U,False);xx,yy,cp=costs(P,M,C,True)
 rr=[str(F(cp[0])-1),str(F(cp[1])-1)];ur=[str(F(up[0])-1),str(F(up[1])-1)]
 return dict(K=k,n=8,beta=1,distances_distinct=len(set(d2(P[i],P[j])for i,j in combinations(range(n),2)))==28,no_three_collinear=all(ori(*v)for v in combinations(P,3)),U_subsets=x,U_feasible=y,C_subsets=xx,C_feasible=yy,true_rows=112,U_residual_above_MST_bounds=ur,C_residual_above_MST_bounds=rr)
print(json.dumps([audit(k)for k in (10,20,100,1000,10000,100000)],indent=2,sort_keys=True))