from itertools import combinations
from functools import cmp_to_key
from pathlib import Path
import hashlib,json
from geometry import det,sub,orient,stock,greedy,hull,H0,Q0,Q1,Qall,Q9,W
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes'] and hashlib.sha256(b).hexdigest()==v['sha256']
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
def setup(H,Q):
 n=len(Q);E=[]
 assert all(orient(a,b,c) for a,b,c in combinations(H+Q,3))
 assert len(hull(H+Q))==6 and set(hull(H+Q))==set(H)
 for i,j in combinations(range(n),2):
  if orient(Q[i],Q[j],H[0])<0:i,j=j,i
  G=[h for h in range(6)if orient(Q[i],Q[j],H[h])<0]
  assert G==list(range(G[0],G[-1]+1))and 0 not in G and 3 in G
  a,b=G[0]-1,G[-1];assert 0<=a<=2 and 3<=b<=5 and 2<=b-a<=4
  E.append((i,j,a,b))
 def cmp(e,f):
  i,j,*_=e;p,q,*_=f
  d=det(sub(Q[j],Q[i]),sub(Q[q],Q[p]));return -(d>0)+(d<0)
 E.sort(key=cmp_to_key(cmp));m=len(E)*2;first=[None]*n;last=[None]*n;A=[[],[]];L=[[],[]];U=[[],[]]
 # common projection equals det(q-p,H0-H3) up to additive constant.
 key=lambda p:det(p,sub(H[0],H[3]))
 for k,(x,y,a,b)in enumerate(E):
  assert key(Q[x])<key(Q[y])
  for r,p in enumerate((x,y)):
   i=2*k+r
   if first[p]is None:first[p]=i
   if last[p]is not None:
    for j in range(2):A[j].append((last[p],i,0))
   last[p]=i;L[0].append(a);U[0].append(b-1);L[1].append(b-3);U[1].append(2+a)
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
   if lo[last[p]]>3:HC.append([sgn*(n+p+1)])
   if up[first[p]]<1 or lo[last[p]]>3:C.append([-sgn*(p+1)]);un.append(p)
   dp=[-10000000]*m;dp[first[p]]=0
   for i in order:
    for j,d in adj[i]:dp[j]=max(dp[j],dp[i]+d)
   for q in range(n):
    if dp[last[q]]>=3:
     assert p!=q
     if axis==0:assert key(Q[p])<key(Q[q])
     else:assert key(Q[q])<key(Q[p])
     HC.append([-sgn*(p+1),sgn*(n+q+1)])
     C.append([-sgn*(p+1),-sgn*(q+1)]);pairs.append((p,q))
  stats.append(dict(un=un,pairs=pairs))
  data.append((order,adj,lo,up))
 assert satisfiable(2*n,HC)is not None
 return E,first,last,L,U,data,HC,C,stats
def realize(H,Q,S,D):
 E,first,last,L,U,data,HC,C,st=S;n=len(Q);D=set(D)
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
   if (F[n+p]>0)==(axis==1):b[last[p]]=min(b[last[p]],3)
  for i in order:
   for j,d in adj[i]:a[j]=max(a[j],a[i]+d)
  assert all(a[i]<=b[i]for i in range(len(a)));XY.append(a)
 rec=[[]for p in range(n)]
 for k,(x,y,a,b)in enumerate(E):
  Xx,Xy=XY[0][2*k:2*k+2];Yx,Yy=(u+3 for u in XY[1][2*k:2*k+2])
  assert a<=Xx<Xy<b<=Yy<Yx<6+a
  assert (Xx,Yx)not in ((0,3),(4,7))and(Xy,Yy)not in((0,3),(4,7))
  rec[x].append((Xx,Yx));rec[y].append((Xy,Yy))
 labels=[]
 for p in range(n):
  firstX=F[p]>0;lastY=F[n+p]>0
  start=(1,3)if firstX else(0,4);end=(4,6)if lastY else(3,7)
  idx,path=greedy([start]+rec[p]+[end]);assert (path[1][0]>0)==firstX and(path[-2][0]==4)==lastY
  assert all(a in path for a in rec[p]);assert p in D or firstX!=lastY
  labels.append(idx)
 assert len(set(labels))==n
 return labels
def mindel(H,Q,S):
 n=len(Q)
 for k in range(n+1):
  for D in combinations(range(n),k):
   labels=realize(H,Q,S,D)
   if labels is not None:return k,D,labels
 raise AssertionError
def hull_hist(P,k):
 from collections import Counter
 return dict(sorted(Counter(len(hull(list(Q)))for Q in combinations(P,k)).items()))
A=json.loads((P/'counterexample.json').read_text());H=list(map(tuple,A['H']));Q=list(map(tuple,A['Q']))
h=hull_hist(H+Q,7);assert 7 not in h and sum(h.values())==792
S=setup(H,Q);assert S[-2]==[[-1],[-1,-6],[-3],[-3,-6],[1],[5,1]]
k,D,labels=mindel(H,Q,S);assert k==1 and D==(0,)
print('counterexample hist',h,'clauses',S[-2],'min-deletion',k,'witness',D,'labels',labels,flush=True)
for seed in range(12):
 H,*_=stock(6,3,seed);Q=H[6:];H=H[:6];S=setup(H,Q);k,D,labels=mindel(H,Q,S);assert k==0
 print('middle-stock',seed,'unit',[len(x['un'])for x in S[-1]],'pair',[len(x['pairs'])for x in S[-1]],'minbad',k,'central-labels',len(labels),flush=True)
print('MATCH: exact counterexample plus 12 full middle-stock schedules.')
