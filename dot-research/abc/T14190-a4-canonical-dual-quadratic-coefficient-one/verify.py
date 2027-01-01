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

# Active coarse arrangement tests using full-cell exact sign vectors.
import random
stat={'stocks':1,'banks':0,'minimum_degree_two_banks':0,'coarse_cells':0,
      'zero_coarse_cells':0,'coarse_vertices':0,'zero_vertex_incidences':0,
      'mixed_crossing_checks':0,'inactive_split_segments':0,'true_support':0,
      'short_arc_incidence_counts':0,'samples':[]}
rng=random.Random(481415)
A0=set(longs)
banks=[set(),{longs[0]},set(longs)]
for k in range(3,n//2+1):
 B={tuple(sorted((u,(u+k)%n))) for u in range(n)}
 banks.append(B)
 for step in range(10):
  rest=sorted(A0-B);N=min(len(rest),step*2)
  banks.append(B|set(rng.sample(rest,N)))
for step in range(10):
 banks.append(set(rng.sample(longs,step*5)))
for j,B in enumerate(banks):
 A=len(B);keys=sorted(B);ids={ch:i for i,ch in enumerate(keys)}
 X1=X2=I=0;coarse_vertex=[]
 W=[rng.choice([False,True]) for ch in keys]
 wt=[rng.randrange(1,12) for ch in keys]
 def g(Q):
  return tuple((det(P[a],P[b],Q)>0)==s for (a,b),s in zip(keys,W))
 signs={C:g(Cen[C]) for C in elig}
 K=set(signs.values())
 V={z:sum(w*t for w,t in zip(wt,z)) for z in K}
 mn=min(V.values());V={z:V[z]-mn for z in K}
 pos={z for z in K if V[z]>0};zero=K-pos
 support={C for C in elig if signs[C] in pos}
 inc=Counter();mixed={}
 for x in crossinfo:
  ids0=chordids(x);U=order[x]
  S=[sector[x,U[i],U[(i+1)%4]] for i in range(4)]
  T=[C for C in S if C in colors]
  a=len(ids0&B);earcnt=sum(ch not in A0 for ch in ids0)
  if len(T)==4:
   I+=a
   if a==2:X2+=1;coarse_vertex.append(x)
   if a==1:
    X1+=1
    inactive=next(ch for ch in ids0 if ch not in B)
    targets={signs[C] for C in T if signs[C] in pos}
    assert targets
    # Each inactive line passes through both coarse sides at the crossing.
    # Choose any nonzero coarse side to charge.
    z=max(targets,key=lambda z:V[z])
    mixed[x]=(inactive,z)
  else:
   if earcnt==2:coarse_vertex.append(x)
   elif earcnt==1 and a==1:
    coarse_vertex.append(x)
  if x in coarse_vertex:
   Z={signs[C] for C in T if signs[C] in zero}
   assert len(Z)<=1
   for z in Z:inc[z]+=1
 assert len(K)==1+A+X2
 assert len(coarse_vertex)==X2+2*A+n
 assert all(inc[z]>=3 for z in zero)
 assert 3*len(zero)<=len(coarse_vertex)
 assert I==X1+2*X2
 # Actual inactive lines split convex positive coarse cells. A segment can
 # be charged only at either end, at most twice.
 arcs=set()
 for ch in A0-B:
  for C,D in sidepairs[ch]:
   assert signs[C]==signs[D]
   z=signs[C]
   if z in pos:arcs.add((ch,z))
 cnt=Counter(mixed.values());assert set(cnt)<=arcs
 assert all(t<=2 for t in cnt.values())
 assert len(support)>=len(pos)+len(arcs)
 assert len(support)>=1+F(A-n,3)+F(2*X2,3)+F(X1,2)
 degree={u:sum(u in ch for ch in B) for u in range(n)}
 L=0;E=0;BB=0
 for a,b in B:
  if b-a<=n-(b-a):S=list(range(a+1,b))
  else:S=[u%n for u in range(b+1,a+n)]
  l=len(S);assert 2<=l<=n//2-1
  L+=l
  E+=(l-2)*(n-4-l)
  BB+=sum(degree[u] for u in S)
 assert I==A*(2*n-10)+E
 assert 2*X2<=BB
 if min(degree.values())>=2:
  b=A-n;assert b>=0
  assert BB<=2*L+2*b*A
  assert len(support)>=1+F(2*n*(n-5),3)
  assert len(support)>=1+n*F(3*n-17,3)
  stat['minimum_degree_two_banks']+=1
  if len(stat['samples'])<4 or A==n:
   stat['samples'].append([A,X1,X2,len(K),len(zero),len(support)])
 stat['banks']+=1;stat['coarse_cells']+=len(K);stat['zero_coarse_cells']+=len(zero)
 stat['coarse_vertices']+=len(coarse_vertex);stat['zero_vertex_incidences']+=sum(inc.values())
 stat['mixed_crossing_checks']+=X1;stat['inactive_split_segments']+=len(arcs)
 stat['true_support']+=len(support);stat['short_arc_incidence_counts']+=BB
print(json.dumps(stat,sort_keys=True))
