#!/usr/bin/env python3
from math import comb
from fractions import Fraction
from itertools import combinations
from random import Random
from functools import lru_cache
import json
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

def words(P):
 n=len(P);u=[0]*n;v=[0]*n;w=['']*n
 for _,i,j in sorted((Fraction(P[j][1]-P[i][1],P[j][0]-P[i][0]),i,j) for i,j in combinations(range(n),2)):
  x=max(0,u[i]+1-u[j]);y=max(0,v[j]+1-v[i])
  u[j]+=x;v[i]+=y;w[j]+='H'*x;w[i]+='V'*y
  assert u[j]>u[i] and v[i]>v[j]
 return w,u,v
def G(p,b,z):
 if b==0 or z==0:return 1
 return comb(min(p,z)+b,min(p,z))+max(0,z-p)*comb(p+b-1,p)
@lru_cache(None)
def opt(p,b,z):
 leaf=z+1 if b else 1
 if not p or not b or not z:return leaf
 return max(leaf,opt(p,b-1,z),opt(p-1,b,z-1),opt(p,b-1,z)+opt(p-1,b,z-1))
stats=dict(capacity_checks=0,positive_parent_stocks=0,prefix_pair_checks=0,weight_checks=0,physical_pairs=0)
for p in range(15):
 for b in range(15):
  for z in range(22):
   assert G(p,b,z)==opt(p,b,z);stats["capacity_checks"]+=1
R=Random(45301)
for _ in range(180):
 n=R.randrange(2,15)
 P=list(zip(sorted(R.sample(range(1,10000000),n)),sorted(R.sample(range(1,10000000),n))))
 if any(not orient(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)):continue
 U,V=rank(P);W,u,v=words(P)
 assert u==[max(U[i][j] for i in range(n)) for j in range(n)]
 assert v==[max(row) for row in V]
 for i,j in combinations(range(n),2):
  assert not W[i].startswith(W[j]) and not W[j].startswith(W[i])
  stats["prefix_pair_checks"]+=1
 for trial in range(30):
  p=max(u)+R.randrange(3);b=max(v)+R.randrange(3);z=max(u)+R.randrange(8)
  es=[0 if v[i]==b else R.randrange(z-u[i]+1) for i in range(n)]
  assert sum(e+1 for e in es)<=G(p,b,z)
  stats["weight_checks"]+=1
 stats["positive_parent_stocks"]+=1
# Actual capped four-parent counterexample.
P=[(0,0),(1,10),(5,11),(9,16)];es=[4,3,2,2];U,V=rank(P);W,u,v=words(P)
assert W==['VV','VH','HV','HH'] and u==[0,1,1,2] and v==[2,1,1,0]
M=10**6;Q=[];ids=[]
for i,(x,y) in enumerate(P):
 for j in range(es[i]+1):Q.append((M*x+j,M*y-j*j));ids.append((i,j))
uu,vv=rank(Q);rot,_=rank(sorted((-y,x) for x,y in Q))
for i,j in combinations(range(len(Q)),2):
 h,s=ids[i];k,t=ids[j]
 if h==k:assert uu[i][j]==1 and vv[i][j]==t-s
 else:assert uu[i][j]==U[h][k]+int(s<es[h]) and vv[i][j]==V[h][k]+t
 stats["physical_pairs"]+=1
assert max(map(max,uu))==3 and max(map(max,vv))==4 and max(map(max,rot))==3
K=max(uu[i][j]+vv[i][j] for i,j in combinations(range(len(Q)),2));assert K==6
Y=max(v[i]+1 for i,w in enumerate(W) if w.startswith('V'))
Z=max(u[i]+es[i] for i,w in enumerate(W) if w.startswith('H'))
assert Y+Z==7>K
print(json.dumps({"stats":stats,"counter":{"parents":P,"es":es,"words":W,"U":U,"V":V,"K":K,"YV":Y,"ZH":Z,"actual_count":len(Q)}},sort_keys=True,separators=(",",":")))
