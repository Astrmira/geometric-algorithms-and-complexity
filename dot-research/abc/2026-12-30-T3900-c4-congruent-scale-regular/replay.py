from fractions import Fraction as Q
from itertools import combinations,product
from math import isqrt,factorial
def cu(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def cmul(u,v):return (u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0])
def conj(u):return (u[0],-u[1])
def prodc(seq):
 r=(Q(1),Q(0))
 for x in seq:r=cmul(r,x)
 return r
def pmul(P,Q0):
 R=[Q(0)]*(len(P)+len(Q0)-1)
 for i,a in enumerate(P):
  for j,b in enumerate(Q0):R[i+j]+=a*b
 return R
def lift(P):
 p0,p1,p2,p3,p4=P;u=(p0+p4-p2)/8
 return (p0+p4)/2-u,(p0-p4)/2,(p1+p3)/4,u,(p1-p3)/4
scales=0;conics=0
for rr in combinations(range(1,12),4):
 W=[cu(Q(i,13)) for i in rr]  # rational half-angles, ordered inside one semicircle
 t=[y/x for x,y in W];P=[Q(1)];M=Q(1)
 for j in range(4):
  P=pmul(P,[-t[j],Q(1)]);M*=W[j][0]
 P=[M*a for a in P];c,lx,ly,u,v=lift(P)
 assert u*u+v*v/4==Q(1,64)
 # A,B are cos(run halfwidths); cos 2d is a rational half-angle product.
 A=cmul(W[1],conj(W[0]))[0];B=cmul(W[3],conj(W[2]))[0]
 C2d=prodc([W[2],W[3],conj(W[0]),conj(W[1])])[0]
 cos2=(1+C2d)/2;sin2=(1-C2d)/2
 for kap in (1+Q(1,10**12),Q(2),Q(5),Q(30)):
  eta=(kap*kap-1)/(kap*kap+1);eps=8*eta
  Q11=1+eps*u;Q22=1-eps*u;Q12=eps*v/2;det=Q11*Q22-Q12*Q12
  assert det>0 and Q11>0
  # direct true ellipse via completing square in the rational conic.
  cx=-eps*(Q22*lx-Q12*ly)/(2*det);cy=-eps*(Q11*ly-Q12*lx)/(2*det)
  rhs=1-eps*c+Q11*cx*cx+2*Q12*cx*cy+Q22*cy*cy
  assert rhs>0
  a2=rhs/(1-eta);b2=rhs/(1+eta)
  theory=(cos2+kap*kap*sin2)*(1-(kap*kap-1)*(A+B)**2/(4*kap*kap)+(kap*kap-1)*(A-B)**2/4)
  assert a2==theory and a2/b2==kap*kap
  assert 1/(kap*kap)<a2<kap**4
  for w in W:
   x,y=cmul(w,w)
   assert Q11*x*x+2*Q12*x*y+Q22*y*y+eps*lx*x+eps*ly*y+eps*c-1==0
   conics+=1
  scales+=1
print("exact actual conic major-size identities",scales,"actual boundary roots",conics)
# Rational interval arithmetic for actual regular-circle congruent witnesses.
def I(x):return (Q(x),Q(x))
def add(U,V):return (U[0]+V[0],U[1]+V[1])
def neg(U):return (-U[1],-U[0])
def sub(U,V):return add(U,neg(V))
def mul(U,V):
 C=[a*b for a,b in product(U,V)];return min(C),max(C)
def div(U,V):
 assert V[0]*V[1]>0
 return mul(U,(1/V[1],1/V[0]))
def sq(U):
 a,b=U
 if a<=0<=b:return Q(0),max(a*a,b*b)
 return min(a*a,b*b),max(a*a,b*b)
def sqrtI(U):
 assert U[0]>=0;S=10**40
 l=isqrt((U[0].numerator*S*S)//U[0].denominator)
 h=isqrt((U[1].numerator*S*S)//U[1].denominator)+1
 return Q(l,S),Q(h,S)
def atan(qq,N):
 x=sum(Q(-1 if j%2 else 1,2*j+1)*qq**(2*j+1) for j in range(N))
 y=x+Q(-1 if N%2 else 1,2*N+1)*qq**(2*N+1)
 return min(x,y),max(x,y)
PI=sub(mul(I(16),atan(Q(1,5),42)),mul(I(4),atan(Q(1,239),20)))
from functools import lru_cache
def cos_at(x,N=28):
 # at most pi; terms decrease after the initial two; alternating remainder
 z=sum(Q(-1 if j%2 else 1,factorial(2*j))*x**(2*j) for j in range(N))
 w=z+Q(-1 if N%2 else 1,factorial(2*N))*x**(2*N)
 return min(z,w),max(z,w)
@lru_cache(None)
def cospi(r):
 r=Q(r)%2
 if r>1:r=2-r
 X=mul(I(r),PI)
 return cos_at(X[1])[0],cos_at(X[0])[1]  # monotonic on [0,pi]
# compress intervals between trig evaluations to 10^-35 to prevent huge denominators.
def roundI(U):
 S=10**35
 return (Q((U[0].numerator*S)//U[0].denominator,S),Q(-((-U[1].numerator*S)//U[1].denominator),S))
cnt=0;scores=0;minc=10**9
for n in (5,6,8,12,16,24,32):
 B=roundI(sub(I(1),sq(roundI(cospi(Q(1,n))))))   # sin²(pi/n)
 for kap in (Q(1000001,1000000),Q(2),Q(5),Q(n)):
  a2=add(I(1),mul(I((kap*kap-1)/20),B));local=0
  cutoff=mul(I(Q(4,9)),(min(Q(1),kap*kap*B[0]),min(Q(1),kap*kap*B[1])))
  for l in range(2,n//2+1):
   cd=roundI(cospi(Q(l,n)));cd2=sq(cd);sd2=sub(I(1),cd2)
   if cd2[1]>cutoff[0]:continue
   L=add(cd2,mul(I(kap*kap),sd2))
   S=div(sub(div(a2,L),I(1/(kap*kap))),I(1-1/(kap*kap)))
   assert S[0]>0 and S[1]<B[0]
   ca=sqrtI(sub(I(1),S))
   A=mul(cd,ca)
   # relative F/q = 2[(cos theta - cos d cos alpha)^2-sin²d sin²alpha].
   for j in range(n):
    x=roundI(cospi(Q(2*j-l,n)))
    F=sub(sq(sub(x,A)),mul(sd2,S))
    assert (F[1]<0 if j in (0,l) else F[0]>0),(n,kap,l,j,F)
    scores+=1
   local+=1;cnt+=1
  assert local>=1,(n,kap)
  minc=min(minc,local)
  print("regular n",n,"kappa",str(kap),"strict actual pair separation classes",local)
print("congruent actual regular-circle pair witness classes",cnt,"strict rigorous sign enclosures",scores)
print("PASS exact factorized physical scale, four roots, and true same-axis regular-stock lower witnesses")

# All-pair actual same-major sqrt(2) witnesses at kappa~n^(3/2).
def sinpi(r):return cospi(Q(1,2)-r)
allclass=0;allscore=0;adjtest=0
for n in (5,6,8,12,16,24):
 kap=Q(100*(isqrt(n**3)+1));a2=I(2);b2=I(Q(2,kap*kap))
 s0=(kap*kap+1)/(kap*kap-1)
 beta=Q(1,100)/kap;B=roundI(cospi(beta))
 p=I((kap*kap-1)/(4*kap*kap));qq=I((kap*kap-1)/4)
 for l in range(2,n//2+1):
  d=Q(l,n);cd=roundI(cospi(d));sd=roundI(sinpi(d))
  L=add(sq(cd),mul(I(kap*kap),sq(sd)))
  target=div(I(2),L)
  def kval(r):
   A=roundI(cospi(r))
   return add(sub(I(1),mul(p,sq(add(A,B)))),mul(qq,sq(sub(A,B))))
  lo=beta;hi=Q(1,n)
  assert kval(lo)[1]<target[0] and kval(hi)[0]>target[1]
  for _ in range(42):
   m=(lo+hi)/2;V=kval(m)
   if V[1]<target[0]:lo=m
   elif V[0]>target[1]:hi=m
   else:break
  A=(roundI(cospi(hi))[0],roundI(cospi(lo))[1])
  u=mul(add(A,B),cd);v=mul(sub(A,B),sd)
  C=add(roundI(cospi(2*d)),mul(I(2),mul(A,B)))
  for j in range(n):
   theta=Q(2*j-l,n);ct=roundI(cospi(theta));st=roundI(sinpi(theta))
   F=add(sub(C,mul(I(2),add(mul(u,ct),mul(v,st)))),roundI(cospi(2*theta)))
   assert (F[1]<0 if j in (0,l) else F[0]>0),(n,l,j,F)
   allscore+=1
  allclass+=1
 # Adjacent pairs: outward tangent translate, move center slightly inward for strict endpoints.
 x0=roundI(cospi(Q(1,n)));y0=roundI(sinpi(Q(1,n)));x1=roundI(cospi(Q(3,n)))
 b=sqrtI(b2)
 c=add(x0,mul(b,sqrtI(sub(I(1),div(sq(y0),a2)))))
 shift=min(b[0]/100,(x0[0]-x1[1])/4);assert shift>0
 cc=sub(c,I(shift))
 assert cc[0]>x0[1]
 for j in range(n):
  theta=Q(2*j-1,n);x=roundI(cospi(theta));y=roundI(sinpi(theta))
  F=sub(add(div(sq(sub(x,cc)),b2),div(sq(y),a2)),I(1))
  assert (F[1]<0 if j in (0,1) else F[0]>0),(n,j,F)
  adjtest+=1
 print("all-pair common major²2: n",n,"kappa",kap,"all separation classes",n//2)
print("all-pair nonadjacent separation witnesses",allclass,"strict actual scores",allscore,"adjacent scores",adjtest)
print("PASS fixed common shape at polynomial n^1.5 aspect realizes every regular-circle pair")
