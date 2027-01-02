#!/usr/bin/env python3
from math import comb
from functools import lru_cache
from itertools import combinations
import json
def orient(a,b,c):
 return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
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

@lru_cache(None)
def paths(p,q):
 if not p or not q:return ('',)
 return tuple('L'+w for w in paths(p,q-1))+tuple('R'+w for w in paths(p-1,q))
def join(L,T):
 D=max(x for x,y in L)-min(x for x,y in T)+1
 M=max(y for x,y in L)-min(y for x,y in T)+1
 internal=[(b[1]-a[1],b[0]-a[0]) for P in (L,T) for a,b in combinations(P,2)]
 while True:
  B=[(x+D,y+M) for x,y in T]
  cross=[(b[1]-a[1],b[0]-a[0]) for a in L for b in B]
  if all(v*d<u*e for v,e in cross for u,d in internal):return L+B
  D*=2
def full(p,q):
 if not p or not q:return [(0,0)]
 return join(full(p,q-1),full(p-1,q))
def make(p,q):
 L=[(t,(2*q+1)*t-t*t) for t in range(q)]
 return join(L,full(p-1,q))
stats=dict(aggregate_families=0,aggregate_parents=0,capped_positive=0,uncapped_positive=0,
           physical_families=0,physical_assignments=0,physical_points=0,physical_rank_pairs=0)
samples=[]
for p in range(2,10):
 for q in range(1,10):
  P=paths(p-1,q);n=q+len(P);K=p+q+2
  h=[0]+[j+1 for j in range(1,q)]+[q+1+w.count('R') for w in P]
  cm=[0]+list(range(1,q))+[q]*len(P)
  no=[K-x-1 for x in h]
  yes=[min(K-x-1,q+2-y) for x,y in zip(h,cm)]
  no2=[0]+[e+1 for e in no[1:]]
  yes2=[0]+[min(K-h[j],q+2-cm[j]) for j in range(1,n)]
  g0=sum(no2)-sum(no);g1=sum(yes2)-sum(yes)
  assert g0==comb(p+q-1,p-1)-p-2
  assert g1==comb(p+q-2,p-1)-q-2
  assert all(e>=1 for e in no+yes)
  stats["aggregate_families"]+=1;stats["aggregate_parents"]+=n
  stats["capped_positive"]+=int(g1>0);stats["uncapped_positive"]+=int(g0>0)
for p,q in [(2,2),(3,2),(3,3),(4,2)]:
 P=make(p,q);U,V=rank(P);n=len(P);K=p+q+2
 assert max(map(max,U))==p and max(map(max,V))==q
 h=[0]+[max(U[i][j]+V[i][j] for i in range(j)) for j in range(1,n)]
 cm=[0]+[max(V[i][j] for i in range(j)) for j in range(1,n)]
 assert h==[0]+[j+1 for j in range(1,q)]+[q+1+w.count('R') for w in paths(p-1,q)]
 assert cm==[0]+list(range(1,q))+[q]*(n-q)
 for j in range(1,n):
  assert [i for i in range(j) if U[i][j]+V[i][j]==h[j]]==[0]
 s={"p":p,"q":q,"parents":P,"h":h,"counts":{}}
 for cap in (False,True):
  for pure in (False,True):
   es=[]
   for j in range(n):
    if j==0:e=0 if pure else (q+2 if cap else K-1)
    else:
     e=K-h[j]-1+int(pure)
     if cap:e=min(e,q+2-cm[j])
    es.append(e)
   R=max(abs(v) for p0 in P for v in p0);M=1000*(R+1)*(max(es)+1)**4
   Q=[];ids=[]
   for i,(x,y) in enumerate(P):
    for t in range(es[i]+1):
     Q.append((M*x+t,M*y-t*t));ids.append((i,t))
   uu,vv=rank(Q)
   for i,j in combinations(range(len(Q)),2):
    u,s0=ids[i];v,t=ids[j]
    if u==v:assert uu[i][j]==1 and vv[i][j]==t-s0
    else:assert uu[i][j]==U[u][v]+int(s0<es[u]) and vv[i][j]==V[u][v]+t
    stats["physical_rank_pairs"]+=1
   ur,_=rank(sorted((-y,x) for x,y in Q))
   assert max(map(max,uu))<=p+1 and max(map(max,ur))<=q+1
   assert max(uu[i][j]+vv[i][j] for i,j in combinations(range(len(Q)),2))<=K
   if cap:assert max(map(max,vv))<=q+2
   s["counts"][f"cap{int(cap)}-firstpure{int(pure)}"]=len(Q)
   stats["physical_assignments"]+=1;stats["physical_points"]+=len(Q)
 assert s["counts"]["cap0-firstpure1"]-s["counts"]["cap0-firstpure0"]==comb(p+q-1,p-1)-p-2
 assert s["counts"]["cap1-firstpure1"]-s["counts"]["cap1-firstpure0"]==comb(p+q-2,p-1)-q-2
 samples.append(s);stats["physical_families"]+=1
print(json.dumps({"stats":stats,"samples":samples},sort_keys=True,separators=(",",":")))
