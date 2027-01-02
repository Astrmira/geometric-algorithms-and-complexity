#!/usr/bin/env python3
from math import comb
from itertools import combinations
from random import Random
import json
def E(p,q,t):
 h=t-1
 return comb(p+q,p) if h>=p+q else sum(comb(h,i) for i in range(max(0,h-q),min(p,h)+1))
def orient(a,b,c):
 return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def parentstock(n,R):
 if n==1:return [(0,0)]
 k=R.randrange(1,n);L=parentstock(k,R);T=parentstock(n-k,R)
 D=max(x for x,y in L)-min(x for x,y in T)+1
 M=max(y for x,y in L)-min(y for x,y in T)+1
 internal=[(b[1]-a[1],b[0]-a[0]) for P in (L,T) for a,b in combinations(P,2)]
 high=R.randrange(2)
 # Increasing horizontal-only or vertical-only separation preserves
 # the already positive cross coordinates throughout.
 while True:
  B=[(x+D,y+M) for x,y in T]
  cross=[(b[1]-a[1],b[0]-a[0]) for a in L for b in B]
  if all((v*d>u*e if high else v*d<u*e)
         for v,e in cross for u,d in internal):break
  if high:M*=2
  else:D*=2
 return L+B

def rank(P):
 n=len(P)
 signs={(i,j,k):orient(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)}
 assert all(signs.values())
 U=[[0]*n for _ in range(n)];V=[[0]*n for _ in range(n)]
 for s in range(n):
  a=[[0]*n for _ in range(n)];b=[[0]*n for _ in range(n)]
  for j in range(s+1,n):a[s][j]=b[s][j]=1;U[s][j]=V[s][j]=1
  for i in range(s+1,n):
   for j in range(i+1,n):
    a[i][j]=max([0]+[a[k][i]+1 for k in range(s,i) if a[k][i] and signs[k,i,j]>0])
    b[i][j]=max([0]+[b[k][i]+1 for k in range(s,i) if b[k][i] and signs[k,i,j]<0])
    U[s][j]=max(U[s][j],a[i][j]);V[s][j]=max(V[s][j],b[i][j])
 return U,V

R=Random(628402)
stats=dict(parent_stocks=0,flag_masks=0,layers=0,layer_endpoint_checks=0,
           exact_gain_labels=0,layer_memberships=0,physical_stocks=0,
           physical_labels=0,physical_pairs=0,arbitrary_small_rank_stocks=0)
samples=[]
def check(P,arbitrary=False):
 n=len(P);U,V=rank(P);H=[[U[i][j]+V[i][j] for j in range(n)] for i in range(n)]
 p=max(map(max,U));q=max(map(max,V));a=p+1;b=q+1;K=a+b+R.randrange(3)
 if arbitrary and min(p,q)>2:return
 h=[0]+[max(H[i][j] for i in range(j)) for j in range(1,n)]
 M=[0]+[sum(1<<i for i in range(j) if H[i][j]==h[j]) for j in range(1,n)]
 target=comb(a+b,a)+(K-a-b)*comb(a+b-2,a-1)
 stats["parent_stocks"]+=1;stats["arbitrary_small_rank_stocks"]+=int(arbitrary)
 best=0
 for S in range(1<<n):
  C=[j for j in range(n) if not S>>j&1]
  d=[int(j>0 and M[j]&~S==0) for j in range(n)]
  ms=[1 if S>>j&1 else K-h[j]+d[j] for j in range(n)]
  best=max(best,sum(ms))
  stats["flag_masks"]+=1;stats["exact_gain_labels"]+=sum(d[j] for j in C)
  # Independently calculate optimal per-clone actual pair inequalities.
  for j in C:
   opt=K if j==0 else K+1-max(H[i][j]+int(not S>>i&1) for i in range(j))
   assert ms[j]==opt and ms[j]>=2
  counts=[0]*n;tot=0
  for t in range(K):
   Q=list(range(n)) if t==K-1 else [j for j in C if h[j]<=t or (h[j]==t+1 and d[j])]
   for j in Q:counts[j]+=1
   for i,j in combinations(Q,2):
    assert H[i][j]<=t
    stats["layer_endpoint_checks"]+=1
   assert len(Q)<= (1 if t==0 else E(p,q,t))
   stats["layers"]+=1;tot+=len(Q)
  assert ms==counts and tot==sum(ms)<=target
  stats["layer_memberships"]+=tot
 # Independent physical replay for selected small stocks and arbitrary masks.
 if n<=6 and stats["physical_stocks"]<28:
  S=R.randrange(1<<n);d=[int(j>0 and M[j]&~S==0) for j in range(n)]
  es=[0 if S>>j&1 else K-h[j]+d[j]-1 for j in range(n)]
  B=max(abs(v) for w in P for v in w);Scale=1000*(B+1)*(max(es)+1)**4
  Q=[];ids=[]
  for i,(x,y) in enumerate(P):
   for t in range(es[i]+1):Q.append((Scale*x+t,Scale*y-t*t));ids.append((i,t))
  uu,vv=rank(Q)
  ur,_=rank(sorted((-y,x) for x,y in Q))
  assert max(map(max,uu))<=a and max(map(max,ur))<=b
  for i,j in combinations(range(len(Q)),2):
   u,s=ids[i];v,t=ids[j]
   if u==v:assert uu[i][j]==1 and vv[i][j]==t-s
   else:assert uu[i][j]==U[u][v]+int(s<es[u]) and vv[i][j]==V[u][v]+t
   assert uu[i][j]+vv[i][j]<=K
   stats["physical_pairs"]+=1
  assert len(Q)<=target
  stats["physical_stocks"]+=1;stats["physical_labels"]+=len(Q)
for trial in range(120):
 check(parentstock(R.randrange(2,11),R))
for trial in range(120):
 n=R.randrange(2,9)
 P=list(zip(sorted(R.sample(range(100000),n)),sorted(R.sample(range(100000),n))))
 if all(orient(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)):check(P,True)
print(json.dumps(stats,sort_keys=True,separators=(",",":")))
