from fractions import Fraction as F
from math import isqrt
import json
S=10**70
class I:
 def __init__(self,a,b=None,raw=False):
  if raw:self.lo,self.hi=int(a),int(b)
  else:
   a=F(a);b=F(a if b is None else b)
   self.lo=a.numerator*S//a.denominator
   self.hi=-((-b.numerator*S)//b.denominator)
 def __add__(x,y):
  if not isinstance(y,I):y=I(y)
  return I(x.lo+y.lo,x.hi+y.hi,True)
 __radd__=__add__
 def __neg__(x):return I(-x.hi,-x.lo,True)
 def __sub__(x,y):return x+-y if isinstance(y,I) else x+-I(y)
 def __rsub__(x,y):return I(y)+-x
 def __mul__(x,y):
  if not isinstance(y,I):y=I(y)
  q=[a*b for a in (x.lo,x.hi) for b in (y.lo,y.hi)]
  return I(min(q)//S,-((-max(q))//S),True)
 __rmul__=__mul__
 def __truediv__(x,y):
  if not isinstance(y,I):y=I(y)
  assert y.lo*y.hi>0
  q=[F(S*a,b) for a in (x.lo,x.hi) for b in (y.lo,y.hi)]
  a,b=min(q),max(q)
  return I(a.numerator//a.denominator,-((-b.numerator)//b.denominator),True)
 def sqrt(x):
  assert x.lo>=0
  return I(isqrt(x.lo*S),isqrt(x.hi*S)+1,True)
 def frac(x):return (F(x.lo,S),F(x.hi,S))
 def str(x):return [str(F(x.lo,S)),str(F(x.hi,S))]
 def small(x,m=12):
  p=10**m
  lo=x.lo*p//S;hi=-((-x.hi*p)//S)
  return [str(F(lo,p)),str(F(hi,p))]
def atan_small(x,K=100):
 s=F(0)
 for j in range(K):s+=(-1)**j*x**(2*j+1)/(2*j+1)
 err=x**(2*K+1)/(2*K+1)
 return I(min(s,s+(-1)**K*err),max(s,s+(-1)**K*err))
PI=16*atan_small(F(1,5))-4*atan_small(F(1,239))
assert PI.lo>3*S and PI.hi<4*S
# Taylor with Lagrange bound <= x^(2K)/(2K)!. Interval multiplication outward.
def cos(x,K=60):
 y=x*x;t=I(1);s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j-1));s=s+t
 t=-t*y/(2*K*(2*K-1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)

import sys,itertools as it
def sin(x,K=60):
 y=x*x;t=x;s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j+1));s=s+t
 t=-t*y/(2*K*(2*K+1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)
def dot(a,b):return sum((x*y for x,y in zip(a,b)),I(0))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def d3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def orth(rows):return tuple(((-1)**j)*d3(*[r[:j]+r[j+1:] for r in rows]) for j in range(4))
def sign(x):assert x.lo>0 or x.hi<0;return 1 if x.lo>0 else -1
def abslower(x):return min(abs(x.lo),abs(x.hi))
N=7;k=2;u=1;v=3
Q=[cos(2*PI*min(j,N-j)/N) for j in range(N)];Q[0]=I(1)
R=[sin(2*PI*(j if j<=N//2 else j-N)/N) for j in range(N)];R[0]=I(0)
a=F(48,73);b=F(55,73)
def ip(j):return a*a*Q[j%N]+b*b*Q[k*j%N]
G11=2*(1-ip(u));G22=2*(1-ip(v));G12=1-ip(u)-ip(v)+ip(u-v);D=G11*G22-G12*G12
s=(G11*G22-G12*G22)/(2*D);t=(G11*G22-G12*G11)/(2*D);al=[1-s-t,s,t]
rho2=al[0]+al[1]*ip(u)+al[2]*ip(v);rho=rho2.sqrt()
C=[(a*Q[j],a*R[j],b*Q[k*j%N],b*R[k*j%N]) for j in range(N)]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum((w*C[i][q] for w,i in zip(al,t)),I(0)) for q in range(4)) for t in T]

import itertools as it,sys
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def cross(a,b):return tuple(a[(j+1)%3]*b[(j+2)%3]-a[(j+2)%3]*b[(j+1)%3] for j in range(3))

def chart(port):
 w=sub(P[port],(I(0),I(0),I(0),rho));den=dot(w,w);assert den.lo>0
 def H(x):return sub(x,mul(2*dot(w,x)/den,w))
 CC=[H(x) for x in C];PP=[H(x) for x in P]
 X={j:mul(I(1)/(rho-x[3]),x[:3]) for j,x in enumerate(PP) if j!=port}
 a0,b0=T[port][:2];W=cross(CC[a0][:3],CC[b0][:3])
 return H,X,W
A,X,W=chart(0);B,Y,V=chart(8)
out=[]
for port,P0,w in [(0,X,W),(8,Y,V)]:
 mp=[];ma=[]
 for i,j in it.combinations(P0,2):
  q=sub(P0[i],P0[j]);c=cross(q,w);x=dot(c,c);y=dot(q,w)
  assert x.lo>F(1,500)*S and (y.lo>F(1,200)*S or y.hi<-F(1,200)*S)
  mp.append(x.lo);ma.append(min(abs(y.lo),abs(y.hi)))
 out.append({"port":port,"pairs":len(mp),"proj_lower_squared":str(F(min(mp),S)),"axis_lower":str(F(min(ma),S))})
def sph(x):
 q=dot(x,x);return mul(I(1)/(1+q),(*mul(2,x),q-1))
def Fin(x):
 assert (1-x[3]).lo>0;return mul(I(1)/(1-x[3]),x[:3])
r=A(B(sph(add(Y[0],V))));d=sub(Fin(r),X[8]);c=cross(d,W);q=dot(c,c);assert q.lo>3*S
r=B(A(sph(add(X[8],W))));d=sub(Fin(r),Y[0]);c=cross(d,V);q2=dot(c,c);assert q2.lo>3*S
print(json.dumps({"ports":out,"nonparallel_axis_cross_sq_lower":[str(F(q.lo,S)),str(F(q2.lo,S))]},sort_keys=True))
