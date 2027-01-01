from itertools import combinations
from functools import cmp_to_key
from pathlib import Path
import hashlib,json,sys
sys.setrecursionlimit(1000000)
from geometry import det,sub,orient,stock,greedy,hull,H0,Q0,Q1,Qall,Q9,W
P=Path(__file__).resolve().parent
def satisfiable(n,C):
 # Standard two-implication expansion + Kosaraju SCC.
 A={i:[]for i in range(-n,n+1)if i};B={i:[]for i in A}
 for c in C:
  a,b=(c[0],c[0])if len(c)==1 else c
  for x,y in ((-a,b),(-b,a)):A[x].append(y);B[y].append(x)
 seen=set();stack=[]
 def dfs(x):
  seen.add(x)
  for y in A[x]:
   if y not in seen:dfs(y)
  stack.append(x)
 for i in A:
  if i not in seen:dfs(i)
 ids={}
 def go(x,k):
  ids[x]=k
  for y in B[x]:
   if y not in ids:go(y,k)
 for i in reversed(stack):
  if i not in ids:go(i,len(ids))
 if any(ids[i]==ids[-i]for i in range(1,n+1)):return None
 R=[i if ids[i]>ids[-i]else -i for i in range(1,n+1)]
 assert all(any(R[abs(x)-1]==x for x in c)for c in C)
 return R
def setup(H,Q,D):
 K=len(H);U0=D+1;V0=K-D+1;B0=[U0-1,V0-1];assert K>=6 and 3<=D<=K-3
 n=len(Q);E=[]
 assert all(orient(a,b,c) for a,b,c in combinations(H+Q,3))
 assert len(hull(H+Q))==K and set(hull(H+Q))==set(H)
 for i,j in combinations(range(n),2):
  if orient(Q[i],Q[j],H[0])<0:i,j=j,i
  G=[h for h in range(K)if orient(Q[i],Q[j],H[h])<0]
  assert G==list(range(G[0],G[-1]+1))and 0 not in G and D in G
  a,b=G[0]-1,G[-1];assert 0<=a<=2 and D<=b<=D+2 and 2<=b-a<=K-2
  E.append((i,j,a,b))
 def cmp(e,f):
  i,j,*_=e;p,q,*_=f
  d=det(sub(Q[j],Q[i]),sub(Q[q],Q[p]));return -(d>0)+(d<0)
 E.sort(key=cmp_to_key(cmp));m=len(E)*2;first=[None]*n;last=[None]*n;A=[[],[]];L=[[],[]];U=[[],[]]
 # common projection equals det(q-p,H0-H3) up to additive constant.
 key=lambda p:det(p,sub(H[0],H[D]))
 for k,(x,y,a,b)in enumerate(E):
  assert key(Q[x])<key(Q[y])
  for r,p in enumerate((x,y)):
   i=2*k+r
   if first[p]is None:first[p]=i
   if last[p]is not None:
    for j in range(2):A[j].append((last[p],i,0))
   last[p]=i;L[0].append(a);U[0].append(b-1);L[1].append(b-D);U[1].append(K-D+a-1)
  A[0].append((2*k,2*k+1,1));A[1].append((2*k+1,2*k,1))
 # hard endpoint-bit constraints, and induced all-central 2CNF
 HC=[];C=[];stats=[];data=[]
 for axis in range(2):
  order=[2*k+r for k in range(len(E))for r in ((0,1)if axis==0 else(1,0))]
  adj=[[]for i in range(m)]
  for i,j,d in A[axis]:adj[i].append((j,d))
  lo=L[axis].copy();up=U[axis].copy()
  for i in order:
   for j,d in adj[i]:lo[j]=max(lo[j],lo[i]+d)
  for i in order[::-1]:
   for j,d in adj[i]:up[i]=min(up[i],up[j]-d)
  assert all(lo[i]<=up[i]for i in range(m))
  un=[];pairs=[];sgn=1 if axis==0 else -1
  for p in range(n):
   # endpoint-bit f_p=firstX, z_p=lastY
   if up[first[p]]<1:HC.append([-sgn*(p+1)])
   if lo[last[p]]>B0[axis]:HC.append([sgn*(n+p+1)])
   if up[first[p]]<1 or lo[last[p]]>B0[axis]:C.append([-sgn*(p+1)]);un.append(p)
   dp=[-10000000]*m;dp[first[p]]=0
   for i in order:
    for j,d in adj[i]:dp[j]=max(dp[j],dp[i]+d)
   for q in range(n):
    if dp[last[q]]>=B0[axis]:
     assert p!=q
     if axis==0:assert key(Q[p])<key(Q[q])
     else:assert key(Q[q])<key(Q[p])
     HC.append([-sgn*(p+1),sgn*(n+q+1)])
     C.append([-sgn*(p+1),-sgn*(q+1)]);pairs.append((p,q))
  stats.append(dict(un=un,pairs=pairs))
  data.append((order,adj,lo,up))
 assert satisfiable(2*n,HC)is not None
 return E,first,last,L,U,data,HC,C,stats,D,B0
def realize(H,Q,S,D):
 E,first,last,L,U,data,HC,C,st,D0,B0=S;n=len(Q);D=set(D);K=len(H)
 R=satisfiable(n,[c for c in C if all(abs(x)-1 not in D for x in c)])
 HC=HC+[[p+1,n+p+1]for p in range(n)if p not in D]+[[-p-1,-n-p-1]for p in range(n)if p not in D]
 F=satisfiable(2*n,HC)
 assert (R is None)==(F is None)
 if R is None:return None
 # Construct an exact legal schedule with the selected endpoint bits.
 XY=[]
 for axis,(order,adj,lo,up)in enumerate(data):
  a=L[axis].copy();b=U[axis].copy()
  for p in range(n):
   if (F[p]>0)==(axis==0):a[first[p]]=max(a[first[p]],1)
   if (F[n+p]>0)==(axis==1):b[last[p]]=min(b[last[p]],B0[axis])
  for i in order:
   for j,d in adj[i]:a[j]=max(a[j],a[i]+d)
  assert all(a[i]<=b[i]for i in range(len(a)));XY.append(a)
 rec=[[]for p in range(n)]
 for k,(x,y,a,b)in enumerate(E):
  Xx,Xy=XY[0][2*k:2*k+2];Yx,Yy=(u+D0 for u in XY[1][2*k:2*k+2])
  assert a<=Xx<Xy<b<=Yy<Yx<K+a
  assert (Xx,Yx)not in ((0,D0),(D0+1,K+1))and(Xy,Yy)not in((0,D0),(D0+1,K+1))
  rec[x].append((Xx,Yx));rec[y].append((Xy,Yy))
 labels=[]
 for p in range(n):
  firstX=F[p]>0;lastY=F[n+p]>0
  start=(1,D0)if firstX else(0,D0+1);end=(D0+1,K)if lastY else(D0,K+1)
  x,y=0,D0;path=[(x,y)]
  for X,Y in [start]+rec[p]+[end,(D0+1,K+1)]:
   assert x<=X and y<=Y
   while x<X or y<Y:
    if x<X and y-x>1:x+=1
    else:assert y<Y;y+=1
    assert 1<=y-x<=K-1;path.append((x,y))
  assert (path[1][0]>0)==firstX and(path[-2][0]==D0+1)==lastY
  assert all(a in path for a in rec[p]);assert p in D or firstX!=lastY
  idx=tuple(path)
  labels.append(idx)
 assert len(set(labels))==n
 return labels
