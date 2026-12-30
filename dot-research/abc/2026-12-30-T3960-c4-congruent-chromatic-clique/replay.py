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
from math import ceil
def sqrtI(z):
 assert z[0]>=0
 l=isqrt((z[0].numerator*D*D)//z[0].denominator);h=isqrt((z[1].numerator*D*D)//z[1].denominator)+1
 return Q(l,D),Q(h,D)
cases=0;edges=0;scores=0;added=0;adj=0;nonadj=0
for n,z,q,root4 in ((5,Q(1,10**6),Q(1,4000),1),(6,Q(1,16),Q(1,16),1),(7,Q(1),Q(1,4),1),(8,Q(16),Q(1,4),2),(9,Q(256),Q(1,4),4),(10,Q(4096),Q(1,4),8)):
 kap=Q(100*n*n*root4,q);delta=q/(n-1);T=[i*delta for i in range(n)]
 P=[rational_stock_point(t,1) for t in T]+[rational_stock_point(Q(j,100),-1) for j in range(1,8)]
 assert len(set(P))==n+7 and all(x*x+y*y==1 for x,y in P)
 a2=I(1/(kap*kap)+(1-1/(kap*kap))*z);b2=div(a2,I(kap*kap));bb=sqrtI(b2)
 beta=delta/(100*kap);B=cospi(beta)
 for i in range(n):
  for j in range(i+2,n):
   d=(T[j]-T[i])/2;sd2=sub(I(1),sq(cospi(d)));L=add(I(1),mul(I(kap*kap-1),sd2))
   def F(al):
    A=cospi(al)
    return sub(add(sd2,mul(L,add(sub(I(1),div(sq(add(A,B)),I(4))),mul(I(kap*kap/4),sq(sub(A,B)))))),I(z))
   lo=beta;hi=delta/2
   assert F(lo)[1]<0 and F(hi)[0]>0
   for _ in range(34):
    m=(lo+hi)/2;R=F(m)
    if R[1]<0:lo=m
    elif R[0]>0:hi=m
    else:break
   A=(cospi(hi)[0],cospi(lo)[1])
   for k,p in enumerate(P):
    S=mul(I(2),mul(sub(dot(p,v(T[i])),A),sub(dot(p,v(T[j])),B)))
    assert (S[1]<0 if k in (i,j) else S[0]>0),(n,z,i,j,k)
    scores+=1
    if k>=n:added+=1
   edges+=1;nonadj+=1
 for i in range(n-1):
  mid=(T[i]+T[i+1])/2;V=v(mid);W=neg(V[1]),V[0]
  x0=cospi(delta/2);y0=sinpi(delta/2);x1=cospi(delta)
  c=add(x0,mul(bb,sqrtI(sub(I(1),div(sq(y0),a2)))))
  assert c[0]>x0[1]
  shift=min(bb[0]/100,(x0[0]-x1[1])/4)
  cc=sub(c,I(shift));assert cc[0]>x0[1]
  # Preserve exclusion at folded angle delta: then every point outside the cap is excluded.
  edgeS=sub(add(div(sq(sub(x1,cc)),b2),div(sq(sinpi(delta)),a2)),I(1));assert edgeS[0]>0
  for k,p in enumerate(P):
   x=dot(p,V);y=dot(p,W);S=sub(add(div(sq(sub(x,cc)),b2),div(sq(y),a2)),I(1))
   assert (S[1]<0 if k in (i,i+1) else S[0]>0),(n,z,i,k,S)
   scores+=1
   if k>=n:added+=1
  edges+=1;adj+=1
 cases+=1
 print("normalized Z",z,"kappa",kap,"true clique",n,"extra excluded stock labels",7)
print("scale-sensitive actual rational-circle banks",cases,"actual clique pair ellipses",edges,"adjacent",adj,"nonadjacent",nonadj,"strict scores",scores,"added-point strict exclusions",added)
# Independent exact combinatorial bin-coloring model: all potential nonadjacent edges 
# obey the angular range and the same-bin interior exclusion; verify proper color.
from random import Random
rng=Random(17);checks=0;comb_edges=0;maxc=0
for N in (17,32,87,120):
 for bins,reach in ((5,1),(11,2),(20,3),(50,7),(80,40)):
  for trial in range(3):
   P=sorted(Q(i,100000) for i in rng.sample(range(100000),N));part=[[] for _ in range(bins)]
   for i,x in enumerate(P):part[int(x*bins)].append(i)
   def bd(i,j):return min((i-j)%bins,(j-i)%bins)
   # A safe bin graph includes every pair of bins whose indices differ by <=reach+1.
   bc=[]
   for i in range(bins):
    forbidden={bc[j] for j in range(i) if bd(i,j)<=reach+1}
    a=0
    while a in forbidden:a+=1
    bc.append(a)
   nb=max(bc)+1;assert nb<=min(bins,2*(reach+1)+1)
   vcolor=[None]*N
   for i,J in enumerate(part):
    for k,j in enumerate(J):
     local=0 if k==0 else 1 if k==len(J)-1 else 2
     cycle=j%2 if N%2==0 or j<N-1 else 2
     vcolor[j]=(bc[i],local,cycle)
   for i in range(N):
    for j in range(i+1,N):
     a,b=int(P[i]*bins),int(P[j]*bins)
     cyc=min(j-i,N-(j-i))==1
     dd=min(P[j]-P[i],1-P[j]+P[i])
     pot=dd<=Q(reach,bins) and (a!=b or vcolor[i][1]!=2 or vcolor[j][1]!=2)
     if cyc or pot:
      assert vcolor[i]!=vcolor[j]
      comb_edges+=1
   maxc=max(maxc,len(set(vcolor)));checks+=1
print("independent circular coloring configurations",checks,"candidate edge checks",comb_edges,"max colors exercised",maxc)
print("PASS scale-sensitive chromatic/clique theorem: actual common-size rational stocks plus independent bin controls")
