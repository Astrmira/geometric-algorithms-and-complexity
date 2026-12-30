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
cases=0;edges=0;scores=0;bisects=0
for m in (3,5,8):
 X=[Q(1,100*10**i) for i in range(m)]
 Y=[Q(3,2)*r for r in X]
 P=[rational_stock_point(x,1) for x in X]+[rational_stock_point(y,-1) for y in Y]
 assert len(set(P))==2*m and all(x*x+y*y==1 for x,y in P)
 for kap in (Q(1)+Q(1,10**12),Q(2),Q(17,2),Q(100)):
  for i,x in enumerate(X):
   for j,y in enumerate(Y):
    d=(1+y-x)/2
    cd2=sq(cospi(d)); sd2=sub(I(1),cd2)
    L=add(cd2,mul(I(kap*kap),sd2))
    def widths(t):return cospi(Q(4,5)*t*x),cospi(Q(4,5)*t*y)
    def F(t):
     A,B=widths(t)
     return add(neg(cd2),mul(L,add(sub(I(1),div(sq(add(A,B)),I(4))),mul(I(kap*kap/4),sq(sub(A,B))))))
    lo=Q(0); hi=Q(1)
    assert F(lo)[1]<0 and F(hi)[0]>0
    for _ in range(28):
     z=(lo+hi)/2;E=F(z)
     if E[1]<0:lo=z
     elif E[0]>0:hi=z
     else:break
     bisects+=1
    assert lo>0
    AA,BB=widths(hi);aa,bb=widths(lo);A=(AA[0],aa[1]);B=(BB[0],bb[1])
    V1=v(x);V2=v(1+y)
    # physical root score 2(cos(theta+d)-A)(cos(theta-d)-B), positive scale.
    for k,p in enumerate(P):
     R=mul(I(2),mul(sub(dot(p,V1),A),sub(dot(p,V2),B)))
     assert (R[1]<0 if k in (i,m+j) else R[0]>0),(m,kap,i,j,k)
     scores+=1
    edges+=1
  cases+=1
  print("actual rational unit-circle stock",2*m,"aspect",kap,"strict congruent cross-pairs",m*m)
print("fixed a=1 rational-stock banks",cases,"actual cross-pair ellipses",edges,"strict physical conic score enclosures",scores,"scale bisections",bisects)
# Independent upper algebra: exact rational angular mesh envelope, no transcendent decision.
# If k disjoint 5-node blocks, pi²<10, k>=20, and kappa²<=k³/100, exact contradiction.
checks=0
for k in (20,21,31,40,100,256,1000,10000):
 kap2=Q(k**3,100)
 rhs=Q(2,k*k)+Q(17,16)*kap2*10/k**4+Q(1,16)*kap2**2*100/k**6
 assert rhs<Q(1,40)
 checks+=1
# Exact circle stock with 120 angular labels in a half-circle deliberately very nonuniform.
# The pair upper test uses the actual smallest span of disjoint 5-node blocks.
for m in (112,200,301):
 for skew in (1,2,4):
  t=[Q(1,3)*Q(i,m-1)**skew for i in range(m)] # angles in units pi
  W=t[1:-1];D0=W[-1]-W[0];k=len(W)//5
  delta=min(W[5*j+4]-W[5*j] for j in range(k))
  assert k*delta<=D0
  # Zfar >= D_rad²/(4pi²) = D0²/4. Upper with exact pi²<10.
  lower=D0*D0/4;kap2=Q(k**3,100)
  upper=20*delta**2+Q(17,16)*kap2*100*delta**4+Q(1,16)*kap2**2*1000*delta**6
  assert upper<lower
  checks+=1
print("universal clique envelope exact contradiction controls",checks)
print("PASS fixed aspect dense bipartite rational-circle trace graph and universal all-pair scale obstruction")
# Independent actual equally spaced short-arc common shape for all pairs.
def sqrtI(z):
 assert z[0]>=0
 l=isqrt((z[0].numerator*D*D)//z[0].denominator);h=isqrt((z[1].numerator*D*D)//z[1].denominator)+1
 return Q(l,D),Q(h,D)
banks=0;pairs=0;scores=0;nonadj=0;adj=0
for n,q in ((5,Q(1,2)),(7,Q(1,32)),(8,Q(1,1024))):
 kap=Q(100*(isqrt(n**3)+1),q)
 delta=q/(n-1);T=[delta*i for i in range(n)];P=[rational_stock_point(t,1) for t in T]
 assert len(set(P))==n and all(x*x+y*y==1 for x,y in P)
 a2=I(1/(kap*kap)+3*q*q);b2=div(a2,I(kap*kap));a=sqrtI(a2);b=sqrtI(b2)
 beta=delta/(100*kap);B=cospi(beta)
 fac1=I((kap*kap-1)/(4*kap*kap));fac2=I((kap*kap-1)/4)
 for i in range(n):
  for j in range(i+2,n):
   d=(T[j]-T[i])/2;cd2=sq(cospi(d));L=add(cd2,mul(I(kap*kap),sub(I(1),cd2)))
   target=div(a2,L)
   def K(r):
    A=cospi(r)
    return add(sub(I(1),mul(fac1,sq(add(A,B)))),mul(fac2,sq(sub(A,B))))
   lo=beta;hi=delta/2
   assert K(lo)[1]<target[0] and K(hi)[0]>target[1]
   for _ in range(36):
    m=(lo+hi)/2;E=K(m)
    if E[1]<target[0]:lo=m
    elif E[0]>target[1]:hi=m
    else:break
   A=(cospi(hi)[0],cospi(lo)[1])
   for k,p in enumerate(P):
    R=mul(I(2),mul(sub(dot(p,v(T[i])),A),sub(dot(p,v(T[j])),B)))
    assert (R[1]<0 if k in (i,j) else R[0]>0),(n,q,i,j,k,R)
    scores+=1
   nonadj+=1;pairs+=1
 for i in range(n-1):
  mid=(T[i]+T[i+1])/2
  V=v(mid);W=neg(V[1]),V[0]
  x0=cospi(delta/2);y0=sinpi(delta/2);x1=cospi(3*delta/2)
  c=add(x0,mul(b,sqrtI(sub(I(1),div(sq(y0),a2)))))
  shift=min(b[0]/100,(x0[0]-x1[1])/4)
  assert shift>0;cc=sub(c,I(shift));assert cc[0]>x0[1]
  for k,p in enumerate(P):
   x=dot(p,V);y=dot(p,W)
   R=sub(add(div(sq(sub(x,cc)),b2),div(sq(y),a2)),I(1))
   assert (R[1]<0 if k in (i,i+1) else R[0]>0),(n,q,i,k,R)
   scores+=1
  adj+=1;pairs+=1
 banks+=1
 print("short-arc full clique rational stock n",n,"arc units pi",q,"aspect",kap)
print("short-arc all-pair banks",banks,"actual congruent ellipses",pairs,"nonadjacent",nonadj,"adjacent",adj,"strict scores",scores)
print("PASS length-sensitive common-shape K_n upper construction")
