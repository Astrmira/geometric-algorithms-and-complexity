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
banks=0;pairs=0;scores=0;roots=0
for q,p,m in ((3,1,55),(4,1,65),(5,1,60),(5,2,80),(6,1,70),(7,2,70),(8,3,90)):
 n=q*m;k=p*m;delta=Q(2,n);t0=Q(p,q)
 Z=sq(sinpi(t0));A=cospi(delta/2);S=sub(I(1),sq(A))
 for kap in (Q(1)+Q(1,10**12),Q(3),Q(5)):
  SS=div(sub(Z,S),add(I(1),mul(I(kap*kap-1),S)))
  assert SS[0]>sq(sinpi(t0-delta/2))[1] and SS[1]<Z[0]
  C=sqrtI(sub(I(1),SS));CZ=mul(A,C);W=mul(SS,S)
  for l in (k-1,k):
   for i in range(n):
    x=cospi(Q(2*i-l,n))
    F=sub(sq(sub(x,CZ)),W)
    assert (F[1]<0 if i in (0,l) else F[0]>0),(q,p,m,kap,l,i,F)
    scores+=1
   pairs+=1
  banks+=1;roots+=1
 print("actual rational-rotation order",q,"numerator",p,"regular n",n,"all two offset classes each shape")
print("real regular-circle common-size banks",banks,"physical representative pair ellipses",pairs,"strict actual signs",scores,"exact midpoint-scale interval controls",roots)
# Independent row-cylinder inequality, exhaustive all independent row masks.
maskbanks=0;maskpairs=0;maxsizes=[]
for q in range(3,17):
 M=[m for m in range(1<<q) if not (m & ((m<<1)|(m>>(q-1))) & ((1<<q)-1))]
 mx=0
 for a in M:
  prev=((a>>1)|(a<<(q-1))) & ((1<<q)-1)
  for b in M:
   if b&(a|prev):continue
   v=a.bit_count()+b.bit_count();assert v<=2*q//3
   mx=max(mx,v);maskpairs+=1
 maxsizes.append((q,mx));maskbanks+=1
print("row-cylinder independent compatible-mask checks",maskpairs,"orders",maskbanks,"maximum adjacent-column sums",maxsizes)
# Actual finite cylinder q=4, use exact dynamic programming on row masks, ignore only wrap extra edges.
q=4;M=[m for m in range(1<<q) if not (m & ((m<<1)|(m>>(q-1))) & ((1<<q)-1))]
dp={m:m.bit_count() for m in M}
for c in range(1,121):
 if c in (1,2,3,7,20,21,63,100,120):assert max(dp.values())<=c+1
 dp={b:b.bit_count()+max(dp[a] for a in M if not b&(a|(((a>>1)|(a<<(q-1)))&15))) for b in M}
print("quarter-turn column DP checked through 120 columns")
# Independent weighted deletion for open selected rational order cells.
from random import Random
rng=Random(123);stocks=0;ret=0;checks=0
for q,p in ((3,1),(4,1),(5,2),(6,1),(7,2),(8,3)):
 U=set((j*p)%q for j in range(0,q-1,2))
 assert all((i+p)%q not in U and (i-p)%q not in U for i in U)
 for n in (200,503):
  for P in ([Q(2*i,n) for i in range(n)],[2*Q(i,n)**4 for i in range(n)],sorted(Q(i,500000) for i in rng.sample(range(1000000),n))):
   W=[(P[(i+1)%n]-P[(i-1)%n])%2 for i in range(n)];assert sum(W)==4
   kap=Q(3,2);R=[3*kap*w for w in W];d=Q(2,q);sig=p*d
   allowed=[]
   for i in range(n):
    if 2*R[i]>=d:allowed.append([]);continue
    allowed.append([((P[i]-(j+1)*d+R[i])%2,(P[i]-j*d-R[i])%2) for j in U])
   events=sorted({Q(0),Q(2)}|{x for A in allowed for V in A for x in V})
   def active(t):return [i for i,A in enumerate(allowed) if any(0<(t-a)%2<(b-a)%2 for a,b in A)]
   # incremental exact endpoint sweep for maximizing retained labels, not O(n^3)
   changes={}
   init=active((events[0]+events[1])/2)
   here=len(init);mx=here;bestt=(events[0]+events[1])/2
   for A in allowed:
    for a,b in A:changes[a]=changes.get(a,0)+1;changes[b]=changes.get(b,0)-1
   for i in range(1,len(events)-1):
    here+=changes.get(events[i],0)
    if here>mx:mx=here;bestt=(events[i]+events[i+1])/2
   S0=active(bestt);assert len(S0)==mx
   E=sum(len(U)*max(Q(0),d-2*r)/2 for r in R)
   assert mx>=E>=Q(n*len(U),q)-6*kap*2*len(U)
   for i,a in enumerate(S0):
    for b in S0[i+1:]:
     dist=min((P[a]-P[b]-s)%2 for s in (sig,-sig))
     dist=min(dist,min((P[b]-P[a]-s)%2 for s in (sig,-sig)))
     assert dist>3*kap*max(W[a],W[b]),(q,p,n,a,b,dist)
     checks+=1
   ret+=mx;stocks+=1
print("exact selected-angle weighted deletion banks",stocks,"retained labels",ret,"near-rotation exclusions",checks)
print("PASS true finite-order circle chord resonance and independent omission controls")
