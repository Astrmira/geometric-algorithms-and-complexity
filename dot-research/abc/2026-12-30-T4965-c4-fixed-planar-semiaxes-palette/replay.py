#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from math import comb
from sympy import Poly,Symbol,Rational
import random
X=Symbol('x')
def sq(x):return x*x
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sc(a,t):return tuple(t*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def pa(a,b):
 z=[F(0)]*max(len(a),len(b))
 for i,x in enumerate(a):z[i]+=x
 for i,x in enumerate(b):z[i]+=x
 return z
def ps(a,k):return [k*x for x in a]
def px(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return z
def pe(a,t):
 s=F(0)
 for x in a[::-1]:s=s*t+x
 return s
def qcurve(t,A,B,eta,t0):
 r=1+eta*(t-t0)**3;den=1+t*t
 return r*A*(1-t*t)/den,r*B*2*t/den
def edgepoly(d,a,b):
 u,v=d;return [a*u*u+b*v*v,2*(a-b)*u*v,b*u*u+a*v*v]
def hpoly(P,a,b):
 x,y,z=P;u=sub(y,x);v=sub(z,y);w=sub(x,z);det=cross(u,v)
 assert det!=0
 H=px(px(edgepoly(u,a,b),edgepoly(v,a,b)),edgepoly(w,a,b))
 return pa(H,ps([1,0,3,0,3,0,1],-4*a*b*det*det))
def sp(a):return Poly.from_list([Rational(x.numerator,x.denominator) for x in a[::-1]],X,domain='QQ')
def fp(x):return F(int(x.p),int(x.q))
def bez(p,q):
 s,t,h=p.gcdex(q)
 if h.degree()!=0:return None
 assert s*p+t*q==h
 a=fp(h.LC())
 v=sum(abs(fp(z)/a) for z in s.all_coeffs()+t.all_coeffs())
 return v
def Qnum(a,b):
 return ([a,F(0),b],[F(0),a-b,F(0)],[b,F(0),a])
def qform_poly(p,Q):
 a,b,c=Q;x,y=p;return pa(pa(ps(a,x*x),ps(b,2*x*y)),ps(c,y*y))
def thru(P,Q):
 x,y,z=P;u=sub(y,x);v=sub(z,x);D=cross(u,v)
 p0=qform_poly(x,Q);L1=ps(pa(qform_poly(y,Q),ps(p0,-1)),F(1,2));L2=ps(pa(qform_poly(z,Q),ps(p0,-1)),F(1,2))
 kx=ps(pa(ps(L1,v[1]),ps(L2,-u[1])),1/D)
 ky=ps(pa(ps(L2,u[0]),ps(L1,-v[0])),1/D)
 c0=pa(ps(p0,-1),ps(pa(ps(kx,x[0]),ps(ky,x[1])),2))
 # score numerator in orientation tan variable; actual squared radius is
 # circumradius of these three points, exactly 1 at the H root.
 def score(z0):
  return pa(pa(qform_poly(z0,Q),ps(pa(ps(kx,z0[0]),ps(ky,z0[1])),-2)),c0)
 a,b,c=Q;cx=pa(px(c,kx),ps(px(b,ky),-1));cy=pa(px(a,ky),ps(px(b,kx),-1))
 return score,(cx,cy)
def interval_poly(poly,lo,hi):
 mid=(lo+hi)/2;rad=(hi-lo)/2;M=max(abs(lo),abs(hi));L=sum(i*abs(x)*M**(i-1) for i,x in enumerate(poly) if i)
 v=pe(poly,mid);return v-rad*L,v+rad*L
def near_pose(C,a,b,lo,hi):
 if max(abs(lo),abs(hi))>F(1,20):return False
 for P in C:
  l,u=interval_poly(P,lo,hi)
  if max(abs(l),abs(u))>=a*b*F(1,20):return False
 return True
def dyadic_below(x):
 k=max(1,x.denominator.bit_length()-x.numerator.bit_length())
 while F(1,2**k)>=x:k+=1
 return k,F(1,2**k)
def true_radius(P,Q,t):
 a,b,c=Q;M=((pe(a,t)/(1+t*t),pe(b,t)/(1+t*t)),(pe(b,t)/(1+t*t),pe(c,t)/(1+t*t)))
 u=sub(P[1],P[0]);v=sub(P[2],P[1]);w=sub(P[0],P[2])
 d=M[0][0]*M[1][1]-M[0][1]**2
 return dot(u,tuple(dot(r,u) for r in M))*dot(v,tuple(dot(r,v) for r in M))*dot(w,tuple(dot(r,w) for r in M))/(4*d*cross(u,v)**2)

rng=random.Random(7775)
t0=F(1,2);eta=F(1)
total_gcd=total_root=total_score=total_gp=total_hp=total_sign=0
for m,A,B in ((5,F(2),F(1)),(6,F(101,100),F(1)),(7,F(5),F(2,3))):
 a=1/(A*A);b=1/(B*B);assert a!=b
 T=list(combinations(range(m),3));Q=Qnum(a,b)
 for step in range(16,140,4):
  offs=sorted(rng.sample(range(1,4*m),m));ts=[t0+F(i,2**step) for i in offs]
  p=[qcurve(t,A,B,eta,t0) for t in ts]
  if not(all(cross(sub(p[j],p[i]),sub(p[k],p[i]))!=0 for i,j,k in T)):continue
  H=[hpoly([p[i] for i in ids],a,b) for ids in T]
  if not all(len(h)==7 and h[0] and h[-1] for h in H):continue
  Hp=[sp(h) for h in H];Rev=[sp(h[::-1]) for h in H]
  if any(u.gcd(v).degree()!=0 for u,v in combinations(Hp,2)):continue
  # Ensure an actual near-base real root of every triple polynomial.
  branches=[]
  for P in Hp:
   ix=P.intervals(eps=Rational(1,2**30))
   options=[(fp(l),fp(r)) for (l,r),mu in ix if mu==1 and max(abs(fp(l)),abs(fp(r)))<F(1,100)]
   if not options:break
   branches.append(options)
  if len(branches)==len(T):break
 else:raise AssertionError
 # Exact universal guard separation on both projective orientation charts.
 Z=F(1)
 for bank in (Hp,Rev):
  for U,V in combinations(bank,2):
   h=bez(U,V);assert h is not None;Z=max(Z,h);total_gcd+=1
 M=max(A,B);maxQ=max(a,b);pos=2*M;der=11*M
 # q and q' sup norms <=2M and 11M on [0,1].
 LL=32*maxQ*M*M;Ld=32*maxQ*M*der
 CC=32*M*M;Cd=32*M*der
 Lip=3*LL*LL*Ld+8*a*b*CC*Cd
 j,delta=dyadic_below(min(F(1,16)/(Z*Lip),min(v-u for u,v in zip(ts,ts[1:]))/4,(1-ts[-1])/4,ts[0]/4))
 assert 8*Z*Lip*delta<F(1,2)
 gs=[s for t in ts for s in (t-delta,t+delta)]
 Stock=[qcurve(t,A,B,eta,t0) for t in gs]
 gp=[cross(sub(q,p0),sub(z,p0)) for p0,q,z in combinations(Stock,3)]
 assert all(gp) and (all(z>0 for z in gp) or all(z<0 for z in gp))
 total_gp+=len(gp)
 masks=set()
 for ids,H0,Hs,opt in zip(T,H,Hp,branches):
  P=[p[i] for i in ids];score,C=thru(P,Q);sbank=[score(z) for z in Stock]
  # Check actual circumradius identity at rational controls away from root.
  for v0 in (F(0),F(1,10),F(-1,9)):
   R=true_radius(P,Q,v0)
   den=4*a*b*cross(sub(P[1],P[0]),sub(P[2],P[0]))**2*(1+v0*v0)**3
   assert (R-1)*den==pe(H0,v0);total_hp+=1
  # Isolate a genuine near-pose simple algebraic root and check the strict
  # signs of every physical point uniformly throughout the isolating interval.
  success=False
  for k in (max(j+40,100),max(2*j+80,200),max(4*j+160,400)):
   for (l,h),mu in Hs.intervals(eps=Rational(1,2**k)):
    l,h=fp(l),fp(h)
    if mu!=1 or not near_pose(C,a,b,l,h):continue
    vals=[interval_poly(S,l,h) for S in sbank]
    if any(u<=0<=v for u,v in vals):continue
    mask=tuple(v<0 for u,v in vals)
    if {i for i in range(m) if mask[2*i]!=mask[2*i+1]}!=set(ids):continue
    assert sum(mask)>0 and sum(mask)<len(mask)
    if l<h:
     assert pe(H0,l)*pe(H0,h)<0
    else:assert pe(H0,l)==0
    success=True;break
   if success:break
  assert success,(m,ids,j)
  assert mask not in masks;masks.add(mask)
  total_root+=1;total_score+=len(mask);total_sign+=sum(mask[i]!=mask[i+1] for i in range(len(mask)-1))
 print("fixed semiaxes",A,B,"actual stock",len(Stock),"strict triple-root witnesses",len(T),"root scale exponent",step,"guard exponent",j,"bezout coefficient max bits",max(Z.numerator.bit_length(),Z.denominator.bit_length()),flush=True)
print("exact algebraic fixed-size ellipse witnesses",total_root,"certified strict actual label scores",total_score,"projective Bezout pairs both charts",total_gcd,"actual GP triples",total_gp,"circumradius identities",total_hp,"strict trace adjacent sign switches",total_sign)
print("PASS actual fixed semiaxis planar full orientation palette")
