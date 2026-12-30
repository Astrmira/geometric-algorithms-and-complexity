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
# Exact rational Euclidean lattices.  RAD is changed per orthogonalization quadratic.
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
import sympy as sy
Rng=Random(4208)
T=sy.sqrt(11)/4
def simp(x):return sy.simplify(sy.expand(x))
def sq(p):return p[0]*p[0]+p[1]*p[1]
def sy_dot(a,b):return a[0]*b[0]+a[1]*b[1]
def sy_sub(a,b):return a[0]-b[0],a[1]-b[1]
def sy_add(a,b):return a[0]+b[0],a[1]+b[1]
def sy_mul(a,c):return a[0]*c,a[1]*c
def tosy(x):
 return sy.Rational(x.numerator,x.denominator) if isinstance(x,F) else sy.sympify(x)
def Sv(a,t):return tosy(a[0]),tosy(a[1])-t*tosy(a[0])
def yespos(a):
 z=simp(a)
 if z==0:return False
 q=z.is_positive
 return bool(q) if q is not None else bool(z>0)
def ge(a):return simp(a)==0 or yespos(a)
stock=[(rp(F(3,2),0),rp(F(3,4),F(13,10))), (rp(0,F(3,2)),rp(F(7,5),F(3,4)))]
for i in range(500):
 a=rp(F(Rng.randrange(-20,21),10),F(Rng.randrange(-20,21),10));b=rp(F(Rng.randrange(-20,21),10),F(Rng.randrange(-20,21),10))
 if rdet(a,b):stock.append((a,b))
banks=0;rootwitness=0;endwitness=0;physical=0;Acks=0
for e0,f0 in stock:
 e,f=reduce_r(e0,f0);D=abs(rdet(e,f));EE,FF,CC=rnorm(e),rnorm(f),rdot(e,f);r0=EE*FF*(EE+FF-2*CC)/(4*D*D)
 if D<=2 or r0>1:continue
 assert 0<CC<min(EE,FF)
 W=[e,f,rsub(e,f)]
 Eplus=sum(sq(Sv(w,T)) for w in W);Eminus=sum(sq(Sv(w,-T)) for w in W)
 av=simp((Eplus+Eminus)/2);direct=sum((F(27,16))*w[0]*w[0]+w[1]*w[1] for w in W);assert simp(av-tosy(direct))==0
 assert direct*direct>=12*D*D*F(27,16) and direct>9;Acks+=1
 # Three angular dot functions of actual triangle basis incident vectors.
 z=sy.Symbol('z',real=True);vertex=[rp(0,0),e,f]
 pairs=[(rsub(vertex[(i+1)%3],vertex[i]),rsub(vertex[(i+2)%3],vertex[i])) for i in range(3)]
 dots=[simp(sy_dot(Sv(a,z),Sv(b,z))) for a,b in pairs]
 assert all(yespos(p.subs(z,0)) for p in dots)
 witness=None
 for sign in (1,-1):
  roots=[]
  for j,p in enumerate(dots):
   for x in sy.solve(p,z):
    if x.is_real and yespos(sign*x) and ge(T-sign*x):roots.append((x,j))
  if roots:
   t,j=min(roots,key=lambda x:float(sign*x[0])) # order then verify all other inequalities exactly below.
   assert all(ge(q.subs(z,t)) for q in dots)
   u,v=pairs[j];assert simp(sy_dot(Sv(u,t),Sv(v,t)))==0
   witness=(t,u,v,True);rootwitness+=1;break
  t=sign*T
  p=[simp(q.subs(z,t)) for q in dots];assert all(yespos(x) for x in p)
  E,F0,C=map(simp,(sq(Sv(e,t)),sq(Sv(f,t)),sy_dot(Sv(e,t),Sv(f,t))))
  r=simp(E*F0*(E+F0-2*C)/(4*tosy(D)*tosy(D)))
  if yespos(r-1):witness=(t,e,f,False);endwitness+=1;break
 assert witness is not None
 t,u,v,right=witness;assert ge(T-abs(t))
 a,b=Sv(u,t),Sv(v,t);E,F0,C=map(simp,(sq(a),sq(b),sy_dot(a,b)));DD=simp(E*F0-C*C)
 assert simp(DD-tosy(D*D))==0 and ge(C) and ge(E-C) and ge(F0-C)
 R=simp(E*F0*(E+F0-2*C)/(4*DD));assert yespos(R-1)
 if right:assert simp(C)==0 and ge(R-tosy(D)/2)
 # Solve exact center and compare true lattice power differences using Gram identity.
 alpha=simp(F0*(E-C)/(2*DD));beta=simp(E*(F0-C)/(2*DD));o=sy_add(sy_mul(a,alpha),sy_mul(b,beta))
 assert simp(2*sy_dot(a,o)-E)==0 and simp(2*sy_dot(b,o)-F0)==0
 for i,j in product(range(-2,3),repeat=2):
  q=sy_add(sy_mul(a,i),sy_mul(b,j));D0=simp(sq(sy_sub(q,o))-R)
  fac=simp((E-C)*i*(i-1)+(F0-C)*j*(j-1)+C*(i+j)*(i+j-1));assert simp(D0-fac)==0 and ge(fac);physical+=1
 banks+=1
print('actual D>2 lattice banks',banks,'true right-root failures within exact window',rootwitness,'actual endpoint empty circles',endwitness,'average identity and area bound',Acks,'physical point evaluations',physical,'PASS',flush=True)
