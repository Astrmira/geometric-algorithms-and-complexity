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

for n in (4,5,6,8,10,12,16,24,32):
 E=F(1,100*n**4);P,R=pairs(n,E)
 print('n',n,'exact distinct pairs',len(R),'different witness rho',len(set(R)), 'rho in (1-2n epsilon^2,1)',flush=True)
 used=grid_pairs(n,E)
 print('  rational 1/4 mesh actually used',used,'out of',12*n+1,flush=True)
 if n<=16:
  k=exact_palette(P,1-2*n*E**2,F(1));assert k>=(n+1)//2
  print('  exact minimum interval palette of this stock',k,flush=True)
 if n<=10:
  A,B,C0,D=path(P,1-2*n*E**2,F(1))
  print('  interpolation roots',A,'distinct',B,'actual event count',C0,'edge flips',D,flush=True)
# Arbitrarily tight interval at a second rational scale.
P,R=pairs(10,F(1,10**10));assert all(F(1)-F(1,10**18)<r<1 for r in R)
print('n=10 second scale all 45 pairs in (1-1e-18,1)')
