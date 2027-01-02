from random import Random
from itertools import combinations, combinations_with_replacement
from fractions import Fraction
from functools import lru_cache
import json
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def out(P,a,b):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   u=v=1
   for k in range(j+1,n):
    o=orient(P[i],P[j],P[k])
    if not o:return None
    if o>0:u=max(u,U[j][k]+1)
    else:v=max(v,V[j][k]+1)
   U[i][j]=u;V[i][j]=v
 D=[]
 for i in range(n):
  d=[0]*b
  for j in range(i+1,n):
   for k in range(V[i][j]):d[k]=max(d[k],U[i][j])
  D.append(tuple(d))
 return D,U,V
def rank(P,kind=0):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 def edge(i,j):return kind==0 or ((P[j][1]>P[i][1]) if kind==1 else (P[j][1]<P[i][1]))
 for s in range(n):
  a=[[0]*n for _ in P];b=[[0]*n for _ in P]
  for j in range(s+1,n):
   if edge(s,j):a[s][j]=b[s][j]=U[s][j]=V[s][j]=1
  for i in range(s+1,n):
   for j in range(i+1,n):
    if not edge(i,j):continue
    for k in range(s,i):
     o=orient(P[k],P[i],P[j])
     if not o:return None
     if o>0 and a[k][i]:a[i][j]=max(a[i][j],a[k][i]+1)
     if o<0 and b[k][i]:b[i][j]=max(b[i][j],b[k][i]+1)
    U[s][j]=max(U[s][j],a[i][j]);V[s][j]=max(V[s][j],b[i][j])
 return U,V
def maxr(M):return max(map(max,M))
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
 if not p or not q:return [(0,0)]
 return lowjoin(full(p,q-1),full(p-1,q))

from math import comb
def highjoin(L,R):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 internal=[Fraction(b[1]-a[1],b[0]-a[0]) for P in (L,R) for a,b in combinations(P,2)]
 bound=max(internal) if internal else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  if bound is None or min(Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T)>bound:return L+T
  M*=2

def B_out(P,a,b):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   if P[i][1]>=P[j][1]:continue
   U[i][j]=V[i][j]=1
   for k in range(j+1,n):
    if not U[j][k]:continue
    z=orient(P[i],P[j],P[k]);assert z
    if z>0:U[i][j]=max(U[i][j],U[j][k]+1)
    else:V[i][j]=max(V[i][j],V[j][k]+1)
 D=[]
 for i in range(n):
  row=[0]*b
  for j in range(i+1,n):
   assert U[i][j]<=a and V[i][j]<=b
   for k in range(V[i][j]):row[k]=max(row[k],U[i][j])
  D.append(tuple(row))
 return D,U,V
def trans(D,w):return tuple(sum(r>i for r in D) for i in range(w))
def convex(P):
 H=sorted(P);L=[];R=[]
 for p in H:
  while len(L)>=2 and orient(L[-2],L[-1],p)<=0:L.pop()
  L.append(p)
 for p in reversed(H):
  while len(R)>=2 and orient(R[-2],R[-1],p)<=0:R.pop()
  R.append(p)
 return len(L)+len(R)-2
stats={'full_stocks':0,'attempts':0,'direction_feasible':0,'negative_neighbors':0,'swaps':0,'spine_edges':0,'polygon_vertices':0,'multi_neighbor':0,'rank_preserved_labels':0}
def check(S,q,a,b):
 P=sorted(S+[q]);n=len(P);stats['attempts']+=1
 if len(set(x for x,y in P))<n or len(set(y for x,y in P))<n or any(not orient(*I) for I in combinations(P,3)):return
 R=out(P,n,n);Y=out(sorted((-y,x) for x,y in P),n,n)
 if R is None or Y is None or maxr(R[1])>a or maxr(Y[1])>b:return
 D0,_,_=B_out(S,a,b)
 D,U,V=B_out(P,a,b);i=P.index(q);J=[j for j in range(n) if j!=i]
 assert [D[j] for j in J]==D0
 assert len(set(D0))==len(S)==comb(a+b,a)
 assert D.count(D[i])==2
 stats['direction_feasible']+=1;stats['rank_preserved_labels']+=len(S)
 C=[j for j in J if (P[j][0]-q[0])*(P[j][1]-q[1])<0]
 assert C
 stats['negative_neighbors']+=len(C);stats['multi_neighbor']+=len(C)>1
 if C[0]>i:
  assert all(j>i for j in C)
  S=sorted((y,x) for x,y in S);q=(q[1],q[0]);a,b=b,a
  P=sorted(S+[q]);i=P.index(q);J=[j for j in range(n) if j!=i];D,U,V=B_out(P,a,b);stats['swaps']+=1
 E=D[i];r=next(j for j in J if D[j]==E);assert r<i
 assert E[0]<a and E[-1]==0
 Smap={D[j]:j for j in J}
 W=(a,)+tuple(x+1 for x in E[:-1])
 Cpath=[Smap[W[:j]+E[j:]] for j in range(b,-1,-1)]+[i]
 WT,ET=trans(W,a),trans(E,a)
 Upath=[Smap[trans(WT[:j]+ET[j:],b)] for j in range(a,0,-1)]+[i]
 assert Cpath[-2]==r and Upath[0]==Cpath[0]
 assert Cpath==sorted(Cpath) and Upath==sorted(Upath)
 assert all(orient(P[x],P[y],P[z])<0 for x,y,z in zip(Cpath,Cpath[1:],Cpath[2:]))
 assert all(orient(P[x],P[y],P[z])>0 for x,y,z in zip(Upath,Upath[1:],Upath[2:]))
 J=set(Cpath)|set(Upath)
 assert len(J)==a+b+1 and convex([P[j] for j in J])==len(J)
 stats['spine_edges']+=len(Cpath)+len(Upath)-2;stats['polygon_vertices']+=len(J)
def rf(a,b):
 if not a or not b:return [(0,0)]
 return highjoin(rf(a-1,b),rf(a,b-1)) if rng.randrange(2) else lowjoin(rf(a,b-1),rf(a-1,b))
rng=Random(983146)
for a,b in [(1,1),(1,2),(2,1),(1,4),(4,1),(2,2),(2,3),(3,2),(2,4),(3,3),(4,2)]:
 for j in range(5):
  S=rf(a,b);stats['full_stocks']+=1
  M=1000*(max(abs(x) for p in S for x in p)+1)
  L=[(M*x,M*y) for x,y in S]
  for x,y in L:check(L,(x+1,y-1),a,b);check(L,(x-1,y+1),a,b)
  # exterior labels crossing more than one S neighbor; grid positions.
  X=[L[0][0]-M]+[x for x,y in L]+[L[-1][0]+M]
  Y=[L[0][1]-M]+[y for x,y in L]+[L[-1][1]+M]
  for k in range(70):
   i=rng.randrange(len(X)-1);j0=rng.randrange(len(Y)-1)
   q=((X[i]+X[i+1])//2,(Y[j0]+Y[j0+1])//2)
   check(L,q,a,b)
assert stats['direction_feasible']>0 and stats['multi_neighbor']>0
print(json.dumps(stats,sort_keys=True,separators=(',',':')))
