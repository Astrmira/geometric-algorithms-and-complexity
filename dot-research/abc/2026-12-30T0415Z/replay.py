#!/usr/bin/env python3
"""Exact clipped Voronoi/conflict/event and dyadic-copy controls; standard library."""
from fractions import Fraction as F
from itertools import combinations,product
from math import comb
def dist(p,c,r):return (p[0]-c[0])**2+r*(p[1]-c[1])**2
def qv(p,r):return p[0]**2+r*p[1]**2
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def mul(c,a):return c*a[0],c*a[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def solve(M,r):
 n=len(M);a=[list(x)+[v] for x,v in zip(M,r)]
 for i in range(n):
  j=next((k for k in range(i,n) if a[k][i]),None)
  if j is None:return None
  a[i],a[j]=a[j],a[i];z=a[i][i];a[i]=[v/z for v in a[i]]
  for j in range(i+1,n):
   z=a[j][i]
   if z:a[j]=[v-z*w for v,w in zip(a[j],a[i])]
 y=[F(0)]*n
 for i in range(n-1,-1,-1):y[i]=a[i][-1]-sum(a[i][j]*y[j] for j in range(i+1,n))
 assert all(dot(x,y)==v for x,v in zip(M,r))
 return y
def circle_center(P,t,rho):
 M=[(P[i][0],P[i][1],F(1)) for i in t]
 a,b,c=solve(M,[-qv(P[i],rho) for i in t]);return -a/2,-b/(2*rho)
def trace_witnesses(P,rho):
 n=len(P);out={}
 for t in combinations(range(n),3):
  M=[(P[i][0],P[i][1],F(1)) for i in t];C=[qv(p,rho) for p in P]
  y=solve(M,[-C[i] for i in t]);assert y
  v=[h+y[0]*p[0]+y[1]*p[1]+y[2] for h,p in zip(C,P)]
  assert all(v[i]==0 for i in t) and all(v[i] for i in range(n) if i not in t)
  for signs in product((-1,1),repeat=3):
   z=solve(M,list(map(F,signs)));g=[dot((p[0],p[1],F(1)),z) for p in P];delta=F(1)
   for i in range(n):
    if i not in t and g[i]:delta=min(delta,abs(v[i])/(2*abs(g[i])))
   yy=[a+delta*b for a,b in zip(y,z)]
   vv=[h+yy[0]*p[0]+yy[1]*p[1]+yy[2] for h,p in zip(C,P)];assert all(vv)
   T=frozenset(i for i,x in enumerate(vv) if x<0)
   if T:
    c=(-yy[0]/2,-yy[1]/(2*rho));r2=qv(c,rho)-yy[2];assert r2>0
    assert T==frozenset(i for i,p in enumerate(P) if dist(p,c,rho)<r2)
    out.setdefault(T,(c,r2))
 assert len(out)+1==sum(comb(n,k) for k in range(4))
 return out
def affine(P,s,k,r):
 # dist(P[s],c)<=dist(P[k],c) iff F(c)<=0.
 A=(2*(P[k][0]-P[s][0]),2*r*(P[k][1]-P[s][1]));B=qv(P[s],r)-qv(P[k],r)
 return lambda c: dot(A,c)+B
def clip(poly,F0):
 if not poly:return []
 out=[]
 for a,b in zip(poly,poly[1:]+poly[:1]):
  u,v=F0(a),F0(b)
  if u<=0:out.append(a)
  if (u<0<v) or (v<0<u):
   p=add(a,mul(u/(u-v),sub(b,a)));assert F0(p)==0;out.append(p)
 out2=[]
 for a in out:
  if not out2 or a!=out2[-1]:out2.append(a)
 if len(out2)>1 and out2[0]==out2[-1]:out2.pop()
 return out2
def inside(c,B):return B[0][0]<=c[0]<=B[1][0] and B[0][1]<=c[1]<=B[2][1]
def make_candidates(P,r,B):
 n=len(P);cand=[]
 for c in B:
  for i in range(n):
   ds=[dist(p,c,r) for p in P];rr=ds[i];D=frozenset([i])
   if sum(w==rr for w in ds)!=1:raise ValueError('corner tie')
   K=frozenset(j for j,w in enumerate(ds) if w<rr);cand.append((c,D,K,rr))
 for i,j in combinations(range(n),2):
  F0=affine(P,i,j,r)
  for a,b in zip(B,B[1:]+B[:1]):
   u,v=F0(a),F0(b)
   if not(u and v):raise ValueError('corner bisector')
   if u*v<0:
    c=add(a,mul(u/(u-v),sub(b,a)));D=frozenset([i,j]);ds=[dist(p,c,r) for p in P];rr=ds[i];assert ds[j]==rr
    if frozenset(k for k,w in enumerate(ds) if w==rr)!=D:raise ValueError('side triple')
    K=frozenset(k for k,w in enumerate(ds) if w<rr);cand.append((c,D,K,rr))
 for t in combinations(range(n),3):
  c=circle_center(P,t,r)
  if not inside(c,B):continue
  if c[0] in (B[0][0],B[1][0]) or c[1] in (B[0][1],B[2][1]):raise ValueError('triple boundary')
  D=frozenset(t);ds=[dist(p,c,r) for p in P];rr=ds[t[0]]
  if frozenset(k for k,w in enumerate(ds) if w==rr)!=D:raise ValueError('four cocircular')
  K=frozenset(k for k,w in enumerate(ds) if w<rr);cand.append((c,D,K,rr))
 assert len(set(cand))==len(cand)
 return cand
def clip_square(P,r,Tr):
 M=1+max(abs(x) for p in P for x in p);M=max(M,1+max(abs(x) for c,rr in Tr.values() for x in c));L=int(M)+2
 for v in range(100):
  z=(F(v,7),F(v*v+1,11));B=[(z[0]-L,z[1]-L),(z[0]+L,z[1]-L),(z[0]+L,z[1]+L),(z[0]-L,z[1]+L)]
  if not all(inside(p,B) for p in P) or not all(inside(c,B) for c,rr in Tr.values()):L+=2;continue
  try:return B,make_candidates(P,r,B)
  except ValueError:L+=1
 raise AssertionError
def three_vertices(poly,c):
 for i,j,k in combinations(range(len(poly)),3):
  a,b,d=poly[i],poly[j],poly[k];u,v=sub(b,a),sub(d,a);D=det(u,v)
  if not D:continue
  w=sub(c,a);x=det(w,v)/D;y=det(u,w)/D
  if x>=0 and y>=0 and x+y<=1:
   assert add(a,add(mul(x,u),mul(y,v)))==c
   return (a,b,d)
 raise AssertionError('Caratheodory triangle absent')
def control(P,r):
 n=len(P);Tr=trace_witnesses(P,r);B,C=clip_square(P,r,Tr)
 config_checks=cover_checks=repair_checks=0;empty=0;mom={F(1,2):[F(0),F(0)],F(1,4):[F(0),F(0)]};h=F(2)
 for bits in range(1<<n):
  S=frozenset(i for i in range(n) if bits>>i&1)
  if not S:empty+=1;continue
  polys={};actual=set()
  for s in S:
   poly=B[:]
   for j in S-{s}:poly=clip(poly,affine(P,s,j,r))
   assert len(poly)>=3;polys[s]=poly
   for c in poly:
    rr=dist(P[s],c,r);ds=[dist(p,c,r) for p in P]
    D=frozenset(i for i,x in enumerate(ds) if x==rr);K=frozenset(i for i,x in enumerate(ds) if x<rr)
    assert D<=S and not K&S
    actual.add((c,D,K,rr))
  expect={z for z in C if z[1]<=S and not(z[2]&S)}
  assert actual==expect and len(actual)<=2*len(S)+2;config_checks+=len(actual)
  for p,a in mom.items():
   pr=p**len(S)*(1-p)**(n-len(S));a[0]+=pr*len(actual);a[1]+=pr*sum(F(len(K),h) for c,D,K,rr in actual if len(K)>=h)
  augmented=S|frozenset().union(*(K for c,D,K,rr in actual if len(K)>=h))
  for T,(c,r2) in Tr.items():
   if T&S:continue
   owner=min(S,key=lambda i:dist(P[i],c,r));assert dist(P[owner],c,r)>r2
   vertices=three_vertices(polys[owner],c)
   K0=[frozenset(i for i,p in enumerate(P) if dist(p,v,r)<dist(P[owner],v,r)) for v in vertices]
   assert T<=frozenset().union(*K0);cover_checks+=1
   if len(T)>=3*h:
    assert any(len(T&K)>=h for K in K0) and augmented&T;repair_checks+=1
 for p,a in mom.items():
  b=[F(0),F(0)]
  for c,D,K,rr in C:
   pr=p**len(D)*(1-p)**len(K);b[0]+=pr
   if len(K)>=h:b[1]+=pr*F(len(K),h)
  assert a==b
 p=F(1,2)
 for c,D,K,rr in C:
  ratio=(p**len(D)*(1-p)**len(K))/((p/2)**len(D)*(1-p/2)**len(K))
  assert ratio==2**len(D)*F(2,3)**len(K)
 print('rho',r,'sites',n,'strict traces',len(Tr)+1,'canonical appearances',config_checks,'missed-trace three-vertex covers',cover_checks,'repair controls',repair_checks,'empty samples',empty,'Ecount(p1/2,p1/4)',mom[F(1,2)][0],mom[F(1,4)][0],flush=True)
P=[(F(x),F(y)) for x,y in [(13,-10),(-9,-13),(26,-18),(-13,-7),(-24,18),(33,-27),(24,-7),(-23,-28)]]
print('exact stock',[(int(x),int(y)) for x,y in P],flush=True)
for r in (F(1),F(2,3),F(7,2)):control(P,r)
# Independent rational realization/copy controls on the source dyadic lower bank.
def dyadic(d):
 n=2**d;sig=[F(1,2**(4*8**j)) for j in range(d+1)];A=[];B=[]
 for x in range(n):
  bits=[x>>(d-1-k)&1 for k in range(d)]
  A.append(1+2*sum(bits[k]*sig[k+1] for k in range(d)))
  B.append(2**(18*sum(bits[k]*8**(d-k-1) for k in range(d))))
 rows=[];pts=[]
 for i in range(d+1):
  j=d-i
  for p in range(0,2**j,2):
   for q in range(0,2**i,2):
    u=2**i*p;w=2**j*q;x=A[u]-sig[j]**3/4;Y=B[w]*sig[j]**2
    rows.append((i,p,q));pts.append((x,Y*Y))
 M=len(rows);assert M==(d+3)*n//4;Tr=[]
 for s,t in product(range(n),repeat=2):
  T=frozenset(i for i,(j,p,q) in enumerate(rows) if s//2**j==p and t//2**(d-j)==q)
  rr=F(1,B[t]**4);c=(A[s],F(B[t]**2))
  assert T==frozenset(i for i,p in enumerate(pts) if dist(p,c,rr)<1)
  for copy in range(3):
   c0=(c[0]+10*copy,c[1]);got=frozenset((k,i) for k in range(3) for i,p in enumerate(pts) if dist((p[0]+10*k,p[1]),c0,rr)<1)
   assert got==frozenset((copy,i) for i in T)
  Tr.append(T)
 H=[T for T in Tr if len(T)>F(M,n)];opt=M
 for z in range(1<<M):
  S={i for i in range(M) if z>>i&1}
  if all(S&T for T in H):opt=min(opt,len(S))
 assert opt>=F(M,2)
 print('dyadic depth',d,'metric types',n,'rows',M,'local exact strict-heavy hitting',opt,'3-copy isolated query checks',3*n*n,flush=True)
for d in (1,2,3):dyadic(d)

