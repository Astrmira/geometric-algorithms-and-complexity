import json
from math import gcd
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
from functools import cmp_to_key
from pathlib import Path
def norm(X,Y,D):
 if D<0:X,Y,D=-X,-Y,-D
 g=gcd(gcd(abs(X),abs(Y)),D)
 return X//g,Y//g,D//g
def det(a,b,c):
 x,y,z=a;u,v,w=b;r,s,t=c
 return x*(v*t-w*s)-y*(u*t-w*r)+z*(u*s-v*r)
def line(a,b):
 x,y,z=a;u,v,w=b
 return y*w-z*v,z*u-x*w,x*v-y*u
def meet(p,q):
 a,b,c=p;u,v,w=q
 return norm(b*w-c*v,c*u-a*w,a*v-b*u)
def direction(a,b):
 return b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]
def half(v):return 0 if v[1]>0 or (v[1]==0 and v[0]>0) else 1
def polarcmp(a,b):
 h,k=half(a),half(b)
 if h!=k:return -1 if h<k else 1
 c=a[0]*b[1]-a[1]*b[0]
 return -1 if c>0 else 1 if c<0 else 0
def graph(P):
 n=len(P);ch={(i,j):{P[i],P[j]} for i,j in combinations(range(n),2)}
 crossinfo={}
 for i,j,k,l in combinations(range(n),4):
  q=meet(line(P[i],P[k]),line(P[j],P[l]))
  crossinfo.setdefault(q,[]).append((i,j,k,l))
  ch[i,k].add(q);ch[j,l].add(q)
 G=defaultdict(set)
 for (i,j),S in ch.items():
  axis=0 if P[i][0]*P[j][2]!=P[j][0]*P[i][2] else 1
  path=sorted(S,key=lambda q:F(q[axis],q[2]))
  for a,b in zip(path,path[1:]):G[a].add(b);G[b].add(a)
 order={p:sorted(S,key=cmp_to_key(lambda a,b:polarcmp(direction(p,a),direction(p,b)))) for p,S in G.items()}
 seen=set();faces=[];outside=0
 for p,S in order.items():
  for q in S:
   if (p,q) in seen:continue
   a,b=p,q;C=[]
   while (a,b) not in seen:
    seen.add((a,b));C.append(a)
    N=order[b];r=N[(N.index(a)-1)%len(N)]
    a,b=b,r
   assert (a,b)==(p,q)
   if det(C[0],C[1],C[2])>0:
    assert all(det(C[i-1],C[i],C[(i+1)%len(C)])>0 for i in range(len(C)))
    faces.append(C)
   else:outside+=1
 assert outside==1
 return G,order,faces,crossinfo
def mass(Z,C):
 return sum((w for Q,w in Z if all(det(a,b,Q)>0 for a,b in zip(C,C[1:]+C[:1]))),F(0))
def edge(i,j,n):return (i-j)%n in (1,n-1)

from math import lcm

from math import lcm
from functools import lru_cache
from collections import Counter
import random
rng=random.Random(761943)
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def inside(T,q):return all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))
def target(T,i,n):
 a,b,c=T
 if a<i<=b:return c
 if b<i<=c:return a
 return b
def constant_test(P,T):
 n=len(P);a,b,c=T
 pairs=[]
 for i,j,op in [(a,b,c),(b,c,a),(c,a,b)]:
  for v in {(i+1)%n,j}:
   K=sorted((v,op,(op+1)%n));assert len(set(K))==3
   C=[P[r] for r in K];pairs+=list(zip(C,C[1:]+C[:1]))
 # Constant size closed intersection, then an interior rational mean.
 V=set()
 for p,q in combinations(pairs,2):
  u=line(*p);v=line(*q)
  if u[0]*v[1]==u[1]*v[0]:continue
  r=meet(u,v)
  if all(det(*e,r)>=0 for e in pairs):V.add(r)
 V=sorted(V)
 for i,j,k in combinations(V,3):
  if det(i,j,k):
   q=center([i,j,k])
   assert all(det(*e,q)>0 for e in pairs)
   return q
 return None
def bank(P,limit_native=True):
 n=len(P);assert all(det(*T)>0 for T in combinations(P,3))
 _,_,C,X=graph(P);Q=[center(c) for c in C]
 A=[(i,j) for i in range(n) for j in range(n) if i not in (j,(j+1)%n)]
 ix={p:j for j,p in enumerate(A)}
 RT=[[P[r] for r in sorted((i,j,(j+1)%n))] for i,j in A]
 sig=[]
 for q in Q:
  assert inside(P,q) and all(det(a,b,q)!=0 for a,b in combinations(P,2))
  hit=[[] for i in range(n)]
  for h,t in enumerate(RT):
   if inside(t,q):hit[A[h][0]].append(A[h][1])
  assert all(len(z)==1 for z in hit)
  sig.append(tuple(z[0] for z in hit))
 assert len(set(sig))==len(Q)
 ES=[tuple(sorted(set(v))) for v in sig];allow={}
 for i,T in enumerate(ES):
  if len(T)!=3:continue
  assert T not in allow
  assert all(sig[i][v]==target(T,v,n) for v in range(n))
  allow[T]=i
  adjacent=any((a-b)%n in (1,n-1) for a,b in combinations(T,2))
  peripheral=Nnear(P,Q[i])
  assert adjacent==peripheral
 # Independent constant-time triple tests vs all physical chambers.
 tested=0
 for T in combinations(range(n),3):
  p=constant_test(P,T)
  assert (p is not None)==(T in allow),(n,T)
  if p is not None:
   assert all(det(a,b,p)!=0 for a,b in combinations(P,2))
   assert all(inside([P[r] for r in sorted((i,target(T,i,n),(target(T,i,n)+1)%n))],p) for i in range(n))
  tested+=1
 # Literal enumeration of ALL physical fan rows, including nonviable.
 row=[sum(1<<ix[i,j] for i,j in enumerate(z)) for z in sig]
 occ=[[] for p in A]
 for i,r in enumerate(row):
  t=r
  while t:
   b=t&-t;t-=b;occ[b.bit_length()-1].append(i)
 @lru_cache(None)
 def go(M):
  if not M:return ((),)
  B=None;t=M
  while t:
   b=t&-t;t-=b
   L=[i for i in occ[b.bit_length()-1] if row[i]&M==row[i]]
   if not L:return ()
   if B is None or len(L)<len(B):B=L
   if len(B)==1:break
  ans=[]
  for i in B:
   for V in go(M^row[i]):ans.append(tuple(sorted((i,)+V)))
  return tuple(ans)
 S=go((1<<len(A))-1);assert len(S)==len(set(S))
 physical=set();hist=Counter();corehist=Counter()
 for V in S:
  assert len(V)==n-2 and all(len(ES[i])==3 for i in V)
  TT=tuple(sorted(ES[i] for i in V));assert len(set(TT))==n-2
  physical.add(TT);hist[sum(not Nnear(P,Q[i]) for i in V)]+=1
  corehist[tuple(sorted(ES[i] for i in V if not Nnear(P,Q[i])))]+=1
 assert len(physical)==len(S)
 # Exact all allowed dual triangulations using interval split.
 @lru_cache(None)
 def dual(i,j):
  if j==i+1:return ((),)
  out=[]
  for u in range(i+1,j):
   T=(i,u,j)
   if T in allow:
    for L in dual(i,u):
     for R in dual(u,j):out.append(tuple(sorted(L+R+(T,))))
  return tuple(out)
 W=dual(0,n-1);assert len(W)==len(set(W)) and set(W)==physical
 # Independent root-apex permutation check for every dual triangulation,
 # and exact triangle loads of its actual physical reps.
 tv=[list(t) for t in combinations(P,3)]
 directtests=0
 for TT in W:
  for i in range(n):
   assert sorted(target(T,i,n) for T in TT)==[j for j in range(n) if i not in (j,(j+1)%n)]
  # Full triangle checks on all if small, or first 100 if many;
  # fan membership exact on every row.
  if len(W)<=100 or directtests<100*len(tv):
   assert all(sum(inside(t,Q[allow[T]]) for T in TT)==1 for t in tv)
   directtests+=len(tv)
 # DP of just hist without enumerating all triangulations.
 @lru_cache(None)
 def counts(i,j):
  if j==i+1:return (1,)
  Z=[0]*(j-i)
  for u in range(i+1,j):
   T=(i,u,j)
   if T not in allow:continue
   k=int(not Nnear(P,Q[allow[T]]))
   for a,p in enumerate(counts(i,u)):
    for b,q in enumerate(counts(u,j)):
     if a+b+k<len(Z):Z[a+b+k]+=p*q
     else:assert p*q==0
  return tuple(Z)
 cc=counts(0,n-1)
 assert all(x==hist[i] for i,x in enumerate(cc))
 coretri=sorted(T for T,i in allow.items() if not Nnear(P,Q[i]));pertri=set(allow)-set(coretri)
 prescriptions=0
 if len(coretri)<=12:queries=[R for k in range(len(coretri)+1) for R in combinations(coretri,k)]
 else:queries=list(corehist)+list(combinations(coretri,2))
 for J in queries:
  J=tuple(sorted(J));JS=set(J);L=len(J)
  @lru_cache(None)
  def exactcounts(a,b):
   if b==a+1:return (1,)+(0,)*L
   Z=[0]*(L+1)
   for i in range(a+1,b):
    T=(a,i,b)
    if T not in pertri and T not in JS:continue
    off=int(T in JS)
    for r,x in enumerate(exactcounts(a,i)):
     if not x:continue
     for s,y in enumerate(exactcounts(i,b)):
      if r+s+off<=L:Z[r+s+off]+=x*y
   return tuple(Z)
  assert exactcounts(0,n-1)[L]==corehist[J],(n,J)
  prescriptions+=1
 if n>=4:assert hist[0]==n*2**(n-4)//2
 else:assert hist[0]==1
 return {'n':n,'cells':len(Q),'allowed_triples':len(allow),'core_triples':sum(not Nnear(P,Q[i]) for i in allow.values()),'triple_tests':tested,
 'physical_solutions':len(S),'physical_search_states':go.cache_info().misses,'dual_interval_states':dual.cache_info().misses,'direct_triangle_checks':directtests,
 'root_apex_checks':len(W)*n,'exact_core_prescriptions':prescriptions,'hist':dict(sorted(hist.items())),'max_cross_multiplicity':max(map(len,X.values()),default=0)}
def Nnear(P,q):
 n=len(P)
 if n==3:return True
 return any(det(P[i-1],P[(i+1)%n],q)<0 for i in range(n))
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[bank([(*p,1) for p in X]) for X in D['stocks']]
for n in range(3,12):
 for j in range(2):
  xs=sorted(rng.sample(range(1,100000),n));out.append(bank([(x,x*x,1) for x in xs]))
for a in [ [(3,0),(2,2),(0,3),(-2,2)],[(5,0),(4,3),(3,4),(0,5),(-3,4),(-4,3)],[(5,0),(3,4),(0,5)] ]:
 out.append(bank([(*p,1) for p in a]+[(-x,-y,1) for x,y in a]))
print(json.dumps({'stocks':len(out),'banks':out,'totals':{k:sum(v[k] for v in out) for k in ['cells','allowed_triples','core_triples','triple_tests','physical_solutions','physical_search_states','dual_interval_states','direct_triangle_checks','root_apex_checks','exact_core_prescriptions']},'total_hist':dict(sum((Counter(v['hist']) for v in out),Counter()))},sort_keys=True))
