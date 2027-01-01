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
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
P=[(x,y,1) for x,y in D["points"]];n=len(P)
Z=[(tuple(Q),F(w)) for Q,w in D["cert"]];Z=[(norm(*Q),w) for Q,w in Z]
assert sum(w for Q,w in Z)==n-4
assert all(det(P[i],P[j],P[k])>0 for i,j,k in combinations(range(n),3))
assert all(det(P[i],P[j],Q)!=0 for i,j in combinations(range(n),2) for Q,w in Z)
G,order,faces,crossinfo=graph(P)
M=n*(n-3)//2;X=len(crossinfo)
assert len(faces)==1+M+X
angle={};ear=0;wedge_tests=0
for x,(i,j,k,l) in crossinfo.items():
 S=(i,j,k,l)
 # Determine endpoint ray for every outgoing neighbor; cyclic order of rays is same as polygon.
 at=[]
 for y in order[x]:
  z=direction(x,y)
  I=[i for i in S if direction(x,P[i])[0]*z[1]==direction(x,P[i])[1]*z[0] and direction(x,P[i])[0]*z[0]+direction(x,P[i])[1]*z[1]>0]
  assert len(I)==1;at.append(I[0])
 assert len(at)==4
 angles=[]
 for u in range(4):
  v=(u+1)%4;a,b=at[u],at[v]
  T=[x,P[a],P[b]]
  assert det(*T)>0
  t=1-F(int(edge(a,b,n)),2)-mass(Z,T)/2
  assert 0<=t<=1
  angle[x,order[x][u],order[x][v]]=t;angles.append(t);wedge_tests+=1
 assert all(angles[u]+angles[(u+1)%4]==1 for u in range(4))
 # Crossing includes an ear chord iff the cyclic four endpoints contain three consecutive vertices.
 if (i-k)%n in (2,n-2) or (j-l)%n in (2,n-2):
  assert all(t==F(1,2) for t in angles);ear+=1
masses=[];positive=0;curv_tests=0
for C in faces:
 total=F(0)
 for i,x in enumerate(C):
  prev=C[i-1];nxt=C[(i+1)%len(C)]
  if x in crossinfo:total+=angle[x,nxt,prev]
  else:
   j=P.index(x)
   hit=sum(int(p in P and edge(j,P.index(p),n)) for p in (prev,nxt))
   assert hit in (0,1)
   total+=F(hit,4)
 pred=2*(len(C)-2-total)
 m=mass(Z,C)
 assert pred==m and pred>=0
 masses.append(m);positive+=m>0;curv_tests+=len(C)
assert sum(masses)==n-4

from math import lcm
from collections import deque
# Eligible cells by their exact centroid sign against singleton ear chords.
def center(C):
 x=sum(F(p[0],p[2]) for p in C)/len(C);y=sum(F(p[1],p[2]) for p in C)/len(C)
 D=lcm(x.denominator,y.denominator);return norm(int(x*D),int(y*D),D)
Cen=[center(C) for C in faces]
earlines=[(P[(i-1)%n],P[(i+1)%n]) for i in range(n)]
elig=[j for j,Q in enumerate(Cen) if all(det(a,b,Q)>0 for a,b in earlines)]
colors={j:sum(det(P[a],P[b],Cen[j])>0 for a,b in combinations(range(n),2) if not edge(a,b,n))%2 for j in elig}
sector={}
for j,C in enumerate(faces):
 for i,x in enumerate(C):sector[x,C[(i+1)%len(C)],C[i-1]]=j
adj={c:defaultdict(list) for c in (0,1)}
E={0:[],1:[]};ei_count=0
for x in crossinfo:
 U=order[x]
 S=[sector[x,U[i],U[(i+1)%4]] for i in range(4)]
 if not all(j in colors for j in S):continue
 assert colors[S[0]]==colors[S[2]] and colors[S[1]]==colors[S[3]] and colors[S[0]]!=colors[S[1]]
 for i in (0,1):
  c=colors[S[i]];a,b=S[i],S[i+2]
  w=1-angle[x,U[i],U[(i+1)%4]]
  assert w==1-angle[x,U[i+2],U[(i+3)%4]]
  e=len(E[c]);E[c].append((a,b,w,x));adj[c][a].append(e);adj[c][b].append(e)
 assert E[0][-1][2]+E[1][-1][2]==1
 ei_count+=1

# Each inner long chord crosses exactly two ear chords, and its retained
# core intervals have pairwise distinct adjacent cells on both sides.
longs=[(i,j) for i,j in combinations(range(n),2) if 3<=j-i<=n-3]
def chordids(q):
 if q in crossinfo:
  i,j,k,l=crossinfo[q];return {(i,k),(j,l)}
 i=P.index(q);return {tuple(sorted((i,j))) for j in range(n) if j!=i}
sidepairs=defaultdict(set)
for j in elig:
 C=faces[j]
 for i,p in enumerate(C):
  q=C[(i+1)%len(C)]
  U=order[q];k=U.index(p);other=sector[q,p,U[(k+1)%len(U)]]
  if other not in colors:continue
  ids=chordids(p)&chordids(q);assert len(ids)==1
  key=ids.pop()
  assert key in longs
  a,b=key;sp=det(P[a],P[b],Cen[j]);so=det(P[a],P[b],Cen[other])
  assert sp*so<0
  sidepairs[key].add((j,other) if sp>0 else (other,j))
segments=0;crosschecks=0
for a,b in longs:
 L=b-a;R=n-L
 xs=[q for q in crossinfo if (a,b) in chordids(q)]
 assert len(xs)==(L-1)*(R-1)
 ins=[q for q in xs if all(det(p,r,q)>0 for p,r in earlines)]
 assert len(ins)==len(xs)-2
 pairs=sidepairs[a,b]
 assert len(pairs)==(L-1)*(R-1)-1 and len(set(u for u,v in pairs))==len(set(v for u,v in pairs))==len(pairs)
 segments+=len(pairs);crosschecks+=len(ins)

import random
rng=random.Random(519205)
stat={'stocks':1,'positive_core_potential_banks':0,'full_nonnegative_checks':0,'ideal_triangle_direction_banks':0,
      'ideal_triangle_membership_checks':0,'long_cap_ideal_load_checks':0,'boundary_unit_triangle_checks':0,
      'boundary_unit_cap_checks':0}
# Core-minimum nonnegative cap-linear potentials extend to ALL full open cells.
for k in range(65):
 A={ch:rng.choice([-1,1])*rng.randrange(1,21) for ch in rng.sample(longs,min(k,len(longs)))}
 f=[sum(w for (a,b),w in A.items() if det(P[a],P[b],q)<0) for q in Cen]
 c=-min(f[j] for j in elig)
 assert min(c+x for x in f)>=0
 stat['positive_core_potential_banks']+=1;stat['full_nonnegative_checks']+=len(f)
# Use exact generic parallel directions. For each vertex, an inward ray
# identifies its true open full cell. A positive dyadic step along it
# stays in the sign-defined fan and away from all remaining chord lines.
def from_unit_dir(a,v,d):
 return norm(a[0]*d+a[2]*v[0],a[1]*d+a[2]*v[1],a[2]*d)
def off(P,q):
 return all(det(a,b,q)!=0 for a,b in combinations(P,2))
def inside(T,q):
 return all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))
# Adjacent hull edge boundary representatives, one per edge; move from
# exact midpoint toward interior average, sufficiently tiny.
mid=norm(sum(q[0] for q in P),sum(q[1] for q in P),n)
B=[]
for i,a in enumerate(P):
 b=P[(i+1)%n]
 q0=norm(a[0]+b[0],a[1]+b[1],2)
 # exact affine signs from old midpoint for all non-hull chord lines
 for k in range(1,120):
  T=2**k;q=norm((T-1)*q0[0]*mid[2]+mid[0]*q0[2],(T-1)*q0[1]*mid[2]+mid[1]*q0[2],T*q0[2]*mid[2])
  if off(P,q) and inside(P,q) and all(det(a,b,q0)*det(a,b,q)>0 for a,b in combinations(P,2) if det(a,b,q0)):break
 else:raise AssertionError
 B.append(q)
for i,j,k in combinations(range(n),3):
 T=P[i],P[j],P[k]
 e=sum(edge(a,b,n) for a,b in ((i,j),(j,k),(k,i)))
 assert sum(inside(T,q) for q in B)==e
 stat['boundary_unit_triangle_checks']+=1
for a,b in longs:
 assert sum(det(P[a],P[b],q)<0 for q in B)==b-a # r+1
 stat['boundary_unit_cap_checks']+=1
for z in range(100):
 while True:
  v=(rng.randrange(-5000,5001),rng.randrange(-5000,5001))
  if v!=(0,0) and all((b[0]-a[0])*v[1] != (b[1]-a[1])*v[0] for a,b in combinations(P,2)):break
 # exactly two extremes perpendicular to v; all other vertices admit
 # exactly one sign of parallel inward ray. Each point must preserve
 # all signs of nonincident chords from its original vertex.
 Z=[]
 for i,a in enumerate(P):
  for w in (v,(-v[0],-v[1])):
   q=from_unit_dir(a,w,1)
   if det(P[i-1],a,q)<=0 or det(a,P[(i+1)%n],q)<=0:continue
   for k in range(1,200):
    q=from_unit_dir(a,w,2**k)
    if inside(P,q) and off(P,q) and all(det(p,r,a)*det(p,r,q)>0 for p,r in combinations(P,2) if p!=a and r!=a):break
   else:raise AssertionError
   Z.append(q)
 assert len(Z)==n-2
 for i,j,k in combinations(range(n),3):
  T=P[i],P[j],P[k]
  assert sum(inside(T,q) for q in Z)==1
  e=sum(edge(a,b,n) for a,b in ((i,j),(j,k),(k,i)))
  assert 2*sum(inside(T,q) for q in Z)-sum(inside(T,q) for q in B)==2-e
  stat['ideal_triangle_membership_checks']+=len(Z)
 for a,b in longs:
  assert sum(det(P[a],P[b],q)<0 for q in Z)==b-a-1
  stat['long_cap_ideal_load_checks']+=1
 stat['ideal_triangle_direction_banks']+=1
print(json.dumps(stat,sort_keys=True))
