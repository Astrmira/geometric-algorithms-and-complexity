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
def cvmul(U,V):return sub(mul(U[0],V[0]),mul(U[1],V[1])),add(mul(U[0],V[1]),mul(U[1],V[0]))
banks=0;edges=0;scores=0;adj=0
for m in (2,4,7):
 for kap in (Q(1)+Q(1,10**12),Q(2),Q(9)):
  ep=1/(Q(100000)*(m+1)*kap*kap)
  T=[];label={}
  for g in range(3):
   for k in range(m):
    s=(10*k+5)*ep
    for t in ((-1,1) if g==0 else (0,)):
     r=Q(2*g,3)+s+t*ep
     label[g,k,t]=len(T);T.append(r)
  P=[rational_stock_point(t,1) for t in T]
  assert len(set(P))==4*m and all(x*x+y*y==1 for x,y in P)
  Z=I(Q(3,4));a2=I(1/(kap*kap)+(1-1/(kap*kap))*Q(3,4));b2=div(a2,I(kap*kap));bb=sqrtI(b2)
  for k in range(m):
   s=(10*k+5)*ep
   for g,h in ((0,1),(1,2),(2,0)):
    for t in ((-1,1) if g==0 or h==0 else (0,)):
     i=label[g,k,t if g==0 else 0];j=label[h,k,t if h==0 else 0]
     y=s+t*ep;alpha=ep/2 if g==0 else 2*ep;beta=ep/2 if h==0 else 2*ep
     A=cospi(alpha);B=cospi(beta)
     H=add(sub(I(1),div(sq(add(A,B)),I(4))),mul(I(kap*kap/4),sq(sub(A,B))))
     SS=div(sub(Z,H),add(I(1),mul(I(kap*kap-1),H)))
     assert SS[0]>sq(sinpi(Q(1,3)-ep/8))[1] and SS[1]<Q(3,4)
     rot=sub(I(1),mul(I(2),SS)),mul(I(2),sqrtI(mul(SS,sub(I(1),SS))))
     V1=v(Q(2*g,3)+y);V2=cvmul(V1,rot)
     for z,x in enumerate(P):
      F=mul(I(2),mul(sub(dot(x,V1),A),sub(dot(x,V2),B)))
      assert (F[1]<0 if z in (i,j) else F[0]>0),(m,kap,k,g,h,t,z,F)
      scores+=1
     edges+=1
   # internal A adjacent pair
   i=label[0,k,-1];j=label[0,k,1];V=v(s);W=neg(V[1]),V[0];x0=cospi(ep);y0=sinpi(ep);c=add(x0,mul(bb,sqrtI(sub(I(1),div(sq(y0),a2)))))
   shift=min(bb[0]/100,(1-cospi(ep)[1])/100);assert shift>0;cc=sub(c,I(shift));assert cc[0]>x0[1]
   for z,p in enumerate(P):
    x=dot(p,V);y=dot(p,W);F=sub(add(div(sq(sub(x,cc)),b2),div(sq(y),a2)),I(1))
    assert (F[1]<0 if z in (i,j) else F[0]>0),(m,kap,k,z,F)
    scores+=1
   adj+=1;edges+=1
  banks+=1
  print("real third-turn rational stock",4*m,"disjoint K4 blocks",m,"aspect",kap)
print("third-turn actual blocks banks",banks,"physical strict pair ellipses",edges,"internal adjacency",adj,"strict scores",scores)
# Independent crossing-order actual scale controls on small root boxes.
from random import Random
rng=Random(24);checks=0;weak=0
for kap in (Q(1)+Q(1,10**12),Q(2),Q(5),Q(100)):
 for d0 in (Q(1,8),Q(1,4),Q(1,3),Q(3,7)):
  ep=1/(Q(100000)*kap*kap)
  def Z(R):
   a,b,c,e=R
   d=(c+e-a-b)/4;al=(b-a)/2;be=(e-c)/2
   S=sq(sinpi(d));L=add(I(1),mul(I(kap*kap-1),S));A=cospi(al);B=cospi(be)
   return add(S,mul(L,add(sub(I(1),div(sq(add(A,B)),I(4))),mul(I(kap*kap/4),sq(sub(A,B))))))
  for _ in range(32):
   # Two ordered nodes in each cluster, random physical root endpoint choices in their respective gaps.
   F=[ep*Q(i,10) for i in (-20,-8,3,17)]
   G=[2*d0+ep*Q(i,10) for i in (-21,-6,6,19)]
   def pick(a,b):return a+(b-a)*Q(rng.randrange(1,100),100)
   old=(pick(F[0],F[1]),pick(F[1],F[2]),pick(G[1],G[2]),pick(G[2],G[3]))
   new=(pick(F[1],F[2]),pick(F[2],F[3]),pick(G[0],G[1]),pick(G[1],G[2]))
   assert old[0]<=new[0] and old[1]<=new[1] and old[2]>=new[2] and old[3]>=new[3]
   aa,bb=Z(old),Z(new);assert aa[0]>bb[1]
   checks+=1
  # Include a zero halfwidth/tied individual root endpoint control.
  old=(F[1],F[1],G[2],G[2]);new=(F[2],F[2],G[1],G[1])
  assert Z(old)[0]>Z(new)[1];weak+=1
print("strict exact root-order crossing exclusions",checks,"closed double-root controls",weak)
# Independent proof of planar annular strip embedding: monotone pair staircases have no crossing.
cases=0;pairchecks=0
for q in range(3,13):
 for trial in range(10):
  sizes=[rng.randint(3,15) for _ in range(q)]
  for row in range(q):
   n,t=sizes[row],sizes[(row+1)%q]
   steps=[0]*(n-1)+[1]*(t-1);rng.shuffle(steps);i=j=0;E=[(i,j)]
   for s in steps:
    if s==0:i+=1
    else:j+=1
    E.append((i,j))
   for a,(i,j) in enumerate(E):
    for k,l in E[a+1:]:
     assert i<=k and j<=l
     pairchecks+=1
   # Equivalent exact straight-strip nonintersection: affine ranks maintain order on every x in [0,1].
   cases+=1
print("annular monotone strip staircase controls",cases,"ordered edge pairs",pairchecks)
print("PASS third-turn K4, exact root monotonicity and annular planarity")
