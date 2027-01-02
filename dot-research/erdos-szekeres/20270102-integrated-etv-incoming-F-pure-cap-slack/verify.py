#!/usr/bin/env python3
from math import comb
from functools import lru_cache
from random import Random
from itertools import combinations
import json
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def E(p,q,t):
 if p<0:return 0
 if t==0:return 1
 h=t-1
 return C(p+q,p) if h>=p+q else sum(C(h,i) for i in range(max(0,h-q),min(p,h)+1))
def G(p,b,z):
 if b==0 or z==0:return 1
 return C(min(p,z)+b,min(p,z))+max(0,z-p)*C(p+b-1,p)
def F(p,b,K,z):
 if z==0:return 1
 if p==0:return z+1
 return 1+sum(G(p-1,j,min(z-1,K-j-1)) for j in range(1,b+1))
@lru_cache(None)
def paths(p,q):
 if not p or not q:return ('',)
 return tuple('L'+w for w in paths(p,q-1))+tuple('R'+w for w in paths(p-1,q))
stats=dict(box_identity_checks=0,parameter_formula_checks=0,rectangle_terms=0,
           full_construction_checks=0,full_layer_counts=0,full_parent_weights=0,
           physical_stocks=0,physical_labels=0,physical_layer_checks=0,
           physical_endpoint_checks=0,arbitrary_small_rank_stocks=0)
for p in range(13):
 for q in range(13):
  for t in range(p+q+4):
   assert E(p,q,t)==1+sum(C(x+y-2,x-1) for x in range(1,p+1) for y in range(1,q+1) if x+y<=t)
   stats["box_identity_checks"]+=1
for p in range(12):
 for b in range(1,12):
  for c in range(4):
   K=p+b+1+c
   for z in range(K):
    v=sum(E(min(p,z-K+t+1),b-1,t) for t in range(K))
    box=z+1+sum(C(x+y-2,x-1)*max(0,min(z+1-x,K-x-y)) for x in range(1,p+1) for y in range(1,b))
    assert v==box==F(p,b,K,z)
    stats["parameter_formula_checks"]+=1;stats["rectangle_terms"]+=p*(b-1)
for p in range(8):
 for b in range(1,9):
  for c in range(3):
   K=p+b+1+c;q=b-1
   for z in range(K):
    P=paths(min(p,z),q)
    u=[w.count('R') for w in P]
    h=[0 if 'R' not in w else q+w.count('R')-w.index('R') for w in P]
    ms=[min(z-x+1,K-y) for x,y in zip(u,h)]
    assert min(ms)>=1 and sum(ms)==F(p,b,K,z)
    for t in range(K):
     n=sum(m>=K-t for m in ms)
     assert n==E(min(p,z-K+t+1),q,t),(p,b,K,z,t,n)
     stats["full_layer_counts"]+=1
    stats["full_construction_checks"]+=1;stats["full_parent_weights"]+=len(P)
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

R=Random(87312)
for trial in range(120):
 n=R.randrange(2,8)
 if trial<70:P=parentstock(n,R);arb=False
 else:
  P=list(zip(sorted(R.sample(range(100000),n)),sorted(R.sample(range(100000),n))));arb=True
  if any(not orient(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)):continue
 U,V=rank(P)
 p=max(map(max,U));q=max(map(max,V))
 if arb and min(p,q)>2:continue
 b=q+1;K=p+b+1+R.randrange(2)
 u=[max(U[i][j] for i in range(n)) for j in range(n)]
 h=[0]+[max(U[i][j]+V[i][j] for i in range(j)) for j in range(1,n)]
 z=R.randrange(p,K)
 ms=[R.randrange(1,min(z-x+1,K-y)+1) for x,y in zip(u,h)]
 # Independent actual parent-pair constraints; suffix memberships are
 # counted from actual weights, not the maximizing closed formula.
 for i,j in combinations(range(n),2):assert U[i][j]+V[i][j]+int(ms[i]>1)+ms[j]-1<=K
 total=0
 for t in range(K):
  I=[i for i,m in enumerate(ms) if m>=K-t]
  assert all(u[i]<=z-K+t+1 for i in I)
  assert len(I)<=E(min(p,z-K+t+1),q,t)
  for i,j in combinations(I,2):
   assert U[i][j]+V[i][j]<=t
   stats["physical_endpoint_checks"]+=1
  total+=len(I);stats["physical_layer_checks"]+=1
 assert total==sum(ms)<=F(p,b,K,z)
 stats["physical_stocks"]+=1;stats["arbitrary_small_rank_stocks"]+=int(arb);stats["physical_labels"]+=total
print(json.dumps(stats,sort_keys=True,separators=(",",":")))
