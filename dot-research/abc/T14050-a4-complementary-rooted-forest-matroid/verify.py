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
# Exact forest-rank verification by feasible integer root-forced mincut flows.
def forest_flows(V,E):
 ix={v:i for i,v in enumerate(V)};D0=1
 for a,b,w,x in E:D0=lcm(D0,w.denominator)
 ed=[(ix[a],ix[b],int(w*D0)) for a,b,w,x in E]
 assert all(F(v,D0)==E[i][2] for i,(_,_,v) in enumerate(ed))
 TOT=sum(w for a,b,w in ed);N=len(V);p=len(ed);s=N+p;t=s+1;BIG=TOT+N*D0+1
 class Flow:
  def __init__(self):self.G=[[] for _ in range(t+1)]
  def add(self,a,b,c):
   self.G[a].append([b,len(self.G[b]),c]);self.G[b].append([a,len(self.G[a])-1,0])
  def solve(self,target):
   value=0
   while value<target:
    lvl=[-1]*(t+1);lvl[s]=0;Q=deque([s])
    while Q:
     a=Q.popleft()
     for b,j,c in self.G[a]:
      if c and lvl[b]<0:lvl[b]=lvl[a]+1;Q.append(b)
    if lvl[t]<0:break
    it=[0]*(t+1)
    def dfs(a,f):
     if a==t:return f
     L=self.G[a]
     while it[a]<len(L):
      e=L[it[a]];b,j,c=e
      if c and lvl[b]==lvl[a]+1:
       z=dfs(b,min(f,c))
       if z:e[2]-=z;self.G[b][j][2]+=z;return z
      it[a]+=1
     return 0
    while value<target:
     z=dfs(s,target-value)
     if not z:break
     value+=z
   return value
 for r in range(N):
  f=Flow()
  for j,(a,b,w) in enumerate(ed):
   f.add(s,N+j,w);f.add(N+j,a,BIG);f.add(N+j,b,BIG)
  for a in range(N):f.add(a,t,D0)
  f.add(s,r,BIG)
  assert f.solve(TOT+D0)==TOT+D0
 return D0,N,TOT
out=[]
for c in (0,1):
 V=[j for j in elig if colors[j]==c];D0,N,TOT=forest_flows(V,E[c])
 out.append({"color":c,"vertices":N,"edges":len(E[c]),"boundary_vertices":sum(boundary[j]>0 for j in V),"bounded_faces":facescount[c][0],"outer_walks":facescount[c][1],"denominator":D0,"root_forced_flows":N,"total_weight":str(F(TOT,D0))})
print(json.dumps({"K2_cells":len(elig),"interior_crossings":ei_count,"boundary_corners":sum(boundary.values()),"graphs":out},sort_keys=True))
