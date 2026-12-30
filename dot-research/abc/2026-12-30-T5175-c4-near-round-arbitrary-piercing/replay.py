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
base=frozenset([(0,0),(1,0),(0,1)])
O=(F(1,3),F(1,3))
for d in range(1,4):
 U=ideal_ball(base,d);V=set().union(*U)
 E=Counter(e for T in U for e in combinations(sorted(T),2))
 boundary=[e for e,n in E.items() if n==1]
 ds=Counter(distance_edge2(O,*e) for e in boundary)
 print('ideal depth',d,'faces',len(U),'vertices',len(V),'boundary-distance-squared histogram',sorted(ds.items()))
 if d==3:
  assert len(U)==19 and len(V)==18
  assert min(ds)==4
  assert min(dp(sub(p,O),sub(p,O)) for p in V-base)==4
  assert max(dp(p,p) for p in V)<100
  # Distinct ideal face centroids separated by at least 1 (also follows from the honeycomb lattice).
  ctr=[mul(F(1,3),tuple(map(sum,zip(*T)))) for T in U]
  assert min(dp(sub(p,q),sub(p,q)) for p,q in combinations(ctr,2))==1

eps=F(1,10**6);root_eps=F(1,1000);kap=F(5001,5000)
E3=(9+13+17+21)*root_eps;delta=E3+(kap-1)*(10+E3)
assert delta<F(1,16)
bound_center=F(8,7)*6*F(1,16)
assert bound_center==F(3,7)
assert 1+2*bound_center==F(13,7)<F(31,16)
assert (kap-1)**2<eps/22
x=Symbol('x')
assert factor((x*x+3)**2-16*x-(x-1)**2*(x*x+2*x+9))==0
P=(kap*kap+3)**2/(16*kap)
assert P-1<eps/22 and 1/P>1-eps/22
print('exact constants eps',eps,'kappa max',kap,'developed error',E3,'deformed error',delta,'centercap',bound_center,'circumball cap',F(13,7),'patch clearance',F(31,16),'P-1',P-1,'bad deficit',eps/22)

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

U=ideal_ball(base,5);V=sorted(set().union(*U))
E=sorted(set(e for T in U for e in combinations(sorted(T),2)))
rng=Random(20261230)
s3=F(1732050807568877,10**15)
assert s3*s3<3 and (s3+F(1,10**15))**2>3
I=((F(1),F(0)),(F(0),F(1)))
facechecks=edgechecks=insidechecks=emptychecks=orientationchecks=0
for bank in range(6):
 shrink=1-F(bank+1,10**8)
 pos={p:(shrink*s3*(p[0]+F(p[1],2))+F(rng.randrange(-10,11),10**10),shrink*F(3,2)*p[1]+F(rng.randrange(-10,11),10**10)) for p in V}
 # Actual perturbed finite triangular patch, not a combinatorial label-only check.
 for T in ideal_ball(base,3):
  P0=tuple(pos[p] for p in sorted(T))
  A2=area2(P0)
  assert A2*A2>=F(27,4)*(1-eps)**2
  c,r=circum(I,P0);assert r<=1
  facechecks+=1
  for p in V:
   if p not in T:
    assert not inside(P0,pos[p])
    assert norm(I,sub(pos[p],c))>r
    insidechecks+=1;emptychecks+=1
 for a,b in combinations(E,2):
  if not(set(a)&set(b)):
   assert not proper_cross(tuple(pos[p] for p in a),tuple(pos[p] for p in b))
   edgechecks+=1
 for t in [F(0),F(1,1000),F(1,100),F(1,10),F(1,4),F(1,2),F(1),F(2),F(-1,3),F(-2)]:
  Q=iQ(kap,t)
  c,r=circum(Q,tuple(pos[p] for p in sorted(base)))
  for p in V:
   if p not in base:
    assert norm(Q,sub(pos[p],c))>r
    emptychecks+=1
  orientationchecks+=1
 print('real perturbed patch',bank,'vertices',len(V),'triangles',len(U),'relative orientations',10)
print('actual good face checks',facechecks,'nonoverlap edge controls',edgechecks,'inside controls',insidechecks,'actual empty metric circumcircle checks',emptychecks,'rotation cases',orientationchecks)
print('PASS exact near-round arbitrary-stock Delaunay patch controls')
