#!/usr/bin/env python3
from fractions import Fraction as F

def trim(a):
 a=list(a)
 while a and not a[-1]:a.pop()
 return a
def der(a):return trim([i*x for i,x in enumerate(a) if i])
def rem(a,b):
 a=trim(a);b=trim(b)
 while a and len(a)>=len(b):
  c=a[-1]/b[-1];q=len(a)-len(b)
  for i,x in enumerate(b):a[i+q]-=c*x
  a=trim(a)
 return a
def sgn(x):return (x>0)-(x<0)
def variation(S):return sum(a!=b for a,b in zip(S,S[1:]))
def count(a):
 a=trim(a);b=der(a)
 if not a or len(a)==1:return 0
 S=[a,b]
 while b:
  c=trim([-z for z in rem(a,b)])
  if not c:break
  # Positive rescaling does not change signs; keep exact arithmetic moderate.
  c=[z/abs(c[-1]) for z in c]
  S.append(c);a,b=b,c
 S=[p for p in S if p]
 neg=[sgn(p[-1])*(-1)**(len(p)-1) for p in S];pos=[sgn(p[-1]) for p in S]
 return variation(neg)-variation(pos)

from sympy import Poly, Symbol, Rational, symbols, integrate, factor, series
from mpmath import mp
from math import comb
X=Symbol('z')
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
def power(a,k):
 S=[F(1)]
 for i in range(k):S=px(S,a)
 return S
def pe(a,x):
 v=F(0)
 for c in a[::-1]:v=v*x+c
 return v
def interval_sign(a,l,u):
 m=(l+u)/2;rad=(u-l)/2;M=max(abs(l),abs(u))
 h=pe(a,m);bound=rad*sum(i*abs(c)*M**(i-1) for i,c in enumerate(a) if i)
 if h>bound:return 1
 if h<-bound:return -1
 if l==u and not h:return 0
 return None
def sp(a):return Poly.from_list([Rational(x.numerator,x.denominator) for x in trim(a)[::-1]],X,domain='QQ')
def fp(x):return F(int(x.p),int(x.q))
def geom_count(p,q,x,y):
 c=[(x+p)**2+y*y-1,4*q*y,2*(x*x-p*p+y*y-1)+4*q*q,4*q*y,(x-p)**2+y*y-1]
 assert any(c)
 return count(c)+int(not c[-1])

# Exact cancellation of first two terms in general finite-area integral
# at fixed p and eta=p*t.  v=sin(alpha)/sin(alpha_star).
p0,v,t=symbols('p v t',positive=True)
A=(2*t+t*t)*v*v
tr=lambda z:series(z,t,0,4).removeO().expand()
Hr=tr(1+A/2-A*A/8+A**3/16)
Rho=tr((1+t)*(1-Rational(3,2)*A+Rational(15,8)*A*A-Rational(35,16)*A**3))
Ss=tr(p0*(2*t+t*t)*(1/(1-p0)-t/(1-p0)**2+t*t/(1-p0)**3))
J=tr(1+Ss*v*v/2+Rational(3,8)*(Ss*v*v)**2+Rational(5,16)*(Ss*v*v)**3)
FF=tr((1-p0*Hr)*(1-Rho)*J)
for i in range(1,4):
 c=factor(integrate(FF.coeff(t,i),(v,0,1)))
 assert factor(c-(0 if i<3 else 16*p0/(105*(p0-1))))==0
 print("symbolic finite-loop cusp coefficient",i,c,flush=True)

def finite_area_mp(p,q):
 if p>=1:return mp.mpf((p*q).numerator)/(p*q).denominator*finite_area_mp(1/q,1/p)
 p=mp.mpf(p.numerator)/p.denominator;q=mp.mpf(q.numerator)/q.denominator
 if q<=1 and q*q<=p:return mp.mpf(0)
 if q>=1:aa=mp.pi/2
 else:aa=mp.asin(mp.sqrt((q**4-p*p)/(q*q-p*p)))
 h=lambda a:mp.sqrt(p*p*mp.cos(a)**2+q*q*mp.sin(a)**2)
 return -2*mp.quad(lambda a:(1-h(a))*(1-p*p*q*q/h(a)**3),[0,aa])

checks=walls=missed=areas=0
# Every grid comparison below is between the physical quartic of actual
# ellipse-circle intersections and a separate winding-number computation
# on the actual Minkowski difference tangency envelope.
for p,q in ((F(1,3),F(1,2)),(F(1,4),F(3,4)),(F(2,5),F(9,10)),(F(1,2),F(1)),(F(1,2),F(3,2)),(F(9,10),F(11,10))):
 assert p<1 and p<q
 Hbase=[p*p,F(0),q*q-p*p]
 curv=pa(power(Hbase,3),[-p**4*q**4])
 # Grid positive x/y quadrant, use reflections. Midpoints avoid exact walls.
 step=F(1,20);xs=[step*(F(1,2)+i) for i in range(1+int((1+p)/step))]
 ys=[step*(F(1,2)+i) for i in range(1+int((1+q)/step))]
 four=0;controls=0;skip=0
 for y in ys:
  # E_y(z)=z(1-q²/h), z=sin alpha. Square to a quartic, then filter
  # the sign branch exactly on each candidate real root.
  P=pa(px([y*y,-2*y,F(1)],Hbase),[F(0),F(0),-q**4])
  Psp=sp(P);R0=[]
  for (l,u),mu in Psp.intervals(eps=Rational(1,2**100)):
   l,u=fp(l),fp(u)
   if u<=-1 or l>=1:continue
   if l<=-1 or u>=1:
    assert min(xs)**2>2*(u-l)
    continue
   assert not(l<=0<=u) and not(l<=y<=u)
   # For roots of squared equation ensure z and z-y have identical sign.
   if not ((l>0 and l>y) or (u<0 and u<y)):continue
   sy=interval_sign(curv,l,u)
   if sy is None or sy==0 or mu!=1:
    R0=None;break
   R0.append((l,u,sy));walls+=1
  if R0 is None:skip+=len(xs);continue
  for x in xs:
   # The positive-x ray crosses just one branch of each valid E_y root.
   # E_x² > x² iff this polynomial is positive at z:
   G=pa(px([F(1),F(0),F(-1)],power([p*p*y,q*q-p*p],2)),[F(0),F(0),-x*x*q**4])
   W=0;ok=True
   for l,u,sy in R0:
    s0=interval_sign(G,l,u)
    if s0 is None or s0==0:ok=False;break
    if s0>0:W+=sy
   if not ok:skip+=1;continue
   c=geom_count(p,q,x,y)
   assert c in (0,2,4),(p,q,x,y,c)
   assert (W==-1)==(c==4),(p,q,x,y,W,c)
   controls+=1;checks+=1
   if c==4:four+=1
  # skip never counts as passing evidence
 if q<=1 and q*q<=p:assert four==0
 mp.dps=45;area=finite_area_mp(p,q)
 approx=4*step*step*four
 print("p",p,"q",q,"exact winding vs intersections",controls,"skipped boundary grid",skip,"4-cross count",four,"distinct grid area",approx,"formula area (numeric check)",mp.nstr(area,12),flush=True)
 missed+=skip;areas+=1
print("total exact physical intersection vs envelope winding comparisons",checks,"valid ray-envelope algebraic roots",walls,"explicit skipped controls",missed,"finite area cases",areas)
swaps=circles=0
for p,q in ((F(3,2),F(2)),(F(1),F(5,4)),(F(6,5),F(5,2))):
 for i in range(-17,18):
  for j in range(-17,18):
   x,y=F(2*i+1,12),F(2*j+1,12)
   assert geom_count(p,q,x,y)==geom_count(1/q,1/p,-y/q,-x/p)
   swaps+=1
 print("swapped physical semiaxes",p,q,"formula area (numeric check)",mp.nstr(finite_area_mp(p,q),12),flush=True)
for p in (F(1,2),F(1),F(3,2)):
 for i in range(-10,11):
  for j in range(-10,11):
   x,y=F(2*i+1,10),F(2*j+1,10)
   assert geom_count(p,p,x,y)<=2;circles+=1
print("exact swapped normalization controls",swaps,"homothetic controls",circles)
print("PASS complete finite aligned ellipse four-cross translation area")
