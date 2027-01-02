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

def rf(a,b):
 if not a or not b:return [(0,0)]
 return highjoin(rf(a-1,b),rf(a,b-1)) if rng.randrange(2) else lowjoin(rf(a,b-1),rf(a-1,b))
def test(P,S,a,b,c,checksharp=True):
 n=len(P)
 assert len(set(x for x,y in P))==n and len(set(y for x,y in P))==n
 D,U,V=B_out(P,a,b);D0,_,_=B_out(S,a,b)
 assert [D[P.index(p)] for p in S]==D0 and len(set(D0))==comb(a+b,a)
 Smap={D[P.index(p)]:P.index(p) for p in S}
 groups={}
 for i,e in enumerate(D):groups.setdefault(e,[]).append(i)
 stats['stocks']+=1;stats['points']+=n;stats['positive_rank_checks']+=len(S)
 for E,G in groups.items():
  if len(G)<2:continue
  assert E[0]<=a-1 and E[-1]==0 and len(G)<=c+1
  p,q=G[0],G[-1]
  assert all(P[i][1]>P[j][1] for i,j in combinations(G,2))
  assert all(orient(P[i],P[j],P[k])<0 for i,j,k in combinations(G,3))
  W=(a,)+tuple(x+1 for x in E[:-1]);WT,ET=trans(W,a),trans(E,a)
  Cpath=[Smap[W[:j]+E[j:]] for j in range(b,0,-1)]+G
  Upath=[Smap[trans(WT[:j]+ET[j:],b)] for j in range(a,0,-1)]+[q]
  assert Cpath==sorted(Cpath) and Upath==sorted(Upath)
  assert all(orient(P[x],P[y],P[z])<0 for x,y,z in zip(Cpath,Cpath[1:],Cpath[2:]))
  assert all(orient(P[x],P[y],P[z])>0 for x,y,z in zip(Upath,Upath[1:],Upath[2:]))
  J=set(Cpath)|set(Upath)
  assert len(J)==a+b+len(G)-1 and convex([P[j] for j in J])==len(J)
  stats['multiclasses']+=1;stats['polygon_vertices']+=len(J);stats['multiplicity_max']=max(stats['multiplicity_max'],len(G))
 R=rank(P);Y=rank(sorted((-y,x) for x,y in P));C=rank(P,-1)
 assert R is not None and Y is not None and C is not None
 U,V=R
 assert maxr(U)<=a and maxr(Y[0])<=b and maxr(C[0])<=1 and maxr(V)==b+c
 H=max(U[i][j]+V[i][j] for i,j in combinations(range(n),2))
 assert H<=a+b+c
 if checksharp:assert n==comb(a+b,a)+c*comb(a+b-2,a-1) and H==a+b+c
rng=Random(521624)
stats={'stocks':0,'points':0,'positive_rank_checks':0,'multiclasses':0,'polygon_vertices':0,'multiplicity_max':0,'perturbed_physical_stocks':0}
for a,b in [(1,1),(1,2),(2,1),(1,4),(4,1),(2,2),(2,3),(3,2),(2,4),(3,3),(4,2)]:
 for j in range(3):
  L=rf(a,b);D,_,_=B_out(L,a,b)
  for c in range(4):
   es=[c if d[0]<a and not d[-1] else 0 for d in D]
   M=1000*(max(abs(v) for p in L for v in p)+1)*(c+1)**4
   P=[(M*x+s,M*y-s*s) for (x,y),e in zip(L,es) for s in range(e+1)]
   S=[(M*x+q,M*y-q*q) for (x,y),e in zip(L,es) for q in [rng.randrange(e+1)]]
   test(P,S,a,b,c)
   # Independently perturb every physical point by small integral offsets, preserving GP/direction.
   if c and a+b<=5:
    for t in range(3):
     Q=[(100*x+rng.randrange(-3,4),100*y+rng.randrange(-3,4)) for x,y in P]
     S1=[Q[P.index(p)] for p in S]
     test(Q,S1,a,b,c);stats['perturbed_physical_stocks']+=1
print(json.dumps(stats,sort_keys=True,separators=(',',':')))
