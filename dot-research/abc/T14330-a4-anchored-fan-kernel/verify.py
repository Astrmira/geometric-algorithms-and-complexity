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
  assert q not in crossinfo
  crossinfo[q]=(i,j,k,l)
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
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
P=[(*q,1) for q in D["points"]];n=len(P)
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def sector_signatures(P):
 n=len(P)
 _,_,C,X=graph(P)
 ear=[(P[i-1],P[(i+1)%n]) for i in range(n)]
 Q=[center(c) for c in C];Q=[q for q in Q if all(det(a,b,q)>0 for a,b in ear)]
 S=[]
 for q in Q:
  sig=[]
  for u in range(n):
   hit=[]
   for i in range(n):
    j=(i+1)%n
    if u in ((i-1)%n,i,j,(i+2)%n):continue
    if det(P[u],P[i],q)>0 and det(P[i],P[j],q)>0 and det(P[j],P[u],q)>0:hit.append(i)
   assert len(hit)==1,(u,q,hit)
   sig.append(hit[0])
  S.append(tuple(sig))
 assert len(S)==len(set(S))
 return Q,S
Q,S=sector_signatures(P)
from functools import lru_cache
import time
def exact(R,return_witness=False):
 n=len(P);A=[(u,i) for u in R for i in range(n) if u not in ((i-1)%n,i,(i+1)%n,(i+2)%n)]
 ix={p:j for j,p in enumerate(A)}
 L={}
 for j,z in enumerate(S):
  mask=sum(1<<ix[u,z[u]] for u in R)
  L.setdefault(mask,j)
 rows=sorted(L)
 containing=[[] for p in A]
 for row in rows:
  r=row
  while r:
   b=r&-r;r-=b;containing[b.bit_length()-1].append(row)
 @lru_cache(None)
 def run(M):
  if not M:return ()
  B=None;h=M
  while h:
   b=h&-h;h-=b
   C=[r for r in containing[b.bit_length()-1] if r&M==r]
   if not C:return None
   if B is None or len(C)<len(B):B=C
   if len(B)==1:break
  for r in B:
   z=run(M^r)
   if z is not None:return (r,)+z
  return None
 ans=run((1<<len(A))-1)
 if ans is not None:
  assert len(ans)==n-4
  w=[L[r] for r in ans]
  for u in R:assert len({S[j][u] for j in w})==n-4
 else:w=None
 return w,run.cache_info().misses,len(rows)


from functools import lru_cache
import random
rng=random.Random(893731)
def central(n,u):
 return {i for i in range(n) if u not in ((i-1)%n,i,(i+1)%n,(i+2)%n)}
def kernel(P,S,R,cache):
 n=len(P);common=set.intersection(*(central(n,u) for u in R))
 row0={tuple(z[u] for u in R) for z in S if all(z[u] not in common for u in R)}
 W=tuple(sorted({(u+d)%n for u in R for d in range(-2,3)}))
 assert 5<=len(W)<=5*len(R)
 if W not in cache:cache[W]=sector_signatures([P[j] for j in W])
 Qw,Sw=cache[W];pos={v:i for i,v in enumerate(W)}
 preserved={j:W[j] for j in range(len(W)) if W[(j+1)%len(W)]==(W[j]+1)%n}
 exceptional=set.union(*(central(n,u) for u in R))-common
 assert exceptional<=set(preserved.values())
 # Root proximal edge identities must agree in W; every merged edge is common.
 for u in R:
  L={preserved[j] for j in central(len(W),pos[u]) if j in preserved}
  assert L==(central(n,u)&set(preserved.values()))
  assert all(j in central(len(W),pos[u]) for j in range(len(W)) if j not in preserved)
 row1=set()
 for z in Sw:
  raw=tuple(z[pos[u]] for u in R)
  if all(j in preserved and preserved[j] not in common for j in raw):
   row1.add(tuple(preserved[j] for j in raw))
 assert row0==row1,(n,R,W,row0-row1,row1-row0)
 return len(W),len(row0),sum(W[j] not in range(n) for j in range(len(W)))
stat={'stocks':0,'kernel_banks':0,'strict_reduction_banks':0,'sum_W_sizes':0,'residual_signature_counts':0,'distinct_W':0,'anchor_by_size':[],'fractional_anchor_failures':[]}
def test_kernel(P,S,Rs):
 n=len(P);cache={}
 for R in Rs:
  w,L,_=kernel(P,S,R,cache);stat['kernel_banks']+=1
  stat['strict_reduction_banks']+=w<n;stat['sum_W_sizes']+=w;stat['residual_signature_counts']+=L
 stat['distinct_W']+=len(cache);stat['stocks']+=1
oldP=P[:];oldS=S[:];oldQ=Q[:]
test_kernel(P,S,[R for k in range(1,5) for R in combinations(range(n),k)])
# All anchored examples through 4 roots and exact unanchored witnesses.
def anchored(R):
 n=len(P);C=set.intersection(*(central(n,u) for u in R))
 A=[(u,i) for u in R for i in sorted(central(n,u)-C)];ix={p:j for j,p in enumerate(A)}
 L={}
 for j,z in enumerate(S):
  if any(z[u] in C for u in R):continue
  mask=sum(1<<ix[u,z[u]] for u in R);L.setdefault(mask,j)
 rows=sorted(L);col=[[] for p in A]
 for row in rows:
  r=row
  while r:
   b=r&-r;r-=b;col[b.bit_length()-1].append(row)
 @lru_cache(None)
 def dfs(M):
  if not M:return ()
  B=None;h=M
  while h:
   b=h&-h;h-=b
   D=[r for r in col[b.bit_length()-1] if r&M==r]
   if not D:return None
   if B is None or len(D)<len(B):B=D
   if len(B)==1:break
  for r in B:
   z=dfs(M^r)
   if z is not None:return (r,)+z
  return None
 ans=dfs((1<<len(A))-1)
 if ans is not None:assert len(ans)==n-4-len(C)
 return ans is not None,dfs.cache_info().misses,C
for k in range(1,5):
 b=states=0;bad=[]
 for R in combinations(range(n),k):
  ok,vis,C=anchored(R);b+=1;states+=vis
  if not ok:
   W,vis,rows=exact(R);assert W is not None
   L=sorted({tuple(z[u] for u in R) for z in S if all(z[u] not in C for u in R)})
   bad.append(list(R))
   if R==(7,8,9,10):forced=((11,5,6,6),(10,10,11,5));labels=((0,11),(3,5));missing=(9,11,5,7)
   elif R==(9,10,11,12):forced=((0,7,8,8),(12,12,0,7));labels=((0,0),(3,7));missing=(11,0,7,9)
   else:raise AssertionError(R)
   for z,(i,t) in zip(forced,labels):assert [row for row in L if row[i]==t]==[z]
   want=[central(n,u)-C-{z[i] for z in forced} for i,u in enumerate(R)]
   assert all(len(w)==1 for w in want) and tuple(next(iter(w)) for w in want)==missing and missing not in L
   stat['fractional_anchor_failures'].append({'R':R,'common':sorted(C),'rows':L,'forced':forced,'missing':missing,
      'unanchored_physical_signature_witness':[tuple(S[j][u] for u in R) for j in W]})
 stat['anchor_by_size'].append({'roots':k,'banks':b,'states':states,'bad':bad})
# Additional highly nonuniform 17 and 20 stocks, short clustered root banks plus random.
for n in (17,20):
 while True:
  xx=sorted(rng.sample(range(1,400000),n));P=[(x,x*x+rng.randrange(-5,6),1) for x in xx]
  if not all(det(*T)>0 for T in combinations(P,3)):continue
  X=[meet(line(P[i],P[k]),line(P[j],P[l])) for i,j,k,l in combinations(range(n),4)]
  if len(X)==len(set(X)):break
 Q,S=sector_signatures(P)
 Rset=set()
 for i in range(n):
  for k in range(1,5):Rset.add(tuple(sorted({(i+j)%n for j in range(k)})))
 for k in range(2,5):
  for j in range(15):Rset.add(tuple(sorted(rng.sample(range(n),k))))
 test_kernel(P,S,sorted(Rset))
print(json.dumps(stat,sort_keys=True))
