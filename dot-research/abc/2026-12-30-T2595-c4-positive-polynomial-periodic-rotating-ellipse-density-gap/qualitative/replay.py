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
# Actual four-coset disk covers converging to optimal density, with exact geometry of clipped cells.
cells=0;coords=0;pairchecks=0;radii=0;nears=0;area_checks=0
for delta in (F(1,100),F(1,1000),F(1,10000),F(1,10**6)):
 assert delta<=F(1,100)
 # Normalized shift square norm 19δ²/256 < δ²/4. Original lattice covering radius=1.
 assert norm(pt(delta/4,rt*delta/16))==F(19,256)*delta*delta
 assert (1-delta)*4*F(6,5)-delta>2 # omitted |i| or |j|>=4: |base|>=4sqrt(3/2)>4*6/5.
 As=[]
 for i,j in product(range(2),repeat=2):
  p=loc(i,j,delta);W=[minus(loc(i+k,j+l,delta),p) for k,l in product(range(-3,4),repeat=2) if k or l]
  assert all(norm(w)>1 for w in W)
  P=[pt(-2,-2),pt(2,-2),pt(2,2),pt(-2,2)]
  for w in W:P=clip(P,w)
  P=clean(P);assert len(P)==6
  assert all(norm(x)<1 for x in P)
  for x in P:
   assert all(2*dot(x,w)<=norm(w) for w in W);pairchecks+=len(W)
   z=min(norm(minus(x,y)) for y in Vreg);assert z<100*delta*delta;nears+=1
  assert all(cross(minus(y,x),minus(z,y))>0 for x,y,z in zip(P,P[1:]+P[:1],P[2:]+P[:2]))
  Ap=area(P);assert 0<Ap<=3*rt/2;As.append(Ap);cells+=1;coords+=len(P);radii+=len(P)
 assert sum(As)==4*(1-delta)**2*3*rt/2;area_checks+=1
 print('delta',delta,'mean good-cell area',sum(As)/4,'period area',sum(As),'exact average tangent slack',3*rt/2-sum(As)/4,flush=True)
print('VORONOI true four-coset cells',cells,'actual vertices',coords,'halfplane checks',pairchecks,'strict disk radii',radii,'near-regular vertex checks',nears,'period area checks',area_checks,'PASS',flush=True)
# Separate rational Euclidean physical bank: b²=1/3 and axis-aligned transformed triangular optimal base.
def rp(x,y):return F(x),F(y)
def pa(a,b):return a[0]+b[0],a[1]+b[1]
def ps(a,b):return a[0]-b[0],a[1]-b[1]
def pm(a,t):return a[0]*t,a[1]*t
def dp(a,b):return a[0]*b[0]+a[1]*b[1]
def ru(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def qnorm(M,x,y):a,b,c=M;return a*x[0]*y[0]+b*(x[0]*y[1]+x[1]*y[0])+c*x[1]*y[1]
def reduce(e,f,M):
 while True:
  E,F0,C=qnorm(M,e,e),qnorm(M,f,f),qnorm(M,e,f)
  if E>F0:e,f=f,e;continue
  if 2*abs(C)<=E:
   if C<0:f=pm(f,-1);C=-C
   return e,f,E,F0,C
  n=(C/E+F(1,2)).numerator//(C/E+F(1,2)).denominator
  g=ps(f,pm(e,n));assert qnorm(M,g,g)<F0;f=g
def rad(e,f,M):
 e,f,E,F0,C=reduce(e,f,M);assert 0<=C<=min(E,F0)
 D=E*F0-C*C;oc=pa(pm(e,F0*(E-C)/(2*D)),pm(f,E*(F0-C)/(2*D)));r=qnorm(M,oc,oc)
 assert qnorm(M,e,oc)*2==E and qnorm(M,f,oc)*2==F0 and r==E*F0*(E+F0-2*C)/(4*D)
 return r,oc,e,f
def ceilr(x):return -((-x).numerator//(-x).denominator)
def pphys(i,j,a,delta):
 return rp((1-delta)*3*a*i/2+(-1)**(i%2)*a*delta/4,(1-delta)*(F(i,2)+j)+(-1)**(j%2)*delta/16)
ba=0;rotcases=0;emptychecks=0;pertchecks=0;exacttraces=0
for a in (F(3,5),F(2,3),F(4,5),F(1),F(2),F(5)):
 assert a*a>F(1,3)
 ee=rp(3*a/2,F(1,2));ff=rp(0,1);M0=(1/(a*a),F(0),F(3))
 r0,_,_,_=rad(ee,ff,M0);assert r0==1
 possible=[]
 for t in (F(i,40) for i in range(-40,41)):
  n=ru(t);la=1/(a*a);M=(la+(3-la)*n[0]*n[0],(3-la)*n[0]*n[1],la+(3-la)*n[1]*n[1])
  assert M[0]+M[2]==3+la and M[0]*M[2]-M[1]*M[1]==3*la;exacttraces+=1
  rr,c,e0,f0=rad(ee,ff,M);possible.append((rr,c,M,t));rotcases+=1
 rr,c,M,t=max(possible);assert rr>1;ba+=1
 # The actual closed empty ellipse uses rational c and rational metric.
 # Every possible point of the perturbed lattice inside it has |p-c|<=a, giving rigorous integer-coordinate bounds.
 for delta in (F(0),F(1,10000),F(1,10**6)):
  I=ceilr((abs(c[0])+a+a*delta/4)/(3*a*(1-delta)/2))
  J=ceilr((abs(c[1])+a+delta/16)/(1-delta)+F(I,2))
  minpower=min(qnorm(M,ps(pphys(i,j,a,delta),c),ps(pphys(i,j,a,delta),c)) for i,j in product(range(-I,I+1),range(-J,J+1)))
  count=(2*I+1)*(2*J+1)
  assert minpower>1
  if delta==0:emptychecks+=count;assert minpower==rr
  else:pertchecks+=count
  print('physical a,b²',a,F(1,3),'r² base-optimum',r0,'bad-direction parameter',t,'empty center',c,'delta',delta,'integer bound',I,J,'min power',minpower,flush=True)
print('PHYSICAL positive gap controls aspects',ba,'actual rotation cases',rotcases,'exact spectral trace/det',exacttraces,'actual lattice empty power tests',emptychecks,'genuine perturbed periodic tests',pertchecks,'PASS')
