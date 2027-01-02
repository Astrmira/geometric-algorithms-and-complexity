#!/usr/bin/env python3
from itertools import combinations
from random import Random
from functools import lru_cache
from math import comb
from fractions import Fraction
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
def lowjoin(L,R):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 internal=[Fraction(b[1]-a[1],b[0]-a[0]) for P in (L,R) for a,b in combinations(P,2) if b[1]>a[1]]
 bound=min(internal) if internal else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  if bound is None or max(Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T)<bound:return L+T
  D*=2
@lru_cache(None)
def full(p,q):
 if not p or not q:return ((0,0,'') ,)
 L=full(p,q-1);R=full(p-1,q)
 P=lowjoin([(x,y) for x,y,w in L],[(x,y) for x,y,w in R])
 return tuple((x,y,'L'+L[i][2] if i<len(L) else 'R'+R[i-len(L)][2]) for i,(x,y) in enumerate(P))
def bank(r,q,K):
 P=full(r,q)
 return [(x,y) for x,y,w in P if ('R' not in w or q+w.count('R')-w.index('R')<=K)]
@lru_cache(None)
def paths(p,q):
 if not p or not q:return ('',)
 return tuple('L'+w for w in paths(p,q-1))+tuple('R'+w for w in paths(p-1,q))
stats=dict(bank_count_checks=0,bank_points=0,arbitrary_old_stocks=0,noncluster_C_stocks=0,
           capped_embeddings=0,uncapped_embeddings=0,old_points=0,new_points=0,
           crossing_endpoint_checks=0,rotated_checks=0,extra_cap_rows=0,general_d_embeddings=0)
for a in range(2,7):
 for b in range(1,8):
  K=a+b
  for ell in range(a-1):
   q=K-1-ell;W=paths(a-2,q)
   want=sum(comb(K-1,j) for j in range(ell,a-1))
   assert sum('R' not in w or q+w.count('R')-w.index('R')<=K for w in W)==want
   assert sum(comb(K-1,j) for j in range(ell,a+1))-want==comb(K,a)
   stats["bank_count_checks"]+=1;stats["bank_points"]+=want
  assert comb(K+1,a)-comb(K-1,a-2)==comb(K,a)+comb(K-1,a-1)
  stats["extra_cap_rows"]+=1
Rng=Random(583902)
examples=[]
for t in range(2500):
 n=Rng.randrange(3,9)
 P=list(zip(sorted(Rng.sample(range(1,1000),n)),Rng.sample(range(1,1000),n)))
 if any(not orient(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)):continue
 U,V=rank(P);Y,_=rank(sorted((-y,x) for x,y in P))
 Cc,_=rank(P,-1);d=maxr(Cc)
 a=max(2,maxr(U));b=max(1,maxr(Y));K=a+b+max(0,1-d)
 if d>1:
  K=max(K,a+b+1-d,maxh(U,V))
  r=min(a-d-1,K-b-2)
  if r<0 or a>4 or b>4 or stats["general_d_embeddings"]>=30:continue
 else:
  K=a+b;r=a-2
  if maxh(U,V)>K or a>4 or b>4 or stats["arbitrary_old_stocks"]>=100:continue
 pureU,pureV=rank(P,1)
 fout=[max(row) for row in Cc];bout=[max(row) for row in pureV]
 assert max(x+y for x,y in zip(bout,fout))<=b
 q=K-1
 usecap=d<=1 and maxr(V)<=b+1 and Rng.randrange(2)==0
 if usecap:q=b+1
 B=bank(r,q,K)
 # Zero r is singleton; otherwise exact row count from the bank theorem.
 assert len(B)==(sum(comb(K-1,j) for j in range(max(0,K-1-q),min(r,K-1)+1))
                if K-1<=r+q else comb(r+q,r))
 UB,VB=rank(B);assert maxr(UB)<=r and maxr(VB)<=q and maxh(UB,VB)<=K
 Q=lowjoin(P,B);UU,VV=rank(Q)
 assert maxr(UU)<=a and maxh(UU,VV)<=K
 if usecap:assert maxr(VV)<=q
 assert maxr(VV)<=max(maxr(V),q,b+1)
 for i in range(n):
  for j in range(len(B)):
   assert UU[i][n+j]==1+fout[i]+max(UB[k][j] for k in range(len(B)))
   assert VV[i][n+j]==1+bout[i]
   stats["crossing_endpoint_checks"]+=1
 SW=sorted((y,x) for x,y in P);SU,_=rank(SW);SY,_=rank(sorted((-y,x) for x,y in SW));SC,_=rank(SW,-1)
 assert maxr(SU)==maxr(Y) and maxr(SY)==maxr(U) and maxr(SC)==d
 stats["rotated_checks"]+=1
 if d<=1:
  stats["arbitrary_old_stocks"]+=1
  # Negative graph is not a disjoint union of cliques whenever it has
  # an induced 2-edge path; this suffices to witness non-cluster geometry.
  noncluster=any(sum(P[i][1]>P[j][1] for i,j in combinations(T,2))==2 for T in combinations(range(n),3))
  stats["noncluster_C_stocks"]+=int(noncluster)
  stats["capped_embeddings"]+=int(usecap);stats["uncapped_embeddings"]+=int(not usecap)
  if noncluster and len(examples)<4:examples.append({"P":P,"a":a,"b":b,"K":K,"bank":len(B)})
 else:stats["general_d_embeddings"]+=1
 stats["old_points"]+=n;stats["new_points"]+=len(B)
 if stats["arbitrary_old_stocks"]>=100 and stats["general_d_embeddings"]>=30:break
print(json.dumps({"stats":stats,"noncluster_examples":examples},sort_keys=True,separators=(",",":")))
