from fractions import Fraction as F
from dataclasses import dataclass
from math import isqrt,floor,sqrt
from random import Random
from itertools import product
rng=Random(4207)
@dataclass(frozen=True)
class Q:
 a:F=F(0);b:F=F(0)
 def __add__(s,t):t=cv(t);return Q(s.a+t.a,s.b+t.b)
 __radd__=__add__
 def __neg__(s):return Q(-s.a,-s.b)
 def __sub__(s,t):return s+-cv(t)
 def __rsub__(s,t):return cv(t)+-s
 def __mul__(s,t):t=cv(t);return Q(s.a*t.a+3*s.b*t.b,s.a*t.b+s.b*t.a)
 __rmul__=__mul__
 def __truediv__(s,t):
  t=cv(t);d=t.a*t.a-3*t.b*t.b;assert d;return s*Q(t.a/d,-t.b/d)
 def __rtruediv__(s,t):return cv(t)/s
 def sign(s):
  a,b=s.a,s.b
  if a==0:return (b>0)-(b<0)
  if b==0:return (a>0)-(a<0)
  if a*b>0:return 1 if a>0 else -1
  z=a*a-3*b*b;assert z!=0
  return 1 if (z>0 and a>0) or (z<0 and b>0) else -1
 def __lt__(s,t):return (s-cv(t)).sign()<0
 def __le__(s,t):return (s-cv(t)).sign()<=0
 def __gt__(s,t):return (s-cv(t)).sign()>0
 def __ge__(s,t):return (s-cv(t)).sign()>=0
 def __eq__(s,t):
  try:t=cv(t);return s.a==t.a and s.b==t.b
  except:return False
 def __abs__(s):return s if s.sign()>=0 else -s
 def __float__(s):return float(s.a)+sqrt(3)*float(s.b)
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
rt=Q(F(0),F(1));e=pt(F(3,2),rt/2);f=pt(0,rt)
Vreg=[pt(1,0),pt(F(1,2),rt/2),pt(-F(1,2),rt/2),pt(-1,0),pt(-F(1,2),-rt/2),pt(F(1,2),-rt/2)]
def perp(a):return -a[1],a[0]
def norm(p):return dot(p,p)
def clean(P):
 out=[]
 for x in P:
  if not out or out[-1]!=x:out.append(x)
 if len(out)>1 and out[0]==out[-1]:out.pop()
 change=True
 while change and len(out)>2:
  change=False
  for i in range(len(out)):
   if cross(minus(out[i],out[i-1]),minus(out[(i+1)%len(out)],out[i]))==0:
    out.pop(i);change=True;break
 return out
def clip(P,w):
 def val(x):return 2*dot(x,w)-norm(w)
 R=[]
 if not P:return R
 for x,y in zip(P,P[1:]+P[:1]):
  vx,vy=val(x),val(y)
  if vx<=0:R.append(x)
  if (vx<0 and vy>0) or (vx>0 and vy<0):
   t=vx/(vx-vy);assert 0<t<1;R.append(plus(x,mul(minus(y,x),t)))
 return clean(R)
def area(P):return sum(cross(x,y) for x,y in zip(P,P[1:]+P[:1]))/2
def loc(i,j,delta):
 return plus(mul(plus(mul(e,i),mul(f,j)),1-delta),pt((-1)**(i%2)*delta/4,(-1)**(j%2)*rt*delta/16))
# Real convex six-vertex polygons, exact polar perturbations.
def rot(p,n):return p[0]*n[0]-p[1]*n[1],p[0]*n[1]+p[1]*n[0]
hexcases=0;vertices=0;nearcontrols=0
for den in (100,10000,10**6,10**8):
 for bank in range(45):
  z0=unit(F(rng.randrange(-15,16),47));H=[rot(v,z0) for v in Vreg]
  U=[unit(F(rng.randrange(-4,5),den)) for _ in range(6)]
  radii1=[1-F(rng.randrange(0,5),den*den) for _ in range(6)]
  P=[mul(rot(v,u),r) for v,u,r in zip(H,U,radii1)]
  assert all(norm(p)<=1 for p in P)
  assert all(cross(minus(y,x),minus(z,y))>0 for x,y,z in zip(P,P[1:]+P[:1],P[2:]+P[:2]))
  assert all(cross(x,y)>0 for x,y in zip(P,P[1:]+P[:1]))
  eps=3*rt/2-area(P);assert eps>=0
  if eps<=F(1,1000):
   I=[rot(v,U[0]) for v in H]
   for x,y in zip(P,I):
    assert norm(minus(x,y))<=400*eps;nearcontrols+=1
  hexcases+=1;vertices+=6
print('actual convex hex polygons',hexcases,'vertices',vertices,'anchored regular distance inequalities',nearcontrols,'PASS',flush=True)
# True physical Voronoi neighboring-cell vectors and explicit graph chains.
def cell_data(i,j,delta):
 p=loc(i,j,delta);W=[((k,l),minus(loc(i+k,j+l,delta),p)) for k,l in product(range(-3,4),repeat=2) if k or l]
 P=[pt(-2,-2),pt(2,-2),pt(2,2),pt(-2,2)]
 for _,w in W:P=clip(P,w)
 P=clean(P);assert len(P)==6 and all(norm(x)<1 for x in P)
 return p,W,P
# Six owner displacements of the unperturbed unit-circumradius triangular lattice.
directions=[((1,0),e),((0,1),f),((-1,1),minus(f,e)),((-1,0),mul(e,-1)),((0,-1),mul(f,-1)),((1,-1),minus(e,f))]
neighbors=0;normalchecks=0;supportchecks=0;stepchecks=0;chains=0;chainsteps=0
for delta in (F(1,1000),F(1,10000),F(1,10**6),F(1,10**9)):
 h=10*delta;assert h<=F(1,20)
 active={}
 for i,j in product(range(2),repeat=2):
  p,W,P=cell_data(i,j,delta);act=set()
  for x,y in zip(P,P[1:]+P[:1]):
   candidates=[(d,w) for d,w in W if 2*dot(x,w)==norm(w) and 2*dot(y,w)==norm(w)]
   assert len(candidates)==1;d,w=candidates[0];act.add(d);ds=next(q for q in directions if q[0]==d);w0=ds[1];n0=mul(w0,1/rt)
   # True normal is w / ||w||. Compare its squared closeness without extracting radicals.
   assert norm(n0)==1 and dot(w,n0)>0
   assert dot(w,n0)*dot(w,n0) >= (1-8*h*h)**2*norm(w);normalchecks+=1
   assert (rt-10*h)*(rt-10*h)<=norm(w)<=(rt+10*h)*(rt+10*h);supportchecks+=1
   assert norm(minus(w,w0)) <=(17*h)*(17*h);stepchecks+=1
   assert 2*dot(x,w)==norm(w) and 2*dot(y,w)==norm(w);neighbors+=1
  assert act==set(d for d,_ in directions);active[i,j]=act
 for bank in range(25):
  i=j=0;p0=loc(i,j,delta);target=pt(0,0)
  L0=rng.randrange(1,31)
  for l in range(1,L0+1):
   d,w0=rng.choice(directions);assert d in active[i%2,j%2]
   i+=d[0];j+=d[1];target=plus(target,w0);p=minus(loc(i,j,delta),p0)
   assert norm(minus(p,target)) <= (25*h*l*l)**2;chainsteps+=1
  chains+=1
print('actual shared Voronoi edges',neighbors,'exact unit-normal comparisons',normalchecks,'support distances',supportchecks,'neighbor displacements',stepchecks,'good chains',chains,'actual chain steps',chainsteps,'PASS',flush=True)
def floorr(x):return x.numerator//x.denominator
def ceilr(x):return -floorr(-x)
def sqrtlo(x,M=10**20):
 x=F(x);n=isqrt(floorr(x*M*M));s=F(n,M);assert s*s<=x;return s
# Actual conservative rational versions of the theorem's gap. The huge denominator is not
# converted to binary float; report a power-of-two log2 interval using exact integers.
gaps=0
for k in (F(1001,1000),F(101,100),F(6,5),F(3,2),F(2),F(5),F(20)):
 alpha=(k*k+3)**2/(16*k) if k*k<=3 else 9*(k+1/k)/16
 mu=sqrtlo(alpha)-1;assert mu>0
 R=k+4;L=ceilr(4*(R+3)**2)+2
 eta=mu/(2*k);h=min(F(1,20),eta/(25*L*L));eps=(h/20)**2
 assert 0<eps<=F(1,160000) and 25*h*L*L<=eta and (1+k*eta)**2<alpha
 gap=eps/(135*6**L);assert gap>0
 # log2 gap exact bracketing from integer bit lengths.
 exponent=gap.numerator.bit_length()-gap.denominator.bit_length()
 def power2(n):return F(2**n) if n>=0 else F(1,2**(-n))
 assert power2(exponent-1)<gap<power2(exponent+1)
 print('aspect',k,'explicit L',L,'eps',eps,'positive conservative delta between 2^',exponent-1,'and 2^',exponent+1,flush=True);gaps+=1
print('explicit rational gap parameters',gaps,'PASS')
