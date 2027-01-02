#!/usr/bin/env python3
from itertools import combinations,product
from functools import lru_cache
from fractions import Fraction
from math import comb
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

def out(P,b):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   U[i][j]=max([1]+[U[j][k]+1 for k in range(j+1,n) if orient(P[i],P[j],P[k])>0])
   V[i][j]=max([1]+[V[j][k]+1 for k in range(j+1,n) if orient(P[i],P[j],P[k])<0])
 D=[]
 for i in range(n):
  d=[0]*b
  for j in range(i+1,n):
   for k in range(V[i][j]):d[k]=max(d[k],U[i][j])
  D.append(tuple(d))
 return D
stats={}
P=[(1210,1748),(7523,8982),(9006,506),(9599,8368)]
U,V=rank(P);Y,_=rank(sorted((-y,x) for x,y in P));N,_=rank(P,-1)
assert maxr(U)==2 and maxr(Y)==2 and maxr(N)<=1 and maxh(U,V)<=4 and maxr(V)<=3
Q=lowjoin(P,[(0,0)]);D=out(Q,3)
assert D[:4]==[(2,1,0),(2,0,0),(1,1,0),(1,0,0)]
assert D[3][0]==1 and sum(v==1 for v in D[3])==1 and (2,0,0) in D
assert (2,2,0) not in D and (2,1,1) not in D
stats["bank_class_counter"]=dict(P=P,D=D,matching=[{"old":D[2],"new":[2,1,1]},{"old":D[3],"new":[2,2,0]}])
P=[(1487,69),(4572,1718),(6048,2181),(7274,2185),(9930,7539)];es=[0,0,0,1,2];K=5;a=2;b=3
U,V=rank(P)
z=max(abs(v) for p in P for v in p);M=1000*(z+1)*(max(es)+1)**4
Q=[];ids=[]
for i,(x,y) in enumerate(P):
 for j in range(es[i]+1):Q.append((M*x+j,M*y-j*j));ids.append((i,j))
uu,vv=rank(Q);yy,_=rank(sorted((-y,x) for x,y in Q))
for i,j in combinations(range(len(Q)),2):
 p,s=ids[i];q,t=ids[j]
 if p==q:assert uu[i][j]==1 and vv[i][j]==t-s
 else:assert uu[i][j]==U[p][q]+int(s<es[p]) and vv[i][j]==V[p][q]+t
assert maxr(uu)<=a and maxr(yy)<=b and maxh(uu,vv)<=K and maxr(vv)<=b+1
H=[[U[i][j]+V[i][j] for j in range(len(P))] for i in range(len(P))]
fixed=[{j for j in range(len(P)) if es[j]>0 and K-es[j]-1<=t} for t in range(K)]
assert fixed==[set(),set(),{4},{3,4},{3,4}]
strict=real=0;certificate=None
for assignment in product(range(K),repeat=3):
 L=[set(x) for x in fixed]
 for i,t in enumerate(assignment):L[t].add(i)
 strictok=realok=True
 for t,S in enumerate(L):
  I=sorted(S);T=[P[i] for i in I]
  if len(I)<=1:continue
  A,B=rank(T)
  good=maxr(A)<=a-1 and maxr(B)<=b-1
  strictok &= good and max(H[i][j] for i,j in combinations(I,2))<=t
  realok &= good and maxh(A,B)<=t
 strict+=int(strictok);real+=int(realok)
 if realok:certificate=assignment
assert strict==0 and real>0
stats["suffix_global_H_counter"]=dict(P=P,es=es,strict=strict,induced=real,assignment=certificate)
P=[(0,0),(3,2),(9,3),(10,7),(12,10),(16,12)];p=b=z=3;K=7
def best(P):
 U,V=rank(P);n=len(P);ui=[max(U[i][j] for i in range(n)) for j in range(n)]
 H=[[U[i][j]+V[i][j] for j in range(n)] for i in range(n)]
 elig=[i for i in range(n) if max(V[i])<b and ui[i]<z]
 ans=n;bes=None;tested=0
 for mask in range(1<<len(elig)):
  f={elig[i] for i in range(len(elig)) if mask>>i&1};es=[0]*n;tested+=1
  for j in f:
   e=min([z-ui[j],K-1]+[K-H[i][j]-int(i in f) for i in range(j)])
   if e<1 or any(H[j][i]+1>K for i in range(j+1,n)):break
   es[j]=e
  else:
   if n+sum(es)>ans:ans=n+sum(es);bes=es
 return ans,bes,tested
U,V=rank(P);S=[i for i in range(len(P)) if max(V[i])==b];assert S==[2]
R=[p for i,p in enumerate(P) if i not in S]
old=best(P);new=best(R);assert old[0]==12 and new[0]==11
stats["boundary_delete_Z_counter"]=dict(P=P,deleted=S,old=old,new=new)
print(json.dumps(stats,sort_keys=True,separators=(",",":")))
