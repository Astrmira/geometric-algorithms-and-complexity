from fractions import Fraction as Q
from itertools import product
from functools import lru_cache
from math import isqrt
D=10**52
def I(x):return Q(x),Q(x)
def rnd(a):
 return Q((a[0].numerator*D)//a[0].denominator,D),Q(-((-a[1].numerator*D)//a[1].denominator),D)
def add(a,b):return rnd((a[0]+b[0],a[1]+b[1]))
def neg(a):return -a[1],-a[0]
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 c=[x*y for x,y in product(a,b)];return rnd((min(c),max(c)))
def sq(a):
 z,w=a
 if z<=0<=w:return rnd((0,max(z*z,w*w)))
 return rnd((min(z*z,w*w),max(z*z,w*w)))
def div(a,b):
 assert b[0]*b[1]>0
 return mul(a,(1/b[1],1/b[0]))
def atan(x,N):
 a=sum(Q((-1)**j,2*j+1)*x**(2*j+1) for j in range(N));b=a+Q((-1)**N,2*N+1)*x**(2*N+1)
 return rnd((min(a,b),max(a,b)))
PI=sub(mul(I(16),atan(Q(1,5),43)),mul(I(4),atan(Q(1,239),24)))
@lru_cache(None)
def cospi(r):
 r=Q(r)%2
 if r>1:r=2-r
 xx=sq(mul(I(r),PI));z=I(1);term=I(1)
 for j in range(1,33):
  term=div(mul(neg(term),xx),I((2*j-1)*(2*j)))
  z=add(z,term)
 # Taylor remainder for all x<=pi: Lagrange absolute next even term bound,
 # because odd 65th coefficient is zero; degree 65 truncation as degree 64.
 term=div(mul(neg(term),xx),I(65*66))
 e=max(abs(term[0]),abs(term[1]));return rnd((z[0]-e,z[1]+e))
def sinpi(r):return cospi(Q(1,2)-r)
def v(r):return cospi(r),sinpi(r)
def rational_stock_point(r,sign):
 x,y=v(r)
 T=div(y,add(I(1),x))
 S=10**40
 t=Q(((T[0]+T[1])*S/2).__floor__(),S)
 return sign*(1-t*t)/(1+t*t),sign*2*t/(1+t*t)
def dot(P,V):return add(mul(I(P[0]),V[0]),mul(I(P[1]),V[1]))
def sqrtI(z):
 assert z[0]>=0
 l=isqrt((z[0].numerator*D*D)//z[0].denominator);h=isqrt((z[1].numerator*D*D)//z[1].denominator)+1
 return Q(l,D),Q(h,D)
banks=0;strict=0;cross=0;path=0;inds=0;maskchecks=0
for m,l in ((2,3),(4,4),(5,6),(7,7)):
 X=[Q(1,100*10**i) for i in range(m)]
 Y=[Q(3,2)*Q(1,100*10**i) for i in range(l)]
 P=[rational_stock_point(x,1) for x in X]+[rational_stock_point(y,-1) for y in Y]
 n=len(P);assert len(set(P))==n and all(x*x+y*y==1 for x,y in P)
 E=[(i,m+j) for i in range(m) for j in range(l)]+[(i,i+1) for i in range(m-1)]+[(m+j,m+j+1) for j in range(l-1)]
 best=0
 for mask in range(1<<n):
  if any((mask>>i)&(mask>>j)&1 for i,j in E):continue
  best=max(best,mask.bit_count());inds+=1
 assert best==(n+3)//4
 maskchecks+=1<<n
 for kap in (Q(1)+Q(1,10**12),Q(3),Q(10)):
  for i,x in enumerate(X):
   for j,y in enumerate(Y):
    d=(1+y-x)/2;cd2=sq(cospi(d));L=add(cd2,mul(I(kap*kap),sub(I(1),cd2)))
    def widths(t):return cospi(Q(4,5)*t*x),cospi(Q(4,5)*t*y)
    def F(t):
     A,B=widths(t)
     return add(neg(cd2),mul(L,add(sub(I(1),div(sq(add(A,B)),I(4))),mul(I(kap*kap/4),sq(sub(A,B))))))
    lo=Q(0);hi=Q(1);assert F(lo)[1]<0 and F(hi)[0]>0
    for _ in range(26):
     t=(lo+hi)/2;V=F(t)
     if V[1]<0:lo=t
     elif V[0]>0:hi=t
     else:break
    A0,B0=widths(hi);A1,B1=widths(lo);A=(A0[0],A1[1]);B=(B0[0],B1[1])
    for k,p in enumerate(P):
     S=mul(I(2),mul(sub(dot(p,v(x)),A),sub(dot(p,v(1+y)),B)))
     assert (S[1]<0 if k in (i,m+j) else S[0]>0)
     strict+=1
    cross+=1
  for off,T in ((0,X),(m,[1+y for y in Y])):
   for i in range(len(T)-1):
    d=(T[i]-T[i+1])/2;mid=(T[i]+T[i+1])/2
    V=v(mid);W=neg(V[1]),V[0];x0=cospi(d);y0=sinpi(d);b=I(1/kap);b2=sq(b)
    c=add(x0,mul(b,sqrtI(sub(I(1),sq(y0)))))
    shift=min(b[0]/100,(1-cospi(d)[1])/100)
    assert shift>0;cc=sub(c,I(shift));assert cc[0]>x0[1]
    for _ in range(60):
     allS=[]
     for k,p in enumerate(P):
      x=dot(p,V);y=dot(p,W);allS.append(sub(add(div(sq(sub(x,cc)),b2),sq(y)),I(1)))
     if all((S[1]<0 if k in (off+i,off+i+1) else S[0]>0) for k,S in enumerate(allS)):break
     shift/=2;cc=sub(c,I(shift))
    else:raise AssertionError((m,l,kap,off,i))
    strict+=n;path+=1
  banks+=1
 print("actual critical join paths sizes",m,l,"max omission alpha",best,"cover",n-best)
print("strict real critical path-join banks",banks,"cross ellipses",cross,"path ellipses",path,"strict physical signs",strict,"independent masks admissible",inds,"all masks",maskchecks)
# Exact closed degenerate boundary pair controls.
def U(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def dotQ(p,q):return p[0]*q[0]+p[1]*q[1]
def negQ(p):return -p[0],-p[1]
BOTH=0;ONE=0;zeros=0;outs=0;ins=0
for r in (Q(1,10),Q(2,7),Q(9,10)):
 u=U(r);w=negQ(u)
 P=[u,w]+[p for p in [U(Q(j,13)) for j in range(-15,16)] if p not in (u,w)]
 for kap in (Q(1)+Q(1,10**12),Q(2),Q(10)):
  for k,p in enumerate(P):
   val=(kap*kap-1)*(u[0]*p[1]-u[1]*p[0])**2
   assert (val==0 if k<2 else val>0)
   if k<2:zeros+=1
   else:outs+=1
  BOTH+=1
for r in (Q(1,100),Q(1,40),Q(1,20)):
 p=(Q(1),Q(0));w=negQ(U(r));P=[p,w]+[U(Q(i,17)) for i in range(-8,9) if i!=0]
 for kap in (Q(1)+Q(1,10**12),Q(2),Q(10)):
  cosd2=r*r/(1+r*r);L=cosd2+kap*kap/(1+r*r)
  def F(B):return -cosd2+L*(1-(1+B)**2/4+kap*kap*(1-B)**2/4)
  lo=1-r*r;hi=Q(1);assert F(lo)>0 and F(hi)<0
  for _ in range(60):
   mid=(lo+hi)/2
   if F(mid)>0:lo=mid
   else:hi=mid
  for k,x in enumerate(P):
   val=mul(I(2*(dotQ(p,x)-1)),sub(I(dotQ(w,x)),(lo,hi)))
   if k==0:assert val==I(0);zeros+=1
   elif k==1:assert val[1]<0;ins+=1
   else:assert val[0]>0;outs+=1
  ONE+=1
print("closed actual unit-major controls",BOTH,"double tangent ellipses",ONE,"single tangent plus proper arc","zeros",zeros,"strict inside",ins,"strict outside",outs)
# Independent exact weighted semicircle event selection (circle angular units pi).
from random import Random
rng=Random(23);cases=0;pairchecks=0;retained=0
for n in (33,101,257,500):
 for P in ([Q(2*i,n) for i in range(n)],[2*Q(i,n)**5 for i in range(n)],sorted(Q(i,500000) for i in rng.sample(range(1000000),n))):
  W=[(P[(i+1)%n]-P[(i-1)%n])%2 for i in range(n)];assert sum(W)==4
  for kap in (Q(11,10),Q(2),Q(5)):
   R=[3*kap*w for w in W]
   arcs=[((P[i]-1+R[i])%2,(P[i]-R[i])%2) if R[i]<Q(1,2) else None for i in range(n)]
   events=sorted({Q(0),Q(2)}|{x for A in arcs if A for x in A})
   E=sum(max(Q(0),1-2*r) for r in R)/2
   def active(theta):return [i for i,A in enumerate(arcs) if A and Q(0)<(theta-A[0])%2<(A[1]-A[0])%2]
   best=max((active((a+b)/2) for a,b in zip(events,events[1:])),key=len)
   assert len(best)>=E>=Q(n,2)-12*kap
   for k,i in enumerate(best):
    for j in best[k+1:]:
     dist=min((P[i]-P[j])%2,(P[j]-P[i])%2)
     assert 1-dist>3*kap*max(W[i],W[j])
     pairchecks+=1
   cases+=1;retained+=len(best)
print("exact weighted semicircle banks",cases,"retained labels",retained,"near-antipodal pair exclusions",pairchecks)
print("PASS critical full threshold-two strong-net bound: strict join, closed tangencies, weighted semicircle removal")
