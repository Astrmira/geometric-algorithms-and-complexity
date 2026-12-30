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
# Pure rational upper bound on thin-limit leading coefficient.
def floorr(x):return x.numerator//x.denominator
def ceilr(x):return -floorr(-x)
def sqrt_upper(x,M=10**12):
 n=isqrt(floorr(x*M*M))+1;z=F(n,M);assert z*z>x;return z
def sqrt_lower(x,M=10**12):
 n=isqrt(floorr(x*M*M));z=F(n,M);assert 0<z and z*z<=x;return z
m=16;D=F(9,20)
def f_j(D,lam2,j):
 z=1+(1+F(j,m))**2/12
 return min(1-D,z*(1-D*z)/(1+lam2*(z-1)))
cup=sum(sqrt_upper(1/f_j(D,F(0),j)) for j in range(1,m+1))/(2*sqrt_lower(D)*m)
assert cup<F(126,125) and F(126,125)**2<F(49,48)
print('m=16, D=9/20, rational upper C',cup,float(cup),'strictly below 126/125 and 7/(4sqrt3)',flush=True)
rt=Q(F(0),F(1));physical=0;geometry=0;bettercount=0;uniformbetter=0;vertexcontrols=0
for aa,bb in [(1,1),(2,1),(5,1),(30,1),(100,1),(1000,F(1,100)),(1000,F(1,1000))]:
 a,b=F(aa),F(bb);R=a*F(38729833,50000000);d2=3*R*R/4;D=d2/(a*a);lam2=b*b/(a*a);assert 0<D<F(3,4)
 ws=[sqrt_lower(b*b*f_j(D,lam2,j)) for j in range(1,m+1)]
 ks=[floorr(R/(4*m*w))+1 for w in ws]
 assert all(R/(2*m*k)<2*w for k,w in zip(ks,ws))
 V=[pt(R,0),pt(R/2,rt*R/2),pt(-R/2,rt*R/2),pt(-R,0),pt(-R/2,-rt*R/2),pt(R/2,-rt*R/2)];E=list(zip(V,V[1:]+V[:1]))
 assert all(dot(minus(y,x),minus(y,x))==R*R for x,y in E)
 assert all(dot(p,p)==R*R for p in V)
 hexarea=rt*F(3,2)*R*R;density=cv(6*sum(ks)-1)/hexarea;bound=cv(sum(1/w for w in ws))/(rt*R*m)+cv(6*m-1)/hexarea
 assert density<=bound
 h02=(a*a+b*b)/2;old2=(a*a+h02)**2/(4*a**4*b*b*h02);better=density*density<old2;bettercount+=int(better)
 # Compare to certified rigorous uniform-honeycomb asymptotic-upper density formula
 # (its sqrt(3+lam2) term is bounded down and positive; no exact sqrt extension needed).
 uniformboundlo=7*sqrt_lower(3+lam2)/12+7/(3*rt*(a/b))
 uniformbetter+=int(density*a*b<uniformboundlo)
 print('actual a,b',a,b,'D',D,'k sum',sum(ks),'density*ab',float(density*a*b),'below old two-grid',better,'below uniform upper',density*a*b<uniformboundlo,flush=True)
 for t in range(160):
    i,j,l=(rng.randrange(6) for x in range(3));A,B,C=(F(rng.randrange(1,20)) for x in range(3))
    if t<6:c=V[t]
    elif t<12:c=mul(plus(V[t-6],V[(t-5)%6]),F(1,2))
    else:c=mul(plus(plus(mul(V[i],A),mul(V[j],B)),mul(V[l],C)),F(7,8)/(A+B+C))
    u=unit(F(rng.randrange(-100,101),rng.randrange(1,45)));v=pt(-u[1],u[0]);assert dot(u,u)==1
    exits=[]
    for i,(x,y) in enumerate(E):
        e=minus(y,x);D0=cross(u,e);assert cross(e,minus(c,x))>=0
        if D0==0:
            if cross(e,minus(c,x))==0:
                s0=dot(minus(c,x),e)/(R*R);assert 0<=s0<=1;exits.append((cv(0),i,cv(0),s0))
            continue
        t0=cross(minus(x,c),e)/D0;s0=cross(minus(x,c),u)/D0
        if 0<=s0<=1:exits.append((abs(t0),i,t0,s0))
    assert len(exits)>=2 or t<12
    L,i,t0,s0=min(exits,key=lambda x:x[0]);assert L<a
    x,y=E[i];e=minus(y,x);q=plus(c,mul(u,t0));assert q==plus(x,mul(e,s0))
    tq=abs(2*s0-1);zstar=1+(1+tq)*(1+tq)/12
    observed=max(dot(minus(p,q),minus(p,q)) for p in V)
    assert observed==4*d2+(R/2)**2*(1+tq)*(1+tq) and observed==4*d2*zstar
    assert 4*L*L<=observed
    p2=cross(u,e)*cross(u,e)/(R*R)
    if p2>0:assert L*L*p2<=d2
    else:assert L==0
    j=max(1,min(m,-(-tq*m).floor()));zj=1+(1+F(j,m))**2/12
    assert zstar<=zj
    fj=f_j(D,lam2,j)
    if s0<=F(1,2):lo=(1-F(j,m))/2;hi=(1-F(j-1,m))/2
    else:lo=(1+F(j-1,m))/2;hi=(1+F(j,m))/2
    assert lo<=s0<=hi
    def power(p):z=minus(p,c);U=dot(z,u);V0=dot(z,v);return U*U/(a*a)+V0*V0/(b*b)
    assert power(q)<1
    p0=minus(x,c);A0=dot(e,u);B0=dot(e,v);C0=dot(p0,u);D1=dot(p0,v);qa=A0*A0/(a*a)+B0*B0/(b*b);qb=A0*C0/(a*a)+B0*D1/(b*b);tstar=-qb/qa;Pstar=plus(x,mul(e,tstar));half2=R*R*(1-power(Pstar))/qa
    if p2>0:
      zz=1/p2;quant=zz*(1-D*min(zz,zstar))/(1+lam2*(zz-1))
      assert half2>=b*b*quant>=b*b*fj
    else:assert half2==a*a>=b*b*fj
    assert half2>=ws[j-1]*ws[j-1]>0
    k=ks[j-1];tclip=max(cv(lo),min(cv(hi),tstar));j0=((tclip-lo)*k/(hi-lo)).floor()
    S=[plus(x,mul(e,lo+(hi-lo)*F(p,k))) for p in set((max(0,min(k,j0)),max(0,min(k,j0+1))))]
    assert any(power(p)<1 for p in S);physical+=1;geometry+=3;vertexcontrols+=6
 print('160 actual exit, zone, chord and sample tests PASS',flush=True)
assert bettercount>=2 and uniformbetter>=2
print('TOTAL actual physical hits',physical,'exact exit/chord/zone sets',geometry,'farthest vertex coordinate controls',vertexcontrols,'aspect cases improving grid',bettercount,'below uniform density upper',uniformbetter,'PASS')
