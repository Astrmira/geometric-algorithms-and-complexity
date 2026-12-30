#!/usr/bin/env python3
from fractions import Fraction as F
from collections import Counter
from itertools import combinations
from random import Random
from sympy import Symbol,factor

def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def mul(k,a):return k*a[0],k*a[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def tri_adj(T):
 for c in sorted(T):
  a,b=[p for p in sorted(T) if p!=c]
  yield frozenset([a,b,sub(add(a,b),c)])
def ideal_ball(T,d):
 U={T}
 for _ in range(d):U|={q for p in U for q in tri_adj(p)}
 return U
def dp(u,v):
 # Euclidean inner product in the axial basis (sqrt(3),0),(sqrt(3)/2,3/2).
 return 3*(u[0]*v[0]+u[1]*v[1])+F(3,2)*(u[0]*v[1]+u[1]*v[0])
def distance_edge2(O,a,b):
 v=sub(b,a);w=sub(O,a);t=max(0,min(1,dp(w,v)/dp(v,v)))
 d=sub(w,mul(t,v));return dp(d,d)
def area2(T):
 a,b,c=T;return abs(cross(sub(b,a),sub(c,a)))
def orient(T):
 a,b,c=T
 return (a,b,c) if cross(sub(b,a),sub(c,a))>0 else (a,c,b)
def mv(Q,p):return dot(Q[0],p),dot(Q[1],p)
def norm(Q,p):return dot(p,mv(Q,p))
def circum(Q,T):
 p,q,r=T;u=sub(q,p);v=sub(r,p)
 a=mul(2,mv(Q,u));b=mul(2,mv(Q,v))
 D=cross(a,b);assert D
 ru,rv=norm(Q,u),norm(Q,v)
 z=((ru*b[1]-a[1]*rv)/D,(a[0]*rv-ru*b[0])/D)
 c=add(p,z);rr=norm(Q,z)
 assert all(norm(Q,sub(x,c))==rr for x in T)
 return c,rr
def iQ(k,t):
 # Physical Q0=diag(k,1/k); normalized relative Q0^-1/2 Q_phi Q0^-1/2.
 c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
 a=k*c*c+s*s/k;b=(k-1/k)*s*c;d=k*s*s+c*c/k
 Q=((a/k,b),(b,k*d));assert Q[0][0]*Q[1][1]-b*b==1
 return Q
def inside(T,p):
 a,b,c=orient(T);return all(cross(sub(v,u),sub(p,u))>0 for u,v in [(a,b),(b,c),(c,a)])
def proper_cross(e,f):
 a,b=e;c,d=f
 return cross(sub(b,a),sub(c,a))*cross(sub(b,a),sub(d,a))<0 and cross(sub(d,c),sub(a,c))*cross(sub(d,c),sub(b,c))<0


base=frozenset([(0,0),(1,0),(0,1)])
U=ideal_ball(base,5);V=sorted(set().union(*U));star=[T for T in U if T&base]
for p in base:assert sum(p in T for T in U)==6
E=Counter(e for T in star for e in combinations(sorted(T),2))
boundary=[e for e,n in E.items() if n==1]
assert all(not(set(e)&base) for e in boundary)
print('ideal full vertex-star triangles',len(star),'vertices',len(set().union(*star)),'boundary edges',len(boundary))
eps=F(7,200);delta=F(11,50);kap=F(209,200);R0=F(491,500);L=F(1439,1000);Ubound=F(26,15)+delta
assert 4*eps/(3*(1-eps))<delta*delta
assert R0*R0<1-eps
assert R0*(F(19,11)*(1-delta*delta/2)-delta)>L
d2=R0*R0+L*L-4*R0*L*delta
assert R0>4*delta and L>2*delta
cdeep=F(19,22)*(1-F(9,2)*delta*delta)-F(3,2)*delta
assert cdeep>0
dhigh=R0*R0+L*L+2*R0*L*cdeep
B2=d2-max(0,Ubound*Ubound-(dhigh-d2))**2/(4*Ubound*Ubound)
assert B2>F(127,100)**2
assert 2*eps<F(27,100)**2
assert F(3,2)*(1-F(27,100))>F(26,25)**2
dev=(kap*kap-1/(kap*kap))/2;assert dev<F(9,100)
cen=kap*F(25,26)*F(7,8)*F(9,100);outer=kap+2*cen;clear=F(127,100)/kap
assert cen==F(13167,166400) and outer<clear
P=(kap*kap+3)**2/(16*kap)
assert F(3,4)*(kap-1)**2<eps/22 and 1/P>1-eps/22
print('eps',eps,'angle bound',delta,'kappa',kap,'lower neighbor dist2',d2,'deep neighbor dist2',dhigh,'boundary dist2',B2,'metric dev',dev,'center cap',cen,'circumball cap',outer,'metric boundary margin',clear,'P-1',P-1)

def distance_metric2(Q,O,a,b):
 v=sub(b,a);w=sub(O,a);t=max(0,min(1,dot(w,mv(Q,v))/norm(Q,v)))
 return norm(Q,sub(w,mul(t,v)))

rng=Random(736801)
s3=F(1732050807568877,10**15);I=((F(1),F(0)),(F(0),F(1)))
all_edges=sorted(set(e for T in U for e in combinations(sorted(T),2)))
fchecks=edgechecks=insidechecks=emptychecks=orientchecks=bdchecks=vertexchecks=0
for bank in range(8):
 shrink=1-F(1,100)-F(bank,3000)
 shear=F((-1)**bank*(bank+1),3000)
 pos={}
 for p in V:
  x=s3*(p[0]+F(p[1],2));y=F(3,2)*p[1]
  pos[p]=(shrink*x+shear*y+F(rng.randrange(-5,6),3000),shrink*y+F(rng.randrange(-5,6),3000))
 for T in star:
  P0=tuple(pos[p] for p in sorted(T))
  assert area2(P0)**2 >= F(27,4)*(1-eps)**2
  c,r=circum(I,P0);assert r<=1
  fchecks+=1
  for p in V:
   if p not in T:
    assert not inside(P0,pos[p]);insidechecks+=1
    assert norm(I,sub(pos[p],c))>r;emptychecks+=1
 O,r=circum(I,tuple(pos[p] for p in sorted(base)))
 assert inside(tuple(pos[p] for p in sorted(base)),O)
 for p in set().union(*star)-base:
  assert norm(I,sub(pos[p],O))>=d2
  vertexchecks+=1
 for e in boundary:
  assert distance_metric2(I,O,*[pos[p] for p in e])>F(127,100)**2
  bdchecks+=1
 for a,b in combinations(all_edges,2):
  if not(set(a)&set(b)):
   assert not proper_cross(tuple(pos[p] for p in a),tuple(pos[p] for p in b));edgechecks+=1
 for t in [F(0),F(1,100),F(1,10),F(1,4),F(1,2),F(1),F(2),F(-1,3),F(-2),F(4),F(-1,7)]:
  Q=iQ(kap,t);c,r=circum(Q,tuple(pos[p] for p in sorted(base)))
  assert norm(Q,sub(c,O))<=cen*cen
  for p in V:
   if p not in base:
    assert norm(Q,sub(pos[p],c))>r;emptychecks+=1
  for e in boundary:
   assert distance_metric2(Q,c,*[pos[p] for p in e])>r;bdchecks+=1
  orientchecks+=1
 print('real vertex-star',bank,'good central-star faces',len(star),'complete stock',len(V),'metric orientations',11)
print('actual good checks',fchecks,'edge noncross',edgechecks,'inside',insidechecks,'empty physical',emptychecks,'neighbor distances',vertexchecks,'star boundary distances',bdchecks,'orientations',orientchecks)
print('PASS stronger near-round universal weak piercing via physical vertex stars')
