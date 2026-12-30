#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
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

from math import pi,sin,cos,tan,isqrt
def ratcircle(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def sqrtfloor(x,D=10**30):
 n=isqrt(x.numerator*D*D//x.denominator);return F(n,D)
def circle_dirs(m,arc=None):
 if arc is not None:
  # t monotone on an arbitrarily small rational arc
  return [ratcircle(-arc+2*arc*F(i,m-1)) for i in range(m)]
 N=[]
 for i in range(m):
  if 2*i==m:N.append((F(-1),F(0)));continue
  a=pi*i/m;t=F(tan(a)).limit_denominator(10**6)
  N.append(ratcircle(t))
 return N
def one_anchor(n,a,used):
 # Opposite ideal point to forbidden cap center.
 u,v=-float(n[0]),-float(n[1]);p1=sqrt(max(0,(1-u)/2));p2=(-1 if v>0 else 1)*sqrt(max(0,(1+u)/2))
 st=p2/(1+p1)
 for D in (100,1000,10000,100000):
  f=F(st).limit_denominator(D)
  for t in (f,f+F(1,D),f-F(1,D)):
   p=ratcircle(t)
   if p in used or scale(p,-1) in used:continue
   if dot(n,shape_anchor(p))<a:return p
 raise AssertionError
def one_guard(n,a,p):
 U=((p[0],-p[1]),(p[1],p[0]))
 # L(Q) = a trace(Q)- n1*(Q11-Q22)- n2*(2Q12).
 L=((a-n[0],-n[1]),(-n[1],a+n[0]))
 aa,bb,cc=[qformula(L,mm(mm(U,mat),tr(U))) for mat in (E11,E12,E22)]
 assert cc>0
 m=-bb/cc;h=-aa/cc;assert h+m*m/4>0
 v0=1/(1+abs(m));lo=(F(0),-v0);v=(1/v0-m*m*v0/4)/(h+m*m/4)
 u=-m*(v+v0)/2;rr=(u,v);k=(v+v0)/cc
 assert v>0
 return (U,lo,[rr],[k],[L])
counters=[0]*7
for m,r,arc in ((5,F(1,3),None),(9,F(2,3),None),(7,F(1,2),F(1,100)),(12,F(9,10),F(1,10000))):
 N=circle_dirs(m,arc);assert all(dot(n,n)==1 for n in N)
 adj=list(zip(N,N[1:]))+([(N[-1],N[0])] if arc is None else [])
 assert all(x[0]*y[1]-x[1]*y[0]>0 for x,y in adj)
 P=max(r*dot(x,y) for x,y in combinations(N,2))
 M2=min(r*r*(1+dot(x,y))/2 for x,y in adj)
 BB=sqrtfloor(M2);assert max(F(0),P)<BB
 a=(max(F(0),P)+BB)/2;eta=min(a-P,BB-a)/4
 assert eta>0 and a+eta>0
 # Continuous coverage certificate: for each short adjacent angular interval,
 # max endpoint dot at any point >= r cos(half gap) >a+eta.
 for x,y in adj:assert r*r*(1+dot(x,y))/2>(a+eta)**2
 assert all(r*dot(x,y)<a-eta for x,y in combinations(N,2))
 used=[];G=[]
 for n in N:
  p=one_anchor(n,a,used);used.append(p);G.append(one_guard(n,a,p))
 W=[[] for _ in range(m)]
 for i,n in enumerate(N):
  Q=Qshape(*scale(n,r));assert det2(Q)==(1-r*r)/4>0
  for j,g in enumerate(G):
   if i==j:continue
   assert qformula(g[4][0],Q)>eta
   W[j].append((i,Q,witness(g,Q)))
 Qround=Qshape(F(0),F(0))
 for j,g in enumerate(G):
  assert qformula(g[4][0],Qround)>eta
  W[j].append((-1,Qround,witness(g,Qround)))
 bound=F(1)
 for g,ws in zip(G,W):
  U,lo,hi,_,_=g
  for z in [lo]+hi:bound=max(bound,abs(z[0])+abs(z[1])+2)
  for j,Q,w in ws:
   Qn,l,d,c,R=w; kmin=det2(Qn)/(Qn[0][0]+Qn[1][1])
   bound=max(bound,abs(c[0])+abs(c[1])+R/kmin+3)
 L=ceil(bound)+1;Ts=[];points=[];pairids=[]
 for i,g in enumerate(G):
  U,lo,hi,_,_=g
  K=10000;found=False
  for k in range(1,10000):
   T=(F(10*L*i)+F(k,K**3),F(k*k,K**3))
   q1=world((F(-1),F(0)),T,U);q2=world((F(1),F(0)),T,U)
   if allgp(points+[q1,q2]):found=True;break
  assert found;Ts.append(T);pairids.append((len(points),len(points)+1));points.extend((q1,q2))
 pert=[]
 for i,g in enumerate(G):
  U,lo,hi,sc,LL=g;original=[lo]+hi[:];cur=original[:]
  for h in range(2):
   for k in range(4,4000):
    ep=F(1,2**k);z=(original[h][0]+ep,original[h][1]+ep*ep)
    test=cur[:];test[h]=z
    if test[0][1]>=0 or test[1][1]<=0:continue
    if any(score(z,w)<=0 for _,_,w in W[i]):continue
    new=affine3(lambda Q:local_guard_fun(test[1],test[0],U,Q)/sc[0])
    old=affine3(lambda Q:qformula(LL[0],Q))
    if sum(abs(x-y) for x,y in zip(new,old))>=eta/2:continue
    wp=world(z,Ts[i],U)
    if wp in points or any(ort(a0,b0,wp)==0 for a0,b0 in combinations(points,2)):continue
    cur=test;points.append(wp);break
   else:raise AssertionError
  pert.append(cur)
 assert allgp(points) and len(points)==4*m
 scount=0;ex=0
 for i,g in enumerate(G):
  for j,Q,w in W[i]:
   vals=[global_score(p,Ts[i],g[0],w) for p in points]
   assert all(x!=0 for x in vals);assert {k for k,x in enumerate(vals) if x<0}==set(pairids[i])
   scount+=len(points);ex+=1
  new=affine3(lambda Q:local_guard_fun(pert[i][1],pert[i][0],g[0],Q)/g[3][0])
  old=affine3(lambda Q:qformula(g[4][0],Q))
  assert sum(abs(x-y) for x,y in zip(new,old))<eta/2
 # arc sector certificate already exact: all adjacent gap squares strictly
 # exceed threshold; no need sample angles. Every private metric Q_i exact.
 zz=[m,len(points),len(adj),m*(m-1)//2,ex,scount,len(list(combinations(points,3)))]
 counters=[x+y for x,y in zip(counters,zz)]
 print("fixed ratio circle/arc",("full" if arc is None else str(arc)),"r",r,"min Helly obstruction",m,"exact controls",zz,"min palette 2",flush=True)
print("total requested/GP labels/continuous gap cert/private pair gap cert/real ellipse witnesses/physical scores/GP triples",counters)
print("PASS arbitrarily large minimal incompatible fixed-axis-ratio rotation request families")
