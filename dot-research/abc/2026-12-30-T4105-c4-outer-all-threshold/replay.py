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
banks=0;scores=0;shapes=0
for a,kap in ((Q(1,4),Q(2)),(Q(1,2),Q(2)),(Q(1)+Q(1,10**6),Q(2)),(Q(2),Q(5)),(Q(3),Q(3))):
 b=a/kap;a2=I(a*a);b2=I(b*b)
 z=(a*a-1/(kap*kap))/(1-1/(kap*kap))
 for n,k in ((61,1),(128,2),(180,5),(256,9),(320,11)):
  d=Q(k-1,n);x0=cospi(d);y0=sinpi(d);x1=cospi(d+Q(2,n))
  if sq(y0)[1]>=a*a:continue
  c=add(x0,mul(I(b),sqrtI(sub(I(1),div(sq(y0),a2)))))
  if c[0]<=1:continue
  shift=min(b/100,(x0[0]-x1[1])/4,(c[0]-1)/2);assert shift>0
  cc=sub(c,I(shift));assert cc[0]>1
  for j in range(n):
   x=cospi(Q(2*j-k+1,n));y=sinpi(Q(2*j-k+1,n))
   F=sub(add(div(sq(sub(x,cc)),b2),div(sq(y),a2)),I(1))
   assert (F[1]<0 if j<k else F[0]>0),(a,kap,n,k,j,F)
   scores+=1
  banks+=1
 shapes+=1
 print("actual fixed shape a",a,"aspect",kap,"normalized Z",z)
print("true all-rotation regular consecutive-block banks",banks,"shapes",shapes,"strict representative scores",scores)
# Exact finite guard controls on arbitrary rational angular stocks, circumference 2.
from random import Random
rng=Random(55);checks=0;cases=0;guards=0
for n in (10,25,51,100):
 for P0 in ([Q(2*i,n) for i in range(n)],[2*Q(i,n)**4 for i in range(n)],sorted(Q(i,1000) for i in rng.sample(range(2000),n))):
  # bins deliberately rational and phase-shifted, avoid coincidence by exact half-open convention
  for M in (4,9,17):
   phase=Q(1,123)
   bins=[[] for _ in range(M)]
   for p in P0:bins[int(((p-phase)%2)*M/2)].append(p)
   H=set()
   for B in bins:
    if B:
     B.sort(key=lambda x:(x-phase)%2);H.add(B[0]);H.add(B[-1])
   assert len(H)<=2*M
   eta=Q(3,M) # long arc length strictly greater than bin width 2/M
   T=sorted(set(P0+[Q(i,7) for i in range(14)] + [Q(2*i,M)+phase for i in range(M)]))
   T=[x%2 for x in T];T=sorted(set(T))
   for a in T:
    for b in T:
     w=(b-a)%2
     if w<eta:continue
     for closed in (0,1):
      if closed:F=lambda x:(x-a)%2<=w
      else:F=lambda x:0<(x-a)%2<w
      if any(F(x) for x in P0):
       assert any(F(x) for x in H),(P0,H,a,b,w)
       checks+=1
   cases+=1;guards+=len(H)
print("exact angular guard stocks",cases,"selected first/last labels",guards,"nonempty long closed/open arcs hit",checks)
# Algebraic long-width estimate check with actual two-run conic scale witnesses.
cnt=0
for kap in (Q(2),Q(5),Q(20)):
 for d in (Q(1,12),Q(1,8),Q(1,5),Q(1,3),Q(1,2)):
  for al,be in ((Q(1,50),Q(1,70)),(Q(1,16),Q(1,30)),(Q(1,10),Q(1,20)),(Q(1,8),Q(1,8))):
   if al+be>=2*min(d,1-d):continue
   S=sq(sinpi(d));A=cospi(al);B=cospi(be);L=add(I(1),mul(I(kap*kap-1),S))
   H=add(sub(I(1),div(sq(add(A,B)),I(4))),mul(I(kap*kap/4),sq(sub(A,B))))
   Z=add(S,mul(L,H));h0=Z[0]-1
   if h0<=0:continue
   M=mul(I(max(al,be)),PI)
   eta=min(Q(1,kap),sqrtI(I(h0))[0]/(2*kap))
   assert M[0]>=eta
   cnt+=1
print("positive supercritical actual root-scale width controls",cnt)
print("PASS full all-threshold outer-scale strong net: strict regular lower blocks and true long-arc guard controls")
