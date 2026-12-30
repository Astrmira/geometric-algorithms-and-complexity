from fractions import Fraction as Q
from itertools import product
from functools import lru_cache
from math import isqrt
D=10**146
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
PI=sub(mul(I(16),atan(Q(1,5),120)),mul(I(4),atan(Q(1,239),65)))
@lru_cache(None)
def cospi(r):
 r=Q(r)%2
 if r>1:r=2-r
 xx=sq(mul(I(r),PI));z=I(1);term=I(1)
 for j in range(1,68):
  term=div(mul(neg(term),xx),I((2*j-1)*(2*j)))
  z=add(z,term)
 # Taylor remainder for all x<=pi: Lagrange absolute next even term bound,
 # because odd 135th coefficient is zero; degree 135 truncation as degree 134.
 term=div(mul(neg(term),xx),I(135*136))
 e=max(abs(term[0]),abs(term[1]));return rnd((z[0]-e,z[1]+e))
def sinpi(r):return cospi(Q(1,2)-r)
def v(r):return cospi(r),sinpi(r)
def rational_stock_point(r,sign):
 x,y=v(r)
 T=div(y,add(I(1),x))
 S=10**120
 t=Q(((T[0]+T[1])*S/2).__floor__(),S)
 return sign*(1-t*t)/(1+t*t),sign*2*t/(1+t*t)
def dot(P,V):return add(mul(I(P[0]),V[0]),mul(I(P[1]),V[1]))
from itertools import combinations
def sqrtI(z):
 assert z[0]>=0
 l=isqrt((z[0].numerator*D*D)//z[0].denominator);h=isqrt((z[1].numerator*D*D)//z[1].denominator)+1
 return Q(l,D),Q(h,D)
def cvmul(U,V):return sub(mul(U[0],V[0]),mul(U[1],V[1])),add(mul(U[0],V[1]),mul(U[1],V[0]))
X=[[-1,7],[-1,19,35,127,359,1099],[-1,4375]];ids=[list(range(2)),list(range(2,8)),list(range(8,10))]
B=100000
def blocks(g,k):
 row=X[g];R=[-B]+row+[B]
 return [(tuple(ids[g][i:i+k]),Q(R[i]+R[i+k],2),Q(R[i+1]+R[i+k+1],2)) for i in range(len(row)-k+1)]
E={};single=[]
for g in range(3):
 for a,l,h in blocks(g,4):single.append((g,a));E[a]=None
 for k in range(1,4):
  j=(g+1)%3
  for a,l,h in blocks(g,k):
   for b,L,H in blocks(j,4-k):
    lo=max(l,L);hi=min(h,H)
    if lo<hi:E[tuple(sorted(a+b))]=(g,a,b,(lo+hi)/2)
assert len(E)==24 and len(single)==3
hitcounts=[]
for k in range(5):hitcounts.append(sum(all(set(h)&set(e) for e in E) for h in combinations(range(10),k)))
assert hitcounts==[0,0,0,0,44]
print("explicit 10-label threshold4 hyperedges",len(E),"one-run",len(single),"net counts by size 0 through 4",hitcounts)
for e in sorted(E):print("edge",e)
def which(g,I0):
 a=I0[0]-ids[g][0];b=I0[-1]-ids[g][0]
 assert b-a+1==len(I0);return a,b
def width(g,I0,y):
 a,b=which(g,I0);row=X[g];left=row[a-1] if a else -B;right=row[b+1] if b+1<len(row) else B
 lo=max(y-row[a],row[b]-y);hi=min(y-left,right-y)
 assert lo<hi
 return (lo+hi)/2,(hi-lo)/4
def stockpoint(t):
 t%=2
 return rational_stock_point(t-1,-1) if Q(1,2)<t<Q(3,2) else rational_stock_point(t,1)
cases=0;edges=0;signs=0;added=0
for m in (1,3):
 for kap in (Q(1)+Q(1,10**12),Q(2),Q(7)):
  lam=1/(Q(10**6)*kap*kap*B*B*m);anchors=[Q(2*j,3) for j in range(3)]
  P=[]
  for u in range(m):
   for g in range(3):
    for x in X[g]:P.append(stockpoint(anchors[g]+lam*(4*B*u+x)))
  assert len(P)==10*m and len(set(P))==len(P) and all(x*x+y*y==1 for x,y in P)
  Z=I(Q(3,4));a2=I(1/(kap*kap)+(1-1/(kap*kap))*Q(3,4));b2=div(a2,I(kap*kap));bb=sqrtI(b2)
  for u in range(m):
   for e,vv in E.items():
    inc={10*u+i for i in e}
    if vv:
     g,a,b,y=vv;j=(g+1)%3;ww,mm=width(g,a,y);w,mu=width(j,b,y)
     A=cospi(lam*ww);B0=cospi(lam*w)
     H=add(sub(I(1),div(sq(add(A,B0)),I(4))),mul(I(kap*kap/4),sq(sub(A,B0))))
     Sd=div(sub(Z,H),add(I(1),mul(I(kap*kap-1),H)))
     assert Sd[0]>sq(sinpi(Q(1,3)-lam*mu/2))[1] and Sd[1]<Q(3,4)
     R=sub(I(1),mul(I(2),Sd)),mul(I(2),sqrtI(mul(Sd,sub(I(1),Sd))))
     V1=v(anchors[g]+lam*(4*B*u+y));V2=cvmul(V1,R)
     FF=[mul(I(2),mul(sub(dot(p,V1),A),sub(dot(p,V2),B0))) for p in P]
     assert all(F[1]<0 if i in inc else F[0]>0 for i,F in enumerate(FF)),(m,kap,u,e)
    else:
     g=1;a,b=which(g,e);t1=anchors[g]+lam*(4*B*u+X[g][a]);t2=anchors[g]+lam*(4*B*u+X[g][b]);d=(t2-t1)/2
     V=v((t1+t2)/2);W=neg(V[1]),V[0];x0=cospi(d);y0=sinpi(d)
     c=add(x0,mul(bb,sqrtI(sub(I(1),div(sq(y0),a2)))))
     shift=min(bb[0]/100,(1-x0[1])/100);assert shift>0 and c[0]>1
     for _ in range(80):
      cc=sub(c,I(shift));F=[]
      for p in P:
       xx=dot(p,V);yy=dot(p,W);F.append(sub(add(div(sq(sub(xx,cc)),b2),div(sq(yy),a2)),I(1)))
      if all(val[1]<0 if i in inc else val[0]>0 for i,val in enumerate(F)):break
      shift/=2
     else:raise AssertionError((m,kap,u,e))
    edges+=1;signs+=len(P);added+=len(P)-10
  cases+=1
  print("true threshold4 gadget copies",m,"rational stock",len(P),"common aspect",kap,"exact 4-label ranges",24*m)
print("physical 4-run/2-run controls",cases,"actual strict 4-point ellipses",edges,"physical label signs",signs,"other-block strict exclusions",added)
print("PASS third-turn threshold4 strong lower 8R/5: exact hyperedges and independent rational geometry")
