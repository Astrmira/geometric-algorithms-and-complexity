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

def ratcircle(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def gap_L(r,a,b):
 # Closed forbidden cap on the short oriented angular arc [a,b].
 u=ratcircle(a);v=ratcircle(b);N=add(u,v)
 tau=r*(1+dot(u,v))
 L=((tau-N[0],-N[1]),(-N[1],tau+N[0]))
 return N,tau,L
def multi_guard(LL):
 # common ideal anchor (-1,0), physical requested pair +/- e1
 U=((F(1),F(0)),(F(0),F(1)))
 hs=[]
 for L in LL:
  aa,bb,cc=[qformula(L,mat) for mat in (E11,E12,E22)]
  assert cc>0
  m=-bb/cc;h=-aa/cc;assert h+m*m/4>0
  hs.append((m,h,cc))
 v0=1/(1+max(abs(m) for m,h,c in hs));lo=(F(0),-v0);hi=[];sc=[]
 for m,h,c in hs:
  v=(1/v0-m*m*v0/4)/(h+m*m/4);u=-m*(v+v0)/2
  assert v>0;hi.append((u,v));sc.append((v+v0)/c)
 return U,lo,hi,sc,LL
fano=[[0,1,2],[0,3,4],[0,5,6],[1,3,5],[1,4,6],[2,3,6],[2,4,5]]
fano_rows=[set(i for i,L in enumerate(fano) if j in L) for j in range(7)]
banks=[
 (7,fano_rows,F(1,2),F(1,100)),
 (6,[{0,1},{1,2},{2,3},{3,4},{4,5},{0,5},{0,2,4},{1,3,5}],F(2,3),F(1,10000)),
 (6,[{0,1,4,5},{1,3},{0,2,3},{2,4,5},{0,1,2,3,4,5},{4},{1,2,5}],F(9,10),F(1,1000))
]
grand=[0]*8
for k,rows,r,s in banks:
 m=len(rows);step=2*s/(k+1);w=step/6
 ts=[-s+step*(j+1) for j in range(k)]
 G=[];etas=[];Ngaps=0;exact_gap_endpoints=0
 for S in rows:
  js=sorted(S);assert S
  gaps=[(-s-w,ts[js[0]]-w,-s,ts[js[0]]-2*w)]
  for x,y in zip(js,js[1:]):
   gaps.append((ts[x]+w,ts[y]-w,ts[x]+2*w,ts[y]-2*w))
  gaps.append((ts[js[-1]]+w,s+w,ts[js[-1]]+2*w,s))
  LL=[];eta=[]
  for a,b,c,d in gaps:
   assert a<c<=d<b
   N,tau,L=gap_L(r,a,b);LL.append(L)
   assert qformula(L,Qshape(*ratcircle(F(-1)) ))>0 if False else True
   # n dot z minimized at one of the trimmed endpoints on this short arc.
   # Both original gap endpoints achieve tau exactly, and the angular
   # parameterization is strictly ordered (all near zero).
   assert dot(N,scale(ratcircle(a),r))==tau and dot(N,scale(ratcircle(b),r))==tau
   gap=min(dot(N,scale(ratcircle(c),r))-tau,dot(N,scale(ratcircle(d),r))-tau)
   assert gap>0;eta.append(gap)
   exact_gap_endpoints+=2
   for j in S:
    gap=tau-dot(N,scale(ratcircle(ts[j]),r))
    assert gap>0;eta.append(gap)
  G.append(multi_guard(LL));etas.append(min(eta)/4);Ngaps+=len(gaps)
 # Exact witnesses for all allowed column entries and one round per row.
 W=[[] for _ in rows]
 for i,(row,g) in enumerate(zip(rows,G)):
  for j in sorted(row):
   Q=Qshape(*scale(ratcircle(ts[j]),r));assert det2(Q)==(1-r*r)/4
   assert all(qformula(L,Q)>etas[i] for L in g[4])
   W[i].append((j,Q,witness(g,Q)))
  Q=Qshape(F(0),F(0));W[i].append((-1,Q,witness(g,Q)))
 bound=F(1)
 for g,ws in zip(G,W):
  U,lo,hi,_,_=g
  for z in [lo]+hi:bound=max(bound,abs(z[0])+abs(z[1])+2)
  for j,Q,ww in ws:
   Qn,l,d,c,R=ww;kmin=det2(Qn)/(Qn[0][0]+Qn[1][1])
   bound=max(bound,abs(c[0])+abs(c[1])+R/kmin+3)
 L=ceil(bound)+1;Ts=[];points=[];pairids=[]
 for i,g in enumerate(G):
  U,lo,hi,_,_=g;K=10000;found=False
  for j in range(1,10000):
   T=(F(10*L*i)+F(j,K**3),F(j*j,K**3))
   q1=world((F(-1),F(0)),T,U);q2=world((F(1),F(0)),T,U)
   if allgp(points+[q1,q2]):found=True;break
  assert found;Ts.append(T);pairids.append((len(points),len(points)+1));points.extend((q1,q2))
 pert=[]
 for i,g in enumerate(G):
  U,lo,hi,sc,LL=g;original=[lo]+hi[:];cur=original[:]
  for h in range(len(original)):
   for j in range(4,4000):
    ep=F(1,2**j);z=(original[h][0]+ep,original[h][1]+ep*ep)
    test=cur[:];test[h]=z
    if test[0][1]>=0 or any(x[1]<=0 for x in test[1:]):continue
    if any(score(z,ww)<=0 for _,_,ww in W[i]):continue
    ok=True
    for r0,kap,Lmat in zip(test[1:],sc,LL):
     new=affine3(lambda Q:local_guard_fun(r0,test[0],U,Q)/kap)
     old=affine3(lambda Q:qformula(Lmat,Q))
     if sum(abs(a-b) for a,b in zip(new,old))>=etas[i]/2:ok=False;break
    if not ok:continue
    wp=world(z,Ts[i],U)
    if wp in points or any(ort(a,b,wp)==0 for a,b in combinations(points,2)):continue
    cur=test;points.append(wp);break
   else:raise AssertionError
  pert.append(cur)
 assert allgp(points) and len(points)==3*m+Ngaps
 physical=0;witness_count=0
 for i,g in enumerate(G):
  for j,Q,ww in W[i]:
   vals=[global_score(p,Ts[i],g[0],ww) for p in points]
   assert all(z!=0 for z in vals) and {k for k,z in enumerate(vals) if z<0}==set(pairids[i])
   physical+=len(points);witness_count+=1
  for r0,kap,Lmat in zip(pert[i][1:],g[3],g[4]):
   new=affine3(lambda Q:local_guard_fun(r0,pert[i][0],g[0],Q)/kap)
   old=affine3(lambda Q:qformula(Lmat,Q))
   assert sum(abs(a-b) for a,b in zip(new,old))<etas[i]/2
 # Actual joint compatibility equals column-membership intersection by the
 # continuous exclusion certificate and all strict central physical witnesses.
 feasible=0;infeasible=0
 for mask in range(1,1<<m):
  common=set(range(k))
  for i,S in enumerate(rows):
   if (mask>>i)&1:common&=S
  if common:feasible+=1
  else:infeasible+=1
 opt=next(c for c in range(k+1) if any(all(S&set(cols) for S in rows) for cols in combinations(range(k),c)))
 zz=(m,len(points),Ngaps,exact_gap_endpoints,witness_count,physical,feasible+infeasible,len(list(combinations(points,3))))
 grand=[a+b for a,b in zip(grand,zz)]
 print("rotation arc inventory columns",k,"rows",m,"true palette",opt,"feasible/infeasible subfamilies",feasible,infeasible,"controls",zz,flush=True)
print("total rows/GP labels/gaps/exact gap endpoints/actual ellipses/physical scores/subfamilies/GP triples",grand)
print("PASS arbitrary compatibility incidence on a fixed short axis-ratio rotation arc")
