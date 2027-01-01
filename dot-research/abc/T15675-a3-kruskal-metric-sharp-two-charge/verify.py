from itertools import combinations
from collections import defaultdict
from random import Random
from fractions import Fraction as F
import json
def normedge(a,b):return tuple(sorted((a,b)))
def edges(n):return list(combinations(range(n),2))
def adj(n,E):
 L=[[]for _ in range(n)]
 for a,b in E:L[a].append(b);L[b].append(a)
 return [sorted(v)for v in L]
def nav(D,E):
 n=len(D);L=adj(n,E)
 return all(any(D[u][t]<D[s][t]for u in L[s])for s in range(n)for t in range(n)if s!=t)
def path(D,L,s,t):
 V=[s]
 while s!=t:
  s=min((u for u in L[s]if D[u][t]<D[s][t]),key=lambda u:(D[u][t],u));assert s not in V;V.append(s)
 return V
def connected(L,A):
 x=next(iter(A));S={x};Q=[x]
 while Q:
  u=Q.pop()
  for v in L[u]:
   if v in A and v not in S:S.add(v);Q.append(v)
 return S==A
def kruskal(D,E,order=None):
 n=len(D);co=[{i}for i in range(n)];T=set()
 for a,b in (order if order is not None else sorted(E,key=lambda e:(D[e[0]][e[1]],e))):
  A,B=co[a],co[b]
  if A is B:continue
  T.add((a,b));C=A|B
  for x in C:co[x]=C
 return T
def sq(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def dm(P,f):return [[f(a,b)for b in P]for a in P]
stats=defaultdict(int);types=defaultdict(lambda:defaultdict(int));samples=[]
def audit(D,E,kind,tag=None,tie_seed=0,squared=False):
 n=len(D);E=set(E);allE=edges(n);L=adj(n,E);assert nav(D,E)
 assert all(D[i][i]==0 for i in range(n))and all(D[i][j]==D[j][i]>0 for i,j in allE)
 if not squared:
  assert all(D[i][j]<=D[i][k]+D[k][j]for i in range(n)for j in range(n)for k in range(n))
 order=list(allE);rng=Random(tie_seed);rng.shuffle(order);order.sort(key=lambda e:D[e[0]][e[1]]) # arbitrary within ties
 co=[{i}for i in range(n)];T=set();S=set();part=set();partners={};events=[]
 for a,b in order:
  A,B=co[a],co[b]
  if A is B:continue
  r=D[a][b];e=(a,b);T.add(e)
  assert connected(L,A)and connected(L,B)
  XX={f for f in E if (f[0]in A and f[1]in B)or(f[1]in A and f[0]in B)}
  assert XX and not XX&part;part.update(XX)
  U=[u for u in L[a]if D[u][b]<r];V=[v for v in L[b]if D[v][a]<r]
  assert U and V and all(u in B for u in U)and all(v in A for v in V)
  # Entire actual navigation path for processed metric edge lies in partial union, after first step in target child.
  Q=path(D,L,a,b);W=path(D,L,b,a)
  assert set(Q[1:])<=B and set(W[1:])<=A
  stats['actual_merge_path_steps']+=len(Q)+len(W)-2
  if e in E:
   S.add(e);choose=e
  else:
   u=min(U,key=lambda u:(D[a][u],u));v=min(V,key=lambda v:(D[b][v],v))
   f,g=normedge(a,u),normedge(b,v);assert f!=g and f in XX and g in XX
   for x,y in(f,g):assert r<=D[x][y]<(4 if squared else 2)*r
   choose,other=sorted((f,g),key=lambda f:(D[f[0]][f[1]],f));S.add(choose);partners[choose]=other
   stats['missing_merge_pairs']+=1
  C=A|B
  for x in C:co[x]=C
  assert connected(L,C)
  events.append(dict(edge=e,r=r,edge_in_G=e in E,cross_edges=sorted(XX),selected=choose,partner=partners.get(choose)))
  stats['merge_events']+=1;stats['cross_edges_accounted']+=len(XX)
  stats['component_connectivity_checks']+=3
 assert len(T)==len(S)==n-1 and part==E and connected(adj(n,S),set(range(n)))
 assert T==kruskal(D,set(allE),order=order)
 assert T&E<=S and set(partners)==S-T
 R=E-S;TG=kruskal(D,E);RT=E-TG
 b=len(E)-n+1;assert len(R)==len(RT)==b and len(T-E)<=b
 assert len(set(partners.values()))==len(partners) and set(partners.values())<=R
 assert all(D[a][c]<=D[u][v]for (a,c),(u,v)in partners.items())
 bad={e for e in E if any(k not in e and max(D[e[0]][k],D[e[1]][k])<D[e[0]][e[1]] for k in range(n))}
 assert bad<=E-T and len(E-T)<=2*b
 if squared:
  gab={e for e in E if any(k not in e and D[e[0]][k]+D[e[1]][k]<=D[e[0]][e[1]]for k in range(n))}
  assert gab<=bad
 # Independent all-threshold domination (equivalent to every nonnegative nondecreasing price).
 for h in sorted(set(D[a][c]for a,c in allE)):
  cnt=lambda X:sum(D[a][c]>=h for a,c in X)
  assert cnt(E-T)<=2*cnt(R)<=2*cnt(RT)
  stats['threshold_weight_controls']+=1
 for k in(1,2,3): # exact powers of metric price, or even powers in squared Euclidean
  cost=lambda X:sum(D[a][c]**k for a,c in X)
  assert cost(E-T)<=2*cost(R)<=2*cost(RT)
  stats['power_weight_controls']+=1
 types[kind]['runs']+=1;types[kind]['labels']+=n;types[kind]['beta']+=b;types[kind]['missing_T']+=len(T-E);types[kind]['nonRNG']+=len(bad)
 if tag:
  samples.append(dict(tag=tag,n=n,E=len(E),beta=b,missing_T=len(T-E),nonRNG=len(bad),T=sorted(T),S=sorted(S),TG=sorted(TG),weight2_nonRNG=sum(D[a][c]for a,c in bad),weight2_RT=sum(D[a][c]for a,c in RT),events=events))
# Exact rectangles: bad length and weighted constant sharp, even across all tie orders.
P=[(0,0),(2,0),(2,1),(0,1)];D=dm(P,sq);rect={(0,2),(1,3),(0,3),(1,2)}
for trial in range(8):audit(D,rect,'Euclidean','rectangle-sharp'if trial==0 else None,trial,True)
P=[(65,-100),(-63,-24),(-65,-50),(-7,-39),(80,20),(29,18)]
cross={(0,3),(1,2),(1,3),(4,5),(2,5),(3,4)};D=dm(P,sq)
audit(D,cross,'Euclidean','six-unique-crossing',0,True)
# Independent exact four-row free/restricted crossing example proof.
rr=[frozenset(normedge(s,i)for i in range(6)if D[i][t]<D[s][t])for s in range(6)for t in range(6)if s!=t]
M=set(e for r in rr if len(r)==1 for e in r);R=set(r for r in rr if not r&M);Z=[r for r in R if not any(q<r for q in R)]
assert M=={(0,3),(1,2),(1,3),(4,5)}
C=set().union(*Z);opts=[set(z)for z in combinations(C,2)if all(set(z)&r for r in Z)]
assert opts==[{(2,5),(3,4)}] and not any(all(e in r for r in Z)for e in C)
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def det4(a,b,c,d):
 u=[(p[0]-d[0],p[1]-d[1],sq(p,d))for p in(a,b,c)];(a,b,c),(d,e,f),(g,h,i)=u
 return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
assert len(set(D[i][j]for i,j in edges(6)))==15 and all(ori(*z)for z in combinations(P,3))and all(det4(*z)for z in combinations(P,4))
assert ori(P[2],P[5],P[1])*ori(P[2],P[5],P[3])<0 and ori(P[1],P[3],P[2])*ori(P[1],P[3],P[5])<0
def delok(e):
 a,b=e;p,q=P[a],P[b];v=(q[0]-p[0],q[1]-p[1]);w=(-v[1],v[0]);lo=hi=None
 for k,z in enumerate(P):
  if k in e:continue
  h=(z[0]-p[0],z[1]-p[1]);A=sum(h[i]*(h[i]-v[i])for i in(0,1));B=2*sum(h[i]*w[i]for i in(0,1));assert B
  if B>0:hi=F(A,B)if hi is None else min(hi,F(A,B))
  else:lo=F(A,B)if lo is None else max(lo,F(A,B))
 return lo is None or hi is None or lo<hi
DE={e for e in edges(6)if delok(e)}
assert {(2,5),(3,4)}==cross-DE and M|{(0,4),(2,3),(3,5)}<=DE
assert all(r&(M|{(0,4),(2,3),(3,5)})for r in rr)
# Several true metric families including shortest-path metrics, l1, l∞ and Euclidean.
rng=Random(60917)
for kind in ('Euclidean','l1','linf','shortestpath','near-equilateral'):
 for trial in range(50):
  n=rng.randrange(4,17)
  if kind in ('Euclidean','l1','linf'):
   P=[]
   while len(P)<n:
    d=2+trial%3
    z=tuple(rng.randrange(-5,6)for _ in range(d))if trial%2 else tuple(rng.randrange(-200,201)for _ in range(d))
    if z not in P:P.append(z)
   fun={'Euclidean':sq,'l1':lambda a,b:sum(abs(x-y)for x,y in zip(a,b)),'linf':lambda a,b:max(abs(x-y)for x,y in zip(a,b))}[kind]
   D=dm(P,fun)
  else:
   D=[[0]*n for _ in range(n)]
   for i,j in edges(n):D[i][j]=D[j][i]=rng.randrange(1,31)if kind=='shortestpath'else rng.randrange(100,200)
   if kind=='shortestpath':
    for k in range(n):
     for i in range(n):
      for j in range(n):D[i][j]=min(D[i][j],D[i][k]+D[k][j])
  E=set(edges(n));order=list(E);rng.shuffle(order)
  for e in order[:(len(order)if trial%3 else len(order)//3)]:
   E.remove(e)
   if not nav(D,E):E.add(e)
  for k in range(3):
   audit(D,E,kind,tie_seed=100*trial+k,squared=(kind=='Euclidean'))
print(json.dumps(dict(stats=dict(stats),metric_families={k:dict(v)for k,v in types.items()},samples=samples),indent=2,sort_keys=True))