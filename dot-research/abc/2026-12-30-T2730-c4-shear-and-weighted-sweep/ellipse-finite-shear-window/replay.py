from fractions import Fraction as F
from dataclasses import dataclass
from math import isqrt,floor,sqrt
from random import Random
from itertools import product,combinations
rng=Random(4209)
RAD=F(3)
@dataclass(frozen=True)
class Q:
 a:F=F(0);b:F=F(0)
 def __add__(s,t):t=cv(t);return Q(s.a+t.a,s.b+t.b)
 __radd__=__add__
 def __neg__(s):return Q(-s.a,-s.b)
 def __sub__(s,t):return s+-cv(t)
 def __rsub__(s,t):return cv(t)+-s
 def __mul__(s,t):t=cv(t);return Q(s.a*t.a+RAD*s.b*t.b,s.a*t.b+s.b*t.a)
 __rmul__=__mul__
 def __truediv__(s,t):
  t=cv(t);d=t.a*t.a-RAD*t.b*t.b;assert d;return s*Q(t.a/d,-t.b/d)
 def __rtruediv__(s,t):return cv(t)/s
 def sign(s):
  a,b=s.a,s.b
  if a==0:return (b>0)-(b<0)
  if b==0:return (a>0)-(a<0)
  if a*b>0:return 1 if a>0 else -1
  z=a*a-RAD*b*b;assert z!=0
  return 1 if (z>0 and a>0) or (z<0 and b>0) else -1
 def __lt__(s,t):return (s-cv(t)).sign()<0
 def __le__(s,t):return (s-cv(t)).sign()<=0
 def __gt__(s,t):return (s-cv(t)).sign()>0
 def __ge__(s,t):return (s-cv(t)).sign()>=0
 def __eq__(s,t):
  try:t=cv(t);return s.a==t.a and s.b==t.b
  except:return False
 def __abs__(s):return s if s.sign()>=0 else -s
 def __float__(s):return float(s.a)+sqrt(float(RAD))*float(s.b)
 def floor(s):
  k=floor(float(s))
  while s<k:k-=1
  while s>=k+1:k+=1
  return k

def cv(t):return t if isinstance(t,Q) else Q(F(t),F(0))
def pt(x,y):return cv(x),cv(y)
def plus(a,b):return a[0]+b[0],a[1]+b[1]
def minus(a,b):return a[0]-b[0],a[1]-b[1]
def mul(a,s):return a[0]*s,a[1]*s
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def unit(t):t=F(t);return pt((1-t*t)/(1+t*t),2*t/(1+t*t))
def sqrtfloor(x):M=10**10;n=isqrt((x*M*M).numerator//(x*M*M).denominator);return F(n-1,M)
def perp(v):return -v[1],v[0]
def qsqrt(x):
 global RAD
 x=F(x);assert x>=0
 a=isqrt(x.numerator);b=isqrt(x.denominator)
 if a*a==x.numerator and b*b==x.denominator:RAD=F(3);return cv(F(a,b))
 RAD=x;return Q(F(0),F(1))
def floorQ(x):
 return x.floor() if isinstance(x,Q) else x.numerator//x.denominator
def reduce_basis(e,f,bil):
 E,F0=bil(e,e),bil(f,f);steps=0
 while True:
  if E>F0:e,f=f,e;E,F0=F0,E
  C=bil(e,f)
  if 2*abs(C)<=E:
   if C<0:f=mul(f,-1);C=-C
   assert 0<=C<=E/2<=F0;return e,f,E,F0,C,steps
  n=floorQ(C/E+F(1,2));assert n
  ff=minus(f,mul(e,n));F1=bil(ff,ff);assert F1<F0
  f=ff;F0=F1;steps+=1;assert steps<1000
def actual_radius(e,f,EE,FF,CC,bil,nrange=2):
 D=EE*FF-CC*CC
 assert D>0 and 0<=CC<=min(EE,FF)
 a=FF*(EE-CC)/(2*D);b=EE*(FF-CC)/(2*D);o=plus(mul(e,a),mul(f,b));r=bil(o,o)
 assert 2*bil(o,e)==EE and 2*bil(o,f)==FF
 assert r==EE*FF*(EE+FF-2*CC)/(4*D)
 x,y,z=FF-CC,EE-CC,CC
 assert D==x*y+x*z+y*z and r==(x+y+z-x*y*z/D)/4
 count=0
 for i,j in product(range(-nrange,nrange+1),repeat=2):
  p=plus(mul(e,i),mul(f,j));w=minus(p,o)
  val=bil(w,w)-r
  assert val==(EE-CC)*i*(i-1)+(FF-CC)*j*(j-1)+CC*(i+j)*(i+j-1)>=0;count+=1
 return o,r,count
# Exact rational Euclidean lattices. RAD is changed per orthogonalization quadratic.
from math import sqrt
def rp(x,y):return F(x),F(y)
def rdot(x,y):return x[0]*y[0]+x[1]*y[1]
def rnorm(x):return rdot(x,x)
def rsub(x,y):return x[0]-y[0],x[1]-y[1]
def radd(x,y):return x[0]+y[0],x[1]+y[1]
def rmul(x,t):return x[0]*t,x[1]*t
def rdet(x,y):return x[0]*y[1]-x[1]*y[0]
def reduce_r(e,f):
 while True:
  E,F0,C=rnorm(e),rnorm(f),rdot(e,f)
  if E>F0:e,f=f,e;continue
  if 2*abs(C)<=E:return e,(rmul(f,-1) if C<0 else f)
  n=floorQ(C/E+F(1,2));g=rsub(f,rmul(e,n));assert rnorm(g)<F0;f=g
stock=[(rp(F(3,2),0),rp(F(3,4),F(13,10))), (rp(0,F(3,2)),rp(F(7,5),F(3,4)))]
for i in range(300):
 e=rp(F(rng.randrange(-20,21),10),F(rng.randrange(-20,21),10))
 f=rp(F(rng.randrange(-20,21),10),F(rng.randrange(-20,21),10))
 if rdet(e,f):stock.append((e,f))
cert=0;pts=0;vertical=0;max_t=0
for E0,F0 in stock:
 a,b=reduce_r(E0,F0);D=abs(rdet(a,b));x,y,z=rnorm(a),rnorm(b),rdot(a,b)
 R0=x*y*(x+y-2*z)/(4*D*D)
 if D<=2 or R0>1:continue
 assert 0<=z<=min(x,y) and max(x,y,x+y-2*z)<=4
 V=sorted([rp(0,0),a,b]);u=rsub(V[1],V[0]);v=rsub(V[2],V[1])
 if u[0]<v[0]:u,v=v,u
 assert u[0]>F(1,2) and v[0]>=0 and u[0]+v[0]<=2 and u[0]*v[0]<=1 and abs(rdet(u,v))==D
 p=u[1]/u[0];assert abs(p)<4
 if v[0]==0:
  RAD=F(3);t=cv(p);vertical+=1
 else:
  q=v[1]/v[0];gap=abs(q-p);assert gap>2
  r=(gap-qsqrt(gap*gap-4))/2;t=p+(r if q>p else -r)
  assert 0<r<1
 assert abs(t)<5;max_t=max(max_t,abs(float(t)))
 Su=pt(u[0],u[1]-t*u[0]);Sv=pt(v[0],v[1]-t*v[0]);assert dot(Su,Sv)==0 and abs(cross(Su,Sv))==D
 o=mul(plus(Su,Sv),F(1,2));RR=dot(o,o);assert RR>=D/2>1
 for i,j in product(range(-4,5),repeat=2):
  p1=plus(mul(Su,i),mul(Sv,j));assert dot(minus(p1,o),minus(p1,o))>=RR;pts+=1
 cert+=1
assert cert>=10
print('actual disk-cover lattices D>2',cert,'real orthogonalizing shears |t|<=5','vertical cases',vertical,'max actual |t|',max_t,'empty powers',pts,'PASS',flush=True)
# Actual small-window triangular metric covering, integer spacing below full orientation threshold.
RAD=F(3);rt=Q(F(0),F(1));e=pt(1,0);f=pt(F(1,2),rt/2)
small=0;physical=0
for T in (F(1,100),F(1,20),F(1,8)):
 # Conservative effective aspect K bound from s_t−1/s_t=t, using s_t<=1+T.
 # Using larger K only lowers admissible lattice spacing in this small branch.
 K=(1+T)**2;assert K*K<3
 sp2=48*K/(K*K+3)**2;sp=F(isqrt((sp2*10**12).numerator//(sp2*10**12).denominator)-1,10**6);assert sp*sp<sp2
 for i in range(-12,13):
  t=T*F(i,12)
  def S0(u):return pt(u[0],u[1]-t*u[0])
  def bil(u,v):return dot(S0(u),S0(v))
  a,b,E,F0,C,st=reduce_basis(e,f,bil);o,r,n=actual_radius(a,b,E,F0,C,bil,nrange=2)
  assert r*sp*sp<1;small+=1
  for _ in range(8):
   x,y,z=[F(rng.randrange(1,20)) for k in range(3)];c=mul(plus(mul(a,y),mul(b,z)),1/(x+y+z))
   assert min(bil(mul(minus(p,c),sp),mul(minus(p,c),sp)) for p in [pt(0,0),a,b])<1;physical+=1
print('actual small-window shear triangle covers',small,'physical queried centers',physical,'PASS',flush=True)
# Literal finite-center segments open/closed exact counts including integer equality.
line=0;pack=0;closedtests=0;open_tests=0;equal=0
for v,T,L in product([(F(1),F(0)),(F(0),F(1)),(F(3,5),F(4,5))],[F(0),F(3,4),F(2)],[F(0),F(1),F(8,5),F(2),F(4),F(20)]):
 assert rnorm(v)==1
 k2=v[0]*v[0]+(abs(v[1])+T*abs(v[0]))**2;aa=L*L*k2/4;f0=isqrt(aa.numerator//aa.denominator);cl=max(1,f0+int(aa!=f0*f0));op=f0+1
 if aa==f0*f0:equal+=1
 def make(n):return [rmul(v,L*F(2*i+1,2*n)) for i in range(n)]
 for P,closed in [(make(cl),True),(make(op),False)]:
  for j,t in product(range(41),[T*F(i,5) for i in range(-5,6)]):
   c=rmul(v,L*F(j,40));z=min((q[0]-c[0])**2+((q[1]-c[1])-t*(q[0]-c[0]))**2 for q in P)
   assert z<=1 if closed else z<1
   if closed:closedtests+=1
   else:open_tests+=1
 # Actual disjoint packing along segment for rational k, including exact tangency pairs.
 a,b=isqrt(k2.numerator),isqrt(k2.denominator)
 if a*a==k2.numerator and b*b==k2.denominator:
  kk=F(a,b);Q0=[rmul(v,F(2*i)/kk) for i in range(op)];assert all(rdot(p,v)<=L for p in Q0)
  sign0=-1 if v[0]*v[1]>=0 else 1;t=T*sign0
  for p,q in __import__('itertools').combinations(Q0,2):
   e0=rsub(p,q);assert e0[0]**2+(e0[1]-t*e0[0])**2>=4;pack+=1
 line+=1
print('segment actual banks',line,'closed metric powers',closedtests,'open metric powers',open_tests,'actual disjoint pairs',pack,'integer boundary banks',equal,'PASS')
