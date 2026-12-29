#!/usr/bin/env python3
"""Exact near-isotropic all-pairs Delaunay construction and max quadratic flips."""
from fractions import Fraction as F
from itertools import combinations as C
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def qv(p,r):return p[0]**2+r*p[1]**2
def stock(n,E):
 d=E**6
 P=[]
 for i in range(1,n+1):
  q=(2*E*i/(1+E**2*i*i),(1-E**2*i*i)/(1+E**2*i*i))
  P.append(tuple((1+d*i**5)*v for v in q))
 return P
def pairs(n,E):
 P=stock(n,E);d=E**6;U=[p[0]/(2*E) for p in P];V=[(1-p[1])/(2*E**2) for p in P]
 A=[(qv(p,F(1))-1)/(2*d) for p in P];B=[v*v for v in V]
 assert all(det((U[j]-U[i],V[j]-V[i]),(U[k]-U[i],V[k]-V[i]))>0 for i,j,k in C(range(n),3))
 R=[]
 for i,j in C(range(n),2):
  x,y=i+1,j+1;S=x+y;Z=x*y;c=F(S*S+2*Z,2*S);t=c-2*S
  beta=c*(S*S+2*Z)-2*S*Z
  H=[a+t*b+beta*v for a,b,v in zip(A,B,V)]
  alpha=-(H[j]-H[i])/(U[j]-U[i]);gamma=-H[i]-alpha*U[i]
  vals=[h+alpha*u+gamma for h,u in zip(H,U)]
  assert vals[i]==vals[j]==0 and all(vals[k]>0 for k in range(n) if k not in (i,j))
  rho=1+d*t/(2*E**4)
  assert 1-2*n*E**2<rho<1
  # Independent actual center/circle verification, not just scaled polynomial.
  linx=d*alpha/E;liny=-d*t/E**4-d*beta/E**2
  ctr=(-linx/2,-liny/(2*rho))
  v=[qv(sub(p,ctr),rho) for p in P]
  assert v[i]==v[j]>0 and all(v[k]-v[i]==2*d*vals[k]>0 for k in range(n) if k not in (i,j))
  R.append(rho)
 return P,R
def lift(P,i,j,k,l,m):
 a,b,c,d=[P[v] for v in (i,j,k,l)]
 ab,ac,ad=[sub(v,a) for v in (b,c,d)]
 return det(ac,ad)*(b[m]**2-a[m]**2)-det(ab,ad)*(c[m]**2-a[m]**2)+det(ab,ac)*(d[m]**2-a[m]**2)
def edge(P,e,rho):
 i,j=e;p=P[i];q=P[j];dx,dy=sub(q,p)
 assert dx
 alpha=(qv(q,rho)-qv(p,rho))/dx
 lo=[];hi=[]
 for k,r in enumerate(P):
  if k in e:continue
  rx,ry=sub(r,p);D=dx*ry-dy*rx
  assert D
  v=(qv(r,rho)-qv(p,rho)-alpha*rx)/D
  (hi if D>0 else lo).append(v)
 return not(lo and hi) or max(lo)<min(hi)
def path(P,L,H):
 n=len(P);E=list(C(range(n),2));events=[]
 for q in C(range(n),4):
  x,y=lift(P,*q,0),lift(P,*q,1)
  assert x+L*y and x+H*y
  if y and L<-x/y<H:events.append(-x/y)
 cuts=[L]+sorted(set(events))+[H]
 G0={e for e in E if edge(P,e,L)};assert len(G0)==2*n-3
 seen=set(G0);prev=G0;flips=changes=0
 for a,b in zip(cuts,cuts[1:]):
  G={e for e in E if edge(P,e,(a+b)/2)}
  assert len(G)==2*n-3
  new=G-prev;gone=prev-G
  assert len(new)==len(gone) and not(seen&new)
  if new:changes+=1;flips+=len(new)
  seen|=new;prev=G
 assert seen==set(E) and prev=={e for e in E if edge(P,e,H)}
 assert flips==len(E)-(2*n-3)
 return len(events),len(set(events)),changes,flips
def grid_pairs(n,E):
 P=stock(n,E);d=E**6;U=[p[0]/(2*E) for p in P];V=[(1-p[1])/(2*E**2) for p in P]
 A=[(qv(p,F(1))-1)/(2*d) for p in P];B=[v*v for v in V]
 counts=set()
 for i,j in C(range(n),2):
  x,y=i+1,j+1;S=x+y;Z=x*y;c=F(S*S+2*Z,2*S);t0=c-2*S
  k=round(-4*t0);assert 0<=k<=12*n
  t=F(-k,4);assert abs(t-t0)<=F(1,8);counts.add(k)
  C0=S*(t+S)-Z
  def r(v):return v**3+(t+S)*v*v+C0*v
  inside=[r(v) for v in range(x+1,y)]
  outside=[r(v) for v in range(1,n+1) if v<x or v>y]
  if inside and outside:
   hi=max(inside);lo=min(outside);assert hi<lo
   D=-(hi+lo)/2
  elif inside:D=-max(inside)-1
  else:D=-min(outside)+1
  beta=D-S*C0+Z*(t+S)
  H=[a+t*b+beta*v for a,b,v in zip(A,B,V)]
  alpha=-(H[j]-H[i])/(U[j]-U[i]);gamma=-H[i]-alpha*U[i]
  vals=[h+alpha*u+gamma for h,u in zip(H,U)]
  assert vals[i]==vals[j]==0 and all(vals[k]>0 for k in range(n) if k not in (i,j))
  rho=1+d*t/(2*E**4)
  assert 1-2*n*E**2<=rho<=1
  linx=d*alpha/E;liny=-d*t/E**4-d*beta/E**2
  ctr=(-linx/2,-liny/(2*rho))
  v=[qv(sub(p,ctr),rho) for p in P]
  assert v[i]==v[j]>0 and all(v[k]-v[i]==2*d*vals[k]>0 for k in range(n) if k not in (i,j))
 return len(counts)
def feasible_interval(P,e,L,H):
 i,j=e;p=P[i];q=P[j];dx,dy=sub(q,p);assert dx
 alpha0=(q[0]**2-p[0]**2)/dx
 alpha1=(q[1]**2-p[1]**2)/dx
 lo=[];hi=[]
 for k,r in enumerate(P):
  if k in e:continue
  rx,ry=sub(r,p);D=dx*ry-dy*rx;assert D
  z=((r[0]**2-p[0]**2-alpha0*rx)/D,(r[1]**2-p[1]**2-alpha1*rx)/D)
  (hi if D>0 else lo).append(z)
 for a,b in lo:
  for c,d in hi:
   # a+b*rho < c+d*rho
   X,Y=a-c,b-d
   if Y>0:H=min(H,-X/Y)
   elif Y<0:L=max(L,-X/Y)
   else:assert X<0
 assert L<H
 return L,H
def exact_palette(P,L,H):
 n=len(P);I={e:feasible_interval(P,e,L,H) for e in C(range(n),2)}
 U=set(I);grid=[];sep=[]
 while U:
  e=min(U,key=lambda e:I[e][1]);r=I[e][1]
  group={f for f in U if I[f][0]<r}
  assert all(I[f][1]>=r for f in group)
  t=(max(I[f][0] for f in group)+r)/2
  assert all(I[f][0]<t<I[f][1] for f in group)
  assert all(edge(P,f,t) for f in group)
  grid.append(t);sep.append(e);U-=group
 assert all(I[a][1]<=I[b][0] for a,b in zip(sep,sep[1:]))
 return len(grid)

def rotated_stock(n,E):
 d=E**6
 loc=[];world=[]
 for i in range(1,n+1):
  q=(2*E*i/(1+E**2*i*i),(1-E**2*i*i)/(1+E**2*i*i))
  p=tuple((1+d*i**4)*v for v in q)
  loc.append(p);world.append((p[0]-p[1],p[0]+p[1]))
 return loc,world
def rotated(n,E):
 loc,W=rotated_stock(n,E);d=E**6
 U=[p[0]/(2*E) for p in loc];V=[(1-p[1])/(2*E**2) for p in loc]
 A=[(qv(p,F(1))-1)/(2*d) for p in loc]
 B=[(1+4*E*u-w[1]**2)/(8*E**3) for u,w in zip(U,W)]
 assert all(b==u*v-E**3*a/4 for a,b,u,v in zip(A,B,U,V))
 assert all(det((U[j]-U[i],V[j]-V[i]),(U[k]-U[i],V[k]-V[i]))>0 for i,j,k in C(range(n),3))
 assert all(W[i][0]<W[j][0] for i,j in C(range(n),2))
 grid=[F(-4*k-3) for k in range(1,n-1)]
 used=set()
 def witness(i,j,t,beta):
  H=[a+t*b+beta*v for a,b,v in zip(A,B,V)]
  alpha=-(H[j]-H[i])/(U[j]-U[i]);gamma=-H[i]-alpha*U[i]
  vals=[h+alpha*u+gamma for h,u in zip(H,U)]
  assert vals[i]==vals[j]==0 and all(vals[k]>0 for k in range(n) if k not in (i,j))
  rho=1-d*t/(2*E**3);assert 1<rho<1+2*n*E**3
  KU=2*d*t/E**2+4*d*alpha;KV=4*d*beta
  linx=KU/(4*E)+KV/(4*E**2);liny=KU/(4*E)-KV/(4*E**2)
  ctr=(-linx/2,-liny/(2*rho))
  vals0=[qv(sub(p,ctr),rho) for p in W]
  assert vals0[i]==vals0[j]>0 and all(vals0[k]-vals0[i]==4*d*vals[k]>0 for k in range(n) if k not in (i,j))
  return rho
 R=[]
 for i,j in C(range(n),2):
  x,y=i+1,j+1;S=x+y;Z=x*y
  t0=F(-2*S);beta0=F(S*S+2*Z)
  R.append(witness(i,j,t0,beta0))
  t=min(grid,key=lambda t:abs(t-t0));used.add(t)
  if j>i+1 and (i,j)!=(0,n-1):assert abs(t-t0)<=1
  C0=t+S
  def r(k):return k*k+C0*k
  inside=[r(k) for k in range(x+1,y)];outside=[r(k) for k in range(1,n+1) if k<x or k>y]
  if inside and outside:
   hi=max(inside);lo=min(outside);assert lo-hi>=1;D=-(hi+lo)/2
  elif inside:D=-max(inside)-1
  else:D=-min(outside)+1
  beta=D-S*C0+Z
  witness(i,j,t,beta)
 assert len(used)==n-2
 lo=F(1);hi=1+2*n*E**3
 J=[feasible_interval(W,(i,i+2),lo,hi) for i in range(n-2)]
 assert all(J[i][1]<=J[i+1][0] for i in range(n-3))
 # Complete Delaunay graphs at the actual common mesh metrics also cover all pairs.
 G=set()
 for t in grid:
  rho=1-d*t/(2*E**3)
  g={e for e in C(range(n),2) if edge(W,e,rho)}
  assert len(g)<=2*n-3
  G|=g
 assert G==set(C(range(n),2))
 return W,R,len(used)
from math import comb
def pol(roots):
 c=[F(1)]
 for r in roots:
  v=[F(0)]*(len(c)+1)
  for j,x in enumerate(c):v[j]-=r*x;v[j+1]+=x
  c=v
 assert len(c)==5 and c[-1]==1
 return c
from math import comb
def circuit(W,q):
 def or3(ids):
  a,b,c=[W[i] for i in ids];return det(sub(b,a),sub(c,a))
 z=[(-1)**k*or3(q[:k]+q[k+1:]) for k in range(4)]
 assert all(z)
 assert sum(z)==sum(a*W[i][0] for a,i in zip(z,q))==sum(a*W[i][1] for a,i in zip(z,q))==0
 X=sum(a*W[i][0]**2 for a,i in zip(z,q));Y=sum(a*W[i][1]**2 for a,i in zip(z,q))
 assert Y
 allq=sum(1<<i for i in q);pos=sum(1<<i for a,i in zip(z,q) if a<0)
 return allq,pos,-X/Y,Y
def all_trace_masks(n):
 out={0}
 for k in (2,4):
  for bounds in C(range(n+1),k):
   out.add(sum(1<<i for l,r in zip(bounds[::2],bounds[1::2]) for i in range(l,r)))
 return out
def vertex(W,t,rho):
 p,q,r=[W[i] for i in t];u=sub(q,p);v=sub(r,p);D=det(u,v);assert D
 a=qv(p,rho)-qv(q,rho);b=qv(p,rho)-qv(r,rho)
 A=(a*v[1]-b*u[1])/D;B=(u[0]*b-v[0]*a)/D;C0=-qv(p,rho)-A*p[0]-B*p[1]
 vals=[qv(w,rho)+A*w[0]+B*w[1]+C0 for w in W]
 assert all(vals[i]==0 for i in t)
 return vals
def traces_at(W,rho):
 out=set();n=len(W)
 for t in C(range(n),3):
  vals=vertex(W,t,rho)
  assert all(vals[i] for i in range(n) if i not in t)
  m=sum(1<<i for i,v in enumerate(vals) if v<0)
  for k in range(8):
   out.add(m|sum(1<<i for j,i in enumerate(t) if k>>j&1))
 assert len(out)==sum(comb(n,k) for k in range(min(3,n)+1))
 return out
def trace_circuits(W):
 Q=[]
 for q in C(range(len(W)),4):
  def or3(ids):
   a,b,c=[W[i] for i in ids];return det(sub(b,a),sub(c,a))
  z=[(-1)**k*or3(q[:k]+q[k+1:]) for k in range(4)];assert all(z)
  X=sum(a*W[i][0]**2 for a,i in zip(z,q));Y=sum(a*W[i][1]**2 for a,i in zip(z,q))
  if not(X or Y):raise ValueError('persistent cocircular')
  mask=sum(1<<i for i in q);pos=sum(1<<i for a,i in zip(z,q) if a<0)
  Q.append((q,mask,pos,X,Y))
 return Q
def circuit_intervals(W,L,H,Q):
 out={}
 for tr in range(1<<len(W)):
  lo,hi=L,H
  for q,mask,pos,X,Y in Q:
   z=tr&mask
   if z==pos:sg=1
   elif z==(mask^pos):sg=-1
   else:continue
   if not Y:
    if sg*X<=0:lo=hi;break
    continue
   root=-X/Y
   if sg*Y>0:lo=max(lo,root)
   else:hi=min(hi,root)
   if lo>=hi:break
  if lo<hi:out[tr]=(lo,hi)
 return out
def sweep_intervals(W,L,H):
 Q=trace_circuits(W);rv=[]
 for q,mask,pos,X,Y in Q:
  assert X+L*Y and X+H*Y
  if Y and L<-X/Y<H:rv.append((-X/Y,q,mask,pos,Y))
 assert len({r for r,*_ in rv})==len(rv)
 active={m:L for m in traces_at(W,L)};out={};seen=set(active)
 for r,q,mask,pos,Y in sorted(rv):
  vals=vertex(W,q[:3],r);assert vals[q[3]]==0 and all(v for i,v in enumerate(vals) if i not in q)
  outside=sum(1<<i for i,v in enumerate(vals) if v<0)
  born=outside|(pos if Y>0 else mask^pos);gone=outside|(mask^pos if Y>0 else pos)
  assert gone in active and born not in seen
  out[gone]=(active.pop(gone),r);active[born]=r;seen.add(born)
 assert set(active)==traces_at(W,H)
 for m,l in active.items():out[m]=(l,H)
 assert set(out)==seen
 return out,Q,len(rv)
def greedy(I):
 groups=[];r=None;certificate=[]
 for m,(l,h) in sorted(I.items(),key=lambda z:(z[1][1],z[0])):
  if r is None or l>=r:
   r=h;groups.append([l,r,[m]]);certificate.append(m)
  else:groups[-1][0]=max(groups[-1][0],l);groups[-1][2].append(m)
 grid=[]
 for l,r,group in groups:
  assert l<r;t=(l+r)/2;grid.append(t)
  assert all(I[m][0]<t<I[m][1] for m in group)
 assert all(I[a][1]<=I[b][0] for a,b in zip(certificate,certificate[1:]))
 assert all(any(l<t<h for t in grid) for l,h in I.values())
 return grid
for n in (4,5,6,8,10,12,14):
 E=F(1,1000*n**4);_,W=rotated_stock(n,E);L=F(1);H=1+E**3*(2*n+1)
 I,Q,k=sweep_intervals(W,L,H);J=circuit_intervals(W,L,H,Q);assert I==J
 P=greedy(I);assert len(P)==n-2
 if n<=10:
  T=set().union(*(traces_at(W,r) for r in P));assert T==set(I)
 print('special n',n,'roots',k,'intervals',len(I),'exact optimal full-trace palette',len(P),flush=True)
import random
rng=random.Random(820095);done=0;totalroots=totaltraces=totalpalette=0
while done<36:
 n=6+done%4;W=[(F(rng.randrange(-100,101)),F(rng.randrange(-100,101))) for _ in range(n)]
 if not all(det(sub(W[j],W[i]),sub(W[k],W[i])) for i,j,k in C(range(n),3)):continue
 L,H=F(1,10),F(10)
 try:
  Q=trace_circuits(W)
  roots=[-X/Y for q,m,p,X,Y in Q if Y and L<-X/Y<H]
  if len(roots)!=len(set(roots)) or any(not(X+L*Y and X+H*Y) for q,m,p,X,Y in Q):continue
 except ValueError:continue
 I,Q,k=sweep_intervals(W,L,H);assert I==circuit_intervals(W,L,H,Q)
 P=greedy(I);assert set().union(*(traces_at(W,r) for r in P))==set(I)
 done+=1;totalroots+=k;totaltraces+=len(I);totalpalette+=len(P)
print('random rational stocks',done,'wall roots',totalroots,'strict trace intervals',totaltraces,'certified optimal palette points',totalpalette,flush=True)
