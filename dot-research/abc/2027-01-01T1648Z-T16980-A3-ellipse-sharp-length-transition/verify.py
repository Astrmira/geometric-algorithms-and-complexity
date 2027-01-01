#!/usr/bin/env python3
"""Physical rational controls for every-aspect ellipse length separation above sqrt(2)."""
from fractions import Fraction as Q
from itertools import combinations
from math import isqrt
from functools import lru_cache
import json
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def rot(a,b):return (a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1])
def ds(a,b,K):return K*(a[0]-b[0])**2+(a[1]-b[1])**2
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def edge(i,j):return min(i,j),max(i,j)
def cross(e,f):
 i,j=e;k,l=f
 return len({i,j,k,l})==4 and ((i<k<j)!=(i<l<j))
N=7;E=list(combinations(range(N),2))
F={(0,1),(2,3),(4,5),(3,6)}
U={(1,2),(3,5),(0,4)}
C={(0,3),(1,2),(3,4),(3,5)}
def flen(q,M):
 a=isqrt(q.numerator*M*M//q.denominator)
 return a,a+int(a*a*q.denominator!=q.numerator*M*M)
def check(K,t,e,require=True):
 q,c=cs(t);r=(q,c);l=(-q,c);R=cs(e);R2=rot(R,R)
 # R0,R1,T0,T1,L0,L1,B.
 P=[rot(r,R),rot(r,R2),rot((Q(0),Q(1)),(R[0],-R[1])),(Q(0),Q(1)),l,rot(l,R),(Q(0),Q(-1))]
 D=[[ds(a,b,K)for b in P]for a in P]
 ok=all(ori(P[i],P[j],P[k])>0 for i,j,k in combinations(range(N),3))
 forced=set()
 for i in range(N):
  m=min(D[i][j]for j in range(N)if i!=j);J=[j for j in range(N)if i!=j and D[i][j]==m]
  ok &=len(J)==1
  forced.update(edge(i,j)for j in J)
 ok &=forced==F
 def fail(G):
  return [(s,t)for s in range(N)for t in range(N)if s!=t and not any(edge(s,j)in G and D[j][t]<D[s][t]for j in range(N)if j!=s)]
 ok &= not fail(F|U) and not fail(F|C)
 ok &=not any(cross(u,v)for u,v in combinations(F|C,2))
 ok &=all(cross(edge(i,j),(3,6))for i in [0,1]for j in [4,5])
 bad=fail(F)
 ok &= all((i,j)in bad for i,j in [(0,6),(1,3),(4,3),(5,6),(2,0),(3,4)])
 ok &= {j for j in range(N)if j!=2 and D[j][0]<D[2][0]}=={0,1}
 ok &= {j for j in range(N)if j!=3 and D[j][4]<D[3][4]}=={4,5}
 if not ok:return None
 E0=[u for u in E if u not in F]
 # Exact interval DP on actual minimal uncovered row-support family.
 masks=[]
 for s,t0 in bad:
  masks.append(sum(1<<k for k,(i,j)in enumerate(E0)if s in [i,j] and D[j if s==i else i][t0]<D[s][t0]))
 minimal=[]
 for M in sorted(set(masks),key=int.bit_count):
  if not any(M&V==V for V in minimal):minimal.append(M)
 rows=[sum(1<<j for j,V in enumerate(minimal)if V>>k&1)for k in range(len(E0))]
 allrow=(1<<len(minimal))-1
 opts=[[k for k,r0 in enumerate(rows)if r0>>j&1]for j in range(len(minimal))]
 B=10**20
 cost=[flen(D[i][j],B)for i,j in E0]
 forbidF=sum(1<<k for k,u in enumerate(E0)if any(cross(u,v)for v in F))
 crossed=[sum(1<<j for j,v in enumerate(E0)if cross(u,v))for u in E0]
 @lru_cache(None)
 def dp(M,forbid,plane):
  if not M:return 0
  j=min((k for k in range(len(minimal))if M>>k&1),key=lambda k:sum(not(forbid>>i&1)for i in opts[k]))
  ans=10**60
  for i in opts[j]:
   if forbid>>i&1:continue
   v=cost[i][0]+dp(M&~rows[i],forbid|crossed[i] if plane else 0,plane)
   ans=min(ans,v)
  return ans
 # Exact lower and matching literal upper intervals; no floating radical comparison.
 ulu=dp(allrow,0,False);clo=dp(allrow,forbidF,True)
 uhi=sum(cost[E0.index(e)][1]for e in U);chi=sum(cost[E0.index(e)][1]for e in C)
 assert ulu<=uhi and clo<=chi
 if clo<=uhi:return None
 return dict(K=str(K),c=str(c),baseParam=str(t),rotationParam=str(e),actualRows=len(bad),minimalRows=len(minimal),Ulower=str(ulu),UliteralUpper=str(uhi),Clower=str(clo),CliteralUpper=str(chi),ratioLower=str(Q(clo,uhi)),exactDPstates=dp.cache_info().currsize,scale=str(B))
def run():
 out=[]
 for K in map(Q,["2000001/1000000","2001/1000","21/10","5/2","3","4","9","100"]):
  a=max(Q(0),(3-K)/(K-1));b=1/(K-1);want=(a+b)/2
  lo,hi=Q(0),Q(1)
  while True:
   t=(lo+hi)/2;q,c=cs(t)
   if a<c<b:break
   if c<want:lo=t
   else:hi=t
  k=2
  while True:
   e=Q(1,2**k);z=check(K,t,e)
   if z is not None:break
   k+=1
   assert k<160
  # additional much smaller exact physical stock to show limiting trend.
  z2=check(K,t,e/1024);assert z2
  out.append(dict(first=z,smaller=z2))
 return out
print(json.dumps(dict(banks=run()),sort_keys=True,indent=2))
