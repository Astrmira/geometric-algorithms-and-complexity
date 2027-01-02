#!/usr/bin/env python3
"""Exact word injection, mixed pure-tree capacity and physical clone controls."""
from math import comb
from functools import lru_cache
from itertools import combinations
from random import Random
import json

def C(n,k):return comb(n,k) if 0<=k<=n else 0
def E(p,q,t):
    h=t-1
    return C(p+q,p) if h>=p+q else sum(C(h,i) for i in range(max(0,h-q),min(p,h)+1))
def words(p,q,h):
    h=min(h,p+q)
    return {''.join('H' if j in pos else 'V' for j in range(h))
            for i in range(max(0,h-q),min(p,h)+1)
            for pos in combinations(range(h),i)}
stats=dict(injection_inequalities=0,explicit_word_maps=0,word_images=0,
           parent_histograms=0,parent_leaves=0,histogram_layers=0,
           multiplicity_laws=0,mixed_tree_states=0,mixed_tree_pairs=0,
           mixed_capacity_checks=0,physical_stocks=0,physical_labels=0,
           physical_pair_checks=0)
for p in range(1,15):
 for q in range(1,15):
  for h in range(1,p+q):
   for r in range(p):
    for s in range(q):
     if r+s>=h:continue
     assert E(p,s,h+1)+E(r,q,h+1)<=E(p,q,h+1)
     assert min(p,h-s)>max(r,h-q)
     stats["injection_inequalities"]+=1
     if p<=5 and q<=5:
      L={w+'V'*max(0,h-p-s) for w in words(p,s,h)}
      R={w+'H'*max(0,h-r-q) for w in words(r,q,h)}
      T=words(p,q,h)
      assert len(L)==E(p,s,h+1) and len(R)==E(r,q,h+1)
      assert L.isdisjoint(R) and L|R<=T
      stats["explicit_word_maps"]+=1;stats["word_images"]+=len(L)+len(R)

@lru_cache(None)
def paths(p,q):
 if not p or not q:return ('',)
 return tuple('L'+w for w in paths(p,q-1))+tuple('R'+w for w in paths(p-1,q))
for p in range(0,9):
 for q in range(0,9):
  P=paths(p,q)
  hs=[0 if 'R' not in w else q+w.count('R')-w.index('R') for w in P]
  assert len(P)==C(p+q,p)
  stats["parent_histograms"]+=1;stats["parent_leaves"]+=len(P)
  for t in range(1,p+q+3):
   assert sum(h<=t for h in hs)==E(p,q,t),(p,q,t)
   stats["histogram_layers"]+=1
  for c in range(5):
   K=p+q+2+c
   assert min(K-h for h in hs)>=2
   assert sum(K-h for h in hs)==C(p+q+2,p+1)+c*C(p+q,p)
   stats["multiplicity_laws"]+=1

# Exact independent dynamic inventory of arbitrary mixed ordered pure
# binary trees. State is (cup,cap,convex size), both choices of join.
pmax=qmax=8
bags=[{} for _ in range(pmax+qmax+1)]
bags[0][(0,0,1)]=1
seen=[]
def join(x,n,y,m):
 stats["mixed_tree_pairs"]+=1
 A,B,K=x;P,Q,T=y
 for high in (0,1):
  if high:z=(max(A+1,P),max(B,Q+1),max(K,T,2+A+Q))
  else:z=(max(A,P+1),max(B+1,Q),max(K,T,2+B+P))
  if z[0]<=pmax and z[1]<=qmax:
   bag=bags[z[0]+z[1]];bag[z]=max(bag.get(z,0),n+m)
for grade,bag in enumerate(bags):
 batch=list(bag.items())
 for x,n in batch:
  for y,m in seen:join(x,n,y,m);join(y,m,x,n)
  for y,m in batch:join(x,n,y,m)
 seen.extend(batch)
stats["mixed_tree_states"]=len(seen)
for p in range(pmax+1):
 for q in range(qmax+1):
  for t in range(1,p+q+3):
   actual=max(n for (A,B,K),n in seen if A<=p and B<=q and K<=t)
   assert actual==E(p,q,t),(p,q,t,actual,E(p,q,t))
   stats["mixed_capacity_checks"]+=1

# Physical rational/integer replay. Construct random mixed join parents,
# make negative clusters at a sufficiently large common integer scale,
# and recompute exact fixed-endpoint cup/cap ranks on actual coordinates.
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

R=Random(431809)
for trial in range(40):
 n=R.randrange(2,9);P=parentstock(n,R);U,V=rank(P)
 a=max(map(max,U))+1;b=max(map(max,V))+1
 h=[0]+[max(U[i][j]+V[i][j] for i in range(j)) for j in range(1,n)]
 K=a+b+R.randrange(2)
 # All-cloned random bounded excesses, some at exact endpoint ceiling.
 es=[R.randrange(1,min(3,K-h[i]-1)+1) for i in range(n)]
 B=max(abs(v) for p in P for v in p);M=1000*(B+1)*(max(es)+1)**4
 Q=[];ids=[]
 for i,(x,y) in enumerate(P):
  for z in range(es[i]+1):Q.append((M*x+z,M*y-z*z));ids.append((i,z))
 uu,vv=rank(Q)
 for i,j in combinations(range(len(Q)),2):
  p,s=ids[i];q,t=ids[j]
  if p==q:assert uu[i][j]==1 and vv[i][j]==t-s
  else:assert uu[i][j]==U[p][q]+int(s<es[p]) and vv[i][j]==V[p][q]+t
  stats["physical_pair_checks"]+=1
 assert max(map(max,uu))<=a
 rotated=sorted((-y,x) for x,y in Q)
 ur,vr=rank(rotated)
 assert max(map(max,ur))<=b
 assert max(uu[i][j]+vv[i][j] for i,j in combinations(range(len(Q)),2))<=K
 assert len(Q)<=C(a+b,a)+(K-a-b)*C(a+b-2,a-1)
 stats["physical_stocks"]+=1;stats["physical_labels"]+=len(Q)
print(json.dumps(stats,sort_keys=True,separators=(",",":")))
