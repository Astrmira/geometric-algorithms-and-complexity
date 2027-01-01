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
N=7;k=2;u=1;v=3
C=[cos(2*PI*min(j,N-j)/N) for j in range(N)]
C[0]=I(1)
a=F(48,73);b=F(55,73)
def ip(j):return a*a*C[j%N]+b*b*C[k*j%N]
G11=2*(1-ip(u));G22=2*(1-ip(v));G12=1-ip(u)-ip(v)+ip(u-v)
D=G11*G22-G12*G12;assert D.lo>0
s=(G11*G22-G12*G22)/(2*D);t=(G11*G22-G12*G11)/(2*D);al=[1-s-t,s,t]
assert all(x.lo>0 for x in al)
rho2=al[0]+al[1]*ip(u)+al[2]*ip(v);rho=rho2.sqrt()
assert rho2.lo>0 and rho2.hi<S
margin=[]
for j in range(N):
 z=rho2-(al[0]*ip(j)+al[1]*ip(j-u)+al[2]*ip(j-v))
 if j in (0,u,v):assert z.lo<=0<=z.hi
 else:assert z.lo>0;margin.append((j,z))
def sin(x,K=60):
 y=x*x;t=x;s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j+1));s=s+t
 t=-t*y/(2*K*(2*K+1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)
R=[sin(2*PI*(j if j<=N//2 else j-N)/N) for j in range(N)]
nx=[F(68,353),F(320,353),F(124,353),F(-47,353)]
assert sum(x*x for x in nx)==1
poles=[a*nx[0]*C[j]+a*nx[1]*R[j]+b*nx[2]*C[k*j%N]+b*nx[3]*R[k*j%N] for j in range(N)]
assert all(rho.lo>x.hi for x in poles)
pole_bound=F(max(x.hi for x in poles),S)
minj,minz=min(margin,key=lambda x:x[1].lo)
print(json.dumps({"pi":PI.small(30),"alpha":[x.small(15) for x in al],"rho2":rho2.small(15),"rho":rho.small(15),"pole":list(map(str,nx)),"pole_dot_upper":str(pole_bound),"gap_arg":minj,"gap":minz.small(15),"nonincident_checks":len(margin),"all_margins":[[j,z.small(15)] for j,z in margin],"raw":{"alpha":[x.str() for x in al],"rho2":rho2.str(),"rho":rho.str(),"gap":minz.str()}},sort_keys=True))
