from fractions import Fraction as Q
from itertools import product
from random import Random
import sympy as sp

def unit(s):return (1-s*s)/(1+s*s),2*s/(1+s*s)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def F(p,E):
    (cx,cy),(a,b,d)=E
    x,y=p[0]-cx,p[1]-cy
    return a*x*x+2*b*x*y+d*y*y-1

def H(c,t,p):
    x,y=p;c0,c1,c2,c3=c
    return t**3*c0*x+t*t*c1*y/2+t*c2*y*y/4+c3*(y-x*y)/4

def params(c,t):
    c0,c1,c2,c3=c
    return (t**3*c0,t*t*c1/2+c3/4), Q(c3)/4,-t*c2/2

def width_ell(c,t,u):
    v,b,d=params(c,t)
    # covariance = I-u Z, Z11=0. Exact width in direction x.
    a0=1;b0=-u*b;d0=1-u*d
    det=d0-b0*b0
    if det<=0:return None
    E=((u*v[0],u*v[1]),(d0/det,-b0/det,1/det))
    aa,bb,dd=E[1]
    assert dd/(aa*dd-bb*bb)==1
    return E

def fixed_axis_ell(c,t,u,a,b):
    # Physical base axes a,b (a != b), keep a exactly fixed.
    v,z12,z22=params(c,t)
    f=1/a**2;g=(1+u*z22)/b**2
    if g<=0 or (f-g)*(1/a**2-1/b**2)<=0:return None
    c0,s0=unit(u*z12/(2*a*b*(1/a**2-1/b**2)))
    Q11=f*c0*c0+g*s0*s0
    Q12=(f-g)*c0*s0
    Q22=f*s0*s0+g*c0*c0
    assert (Q11-f)*(Q22-f)-Q12*Q12==0
    assert Q11+Q22-f==g
    # Return the actual conic in normalized coordinates (physical A=diag(a,b)).
    return ((u*v[0],u*v[1]),(a*a*Q11,a*b*Q12,b*b*Q22))

def poly(c,x):return sum(v*x**j for j,v in enumerate(c))
rng=Random(619437)
banks=cols=width_checks=diam_checks=min_checks=inside=outside=checks=0
maxt=maxu=0
for k in range(12):
    C=[tuple(Q(rng.randrange(-23,24),rng.choice([1,7,13])) for j in range(4)) for i in range(6+k%7)]
    C += [tuple(Q(i==j) for i in range(4)) for j in range(4)]
    C=list(dict.fromkeys(C))
    X=sorted({Q(rng.randrange(-120,121),23) for j in range(2*(8+k))})[:8+k]
    Y=[]
    for i,x in enumerate(X):
        y=poly(C[i%len(C)],x)
        eps=Q((-1)**i,10**(2+i%3))
        while any(y+eps==poly(c,x) for c in C):eps/=2
        Y.append(y+eps)
    rows=list(zip(X,Y))
    table={(i,j):y<poly(c,x) for (i,(x,y)),(j,c) in product(enumerate(rows),enumerate(C))}
    rho=min(abs(y-poly(c,x)) for x,y in rows for c in C)
    for te in range(1,200):
        t=Q(1,2**te)
        if all(abs(H(c,t,unit(t*x))/t**3-poly(c,x))<rho/4 for x,y in rows for c in C):break
    else:raise AssertionError('Taylor margin')
    for ue in range(1,300):
        u=Q(1,2**ue)
        E=[[width_ell(c,t,u) for c in C],[fixed_axis_ell(c,t,u,Q(2),Q(1)) for c in C],[fixed_axis_ell(c,t,u,Q(1),Q(2)) for c in C]]
        if any(e is None for bank in E for e in bank):continue
        P=[tuple((1+u*t**3*y)*v for v in unit(t*x)) for x,y in rows]
        if any(F((0,0),e)>=0 for bank in E for e in bank):continue
        if any(F(P[i],bank[j])==0 or (F(P[i],bank[j])<0)!=v for bank in E for (i,j),v in table.items()):continue
        break
    else:raise AssertionError('actual tests')
    maxt=max(maxt,te);maxu=max(maxu,ue)
    banks+=1;cols+=len(C)
    width_checks+=len(table);diam_checks+=len(table);min_checks+=len(table)
    inside+=sum(table.values());outside+=len(table)-sum(table.values())
    checks+=3*len(C)

# Exact actual directional-width families against the equal-width unit circle.
# All corresponding matrices are Loewner incomparable to I or weakly comparable
# only on a rank-one boundary. Isolate each actual four-intersection conic.
z=sp.symbols('z')
isolated=stocks=quad=chord=0
for k in range(112):
    bb=Q(rng.randrange(-22,23),31)
    dd=1+bb*bb+Q(rng.randrange(-11,16),23)
    if dd-bb*bb<=0:continue
    a=dd/(dd-bb*bb);b=-bb/(dd-bb*bb);d=1/(dd-bb*bb)
    assert d/(a*d-b*b)==1
    assert (a-1)*(d-1)-b*b<=0
    p=(Q(rng.randrange(-11,12),37),Q(rng.randrange(-11,12),37))
    px=[1-p[0],Q(0),-1-p[0]];py=[-p[1],Q(2),-p[1]]
    co=[Q(0)]*5
    for i,j in product(range(3),repeat=2):
        co[i+j]+=a*px[i]*px[j]+2*b*px[i]*py[j]+d*py[i]*py[j]
    co[0]-=1;co[2]-=2;co[4]-=1
    pol=sp.Poly(sum(sp.Rational(c.numerator,c.denominator)*z**i for i,c in enumerate(co)),z)
    if pol.degree()!=4 or sp.gcd(pol,pol.diff()).degree()>0:continue
    I=pol.intervals(eps=sp.Rational(1,100000))
    stocks+=1;isolated+=len(I)
    if len(I)!=4:continue
    quad+=1
    P=[]
    for (x,y),m in I:
        X,Y=Q(x),Q(y);P.append((unit((X+Y)/2),Y-X))
    # κ = trace(Q)*trace(Q^-1) is a conservative axis-ratio cap.
    det=a*d-b*b;kappa=(a+d)**2/det
    assert kappa>=1
    ok=False
    for i,j in product(range(4),repeat=2):
        p,e=P[i];r,f=P[j]
        if dot(sub(p,r),sub(p,r))>(1/kappa**2+e+f)**2:ok=True
        chord+=1
    assert ok

# Pure exact generalized residual algebra for incomparable eigenvalue pairs.
alg=0
for a,d in product([Q(1),Q(1001,1000),Q(2),Q(37),Q(1000)],[Q(1),Q(999,1000),Q(1,2),Q(1,37),Q(1,1000)]):
    if a==d:continue
    m=(a+d)/2;q=(a-d)/2
    assert 3*q-(m-1+4*q*q/a)==1-d*d/a
    assert -3*q-(m-1+4*q*q/d)==1-a*a/d
    assert (1-d*d/a)/q>=2/a
    assert (a*a/d-1)/q>=2/d
    alg+=4

print('fixed-size cubic stocks',banks,'columns',cols,'exact one-level matrices',checks,'inside',inside,'outside',outside)
print('actual fixed-direction-width tests',width_checks,'fixed-diameter tests',diam_checks,'fixed-min-width tests',min_checks,'largest dyadic t/u',maxt,maxu)
print('actual directional-width comparison conics',stocks,'exact isolated real roots',isolated,'four-crossing stocks',quad,'rigorous chord control pairs',chord,'incomparable residual checks',alg,'ALL PASS')
