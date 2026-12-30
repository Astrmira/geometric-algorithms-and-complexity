from fractions import Fraction as Q
from itertools import product
from random import Random
import sympy as sp

def unit(s):return (1-s*s)/(1+s*s),2*s/(1+s*s)
def vals(a,b,dx,dy,x,y):
    return a*x*x+b*y*y-2*(dx*x+dy*y)+dx*dx/a+dy*dy/b-1
def possible(a,b):return a*a>b and a>b*b
def witness(a,b):
    assert a>=b>0 and possible(a,b)
    if b<1<a:return Q(0),Q(0)
    lo,hi=Q(0),a-b
    if b>=1:
        lower=a*(a-b)*(b-1)/b
        assert vals(a,b,0,0,1,0)>0 and vals(a,b,hi,0,1,0)<0
        for j in range(200):
            m=(lo+hi)/2
            if vals(a,b,m,0,1,0)>0:lo=m
            else:hi=m
            if lo*lo>lower:
                dx=lo;dy=Q(0)
                xv=dx/(a-b)
                assert -1<xv<1
                assert vals(a,b,dx,dy,-1,0)>0 and vals(a,b,dx,dy,1,0)>0
                assert b-1+dx*dx/a-dx*dx/(a-b)<0
                return dx,dy
    else:
        assert a<=1
        lower=(1-a)*b*(a-b)/a
        assert vals(a,b,0,0,0,-1)<0 and vals(a,b,0,hi,0,-1)>0
        for j in range(200):
            m=(lo+hi)/2
            if vals(a,b,0,m,0,-1)<0:lo=m
            else:hi=m
            if lo*lo>lower:
                dx=Q(0);dy=lo
                yv=-dy/(a-b)
                assert -1<yv<1
                assert vals(a,b,dx,dy,0,-1)<0 and vals(a,b,dx,dy,0,1)<0
                assert a-1+dy*dy/b+dy*dy/(a-b)>0
                return dx,dy
    raise AssertionError('rational witness failed')

u=sp.symbols('u')
def quartic(a,b,dx,dy):
    # (1+u^2)^2 times true ellipse-vs-circle signed quadratic.
    X=[1,0,-1];Y=[0,2,0];D=[1,0,1]
    e=dx*dx/a+dy*dy/b-1
    co=[Q(0)]*5
    for i,j in product(range(3),repeat=2):
        co[i+j]+=a*X[i]*X[j]+b*Y[i]*Y[j]-2*dx*X[i]*D[j]-2*dy*Y[i]*D[j]+e*D[i]*D[j]
    return sp.Poly(sum(sp.Rational(c.numerator,c.denominator)*u**j for j,c in enumerate(co)),u)

# Critical slope 3 graph Q = S11^3 S; exact arbitrary short four-root stock.
def rotmat(c,s,a,b):return (a*c*c+b*s*s,(a-b)*c*s,a*s*s+b*c*c)
crit=crit_roots=near=0
for r in [Q(11,10),Q(3,2),Q(2)]:
    for j in [2,4,7,10]:
        phi=Q(1,10**j);c,s=unit(phi)
        S=rotmat(c,s,r,1/r)
        z=S[0]
        assert S[0]*S[2]-S[1]**2==1 and z<r
        Q2=tuple(z**3*t for t in S)
        a=z**3*r;b=z**3/r
        assert possible(a,b)
        dx,dy=witness(a,b)
        assert dy==0
        P=quartic(a,b,dx,dy)
        assert P.degree()==4 and sp.gcd(P,P.diff()).degree()==0 and P.count_roots(-sp.oo,sp.oo)==4
        # Entire cluster lies x>1-delta in this relative eigenframe, for
        # delta=sqrt(phi) upper bounded on rational interval by 10^-floor(j/2).
        delta=Q(1,10**(j//2));x=1-delta
        assert dx/(a-b)>x
        assert (a-b)*x*x-2*dx*x+b-1+dx*dx/a>0
        crit+=1;crit_roots+=4;near+=2

# Subcritical slope 2 graph Q=S11^2 S, exactly rational cubic realization.
from random import Random
def H(c,t,p):
    x,y=p;c0,c1,c2,c3=c
    return t**3*c0*x+t*t*c1*y/2+t*c2*(3*x-3*x*x-y*y)/2+c3*(y-x*y)/4
def ell(c,t,u):
    c0,c1,c2,c3=c
    lx=t**3*c0+3*t*c2/2;ly=t*t*c1/2+c3/4
    a=1+u*t*c2;b=u*c3/4
    if a<=0:return None
    d=(1+b*b)/a
    assert a*d-b*b==1
    Qm=(a*a*a,a*a*b,a*a*d)
    aa,bb,dd=Qm
    assert aa*dd-bb*bb==a**4
    return ((u*lx,u*ly),Qm)
def F(p,E):
    (cx,cy),(a,b,d)=E
    x,y=p[0]-cx,p[1]-cy
    return a*x*x+2*b*x*y+d*y*y-1
def poly(c,x):return sum(v*x**i for i,v in enumerate(c))
rng=Random(26176)
banks=checks=inside=outside=mat=maxt=maxu=0
for k in range(12):
    C=[tuple(Q(rng.randrange(-20,21),rng.choice([1,7,13])) for j in range(4)) for i in range(6+k%7)]
    C += [tuple(Q(i==j) for i in range(4)) for j in range(4)]
    C=list(dict.fromkeys(C))
    X=sorted({Q(rng.randrange(-140,141),23) for j in range(2*(7+k))})[:7+k]
    Y=[]
    for i,x in enumerate(X):
        y=poly(C[i%len(C)],x);d=Q((-1)**i,10**(2+i%4))
        while any(y+d==poly(c,x) for c in C):d/=2
        Y.append(y+d)
    rows=list(zip(X,Y));tab={(i,j):y<poly(c,x) for (i,(x,y)),(j,c) in product(enumerate(rows),enumerate(C))}
    rho=min(abs(y-poly(c,x)) for x,y in rows for c in C)
    for te in range(1,200):
        t=Q(1,2**te)
        if all(abs(H(c,t,unit(t*x))/t**3-poly(c,x))<rho/4 for x,y in rows for c in C):break
    else:raise AssertionError('Taylor')
    for ue in range(1,300):
        v=Q(1,2**ue);E=[ell(c,t,v) for c in C]
        if any(e is None for e in E):continue
        P=[tuple((1+v*t**3*y)*x for x in unit(t*z)) for z,y in rows]
        if any(F((0,0),e)>=0 for e in E):continue
        if any(max(abs(a-1)+abs(b),abs(d-1)+abs(b))>Q(1,1024) for p,(a,b,d) in E):continue
        if any(F(P[i],E[j])==0 or (F(P[i],E[j])<0)!=b for (i,j),b in tab.items()):continue
        break
    else:raise AssertionError('actual subcritical graph')
    banks+=1;mat+=len(C);checks+=len(tab);inside+=sum(tab.values());outside+=len(tab)-sum(tab.values());maxt=max(maxt,te);maxu=max(maxu,ue)

# Exact centered nesting is allowed when slope=2, not a Loewner antichain.
nested=0
for r in [Q(101,100),Q(5,4),Q(2),Q(4),Q(10)]:
    S=(r,Q(0),1/r);Qm=tuple(r*r*x for x in S)
    assert Qm==(r**3,0,r) and Qm[0]>1 and Qm[2]>1
    nested+=1
print('critical 3-Lipschitz actual four-crossing clustering stocks',crit,'exact circle roots',crit_roots,'rational clustering inequalities',near)
print('subcritical slope-2 cubic banks',banks,'actual graph-level SPD matrices',mat,'strict tests',checks,'inside',inside,'outside',outside,'max dyadic t/u',maxt,maxu,'strict centered containment controls',nested,'ALL PASS')
