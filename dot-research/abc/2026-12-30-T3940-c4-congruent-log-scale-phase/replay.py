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
# Signed normalized scale near the exceptional unit semimajor.
banks=0;edges=0;scores=0;steps=0
for m,low,h0 in ((3,9,Q(1,10**10)),(5,17,Q(1,10**16)),(7,11,Q(1,10**20))):
 X=[Q(1,100*10**i) for i in range(m)]
 # y coordinates in pi units, all near a single antipodal anchor.
 Y=[X[-1]/100*(1+Q(j+1,low+1)) for j in range(low)]
 beta=X[-1]/(400*(low+1))
 P=[rational_stock_point(x,1) for x in X]+[rational_stock_point(y,-1) for y in Y]
 assert len(set(P))==m+low and all(x*x+y*y==1 for x,y in P)
 for kap in (Q(1)+Q(1,10**12),Q(3),Q(100)):
  for h in (h0,-h0):
   for i,x in enumerate(X):
    for j,y in enumerate(Y):
     d=(1+y-x)/2
     cd2=sq(cospi(d));L=add(cd2,mul(I(kap*kap),sub(I(1),cd2)))
     def widths(t):return cospi(Q(4,5)*t*x),cospi(t*beta)
     def F(t):
      A,B=widths(t)
      return sub(add(neg(cd2),mul(L,add(sub(I(1),div(sq(add(A,B)),I(4))),mul(I(kap*kap/4),sq(sub(A,B)))))),I(h))
     lo=Q(0);hi=Q(1)
     assert F(lo)[1]<0 and F(hi)[0]>0,(m,low,kap,h,i,j)
     for _ in range(26):
      t=(lo+hi)/2;R=F(t)
      if R[1]<0:lo=t
      elif R[0]>0:hi=t
      else:break
      steps+=1
     assert lo>0
     A0,B0=widths(hi);A1,B1=widths(lo);A=(A0[0],A1[1]);B=(B0[0],B1[1])
     V1=v(x);V2=v(1+y)
     for k,p in enumerate(P):
      S=mul(I(2),mul(sub(dot(p,V1),A),sub(dot(p,V2),B)))
      assert (S[1]<0 if k in (i,m+j) else S[0]>0),(m,low,kap,h,i,j,k)
      scores+=1
     edges+=1
   banks+=1
   print("signed scale bank",m,"x",low,"normalized h",h,"aspect",kap,"all cross edges",m*low)
print("signed near-critical rational-circle banks",banks,"true same-scale pair ellipses",edges,"strict physical scores",scores,"bisections",steps)
# Independent combinatorial exercise of the midpoint-interval charging rule.
def inside(x,a,b):return (x-a)%2 <= (b-a)%2
def lenI(a,b):return (b-a)%2
def meet(A,B):
 a,b=A;c,d=B
 return inside(a,c,d) or inside(b,c,d) or inside(c,a,b) or inside(d,a,b)
from random import Random
rng=Random(11);stock_checks=0;shifts=0;pairchecks=0;maxratio=Q(0)
for n in (4,5,8,13,21,34,64):
 stocks=[[Q(2*i,n) for i in range(n)],[Q(2)*Q(i,n)**4 for i in range(n)]]
 for trial in range(3):stocks.append(sorted(Q(i,50000) for i in rng.sample(range(100000),n)))
 for P in stocks:
  I0=[(P[(i-1)%n],P[(i+1)%n]) for i in range(n)]
  assert sum(lenI(*A) for A in I0)==4
  for x in P:
   assert sum(inside(x,*A) for A in I0)==3
  for i,x in enumerate(P):
   y=(x+(P[(i+1)%n]-x)%2/2)%2
   assert sum(inside(y,*A) for A in I0)==2
  for g in (Q(0),Q(1,13),Q(1,3),Q(2,7),Q(1),Q(5,3)):
   J=[((a+g)%2,(b+g)%2) for a,b in I0]
   C=sum(meet(A,B) for A in I0 for B in J)
   assert C<=12*n
   maxratio=max(maxratio,Q(C,n));pairchecks+=n*n;shifts+=1
  stock_checks+=1
print("exact circular charging stocks",stock_checks,"shift checks",shifts,"pair overlaps",pairchecks,"maximum overlap ratio",maxratio)
print("PASS signed logarithmic same-shape pair phase and finite bounded-depth interval charging")
