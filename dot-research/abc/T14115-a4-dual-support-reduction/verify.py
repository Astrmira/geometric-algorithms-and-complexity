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
# Verify the exact exterior degree quotas and record boundary cells.
boundary={}
for j in elig:
 C=faces[j]
 b=sum(1 for i,x in enumerate(C) if not all(sector[x,order[x][z],order[x][(z+1)%4]] in colors for z in range(4)))
 boundary[j]=b;c=colors[j]
 d=sum(E[c][e][2] for e in adj[c][j])
 assert d+F(b,2)>=2 and 2*(d+F(b,2)-2)==mass(Z,C)
# Real black / white face-walks; each inside opposite-color cell's surrounding cycle must match a bounded face.
def canonical(L):
 return min(tuple(L[i:]+L[:i]) for i in range(len(L)))
facescount=[]
for c in (0,1):
 def other(e,v):
  a,b,_,x=E[c][e];return b if v==a else a
 cyc={}
 for v in adj[c]:
  cyc[v]=sorted(adj[c][v],key=cmp_to_key(lambda a,b:polarcmp(direction(Cen[v],E[c][a][3]),direction(Cen[v],E[c][b][3]))))
 bounded=set();outer=0;seen=set()
 for v,inc in cyc.items():
  for e in inc:
   if (v,e) in seen:continue
   a,h=v,e;L=[];pts=[]
   while (a,h) not in seen:
    seen.add((a,h));L.append(a);pts.extend([Cen[a],E[c][h][3]])
    z=other(h,a);k=cyc[z];h=k[(k.index(h)-1)%len(k)];a=z
   assert (a,h)==(v,e)
   area=sum(F(p[0],p[2])*F(q[1],q[2])-F(p[1],p[2])*F(q[0],q[2]) for p,q in zip(pts,pts[1:]+pts[:1]))
   if area>0:bounded.add(canonical(L))
   else:outer+=1
 expected=set()
 for w in elig:
  if colors[w]==c or boundary[w]:continue
  C=faces[w]
  L=[]
  for i,x in enumerate(C):
   U=order[x];j=U.index(C[(i+1)%len(C)])
   # neighbor across outgoing side: clockwise sector next, which is also next along boundary walk
   L.append(sector[x,U[(j-1)%4],U[j]])
  # cycle orientation can be either in this listing; choose actual one matching bounded
  a=canonical(L);b=canonical(L[::-1]);assert a in bounded or b in bounded
  expected.add(a if a in bounded else b)
 assert expected==bounded
 facescount.append((len(bounded),outer))


def chord_at(q):
 i,j,k,l=crossinfo[q]
 return {tuple(sorted((i,k))),tuple(sorted((j,l)))}
sidech={}
for j in elig:
 C=faces[j];L=[]
 for i,q in enumerate(C):
  p=C[(i+1)%len(C)]
  ss=chord_at(q)&chord_at(p)
  assert len(ss)==1
  L.append(next(iter(ss)))
 sidech[j]=L
# For every original boundary line E_i that is a cell facet, include the isolated vertex i.
ear_index={tuple(sorted(((i-1)%n,(i+1)%n))):i for i in range(n)}
def support_indices(S):
 W=set()
 for j in S:
  for a,b in sidech[j]:
   W.update((a,b))
   if (a,b) in ear_index:W.add(ear_index[a,b])
 if len(W)<5:W.update([i for i in range(n) if i not in W][:5-len(W)])
 return sorted(W)
def check(S):
 W=support_indices(S);T=[P[i] for i in W];nn=len(W)
 assert all(det(T[a],T[b],T[c])>0 for a,b,c in combinations(range(nn),3))
 es=0;ss=0
 for j in S:
  C=faces[j]
  # All actual cell vertices are strictly within the smaller hull.
  for q in C:
   assert all(det(T[i],T[(i+1)%nn],q)>0 for i in range(nn))
   ss+=nn
  # Cell closure lies on a single side of every retained chord; all its bounding facet lines retained.
  for a,b in combinations(range(nn),2):
   val=[det(T[a],T[b],q) for q in C]
   assert min(val)>=0 or max(val)<=0
   assert min(val)!=0 or max(val)!=0
   ss+=len(C)
  for a,b in sidech[j]:
   assert a in W and b in W
   if (a,b) in ear_index:
    i=ear_index[a,b];ii=W.index(i)
    assert {W[(ii-1)%nn],W[(ii+1)%nn]}=={a,b}
    es+=1
 return len(W),ss,es
S1=[(j,) for j in elig]
S2=set()
for j in elig:
 C=faces[j]
 for i,x in enumerate(C):
  # the side [x,next] has a second incident face unless it is on hull; all K2 sides not hull
  nxt=C[(i+1)%len(C)]
  # adjacent face lookup reverse directed halfedge (nxt,x) via sector at nxt
  v=order[nxt].index(x);other=sector[nxt,x,order[nxt][(v+1)%len(order[nxt])]]
  if other in colors:S2.add(tuple(sorted((j,other))))
rep={}
for name,S in [('single',S1),('adjacent_pair',sorted(S2))]:
 h=Counter();sign=0;ears=0
 for A in S:
  k,s,e=check(A);h[k]+=1;sign+=s;ears+=e
 rep[name]={"banks":len(S),"endpoint_support_sizes":dict(sorted(h.items())),"known_small_feasible":sum(v for k,v in h.items() if k<=8),"exact_sign_tests":sign,"ear_checks":ears}
print(json.dumps(rep,sort_keys=True))
