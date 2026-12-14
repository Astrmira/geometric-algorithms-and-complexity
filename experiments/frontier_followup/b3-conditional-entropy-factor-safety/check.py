from math import isqrt
from itertools import product
from fractions import Fraction as F
p=F(13,25);q=1-p;t=q/p;a=F(1,4)
N=24;Q=10**28
def root(x):
 k=isqrt(Q**2*x.numerator//x.denominator)
 return F(k,Q),F(k+1,Q)
def near(x):
 y=(x-1)/(x+1)
 L=2*sum(y**(2*k+1)/(2*k+1) for k in range(N))
 return L,L+2*y**(2*N+1)/((2*N+1)*(1-y*y))
l2,u2=near(F(2))
def log(x):
 assert x>0
 k=0
 while x<1:x*=2;k-=1
 while x>=2:x/=2;k+=1
 L,U=near(x)
 return (L+k*l2,U+k*u2) if k>=0 else (L+k*u2,U+k*l2)
def en(x):
 if x in (0,1):return F(0),F(0)
 p0,p1=log(x),log(1-x)
 return tuple(-x*p0[i]-(1-x)*p1[i] for i in (1,0))
def G(A):
 out=[F(0),F(0)]
 for (x,a),(y,b) in product(A,A):
  z=(x/p-1)*(y/p-1)
  u,v=root((1-z)*(1+t*z))
  out[0]+=a*b*u;out[1]+=a*b*v
 return out
def D(A,B):
 h=[F(0),F(0)]
 for P,sign in ((A,-1),(B,1)):
  for v,m in P:
   L,U=en(v)
   h[0]+=(L if sign==1 else -U)*m
   h[1]+=(U if sign==1 else -L)*m
 return tuple(h)
def is_channel(A):
 assert all(0<=v<=1 and m>0 for v,m in A)
 assert sum(m*v/p for v,m in A)==sum(m*(1-v)/q for v,m in A)==1
tested=0
for family in ((F(0),F(1),F(1,1000),F(1,100)),(F(1),F(3),F(1,10000),F(1,1000))):
 u,w,L,U=family
 for j in range(3,11):
  e=F(1,10**j);mp=(u+w)*e/2;b=(p-a*mp)/(1-a)
  A=[(u*e,a/2),(w*e,a/2),(b,1-a)];B=[(mp,a),(b,1-a)]
  is_channel(A);is_channel(B)
  I0,I1=D(A,B);f0,f1=G(A);g0,g1=G(B)
  v,w0=g0-f1,g1-f0
  assert I0>0 and v>0 and L*I1<v*v and w0*w0<U*I0
  tested+=1
print("exact square-root-order true posterior witness panels:",tested)
C=(1-t*t)*(1+t**3)/2
checks=0
for i,j in product(range(1,51),repeat=2):
 x=F(i,51);y=F(j,51);z=(x/p-1)*(y/p-1);w=(1-z)*(1+t*z)
 assert w>=C*(x+y)
 assert F(27,4)*C**3*y*x*x*(1-x)**2<=w**3
 checks+=1
print("exact posterior entropy-to-affinity curvature compares:",checks)
