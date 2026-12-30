#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
from math import sqrt,ceil
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,t):return tuple(t*x for x in a)
def det2(A):return A[0][0]*A[1][1]-A[0][1]*A[1][0]
def tr(A):return tuple(zip(*A))
def mm(A,B):return tuple(tuple(dot(a,b) for b in tr(B)) for a in A)
def mv(A,v):return tuple(dot(row,v) for row in A)
def inv(A):
 d=det2(A);return ((A[1][1]/d,-A[0][1]/d),(-A[1][0]/d,A[0][0]/d))
def Qshape(x,y):return ((F(1,2)*(1+x),y/2),(y/2,F(1,2)*(1-x)))
def shape_anchor(p):return p[1]**2-p[0]**2,-2*p[0]*p[1]
def ort(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def residual(m,beta,z):return z[1]-m*z[0]-beta*m*m
def qformula(Lmat,Q):return sum(Lmat[i][j]*Q[i][j] for i in range(2) for j in range(2))
def strip_L(m,beta,delta,sgn):
 # delta tr(Q) + sgn * [2Q12 - m(Q11-Q22) - beta*m^2 tr(Q)]
 return ((delta+sgn*(-m-beta*m*m),F(sgn)),(F(sgn),delta+sgn*(m-beta*m*m)))
def basis_mats():
 return (((F(1),F(0)),(F(0),F(0))),((F(0),F(1)),(F(1),F(0))),((F(0),F(0)),(F(0),F(1))))
E11,E12,E22=basis_mats()
def affine3(fn):
 a=fn(Qshape(F(0),F(0)));b=fn(Qshape(F(1),F(0)))-a;c=fn(Qshape(F(0),F(1)))-a
 return a,b,c
def anchor_for(m,beta,delta,used):
 z0=float(m);bb=float(beta)*z0*z0
 u=(-z0*bb+sqrt((1+z0*z0)-bb*bb))/(1+z0*z0);v=z0*u+bb
 p1=sqrt(max(0,(1-u)/2));p2=(-1 if v>0 else 1)*sqrt(max(0,(1+u)/2))
 st=p2/(1+p1)
 for D in (100,1000,10000,100000,1000000,10000000):
  f=F(st).limit_denominator(D)
  for t in (f,f+F(1,D),f-F(1,D)):
   p=((1-t*t)/(1+t*t),2*t/(1+t*t));a=shape_anchor(p)
   assert dot(p,p)==1 and dot(a,a)==1
   if p in used or scale(p,-1) in used:continue
   if abs(residual(m,beta,a))<delta/4:return p
 raise AssertionError
def local_guard_fun(r,lo,U,Q):
 q=mm(mm(tr(U),Q),U);u,v=r;u0,v0=lo
 assert v>0 and v0<0
 dh=(1-u*u)/v-(1-u0*u0)/v0
 return 2*(u-u0)*q[0][1]+(v-v0)*q[1][1]-dh*q[0][0]
def g_loc(m,beta,delta,p):
 U=((p[0],-p[1]),(p[1],p[0]));assert mm(tr(U),U)==((F(1),F(0)),(F(0),F(1)))
 hs=[];sc=[];LL=[]
 for sg in (-1,1):
  Lmat=strip_L(m,beta,delta,sg)
  a,b,c=[qformula(Lmat,mm(mm(U,mat),tr(U))) for mat in (E11,E12,E22)]
  assert c>0
  mm0=-b/c;h=-a/c;assert h+mm0*mm0/4>0
  hs.append((mm0,h,c));LL.append(Lmat)
 v0=1/(1+max(abs(m) for m,h,c in hs));lo=(F(0),-v0)
 hi=[]
 for mm0,h,c in hs:
  v=(1/v0-mm0*mm0*v0/4)/(h+mm0*mm0/4)
  u=-mm0*(v+v0)/2
  assert v>0
  hi.append((u,v));sc.append((v+v0)/c)
 for r,k,Lmat in zip(hi,sc,LL):
  for q in ((F(0),F(0)),(F(1,7),F(-1,8)),(F(-1,4),F(1,9))):
   Q=Qshape(*q)
   assert local_guard_fun(r,lo,U,Q)==k*qformula(Lmat,Q)
 return U,lo,hi,sc,LL
def witness(g,Q):
 U,lo,hi,sc,LL=g
 q0=mm(mm(tr(U),Q),U);a=q0[0][0]
 Qn=tuple(tuple(x/a for x in row) for row in q0)
 b=Qn[0][1];c=Qn[1][1];u0,v0=lo
 maxlow=max((1-u*u)/v-2*b*u-c*v for u,v in hi)
 upper=(1-u0*u0)/v0-2*b*u0-c*v0
 assert maxlow<upper
 ell=(maxlow+upper)/2
 def boundary(p):return dot(p,mv(Qn,p))+ell*p[1]-1
 assert boundary((F(-1),F(0)))==boundary((F(1),F(0)))==0
 guardgap=min(boundary(p) for p in [lo]+hi);assert guardgap>0
 delta=guardgap/2
 center=scale(mv(inv(Qn),(F(0),ell)),F(-1,2))
 radius=dot(center,mv(Qn,center))+1+delta
 assert radius>0
 return Qn,ell,delta,center,radius
def score(p,w):
 Q,ell,delta,_,_=w
 return dot(p,mv(Q,p))+ell*p[1]-1-delta
def global_score(p,T,U,w):
 return score(mv(tr(U),sub(p,T)),w)
def world(p,T,U):return add(T,mv(U,p))
def allgp(points):return all(ort(a,b,c)!=0 for a,b,c in combinations(points,3))

import random
rng=random.Random(222950)
def ratcircle(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def cap_L(r,a,b):
 u=ratcircle(a);v=ratcircle(b);n=add(u,v);tau=r*(1+dot(u,v))
 return ((tau-n[0],-n[1]),(-n[1],tau+n[0]))
def multi_guard(LL):
 U=((F(1),F(0)),(F(0),F(1)));hs=[]
 for L in LL:
  a,b,c=[qformula(L,ma) for ma in (E11,E12,E22)];assert c>0
  m=-b/c;h=-a/c;assert h+m*m/4>0
  hs.append((m,h,c))
 v0=1/(1+max(abs(m) for m,h,c in hs));lo=(F(0),-v0);hi=[];sc=[]
 for m,h,c in hs:
  v=(1/v0-m*m*v0/4)/(h+m*m/4);u=-m*(v+v0)/2
  hi.append((u,v));sc.append((v+v0)/c)
 return U,lo,hi,sc,LL
compcount=scorecheck=gpc=0
for m,k,r,s in ((7,2,F(1,2),F(1,100)),(10,3,F(2,3),F(1,10000)),(13,6,F(9,10),F(1,10))):
 step=2*s/(m+1);w=step/5;ts=[-s+step*(j+1) for j in range(m)]
 LL=[cap_L(r,t-w,t+w) for t in ts];G=multi_guard(LL)
 U,lo,hi,sc,LL=G;Ws=[];forbid=[]
 for t in ts:forbid.append(Qshape(*scale(ratcircle(t),r)))
 # one gap witness between each consecutive forbidden center and one opposite.
 gaps=[Qshape(*scale(ratcircle((ts[j]+ts[j+1])/2),r)) for j in range(m-1)]+[Qshape(-r,F(0))]
 for j,Q in enumerate(forbid):assert qformula(LL[j],Q)<0
 for Q in gaps:
  assert all(qformula(L,Q)>0 for L in LL)
  Ws.append(witness(G,Q))
 # eta at forbidden centers preserves true negative row after guard perturbation
 eta=min(-qformula(LL[j],Q) for j,Q in enumerate(forbid))/4;assert eta>0
 original=[lo]+hi[:];cur=original[:];points=[(F(-1),F(0)),(F(1),F(0))]
 for h in range(len(original)):
  for d in range(4,4000):
   ep=F(1,2**d);z=add(original[h],(ep,ep*ep))
   test=cur[:];test[h]=z
   if test[0][1]>=0 or any(p[1]<=0 for p in test[1:]):continue
   if any(score(z,w0)<=0 for w0 in Ws):continue
   ok=True
   for p,kap,Lmat in zip(test[1:],sc,LL):
    new=affine3(lambda Q:local_guard_fun(p,test[0],U,Q)/kap)
    old=affine3(lambda Q:qformula(Lmat,Q))
    if sum(abs(a-b) for a,b in zip(new,old))>=eta/2:ok=False;break
   if not ok:continue
   if z in points or any(ort(a,b,z)==0 for a,b in combinations(points,2)):continue
   cur=test;points.append(z);break
  else:raise AssertionError
 # add k-2 genuinely distinct selected labels in a tiny neighbourhood of p
 selected={0,1}
 for h in range(k-2):
  for j in range(8,4000):
   ep=F(1,2**(j+h));z=(F(-1)+ep,ep**2+ep/(h+2))
   if any(score(z,w0)>=0 for w0 in Ws):continue
   if z in points or any(ort(a,b,z)==0 for a,b in combinations(points,2)):continue
   selected.add(len(points));points.append(z);break
  else:raise AssertionError
 assert allgp(points) and len(points)==m+k+1
 for w0 in Ws:
  assert {j for j,p in enumerate(points) if score(p,w0)<0}==selected
  assert all(score(p,w0)!=0 for p in points);scorecheck+=len(points)
 for j,Q in enumerate(forbid):assert local_guard_fun(cur[j+1],cur[0],U,Q)<0
 compcount+=m;gpc+=len(list(combinations(points,3)))
 print("trace size",k,"actual GP labels",len(points),"certified distinct rotation feasible components at least",m,"actual strict gap witnesses",len(Ws),flush=True)
print("rotation component lower sum",compcount,"true score checks",scorecheck,"GP triples",gpc)
# Independent exact strict trace feasibility by quadrilateral affine circuits
# vs contraction-to-any-two followed by one scalar interval feasibility.
def det3(A):
 a,b,c=A
 return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def coeff_circ(P,ids):
 rows=[(P[i][0],P[i][1],F(1)) for i in ids]
 lam=[((-1)**j)*det3(tuple(row for k,row in enumerate(rows) if k!=j)) for j in range(4)]
 assert all(lam) and all(sum(lam[j]*rows[j][k] for j in range(4))==0 for k in range(3))
 return lam
def circuit_feasible(P,T,Q,cycles):
 vals=[dot(x,mv(Q,x)) for x in P]
 for ids,lam in cycles:
  zz=[-1 if i in T else 1 for i in ids]
  if all(a*b>0 for a,b in zip(lam,zz)):
   if sum(a*vals[i] for a,i in zip(lam,ids))<=0:return False
  if all(a*b<0 for a,b in zip(lam,zz)):
   if sum(a*vals[i] for a,i in zip(lam,ids))>=0:return False
 return True
def through_pair(P,T,Q,i,j):
 mid=scale(add(P[i],P[j]),F(1,2));p=scale(sub(P[j],P[i]),F(1,2));v=(-p[1],p[0]);U=((p[0],v[0]),(p[1],v[1]))
 Bi=inv(U);A=mm(mm(tr(U),Q),U);a=A[0][0];low=[];up=[]
 for k,x in enumerate(P):
  if k in (i,j):continue
  xx=mv(Bi,sub(x,mid));f=dot(xx,mv(A,xx))-a
  if not xx[1]:
   if k in T and f>0:return False
   if k not in T and f<=0:return False
   continue
  th=-f/xx[1];strict=k not in T
  if (xx[1]>0 and k not in T) or (xx[1]<0 and k in T):low.append((th,strict))
  else:up.append((th,strict))
 if not low or not up:return True
 l=max(x for x,s in low);u=min(x for x,s in up)
 if l<u:return True
 if l>u:return False
 return not(any(x==l and s for x,s in low) or any(x==u and s for x,s in up))
cc=cf=pairtests=0
for trial in range(12):
 P=[]
 while len(P)<8:
  p=(F(rng.randrange(-20,21)),F(rng.randrange(-20,21)))
  if p not in P and all(ort(a,b,p)!=0 for a,b in combinations(P,2)):P.append(p)
 cycles=[(ids,coeff_circ(P,ids)) for ids in combinations(range(len(P)),4)]
 for j in range(5):
  a=F(rng.randrange(1,12));b=F(rng.randrange(-5,6));c=1+b*b/a+F(rng.randrange(1,8))
  Q=((a,b),(b,c))
  for mask in range(1,1<<len(P)):
   T={i for i in range(len(P)) if mask>>i&1}
   if len(T)<2:continue
   f=circuit_feasible(P,T,Q,cycles)
   vals=[through_pair(P,T,Q,i,j) for i,j in combinations(T,2)]
   assert any(vals)==f
   cc+=1;cf+=f;pairtests+=len(vals)
print("exact arbitrary trace feasibility circuit vs any boundary pair",cc,"true feasible traces",cf,"actual scalar pair tests",pairtests)
# Random physical two-sided guard inventories: exact projection by all pair
# inequalities versus single free scalar feasibility; convex polygon clipping.
def clip(poly,aff):
 a,b,c=aff
 def val(p):return a+b*p[0]+c*p[1]
 out=[]
 for P,Q in zip(poly,poly[1:]+poly[:1]):
  u,v=val(P),val(Q)
  if u>=0:out.append(P)
  if (u>0 and v<0) or (u<0 and v>0):
   t=u/(u-v);out.append(tuple(x+t*(y-x) for x,y in zip(P,Q)))
 # remove duplicates/straight consecutive vertices
 S=[]
 for p in out:
  if not S or p!=S[-1]:S.append(p)
 if len(S)>1 and S[0]==S[-1]:S.pop()
 change=True
 while change and len(S)>=3:
  change=False
  for i in range(len(S)):
   if ort(S[i-1],S[i],S[(i+1)%len(S)])==0:
    S.pop(i);change=True;break
 return S
polytests=naive=facets=mx=gridchecks=0
U=((F(1),F(0)),(F(0),F(1)))
for trial in range(28):
 n=15
 low=[(F(rng.randrange(-80,81),10),F(-rng.randrange(1,31),10)) for _ in range(n)]
 hi=[(F(rng.randrange(-80,81),10),F(rng.randrange(1,31),10)) for _ in range(n)]
 afs=[affine3(lambda Q,p=p,q=q:local_guard_fun(p,q,U,Q)) for p in hi for q in low]
 poly=[(F(-1),F(-1)),(F(1),F(-1)),(F(1),F(1)),(F(-1),F(1))]
 for af in afs:
  if not poly:break
  poly=clip(poly,af)
 assert len(poly)<=2*(2+2*n)+4
 naive+=len(afs);facets+=len(poly);mx=max(mx,len(poly));polytests+=1
 for x,y in product([F(j,8) for j in range(-7,8)],repeat=2):
  if x*x+y*y>=1:continue
  Q=Qshape(x,y);a=Q[0][0];b=Q[0][1]/a;c=Q[1][1]/a
  l=max((1-u*u)/v-2*b*u-c*v for u,v in hi)
  h=min((1-u*u)/v-2*b*u-c*v for u,v in low)
  direct=l<h
  exact=all(A+B*x+C*y>0 for A,B,C in afs)
  assert direct==exact
  gridchecks+=1
print("random actual guard polyhedron inventories",polytests,"naive cross constraints",naive,"clipped polygon facets sum",facets,"max facets",mx,"exact shape grid checks",gridchecks)
print("PASS true rotation-component lower and arbitrary selected-trace boundary-pair reduction")
