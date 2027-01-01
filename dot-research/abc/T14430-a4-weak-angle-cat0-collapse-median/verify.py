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

from collections import Counter,defaultdict
from functools import lru_cache
from math import lcm
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def check(P,Z):
 n=len(P);assert sum(w for q,w in Z)==n-4
 assert all(det(*T)>0 for T in combinations(P,3))
 assert all(det(a,b,q)!=0 for a,b in combinations(P,2) for q,w in Z)
 assert all(det(P[i-1],P[i],q)>0 for i in range(n) for q,w in Z)
 for i in range(n):
  for r in range(1,n-2):
   a,b=P[i-1],P[(i+r)%n]
   assert sum((w for q,w in Z if det(a,b,q)<0),F(0))==r-1
def build(P,Z):
 n=len(P);check(P,Z);G,order,faces,crossinfo=graph(P)
 Cen=[center(C) for C in faces]
 ears=[(P[i-1],P[(i+1)%n]) for i in range(n)]
 elig=[j for j,q in enumerate(Cen) if all(det(a,b,q)>0 for a,b in ears)]
 colors={j:sum(det(P[a],P[b],Cen[j])>0 for a,b in combinations(range(n),2) if not edge(a,b,n))%2 for j in elig}
 sector={}
 for j,C in enumerate(faces):
  for i,x in enumerate(C):sector[x,C[(i+1)%len(C)],C[i-1]]=j
 M={j:mass(Z,faces[j]) for j in elig};assert sum(M.values())==n-4
 tiles=[];types=Counter();broken=set();outerByChord=defaultdict(list)
 for x,(i,j,k,l) in crossinfo.items():
  U=order[x];S=[sector[x,U[i],U[(i+1)%4]] for i in range(4)]
  hits=[i for i in range(4) if S[i] in colors]
  def C(i):return ('c',S[i])
  def B(i):return ('b',tuple(sorted((x,U[i]))))
  if len(hits)==4:
   at=[]
   for y in U:
    d=direction(x,y)
    J=[h for h in (i,j,k,l) if direction(x,P[h])[0]*d[1]==direction(x,P[h])[1]*d[0] and direction(x,P[h])[0]*d[0]+direction(x,P[h])[1]*d[1]>0]
    assert len(J)==1;at.append(J[0])
   A=[F(1,2)*int(edge(at[t],at[(t+1)%4],n))+mass(Z,[x,P[at[t]],P[at[(t+1)%4]]])/2 for t in range(4)]
   assert all(0<=a<=1 for a in A) and A[0]==A[2] and A[1]==A[3] and A[0]+A[1]==1
   V=[C(t) for t in range(4)]
   L=[F(1)]*4;types['rhombi']+=1
  elif len(hits)==2:
   t=next(t for t in hits if (t-1)%4 not in hits);assert (t+1)%4 in hits
   V=[B(t),C(t),C((t+1)%4),B((t+2)%4)]
   A=[F(1,2)]*4;L=[F(1,2),F(1),F(1,2),F(1)];types['half']+=1
  elif len(hits)==1:
   t=hits[0];V=[B(t),C(t),B((t+1)%4),('k',x)]
   A=[F(1,2)]*4;L=[F(1,2)]*4;types['quarter']+=1
  else:assert not hits;continue
  E=[tuple(sorted((V[t],V[(t+1)%4]))) for t in range(4)]
  
  if len(hits)==4 and F(1) in A:broken.update(((i,k),(j,l)))
  if len(hits)==2:
   ch=[(a,b) for a,b in ((i,k),(j,l)) if 3<=b-a<=n-3]
   assert len(ch)==1;outerByChord[ch[0]].append(E[3])
  tiles.append([V,E,A,L])
 # Forest contraction of zero-diagonal rhombi
 par={p:p for V,E,A,L in tiles for p in V}
 def root(p):
  while par[p]!=p:
   par[p]=par[par[p]];p=par[p]
  return p
 deg=0;origA=defaultdict(F)
 for V,E,A,L in tiles:
  for v,a in zip(V,A):origA[v]+=a
  if F(1) in A:
   U=[root(v) for v,a in zip(V,A) if a==1];assert len(U)==2 and U[0]!=U[1]
   assert U[0][0]==U[1][0]=='c' and colors[U[0][1]]==colors[U[1][1]]
   par[U[1]]=U[0];deg+=1
 for v in origA:
  if v[0]=='c':assert origA[v]==2+M[v[1]]/2
 comp=defaultdict(list)
 for v in origA:comp[root(v)].append(v)
 assert sum(len(S)-1 for S in comp.values())==deg
 F0=[]
 for V,E,A,L in tiles:
  v=[root(p) for p in V]
  if F(1) in A:
   for t in range(4):
    if A[t]==0:
     assert v[(t-1)%4]==v[(t+1)%4] and v[t]!=v[(t+1)%4]
     F0.append([[v[t],v[(t+1)%4]],[E[t],E[t-1]],None,[F(1),F(1)]])
  else:
   assert len(set(v))==4
   F0.append([v,E[:],A[:],L[:]])
 # Remove each bigon by replacing one of its parallel edge labels in the
 # other face using it. Retain the survivor edge orientation endpoints.
 steps=0
 while any(A is None for V,E,A,L in F0):
  i=next(i for i,(V,E,A,L) in enumerate(F0) if A is None)
  V,E,A,L=F0[i];e,f=E;assert e!=f and V[0]!=V[1]
  hits=[j for j,(_,T,_,_) in enumerate(F0) if j!=i and e in T]
  hits2=[j for j,(_,T,_,_) in enumerate(F0) if j!=i and f in T]
  assert len(hits)==len(hits2)==1 and hits!=hits2,(n,i,hits,hits2)
  j=hits[0];assert f not in F0[j][1]
  F0[j][1]=[f if h==e else h for h in F0[j][1]]
  F0.pop(i);steps+=1
 assert steps==2*deg
 edgeEP={};edgeL={};inc=Counter();link=defaultdict(list);angleSum=defaultdict(F)
 for V,E,A,L in F0:
  assert len(set(V))==len(set(E))==4
  for t,v in enumerate(V):
   q=V[(t+1)%4];e=E[t];f=E[t-1]
   ep=tuple(sorted((v,q)))
   assert e not in edgeEP or edgeEP[e]==ep
   assert e not in edgeL or edgeL[e]==L[t]
   edgeEP[e]=ep;edgeL[e]=L[t];inc[e]+=1
   link[v].append((f,e));angleSum[v]+=A[t]
 assert set(link)==set(comp) and all(i in (1,2) for i in inc.values())
 assert len(link)-len(inc)+len(F0)==1
 outer=defaultdict(list)
 for e,k in inc.items():
  if k==1:
   p,q=edgeEP[e];outer[p].append((q,e));outer[q].append((p,e))
 assert all(len(v)==2 for v in outer.values())
 def conn(G):
  q=[next(iter(G))];s=set(q)
  for u in q:
   for v in G[u]:
    if v not in s:s.add(v);q.append(v)
  return len(s)==len(G)
 assert conn({u:[v for v,e in S] for u,S in outer.items()})
 curv=F(0);positive=0
 for v,S in link.items():
  Q=defaultdict(set);d=Counter()
  for p,q in S:Q[p].add(q);Q[q].add(p);d[p]+=1;d[q]+=1
  assert conn(Q)
  if v[0]=='c':
   assert v not in outer and all(k==2 for k in d.values())
   mu=sum((M[w[1]] for w in comp[v]),F(0))
   assert angleSum[v]==2+mu/2;curv+=2-angleSum[v];positive+=mu>0
  else:
   assert v in outer and sum(k==1 for k in d.values())==2 and all(k<=2 for k in d.values())
   assert angleSum[v]==(1 if v[0]=='b' else F(1,2))
 assert curv==-F(n-4,2)
 start=next(v for v in outer if v[0]=='k');p=start;last=None;L=F(0);side=[]
 while True:
  q,e=next((q,e) for q,e in outer[p] if e!=last);L+=edgeL[e]
  if q[0]=='k':side.append(L);L=F(0)
  p,last=q,e
  if p==start:break
 assert len(side)==n and all(l==n-4 for l in side)
 median_checks=0;refined_vertices=refined_edges=refined_faces=0
 untouched=hyperplanes=hyperplane_crossings=untouched_crossings=0
 # Integer mass implies all surviving rhombi are squares. Refine at half-unit
 # scale and independently check median identities on boundary-corner triples
 # and deterministic random triples of actual graph vertices.
 if all(w.denominator==1 for q,w in Z):
  import random
  assert all(a==F(1,2) for V,E,A,L in F0 for a in A)
  squares=[]
  for j,(V,E,A,L) in enumerate(F0):
   long=[t for t,l in enumerate(L) if l==1]
   def mid(t):return ('mid',E[t])
   if len(long)==4:
    c=('face',j)
    squares += [[V[t],mid(t),c,mid((t-1)%4)] for t in range(4)]
   elif len(long)==2:
    t=long[0];u=(t+2)%4;assert u in long
    squares += [[V[t],mid(t),mid(u),V[(t-1)%4]],
                [mid(t),V[(t+1)%4],V[u],mid(u)]]
   else:assert not long;squares.append(V)
  K=defaultdict(set)
  for V in squares:
   assert len(set(V))==4
   for t,v in enumerate(V):
    w=V[(t+1)%4];K[v].add(w);K[w].add(v)
  assert conn(K)
  vlist=sorted(K);corners=[u for u in vlist if u[0]=='k']
  color={vlist[0]:0};qq=[vlist[0]]
  for v in qq:
   for w in K[v]:
    if w not in color:color[w]=1-color[v];qq.append(w)
    else:assert color[v]!=color[w]
  @lru_cache(None)
  def dist(a):
   D={a:0};q=[a]
   for v in q:
    for w in K[v]:
     if w not in D:D[w]=D[v]+1;q.append(w)
   assert len(D)==len(K)
   return D
  rng=random.Random(17621+n)
  TT=list(combinations(corners,3))+[tuple(rng.sample(vlist,3)) for _ in range(200)]
  for a,b,c in TT:
   A,B,C=dist(a),dist(b),dist(c)
   mid0=[v for v in vlist if A[v]+B[v]==A[b] and A[v]+C[v]==A[c] and B[v]+C[v]==B[c]]
   assert len(mid0)==1
   median_checks+=1
  refined_vertices=len(K);refined_edges=sum(map(len,K.values()))//2;refined_faces=len(squares)
  
  assert refined_vertices-refined_edges+refined_faces==1
  # Hyperplanes are components of the opposite-edge relation on refined squares.
  def ed(a,b):return tuple(sorted((a,b)))
  hp={ed(v,w):ed(v,w) for v in K for w in K[v]}
  def H(e):
   while hp[e]!=e:hp[e]=hp[hp[e]];e=hp[e]
   return e
  def U(e,f):hp[H(e)]=H(f)
  for V in squares:
   E=[ed(V[t],V[(t+1)%4]) for t in range(4)]
   U(E[0],E[2]);U(E[1],E[3])
  adjH=defaultdict(set)
  for V in squares:
   E=[ed(V[t],V[(t+1)%4]) for t in range(4)]
   a,b=H(E[0]),H(E[1]);assert a!=b
   adjH[a].add(b);adjH[b].add(a)
  for a,C in adjH.items():
   for b in C:assert not (C&adjH[b])
  hyperplanes=len(set(H(e) for e in hp))
  hyperplane_crossings=sum(map(len,adjH.values()))//2
  longs=[(i,j) for i,j in combinations(range(n),2) if 3<=j-i<=n-3]
  assert set(outerByChord)==set(longs) and all(len(E)==2 for E in outerByChord.values())
  un=[ch for ch in longs if ch not in broken];untouched=len(un)
  assert untouched<=2*n-10 and 4*deg>=(n-4)*(n-5)
  reps={}
  for ch in un:
   E0,E1=outerByChord[ch]
   def boundary_classes(e):
    a,b=edgeEP[e];mid=('mid',e)
    return {H(ed(a,mid)),H(ed(mid,b))}
   Q=boundary_classes(E0);assert len(Q)==2 and Q==boundary_classes(E1)
   reps[ch]=Q
  assert len(set.union(*reps.values()))==2*len(reps) if reps else True
  for a,b in combinations(un,2):
   i,j=a;k,l=b
   if i<k<j<l or k<i<l<j:
    assert all(y in adjH[x] for x in reps[a] for y in reps[b])
    untouched_crossings+=1
 return {'untouched_long_chords':untouched,'untouched_crossings':untouched_crossings,'hyperplanes':hyperplanes,'hyperplane_crossings':hyperplane_crossings,'median_triples':median_checks,'refined_vertices':refined_vertices,'refined_edges':refined_edges,'refined_squares':refined_faces,
  'n':n,'original_vertices':len(origA),'original_rhombi':types['rhombi'],'collapsed_rhombi':deg,
 'bigon_removals':steps,'contracted_components':sum(len(S)>1 for S in comp.values()),
 'final_vertices':len(link),'final_edges':len(inc),'final_faces':len(F0),'negative_curvature_centers':positive,
 'boundary_sides':len(side),'total_cone_curvature_normalized':str(curv)}
# Actual integer and fractional witnesses. Repeated small rational splitting
# of integer stock preserves complete shaving while generating new degenerate
# rhombi. Scaling old coordinates keeps exact integer denominators manageable.
def split(P,Z,i):
 n=len(P);m=n+1;D=2**256
 X,Y,_=P[i];U,V,_=P[(i+1)%n];dx,dy=U-X,V-Y
 while True:
  W=[(D*D*x,D*D*y,1) for x,y,k in P]
  W.insert(i+1,(D*D*X+D*dx+dy,D*D*Y+D*dy-dx,1))
  old=[(norm(q[0]*D*D,q[1]*D*D,q[2]),w) for q,w in Z]
  if not all(det(*T)>0 for T in combinations(W,3)):D*=2;continue
  C=[(W[j-1],W[(j+r)%m],r,j) for r in range(1,m-2) for j in range(m)]
  want=[False if r==1 else True if r>=m-3 else ((i-j)%m<r or (i+1-j)%m<r) for a,b,r,j in C]
  if any(det(a,b,q)==0 for a,b,r,j in C for q,w in old):D*=2;continue
  if any(sum((w for q,w in old if det(a,b,q)<0),F(0))+inc !=r-1 for (a,b,r,j),inc in zip(C,want)):D*=2;continue
  xx=[meet(line(W[a],W[c]),line(W[b],W[d])) for a,b,c,d in combinations(range(m),4)]
  if len(set(xx))!=len(xx):D*=2;continue
  break
 x=meet(line(W[i-1],W[i+1]),line(W[i],W[(i+2)%m]));p=old[0][0];T=2**768
 while True:
  q=norm((T-1)*x[0]*p[2]+p[0]*x[2],(T-1)*x[1]*p[2]+p[1]*x[2],T*x[2]*p[2])
  if all(det(a,b,q)!=0 and (det(a,b,q)<0)==inc for (a,b,r,j),inc in zip(C,want)) and all(det(W[j-1],W[j],q)>0 for j in range(m)):break
  T*=2
 return W,old+[(q,F(1))]
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[]
for data in D:
 P=[(*p,1) for p in data['points']];Z=[(norm(*q),F(w)) for q,w in data['cert']]
 if len(P)==8:
  import random
  rng=random.Random(17029);D0=2**256
  orig=P[:];Zorig=Z[:]
  while True:
   W=[(D0*x+rng.randrange(-100,101),D0*y+rng.randrange(-100,101),1) for x,y,z in orig]
   Q=[(norm(q[0]*D0,q[1]*D0,q[2]),w) for q,w in Zorig]
   if not all(det(*T)>0 for T in combinations(W,3)):continue
   X=[meet(line(W[a],W[c]),line(W[b],W[d])) for a,b,c,d in combinations(range(len(W)),4)]
   if len(set(X))!=len(X):continue
   check(W,Q);P,Z=W,Q;break
 out.append(build(P,Z))
 if len(P)==8:
  for i in (0,3,5,2):
   P,Z=split(P,Z,i)
   out.append(build(P,Z))
print(json.dumps(out,sort_keys=True))
