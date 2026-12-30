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
rt=Q(F(0),F(1));physical=0;owners=0;bettercount=0
for aa,bb in [(2,1),(5,1),(30,1),(100,1),(1000,F(1,100))]:
 a,b=F(aa),F(bb);R=3*a/4;d2=3*R*R/4;D=d2/(a*a);z0=F(3,4);lam=b*b/(a*a);q2=b*b*min(1-D,(z0-D)/(z0*(lam+(1-lam)*z0)));w=sqrtfloor(q2);k=(R/(2*w)).numerator//(R/(2*w)).denominator+1;assert R/k<2*w
 V=[pt(R,0),pt(R/2,rt*R/2),pt(-R/2,rt*R/2),pt(-R,0),pt(-R/2,-rt*R/2),pt(R/2,-rt*R/2)];E=list(zip(V,V[1:]+V[:1]));assert all(dot(minus(y,x),minus(y,x))==R*R for x,y in E)
 for p in V:assert dot(p,p)==R*R
 t1=pt(3*R/2,rt*R/2);t2=pt(0,rt*R);NN=[]
 for i,j in product(range(-6,7),repeat=2):
  if not (i or j):continue
  w0=plus(mul(t1,i),mul(t2,j));z=i*i+i*j+j*j;assert dot(w0,w0)==3*R*R*z and z%3 in (0,1)
  if z==1:NN.append(w0)
  else:assert z>=3 and all(dot(w0,p)*2<dot(w0,w0) for p in V)
 assert len(NN)==6
 for p in V:
    val=[2*dot(n,p)-dot(n,n) for n in NN];assert max(val)==0 and sum(x==0 for x in val)==2;owners+=len(NN)
 for x,y in E:
    p=mul(plus(x,y),F(1,2));val=[2*dot(n,p)-dot(n,n) for n in NN];assert max(val)==0 and sum(x==0 for x in val)==1;owners+=len(NN)
 # Actual sample count density versus old rectangular construction, exact squares.
 hexarea=rt*F(3,2)*R*R;density=cv(3*k-1)/hexarea;bound=1/(rt*R*w)+1/(rt*d2);assert density<=bound
 h02=(a*a+b*b)/2;old2=(a*a+h02)**2/(4*a**4*b*b*h02);better=density*density<old2;bettercount+=int(better)
 print('actual hex radius',R,'edge subdivisions',k,'density*ab',float(density*a*b),'strictly improves two-grid density',better,flush=True)
 # All tests use actual algebraic center points inside a true hexagonal cell and rational rotations.
 for t in range(160):
    if t<6:c=V[t];u=unit(F(1,3));p=c;assert dot(minus(p,c),minus(p,c))==0;physical+=1;continue
    i,j,l=(rng.randrange(6) for x in range(3));A,B,C=(F(rng.randrange(1,20)) for x in range(3));c=mul(plus(plus(mul(V[i],A),mul(V[j],B)),mul(V[l],C)),F(7,8)/(A+B+C));u=unit(F(rng.randrange(-100,101),rng.randrange(1,45)));v=pt(-u[1],u[0]);assert dot(u,u)==1
    # Nearest actual line exit from the true six-sided cell.
    exits=[];m2=Q()
    for i,(x,y) in enumerate(E):
        e=minus(y,x);D0=cross(u,e);proj=cross(u,e);m2=max(m2,proj*proj/(R*R));assert cross(e,minus(c,x))>0
        if D0==0:continue
        t0=cross(minus(x,c),e)/D0;s0=cross(minus(x,c),u)/D0
        if 0<=s0<=1:exits.append((abs(t0),i,t0,s0))
    assert F(3,4)<=m2<=1 and len(exits)>=2
    L,i,t0,s0=min(exits,key=lambda x:x[0]);assert L*L*m2<=d2 and L<a
    x,y=E[i];e=minus(y,x);q=plus(c,mul(u,t0));assert q==plus(x,mul(e,s0))
    def power(p):z=minus(p,c);U=dot(z,u);V0=dot(z,v);return U*U/(a*a)+V0*V0/(b*b)
    assert power(q)<1
    # Independent actual line chord from the quadratic in edge parameter.
    p0=minus(x,c);A=dot(e,u);B=dot(e,v);C0=dot(p0,u);D1=dot(p0,v);qa=A*A/(a*a)+B*B/(b*b);qb=A*C0/(a*a)+B*D1/(b*b);tstar=-qb/qa;Pstar=plus(x,mul(e,tstar));half2=R*R*(1-power(Pstar))/qa;assert half2>=q2>w*w
    tclip=max(cv(0),min(cv(1),tstar));j=(tclip*k).floor();S=[plus(x,mul(e,F(p,k))) for p in set((max(0,min(k,j)),max(0,min(k,j+1))))];assert any(power(p)<1 for p in S);physical+=1
 print('160 actual hex center/rotation tests, exact line exit/chord/sample power PASS',flush=True)
print('TOTAL true hex nearest-site support owner signs',owners,'actual physical ellipse hits',physical,'aspect cases beating old two-grid density',bettercount,'PASS')
