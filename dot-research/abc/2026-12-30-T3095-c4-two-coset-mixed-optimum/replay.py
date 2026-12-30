from fractions import Fraction as Q
from math import gcd,isqrt
from itertools import product
import sympy as S

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def n2(p):return dot(p,p)
def vect(e,f,m,l):return add(mul(m,e),mul(l,f))
def nearest(x):return (x+Q(1,2)).__floor__()
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def Dstar(H):return 96*H**3/(9*H*H-1)
def Astar(H):return (9*H*H-1)/(192*H**3)
def sqrtlo(x):M=10**10;return Q(isqrt((x*M*M).__floor__()),M)
def sqrthi(x):v=sqrtlo(x);return v if v*v==x else v+Q(1,10**10)
H=S.symbols('H');z=S.symbols('z')
assert S.expand(72*H**3-(9*H**2-1)*(H+2)**2+(H-1)*(3*H-2)*(3*H**2-7*H-2))==0
assert S.expand(H**2*(9*H**2+1)**2-36*H**6-(9*H**2-1)**2-(H-1)*(H+1)*(3*H**2-1)*(15*H**2-1))==0
T=S.Rational(3,2)*(H**2+3)/(H**2+1);h0=(9*H**2-1)/(6*H**3)
pp=5*H**6-13*H**5+33*H**4-37*H**3+40*H**2-6*H-6
assert S.cancel((T*T-1-2*T*h0)*(4*H**3*(H**2+1)**2)-(H-1)*pp)==0
assert S.expand(pp.subs(H,1+z))==5*z**6+17*z**5+43*z**4+65*z**3+72*z**2+60*z+16
assert Q(383,120)**2<Q(51,5) and Q(319,100)**2/Q(173,200)<12-Q(1,6)
assert Q(5,17)+Q(125,132)<Q(5,4) and Q(19,512)+Q(455,1000)<Q(1,2)
assert Q(1595,173)<Q(37,4) and Q(500,27)**2>Q(1024,3)
# Real rational nonobtuse weighted shortest-size triangles.
tri=0
for H0 in [Q(1),Q(11,10),Q(5,4),Q(3,2),Q(2),Q(3),Q(5)]:
 for den in [16,24,36,48]:
  for i in range(1,den//2+1):
    p=Q(i,den)
    if p<Q(1,4)/H0:continue
    for j in range(max(i,(den+3)//4),den//2+3):
     for k in range(j,isqrt(i*i+j*j)+1):
        q=Q(j,den);r=Q(k,den)
        if H0*p+q+r<1:continue
        A2=(p+q+r)*(q+r-p)*(p+r-q)*(p+q-r)/16
        assert A2>=Astar(H0)**2;tri+=1
# Exact rational geometry sampled for the middle/longest Gauss cases; use certified upper roots.
geo=0;fcheck=0;cchk=0
for H0 in [Q(1),Q(101,100),Q(11,10),Q(5,4),Q(7,5),Q(3,2),Q(8,5),Q(5,3)]:
    D=Dstar(H0);hh0=16/D
    for j in range(87,135):
      h=Q(j,100)
      if h>=hh0:continue
      for i in range(0,51):
        c=Q(i,100)
        if c*c+h*h<1:continue
        r=sqrthi(c*c+h*h);q=sqrthi((1-c)**2+h*h);l=sqrthi((1+c)**2+h*h)
        # All sampled geometric constraints are exact conservative square-root bounds.
        ff=min(Q(4),1+H0*r+q);gg=min(Q(4),1+r+H0*q,1+r+l)
        assert ff*ff/h<=D and gg*gg/h<=D
        geo+=1
# Actual mixed rectangular two-coset stocks, exact primitive row phases and polar near-missing finite hits.
rows=0;horizontal=0;odd=0;even=0;higher=0
for H0 in [Q(1),Q(101,100),Q(11,10),Q(7,5),Q(3,2),Q(5,3),Q(2),Q(3),Q(5),Q(10)]:
    s=24*H0*H0/(9*H0*H0-1);t=4*H0;D=s*t;a=1-2/s
    assert D==Dstar(H0) and Q(1,4)<=a<=Q(1,3) and Q(8,3)<s<=3
    assert (3*s/4-1)**2==1+s*s/(t*t) and 3*s/4>1
    e=(s,Q(0));f=(Q(0),t);p=(a*s,t/2)
    for m,l in product(range(-25,26),repeat=2):
        if gcd(abs(m),abs(l))!=1:continue
        v=vect(e,f,m,l);phase=Q(cross(v,p),D)%1;g=max(phase,1-phase)
        assert (D*g)**2<=(4*H0*H0 if l==0 else 4)*n2(v)
        if l==0:horizontal+=1
        elif abs(l)>=2:higher+=1
        elif m%2:odd+=1
        else:even+=1
        rows+=1
# Independent actual finite ellipse hits, contracted real stock of the above shape.
finite=0;near=0;searches=0
for c,H0 in [(Q(0),Q(1)),(Q(3,4),Q(5,4)),(Q(4,3),Q(5,3)),(Q(12,5),Q(13,5))]:
    s0=24*H0*H0/(9*H0*H0-1);t0=4*H0;a=1-2/s0
    for lam in [Q(9,10),Q(49,50)]:
      s=s0*lam;t=t0*lam;off=[(Q(0),Q(0)),(a*s,t/2)]
      for K in [1000,5000]:
        angles={unit(Q(i,j)) for i in range(-7,8) for j in [1,3,9]}
        if c:angles|={unit(c/(2*K)*(1+Q(1,K))),unit(-c/(2*K)*(1+Q(1,K)))}
        for u in angles:
          if abs(u[1])<c/K:continue
          A=u[0]**2/(K*K)+u[1]**2;B=u[0]*u[1]*(Q(1,K*K)-1);C=u[1]**2/(K*K)+u[0]**2
          for ctr in [(Q(0),Q(0)),(s/3,t/7),(s/2,t/4),(3*s/4,4*t/7)]:
            found=False
            for p in off:
              j0=nearest((ctr[1]-p[1])/t)
              for j in range(j0-15,j0+16):
                dy=j*t+p[1]-ctr[1];xc=ctr[0]-B*dy/A;i=nearest((xc-p[0])/s)
                dx=i*s+p[0]-ctr[0];pw=A*dx*dx+2*B*dx*dy+C*dy*dy;searches+=1
                if pw<1:found=True;break
              if found:break
            assert found,(c,H0,lam,K,u,ctr)
            finite+=1
            if abs(u[1])<=Q(5,K):near+=1
print('weighted actual rational nonobtuse triangle banks',tri,'Gauss shape banks middle/longest',geo,'polynomial/endpoint identities PASS')
print('actual mixed two-coset primitive rows',rows,'horizontal',horizontal,'odd/even/higher',odd,even,higher)
print('strict actual finite ellipse hits',finite,'near transition angles',near,'real row searches',searches,'ALL PASS')
