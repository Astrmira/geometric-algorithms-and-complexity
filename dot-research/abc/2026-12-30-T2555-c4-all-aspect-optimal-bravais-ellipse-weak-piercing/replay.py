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
# Unit triangular lattice exact all-aspect rotations and actual Gram reduction (including very high aspect).
RAD=F(3);rt=Q(F(0),F(1));ex=pt(1,0);ev=pt(F(1,2),rt/2)
angles=[F(i,100) for i in range(27)]+[F(2,7),F(1,3),F(1,2),F(3,5),F(1),F(5,3)]
tri_cases=[(F(1),F(0)),(F(3,4),F(0)),(F(1,2),F(0)),(F(1,3),F(0)),(F(1,5),None),(F(1,10),None),(F(1,100),None),(F(1,10**4),None),(F(1,10**8),None),(F(1,10**12),None)]
for z in (F(1,10),F(1,5),F(6,25),F(2679,10000),F(26794919,100000000)):
 v=unit(z);t=2*v[0]*v[0]-1;q=(2*t-1)/(2*t+1)
 assert 0<q<=F(1,3);tri_cases.append((q,z))
tri_dirs=0;tri_steps=0;tri_empty=0;tri_wins=0;tri_maxsteps=0;tri_physical=0;tri_strongreduce=0
for q,winner in tri_cases:
 RM=(1+3*q)*(1+3*q)/(48*q) if 3*q>=1 else 3*(1+q)/16
 # Conservative actual rational spacing sqrt(1/RM).
 s=F(isqrt((1/RM*10**12).a.numerator//(1/RM*10**12).a.denominator)-1,10**6) if isinstance(RM,Q) else F(isqrt((1/RM*10**12).numerator//(1/RM*10**12).denominator)-1,10**6)
 if isinstance(q,Q):assert q.b==0
 assert s*s*RM<1
 for z in set(angles+([winner] if winner is not None else [])):
  n=unit(z);n1=perp(n)
  def bil(x,y):return dot(x,n)*dot(y,n)+q*dot(x,n1)*dot(y,n1)
  e,f,E,F0,C,steps=reduce_basis(ex,ev,bil);tri_steps+=steps;tri_maxsteps=max(tri_maxsteps,steps);tri_strongreduce+=int(steps>1)
  assert abs(cross(e,f))==rt/2
  k,l,m=dot(e,e),dot(f,f),dot(minus(e,f),minus(e,f));assert min(k,l,m)>=1
  x,y,z0=F0-C,E-C,C;assert k*x+l*y+m*z0==3*(1+q)/4
  o,r,count=actual_radius(e,f,E,F0,C,bil);tri_empty+=count
  assert r<=RM;tri_dirs+=1
  if z==winner:assert r==RM;tri_wins+=1
  # Independent genuine original-lattice points (not just reduced-basis local points).
  for i,j in product(range(-4,5),repeat=2):
   p=plus(mul(ex,i),mul(ev,j));z1=minus(p,o);assert bil(z1,z1)>=r;tri_empty+=1
  for _ in range(5):
   X,Y,Z=(F(rng.randrange(1,16)) for k in range(3));c=mul(plus(mul(e,Y),mul(f,Z)),1/(X+Y+Z))
   assert min(bil(mul(minus(p,c),s),mul(minus(p,c),s)) for p in [pt(0,0),e,f])<1;tri_physical+=1
 print('triangle exact q',q,'aspect approx',sqrt(1/float(q)),'Rmax²',RM,'worst equality orientation',winner,flush=True)
print('TRIANGULAR all-aspect directions',tri_dirs,'Gauss steps',tri_steps,'max steps',tri_maxsteps,'multi-step banks',tri_strongreduce,'true lattice point empty checks',tri_empty,'exact worst origins',tri_wins,'literal ellipse hits',tri_physical,'PASS',flush=True)
# Arbitrary rational Euclidean lattices, lower witnesses by two independent orthogonal branches or longest edge.
# Per-bank radical extension is controlled exactly. Vectors here are rational triples, not the Q√3 triangular vectors above.
def rnorm(p):return p[0]*p[0]+p[1]*p[1]
def rdot(p,q):return p[0]*q[0]+p[1]*q[1]
def rcross(p,q):return p[0]*q[1]-p[1]*q[0]
def rp(x,y):return F(x),F(y)
def radd(a,b):return (a[0]+b[0],a[1]+b[1])
def rsub(a,b):return (a[0]-b[0],a[1]-b[1])
def rmul(a,t):return (a[0]*t,a[1]*t)
def rlattice_basis(e,f):
 while True:
  E,F0=rnorm(e),rnorm(f)
  if E>F0:e,f=f,e;E,F0=F0,E
  C=rdot(e,f)
  if 2*abs(C)<=E:return e,(rmul(f,-1) if C<0 else f)
  n=floorQ(C/E+F(1,2));g=rsub(f,rmul(e,n));assert rnorm(g)<F0;f=g
def qb_from_diag(e,f,E,F0):
 d=rcross(e,f)
 # rows of inverse basis: alpha(p)=(f_y p_x−f_x p_y)/d, beta(p)=(-e_y p_x+e_x p_y)/d
 Qxx=(E*f[1]*f[1]+F0*e[1]*e[1])/(d*d)
 Qyy=(E*f[0]*f[0]+F0*e[0]*e[0])/(d*d)
 Qxy=(-E*f[0]*f[1]-F0*e[0]*e[1])/(d*d)
 return Qxx,Qxy,Qyy
def qbil(M,p,w):a,b,c=M;return a*p[0]*w[0]+b*(p[0]*w[1]+p[1]*w[0])+c*p[1]*w[1]
orig=[(rp(1,0),rp(0,1)),(rp(1,0),rp(F(1,2),F(87,100))),(rp(1,0),rp(F(1,2),1)),(rp(1,0),rp(F(1,2),30)),(rp(1,F(1,20)),rp(F(3,4),1))]
for i in range(20):
 e=rp(rng.randrange(-20,21),rng.randrange(-20,21));f=rp(rng.randrange(-20,21),rng.randrange(-20,21))
 if rcross(e,f):orig.append((e,f))
for i in range(12):
 x=F(rng.randrange(39,51),100);y=F(rng.randrange(88,106),100);orig.append((rp(1,0),rp(x,y)))
orthbanks=0;nonbanks=0;arbitrary=0;branches=0;badroots=0;empties=0;tracechecks=0;eucreductions=0
for e0,f0 in orig:
 e,f=rlattice_basis(e0,f0);eucreductions+=int((e,f)!=(e0,f0));d=abs(rcross(e,f));assert d==abs(rcross(e0,f0)) and 0<=rdot(e,f)<=rnorm(e)/2 and rnorm(e)<=rnorm(f)
 V=[rp(0,0),e,f];pairs=[(rsub(V[(i+1)%3],V[i]),rsub(V[(i+2)%3],V[i])) for i in range(3)]
 for q in (F(1),F(99,100),F(3,4),F(1,2),F(1,3),F(1,4),F(1,100),F(1,10**8)):
  A=(1+q)/2;B=(1-q)/2;T=1+q
  choices=[(u,v) for u,v in pairs if rdot(u,v)**2*A*A<=rnorm(u)*rnorm(v)*B*B]
  # target squared value of (worst radius^2 / lattice covolume), exactly rational.
  target2=(1+3*q)**4/(24*24*3*q*q) if q>=F(1,3) else 3*T*T/64
  if choices:
   orthbanks+=1
   u,v=choices[0];k,l=rnorm(u),rnorm(v)
   # Correct high-angle pair: for q<=1/3 use actual Euclidean Gauss angle to ensure >=60.
   if q<=F(1,3):u,v=e,f;k,l=rnorm(u),rnorm(v)
   assert rdot(u,v)**2*4<=k*l and abs(rcross(u,v))==d
   D=d**4*T*T-4*k*l*d*d*q;assert D>=0
   sqD=qsqrt(D);rr=[]
   for sign in (-1,1):
    E=(d*d*T+sign*sqD)/(2*l);F0=(d*d*T-sign*sqD)/(2*k);assert E>0 and F0>0 and E*F0==d*d*q
    M=qb_from_diag(u,v,E,F0);aa,bb,cc=M
    assert aa+cc==T and aa*cc-bb*bb==q and aa>0
    def bil(p,w):return qbil(M,p,w)
    assert bil(u,u)==E and bil(v,v)==F0 and bil(u,v)==0
    # actual circumcenter of actual right basis is midpoint of opposite parallelogram corners.
    o=rmul(radd(u,v),F(1,2));r=bil(o,o);assert r==(E+F0)/4
    for i,j in product(range(-4,5),repeat=2):
     p=radd(rmul(e0,i),rmul(f0,j));w=rsub(p,o);assert bil(w,w)>=r;empties+=1
    rr.append(r);branches+=1;tracechecks+=1
   r=max(rr);assert r*r/(d*d)>=target2 and r*r/(d*d)>=3*T*T/64
   assert r>0
  else:
   nonbanks+=1;RAD=F(3)
   assert q>F(1,3);a,b=max(combinations(V,2),key=lambda z:rnorm(rsub(z[1],z[0])));g=rsub(b,a);L2=rnorm(g);p=next(p for p in V if p!=a and p!=b)
   # actual rational normalized apex and actual rational high-axis metric (Q g=g).
   x=rdot(rsub(p,a),g)/L2;y=abs(rcross(g,rsub(p,a)))/L2;assert 0<=x<=1 and 0<y and 4*y*y<=3
   M=(q+(1-q)*g[0]*g[0]/L2,(1-q)*g[0]*g[1]/L2,q+(1-q)*g[1]*g[1]/L2)
   assert M[0]+M[2]==T and M[0]*M[2]-M[1]*M[1]==q
   def bil(p,w):return qbil(M,p,w)
   EE,FF,CC=bil(e,e),bil(f,f),bil(e,f);assert 0<CC<min(EE,FF)
   # cross-check independent side-area formula and actual circumcenter.
   o,r,count=actual_radius(e,f,EE,FF,CC,bil);empties+=count
   t=x*(1-x);assert r/d==(q*y+(1-2*t)/y+t*t/(q*y*y*y))/4 and (r/d)**2>=target2
   assert rnorm(g)>0
   if q*y*y<F(1,4):badroots+=1
   tracechecks+=1
  arbitrary+=1
print('BRAVAIS arbitrary metric/stock banks',arbitrary,'orthogonalizable',orthbanks,'longest-edge nonorthogonalizable',nonbanks,'two real branch controls',branches,'small-y minimum case',badroots,'exact trace/determinant controls',tracechecks,'actual empty point comparisons',empties,'Euclidean basis changes',eucreductions,'PASS',flush=True)
