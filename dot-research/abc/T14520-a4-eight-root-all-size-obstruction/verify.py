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


# Literal rational split of original vertex 0, with insertion index 1.
oldP=P[:];oldQ=Q[:];oldS=S[:];oldn=n;u0=7
D0=2**256
ux,uy,_=oldP[u0];wx,wy,_=oldP[u0+1];dx,dy=wx-ux,wy-uy
Pnew=[(D0*D0*x,D0*D0*y,1) for x,y,z in oldP]
Pnew.insert(u0+1,(D0*D0*ux+D0*dx+dy,D0*D0*uy+D0*dy-dx,1))
assert all(det(*T)>0 for T in combinations(Pnew,3))
def scale(p):return norm(p[0]*D0*D0,p[1]*D0*D0,p[2])
Qoldscaled=[scale(p) for p in oldQ]
Z0=[(scale(oldQ[j]),F(w)) for j,w in D['cell_weights']]
N=len(Pnew)
x=meet(line(Pnew[u0-1],Pnew[u0+1]),line(Pnew[u0],Pnew[u0+2]))
T=2**768;p=Qoldscaled[0]
q=norm((T-1)*x[0]*p[2]+p[0]*x[2],(T-1)*x[1]*p[2]+p[1]*x[2],T*x[2]*p[2])
CH=list(combinations(Pnew,2));E=[(Pnew[i-1],Pnew[(i+1)%N]) for i in range(N)]
assert all(all(det(a,b,p)!=0 for a,b in CH) and all(det(a,b,p)>0 for a,b in E) for p in Qoldscaled+[q])
def sig(P,p):
 n=len(P);out=[]
 for u in range(n):
  C=[]
  for i in range(n):
   if u in ((i-1)%n,i,(i+1)%n,(i+2)%n):continue
   t=P[u],P[i],P[(i+1)%n]
   if all(det(a,b,p)>0 for a,b in zip(t,t[1:]+t[:1])):C.append(i)
  assert len(C)==1;out.extend(C)
 return tuple(out)
newSig=[sig(Pnew,p) for p in Qoldscaled+[q]]
# Check full fractional continuous feasibility directly on all root fans and exact cluster ear mass.
Z=Z0+[(q,F(1))]
assert sum(w for p,w in Z)==N-4
assert all(all(det(a,b,p)!=0 for a,b in CH) and all(det(a,b,p)>0 for a,b in E) for p,w in Z)
for u in range(N):
 for i in range(N):
  if u in ((i-1)%N,i,(i+1)%N,(i+2)%N):continue
  t=Pnew[u],Pnew[i],Pnew[(i+1)%N]
  assert sum((w for p,w in Z if all(det(a,b,p)>0 for a,b in zip(t,t[1:]+t[:1]))),F(0))==1
H=Pnew[u0-1],Pnew[u0+2]
assert sum(w for p,w in Z if det(*H,p)<0)==1 and det(*H,q)<0
assert all(det(*H,p)>0 for p in Qoldscaled)
# Every new ≤6-root set inherits an actual old matching by mapping clone 1 to 0.
from functools import lru_cache
@lru_cache(None)
def get(R):
 W,vis,L=exact(R)
 assert W is not None
 return W
banks=[]
for k in range(1,8):
 b=checks=0
 for R in combinations(range(N),k):
  R0=tuple(sorted({u if u<=u0 else u-1 for u in R}))
  I=get(R0)+[len(Qoldscaled)]
  assert len(I)==N-4
  for u in R:
   want={i for i in range(N) if u not in ((i-1)%N,i,(i+1)%N,(i+2)%N)}
   assert {newSig[j][u] for j in I}==want
   checks+=len(I)
  b+=1
 banks.append({'k':k,'banks':b,'actual_sector_checks':checks})
# Independently evaluate exact seven-root infeasibility on the physical split itself.
P=Pnew;n=N;Q,S=sector_signatures(P)
R=tuple(u if u<=u0 else u+1 for u in (0,1,2,3,4,5,6,11))
W,vis,L=exact(R)
assert W is None
print(json.dumps({'old_n':oldn,'new_n':N,'old_eligible_cells':len(oldQ),'new_eligible_cells':len(Q),
 'preserved_old_actual_points':len(Qoldscaled),'bank':banks,'old_witness_cache_misses':get.cache_info().misses,
 'fractional_support_count':len(Z),'new_negative_roots':R,'new_negative_rows':L,'new_negative_exact_dfs_states':vis,
 'strict_old_points_new_chord_checks':(len(Qoldscaled)+1)*len(CH)},sort_keys=True))
