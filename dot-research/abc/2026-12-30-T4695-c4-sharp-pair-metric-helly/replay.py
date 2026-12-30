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
grand=[0]*7
for n in (4,7,12):
 beta=F(1,10);dq=F(1,n+1);delta=beta*dq*dq/100
 slopes=[F(i+1,n+1)-F(1,2) for i in range(n)]
 G=[];used=[]
 for m in slopes:
  p=anchor_for(m,beta,delta,used);used.append(p);G.append(g_loc(m,beta,delta,p))
 W=[[] for _ in range(n)];triples=0
 for i,j,k in combinations(range(n),3):
  ms=[slopes[z] for z in (i,j,k)]
  cc=[1/prod for prod in ((ms[0]-ms[1])*(ms[0]-ms[2]),(ms[1]-ms[0])*(ms[1]-ms[2]),(ms[2]-ms[0])*(ms[2]-ms[1]))]
  assert sum(cc)==0 and dot(cc,ms)==0 and sum(a*b*b for a,b in zip(cc,ms))==1
  assert 2*delta*sum(abs(a) for a in cc)<beta
  triples+=1
 for i,j in combinations(range(n),2):
  a,b=slopes[i],slopes[j];z=(-beta*(a+b),-beta*a*b)
  assert dot(z,z)<F(1,16)
  Q=Qshape(*z);assert det2(Q)>0
  assert residual(a,beta,z)==residual(b,beta,z)==0
  W[i].append((j,Q,witness(G[i],Q)));W[j].append((i,Q,witness(G[j],Q)))
 # radius extent bound in world coordinates for every local witness:
 # lambda_min>=det/trace, ||center||<=l1 center, sqrt R<=1+R.
 bound=F(1)
 for g,ws in zip(G,W):
  U,lo,hi,_,_=g
  for z in [lo]+hi:bound=max(bound,abs(z[0])+abs(z[1])+2)
  for j,Q,w in ws:
   Qn,l,d,c,r=w; kmin=det2(Qn)/(Qn[0][0]+Qn[1][1])
   bound=max(bound,abs(c[0])+abs(c[1])+r/kmin+3)
 L=ceil(bound)+1
 # First put all requested pair endpoints in rational global affine GP.
 Ts=[];points=[];pairids=[]
 for i,g in enumerate(G):
  U,lo,hi,_,_=g
  K=10000;found=False
  for k in range(1,10000):
   T=(F(10*L*i)+F(k,K**3),F(k*k,K**3))
   q1=world((F(-1),F(0)),T,U);q2=world((F(1),F(0)),T,U)
   if allgp(points+[q1,q2]):found=True;break
  assert found
  Ts.append(T);pairids.append((len(points),len(points)+1));points.extend((q1,q2))
 # Perturb guards in local chart, retaining strict pair witnesses and
 # feasibility containment in widened strips by exact affine coefficient bound.
 pert=[]
 for i,g in enumerate(G):
  U,lo,hi,sc,LL=g
  original=[lo]+hi[:];cur=original[:]
  for h in range(3):
   for k in range(4,4000):
    eta=pw2=F(1,2**k)
    z=(original[h][0]+eta,original[h][1]+eta*eta)
    test=cur[:];test[h]=z
    if test[0][1]>=0 or any(x[1]<=0 for x in test[1:]):continue
    if any(score(z,w)<=0 for _,_,w in W[i]):continue
    ok=True
    for r,kap,Lmat in zip(test[1:],sc,LL):
     new=affine3(lambda Q:local_guard_fun(r,test[0],U,Q)/kap)
     old=affine3(lambda Q:qformula(Lmat,Q))
     if sum(abs(a-b) for a,b in zip(new,old))>=delta/2:ok=False;break
    if not ok:continue
    wp=world(z,Ts[i],U)
    if wp in points or any(ort(a,b,wp)==0 for a,b in combinations(points,2)):continue
    cur=test;points.append(wp);break
   else:raise AssertionError("GP perturbation failed")
  pert.append(cur)
 assert allgp(points);assert len(points)==5*n
 # Direct full physical ellipses on global GP stock, preserving no external hits.
 scount=0;exactw=0
 for i,g in enumerate(G):
  for j,Q,w in W[i]:
   got={k for k,p in enumerate(points) if global_score(p,Ts[i],g[0],w)<0}
   assert got==set(pairids[i])
   assert all(global_score(p,Ts[i],g[0],w)!=0 for p in points)
   scount+=len(points);exactw+=1
 # Verify final containment coefficients again for every gadget.
 for g,cur in zip(G,pert):
  U,_,_,sc,LL=g
  for r,kap,Lmat in zip(cur[1:],sc,LL):
   a=affine3(lambda Q:local_guard_fun(r,cur[0],U,Q)/kap)
   b=affine3(lambda Q:qformula(Lmat,Q))
   assert sum(abs(x-y) for x,y in zip(a,b))<delta/2
 ntri=len(list(combinations(points,3)))
 zz=[n,len(points),exactw,scount,triples,ntri,(n+1)//2]
 grand=[a+b for a,b in zip(grand,zz)]
 print("requested pairs",n,"actual GP labels",len(points),"pairwise local witnesses",exactw,"actual full strict scores",scount,"no-triple divided differences",triples,"global GP triples",ntri,"exact minimum palette",(n+1)//2,flush=True)
print("total requested/labels/witnesses/scores/triples/GP/palette sum",grand)
print("PASS pairwise common metrics but triple incompatibility on true stocks")
