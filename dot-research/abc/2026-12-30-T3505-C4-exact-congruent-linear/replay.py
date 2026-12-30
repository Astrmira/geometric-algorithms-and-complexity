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
for kap,axis,M,C,sgn in product((Q(101,100),Q(2),Q(5)),(0,1),(20,100,500),(1,4,16,64,1024),(-1,1)):
    t=Q(1,M) if axis==0 else 1-Q(1,M)
    u1=unit(t);s0=-t if axis==0 else 1/t;u2=unit(s0)
    v1=(-kap*u1[1],u1[0]);v2=(-kap*u2[1],u2[0]);vv=dot(v1,v1);assert vv==dot(v2,v2)
    co=Q(dot(v1,v2),vv);si=Q(det(v2,v1),vv);assert co*co+si*si==1
    # Keep rotation fixed, change contact preimage, then translate to p1.
    s=s0+sgn*Q(1,C*M**3);U=unit(s);p2=(kap*U[0],U[1]);p1=(kap*u1[0],u1[1])
    cx=p1[0]-(co*p2[0]-si*p2[1]);cy=p1[1]-(si*p2[0]+co*p2[1])
    Z=1+z*z;X=kap*(1-z*z)-cx*Z;Y=2*z-cy*Z
    A=co*X+si*Y;B=-si*X+co*Y
    F=qpoly(A*A/(kap*kap)+B*B-Z*Z)
    assert F.eval(sp.Rational(t.numerator,t.denominator))==0
    tested+=1
    if F.degree()!=4:skipped+=1;continue
    roots=F.intervals(eps=sp.Rational(1,10**30))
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
assert sum(counts.values())>=40 and len(families)==6
print("PASS: exact Sturm simple roots, real congruence, same-color alternating triple exclusion controls in both orders.")
