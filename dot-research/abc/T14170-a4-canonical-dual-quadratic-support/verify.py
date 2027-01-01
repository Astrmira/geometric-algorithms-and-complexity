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
# cap-linear functions f on the core, whose alternating crossing differences vanish.
# All tests are nonnegative artificial potentials, not Farkas obstructions.
stat={'stocks':1,'long_chords':len(longs),'core_segments':segments,'active_crossing_incidence_checks':crosschecks,
      'potential_banks':0,'potential_sign_checks':0,'covered_active_endpoint_banks':0,
      'deletion_banks':0,'deletion_sign_checks':0,'target_identities':0}
def active_f(A,c):
 return {j:c+sum(w for (a,b),w in A.items() if det(P[a],P[b],Cen[j])<0) for j in elig}
def checkfn(A):
 c=sum(abs(w) for w in A.values())
 f=active_f(A,c);assert min(f.values())>=0
 supp={j for j in elig if f[j]>0}
 xo=set()
 for x in crossinfo:
  U=order[x];Q=[sector[x,U[i],U[(i+1)%4]] for i in range(4)]
  if not all(j in colors for j in Q):continue
  assert f[Q[0]]+f[Q[2]]==f[Q[1]]+f[Q[3]];stat['potential_sign_checks']+=1
  if any(j in supp for j in Q):
   assert any(Q[i] in supp and Q[(i+1)%4] in supp for i in range(4))
  if any(ch in A and A[ch] for ch in chordids(x)):xo.add(x)
 for ch,w in A.items():
  if not w:continue
  assert all(f[v]-f[u]==w for u,v in sidepairs[ch]) # our H side is det<0
  assert len(supp)>=len(sidepairs[ch])>=2*n-9
 stat['potential_banks']+=1
 touched=set(v for ch,w in A.items() if w for v in ch)
 if len(touched)==n:
  assert len(xo)*2>=len(A)*(2*n-10)
  assert len(supp)>=F(n*(n-5),8)+2
  degree={v:sum(v in ch and bool(w) for ch,w in A.items()) for v in touched}
  if min(degree.values())>=2:
   assert len(xo)>=n*(n-5) and len(supp)>=F(n*(n-5),4)+2
  stat['covered_active_endpoint_banks']+=1
 return c,f
for j,ch in enumerate(longs):checkfn({ch:1 if j%2 else -1})
A={ch:(1 if j%2 else -1) for j,ch in enumerate(longs)};checkfn(A)
for u in range(n):
 A={ch:(1 if j%2 else -1) for j,ch in enumerate(longs) if u not in ch}
 c,f=checkfn(A)
 t=c+sum(w for (a,b),w in A.items() if det(P[a],P[b],P[u])<0)
 # Every point on the retained E_u segment has the same active signs as u.
 W=[i for i in range(n) if i!=u];Q0=[P[i] for i in W]
 def evalL(W):
  return c*(len(W)-4)+sum(w*(sum(det(P[a],P[b],P[i])<0 for i in W)-1) for (a,b),w in A.items())
 assert evalL(list(range(n)))-evalL(W)==t
 assert t>=0
 stat['target_identities']+=1
 # independent literal core containment check of all reduced full cells.
 _,_,ff,_=graph(Q0)
 e2=[(Q0[(i-1)%len(W)],Q0[(i+1)%len(W)]) for i in range(len(W))]
 for C in ff:
  p=center(C)
  if any(det(a,b,p)<=0 for a,b in e2):continue
  assert all(det(a,b,p)>0 for a,b in earlines)
  for q in C:assert all(det(a,b,q)>=0 for a,b in earlines)
  stat['deletion_sign_checks']+=n*(1+len(C))
 stat['deletion_banks']+=1

# Independently check the enlarged replacement cap and exact target identity
# for every long chord, either orientation, and either removed endpoint.
stat.update({'endpoint_replacement_banks':0,'replacement_containment_vertex_tests':0,
             'oriented_target_identities':0,'fan_endpoint_banks':0})
for u in range(n):
 W=[i for i in range(n) if i!=u]
 A={}
 # Positive coefficients but independently chosen orientation.
 for j,(a,b) in enumerate(longs):
  A[a,b]= (3+(j%7))*(1 if j%2 else -1)
 c=0;old=c*(n-4);new=c*(n-5);f=c
 for (a,b),w0 in A.items():
  if w0<0:a,b=b,a;w0=-w0
  old+=w0*(sum(det(P[a],P[b],P[i])<0 for i in range(n))-1)
  if u not in (a,b):
   new+=w0*(sum(det(P[a],P[b],P[i])<0 for i in W)-1)
   f+=w0*(det(P[a],P[b],P[u])<0)
   continue
  # For CCW order, det(a,b,p)<0 is the open clockwise-fan cap
  # consisting of the CCW arc strictly after a and before b.
  # The outside neighbor replaces the deleted endpoint.
  a2=(a-1)%n if a==u else a
  b2=(b+1)%n if b==u else b
  assert a2 in W and b2 in W and a2!=b2
  IA={i for i in W if det(P[a],P[b],P[i])<0}
  IB={i for i in W if det(P[a2],P[b2],P[i])<0}
  assert IA==IB and len(IA)>=2
  # The closure of the old cap within conv(W) is a convex polygon
  # with vertices among W plus intersections on hull edges.
  Q=[P[i] for i in W if det(P[a],P[b],P[i])<=0]
  for i,j in zip(W,W[1:]+W[:1]):
   da,db=det(P[a],P[b],P[i]),det(P[a],P[b],P[j])
   if da*db<0:Q.append(meet(line(P[a],P[b]),line(P[i],P[j])))
  for q in Q:
   assert det(P[a2],P[b2],q)<=0
   stat['replacement_containment_vertex_tests']+=1
  new+=w0*(len(IB)-1)
  stat['endpoint_replacement_banks']+=1
 assert old-new==f
 stat['oriented_target_identities']+=1
 # The long chord fan crosses the retained E_u segment at strict inner
 # points, and every cap selects precisely one endpoint side of the fan.
 e=(P[(u-1)%n],P[(u+1)%n])
 left=meet(line(*e),line(P[(u-2)%n],P[u]))
 right=meet(line(*e),line(P[u],P[(u+2)%n]))
 for a,b in longs:
  if u not in (a,b):continue
  x=meet(line(*e),line(P[a],P[b]))
  assert det(P[a],P[b],left)*det(P[a],P[b],right)<0
  assert all(det(i,j,x)>=0 for i,j in earlines)
  for i,j in longs:
   if u in (i,j):continue
   v=det(P[i],P[j],P[u])
   assert v and v*det(P[i],P[j],x)>0
  stat['fan_endpoint_banks']+=1
print(json.dumps(stat,sort_keys=True))

