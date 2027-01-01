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


assert all(det(*T)>0 for T in combinations(P,3))
Z=[(Q[j],F(w)) for j,w in D['cell_weights']]
assert len(Z)==41 and sum(w for q,w in Z)==n-4
assert all(w>0 and all(det(a,b,q)!=0 for a,b in combinations(P,2)) and all(det(P[i-1],P[(i+1)%n],q)>0 for i in range(n)) for q,w in Z)
capchecks=0;trichecks=0
for u in range(n):
 for r in range(1,n-2):
  assert sum((w for q,w in Z if det(P[u-1],P[(u+r)%n],q)<0),F(0))==r-1
  capchecks+=len(Z)
for i,j,k in combinations(range(n),3):
 T=P[i],P[j],P[k];eh=sum(edge(a,b,n) for a,b in ((i,j),(j,k),(k,i)))
 assert sum((w for q,w in Z if all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))),F(0))==2-eh
 trichecks+=len(Z)
W,vis,rows=exact(tuple(range(n)));assert W is None
out={'n':n,'eligible_cells':len(Q),'distinct_signatures':len(S),'fractional_centers':len(Z),'cap_membership_checks':capchecks,
 'triangle_membership_checks':trichecks,'full_negative_states':vis,'full_distinct_rows':rows,'root_banks':[]}
for k in range(1,9):
 b=nodes=rs=0;neg=[];mmax=0
 for R in combinations(range(n),k):
  W,vis,L=exact(R)
  b+=1;nodes+=vis;rs+=L;mmax=max(mmax,vis)
  if W is None:neg.append(R)
 out['root_banks'].append({'roots':k,'banks':b,'nodes':nodes,'rowsets':rs,'maxnodes':mmax,'negative':neg})
 assert (k==8 and len(neg)==7) or (k<8 and not neg)
print(json.dumps(out,sort_keys=True))
