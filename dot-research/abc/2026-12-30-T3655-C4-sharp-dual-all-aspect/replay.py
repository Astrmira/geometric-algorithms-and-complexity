from fractions import Fraction as Q
import sympy as sp
from itertools import product
from collections import Counter
z=sp.symbols('z')
def unit(t):return (Q(1-t*t,1+t*t),Q(2*t,1+t*t))
def dot(u,v):return sum(a*b for a,b in zip(u,v))
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def qpoly(e):return sp.Poly(e,z,domain=sp.QQ)
def sv(p,interval,rootpoly):
    l,h=interval
    if l==h:
        a=p.eval(l);return 1 if a>0 else -1 if a<0 else 0
    gcd=sp.gcd(p,rootpoly)
    if gcd.degree()>0 and gcd.count_roots(l,h):return 0
    assert p.count_roots(l,h)==0,(p,interval)
    a=p.eval((l+h)/2);assert a!=0
    return 1 if a>0 else -1
counts=Counter();families=Counter();skipped=0;tested=0
for kap,axis,M0,C,sgn in product((Q(1)+Q(1,10**20),Q(1)+Q(1,10**8),Q(2),Q(20),Q(1000)),(0,1),(20,100),(1,16),(-1,1)):
    M=M0*max(1,int(kap)**2)
    t=Q(1,M) if axis==0 else 1-Q(1,M)
    u1=unit(t);s0=-t if axis==0 else 1/t;u2=unit(s0)
    v1=(-kap*u1[1],u1[0]);v2=(-kap*u2[1],u2[0]);vv=dot(v1,v1);assert vv==dot(v2,v2)
    co=Q(dot(v1,v2),vv);si=Q(det(v2,v1),vv);assert co*co+si*si==1
    # Keep rotation fixed, change contact preimage, then translate to p1.
    s=s0+sgn*min(Q(1),kap*kap-1)*Q(1,C*M**3);U=unit(s);p2=(kap*U[0],U[1]);p1=(kap*u1[0],u1[1])
    cx=p1[0]-(co*p2[0]-si*p2[1]);cy=p1[1]-(si*p2[0]+co*p2[1])
    Z=1+z*z;X=kap*(1-z*z)-cx*Z;Y=2*z-cy*Z
    A=co*X+si*Y;B=-si*X+co*Y
    F=qpoly(A*A/(kap*kap)+B*B-Z*Z)
    assert F.eval(sp.Rational(t.numerator,t.denominator))==0
    tested+=1
    if F.degree()!=4:skipped+=1;continue
    roots=F.intervals(eps=sp.Rational(1,10**80))
    if len(roots)!=4 or any(m!=1 for I,m in roots):continue
    rad=Q(10,M);close=[I for I,m in roots if I[0]>=t-rad and I[1]<=t+rad]
    if len(close)!=3:continue
    c1=qpoly((1-z*z)*z);c2=qpoly(A*B)
    a=[sv(c1,I,F) for I in close];b=[sv(c2,I,F) for I in close]
    # The normalized-angle order is increasing in the real stereographic parameter.
    for sign in (-1,1):
        assert not (all(x in (0,sign) for x in a[:2]) and all(x in (0,sign) for x in b[1:])),(kap,axis,M,C,sgn,a,b)
        # Reversing order (needed for upper graph x sweep) must also pass.
        assert not (all(x in (0,sign) for x in a[1:]) and all(x in (0,sign) for x in b[:2]))
    counts[('major' if axis==0 else 'minor',tuple(a),tuple(b))]+=1
    families[(str(kap),axis)]+=1
print("actual congruent nearby four-root pairs with three short clustered roots",sum(counts.values()),"tested parameter stocks",tested,"degenerate degree skipped",skipped)
for key,val in sorted(counts.items(),key=str):print(key,val)
print("aspect/axis coverage",sorted(families.items()))
assert sum(counts.values())>=20 and len(families)>=8
print("PASS: exact Sturm simple roots, real congruence, same-color alternating triple exclusion controls in both orders.")

# Exact independent normalization / inverse checks, including nearly repeated axes.
from itertools import combinations
curv_cases=0;secants=0;quadrant_checks=0
ks=[Q(1)+Q(1,10**20),Q(1)+Q(1,10**8),Q(2),Q(20),Q(1000)]
xx,yy,t=sp.symbols('xx yy t',real=True)
k=(1+t*xx**2)**sp.Rational(3,2)/(1+t)
HH=(k-1)/t
angular=lambda f:-yy*sp.diff(f,xx)+xx*sp.diff(f,yy)
d1=-3*xx*yy*sp.sqrt(1+t*xx*xx)/(1+t)
assert sp.simplify(angular(HH)-d1)==0
for ax,ay in ((1,0),(0,1),(-1,0),(0,-1)):
 assert sp.simplify(d1.subs({xx:ax,yy:ay}))==0
 assert sp.simplify(angular(d1).subs({xx:ax,yy:ay})+3*(ax*ax-ay*ay)*sp.sqrt(1+t*ax*ax)/(1+t))==0
normals=[unit(Q(j,41)) for j in range(42)]
for kap in ks:
 tt=kap*kap-1
 for x,y in normals:
  w=1+tt*x*x
  dsq=9*x*x*y*y*w/(kap**4)
  sin2sq=4*x*x*y*y
  assert 9*sin2sq/(4*kap**4)<=dsq<=9*sin2sq/(4*kap*kap)
  curv_cases+=1
 for u,v in combinations(normals,2):
  a0,b0=u[0]**2,v[0]**2
  assert a0>b0
  # sin^2(angle difference) <= cos(alpha)^2-cos(beta)^2 on one quadrant.
  assert det(u,v)**2<=a0-b0
  quadrant_checks+=1
  aa=(1+tt*a0)**3;bb=(1+tt*b0)**3
  # Compare sqrt(aa)-sqrt(bb) to sharp derivative bounds without floating arithmetic.
  lo=Q(3,2)*tt*(a0-b0);hi=kap*lo
  E=aa-bb-lo*lo
  assert E>=0 and E*E>=4*lo*lo*bb
  E=aa-bb-hi*hi
  assert E<=0 or E*E<=4*hi*hi*bb
  secants+=1
print("normalized derivative values",curv_cases,"exact radical secants",secants,"quadrant inverse controls",quadrant_checks)
print("PASS symbolic normalized curvature derivative/axis identity and exact rational-square secant inverses for all aspect banks.")
