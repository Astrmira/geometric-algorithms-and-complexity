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


# Exact combinatorial dual disk gluing; all angle values remain normalized by π.
from collections import Counter,defaultdict
tiles=[]
types=Counter()
Cnodes={('c',j) for j in elig}
for x in crossinfo:
 U=order[x];S=[sector[x,U[i],U[(i+1)%4]] for i in range(4)]
 hits=[i for i in range(4) if S[i] in colors]
 def C(i):return ('c',S[i])
 def B(i):return ('b',tuple(sorted((x,U[i]))))
 if len(hits)==4:
  V=[C(i) for i in range(4)]
  a=[1-angle[x,U[i],U[(i+1)%4]] for i in range(4)]
  assert all(0<t<1 for t in a)
  assert a[0]==a[2] and a[1]==a[3] and a[0]+a[1]==1
  L=[F(1)]*4;types['rhombi']+=1
 elif len(hits)==2:
  t=next(i for i in hits if (i-1)%4 not in hits)
  assert (t+1)%4 in hits
  V=[B(t),C(t),C((t+1)%4),B((t+2)%4)]
  a=[F(1,2)]*4;L=[F(1,2),F(1),F(1,2),F(1)]
  types['half_squares']+=1
 elif len(hits)==1:
  t=hits[0]
  V=[B(t),C(t),B((t+1)%4),('k',x)]
  a=[F(1,2)]*4;L=[F(1,2)]*4;types['quarter_squares']+=1
 else:
  assert not hits;continue
 assert len(set(V))==4
 tiles.append((V,a,L))
edgeL={};edgeInc=Counter();link=defaultdict(list);angleSum=defaultdict(F)
for V,a,L in tiles:
 for i,p in enumerate(V):
  q=V[(i+1)%4];r=V[i-1];e=tuple(sorted((p,q)))
  assert e not in edgeL or edgeL[e]==L[i]
  edgeL[e]=L[i];edgeInc[e]+=1
  link[p].append((r,q));angleSum[p]+=a[i]
assert all(v in (1,2) for v in edgeInc.values())
assert len(link)-len(edgeInc)+len(tiles)==1
outer=defaultdict(list)
for (p,q),k in edgeInc.items():
 if k==1:outer[p].append(q);outer[q].append(p)
 assert (k==2)==('c' in (p[0],q[0]))
assert all(len(x)==2 for x in outer.values())
def connected(G):
 todo=[next(iter(G))];seen=set(todo)
 for p in todo:
  for q in G[p]:
   if q not in seen:seen.add(q);todo.append(q)
 return len(seen)==len(G)
assert connected(outer)
positive=0;curv=F(0);sumMass=F(0)
for v,S in link.items():
 G0=defaultdict(set);deg=Counter()
 for p,q in S:
  G0[p].add(q);G0[q].add(p);deg[p]+=1;deg[q]+=1
 assert connected(G0)
 if v[0]=='c':
  assert v not in outer and all(d==2 for d in deg.values())
  m=masses[v[1]];assert angleSum[v]==2+m/2 and m>=0
  curv+=2-angleSum[v];sumMass+=m;positive+=m>0
 else:
  assert v in outer and sorted(deg.values()).count(1)==2 and all(d<=2 for d in deg.values())
  assert angleSum[v]==(F(1) if v[0]=='b' else F(1,2))
assert curv==-F(n-4,2) and sumMass==n-4
start=next(v for v in outer if v[0]=='k')
side=[];p=start;prior=None;L=F(0)
while True:
 q=next(v for v in outer[p] if v!=prior);L+=edgeL[tuple(sorted((p,q)))]
 if q[0]=='k':side.append(L);L=F(0)
 prior,p=p,q
 if p==start:break
assert len(side)==n and all(l==n-4 for l in side)
print(json.dumps({'stocks':1,'eligible_cells':len(elig),'blocks':dict(types),'metric_vertices':len(link),
 'metric_edges':len(edgeInc),'metric_faces':len(tiles),'boundary_vertices':len(outer),'metric_link_checks':len(link),
 'positive_curvature_deficit_vertices':positive,'normalized_total_cone_curvature':str(curv),
 'boundary_sides':list(map(str,side)),'boundary_edge_count':sum(i==1 for i in edgeInc.values())},sort_keys=True))
