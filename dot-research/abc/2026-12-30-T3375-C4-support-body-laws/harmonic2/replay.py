from fractions import Fraction as Q
from itertools import product
from random import Random
import sympy as sp

def unit(s):return (1-s*s)/(1+s*s),2*s/(1+s*s)
def cmul(p,q):return p[0]*q[0]-p[1]*q[1],p[0]*q[1]+p[1]*q[0]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def support(H,n):
    r,u,v,cx,cy=H;x,y=n
    return r+u*(x*x-y*y)+2*v*x*y+cx*x+cy*y
def mul(P,R):
    a=[Q(0)]*(len(P)+len(R)-1)
    for i,j in product(range(len(P)),range(len(R))):a[i+j]+=P[i]*R[j]
    return a
X=[Q(1),Q(0),Q(-1)];Y=[Q(0),Q(2),Q(0)];D=[Q(1),Q(0),Q(1)]
XX,YY,XY,DD,XD,YD=[mul(a,b) for a,b in [(X,X),(Y,Y),(X,Y),(D,D),(X,D),(Y,D)]]
z=sp.symbols('z')
def gap_poly(H,p):
    r,u,v,cx,cy=H
    C=[r*d+u*(xx-yy)+2*v*xy+(cx-p[0])*xd+(cy-p[1])*yd for d,xx,yy,xy,xd,yd in zip(DD,XX,YY,XY,XD,YD)]
    return sp.Poly(sum(sp.Rational(x.numerator,x.denominator)*z**i for i,x in enumerate(C)),z)

def inside(H,p):
    if support(H,(-1,0))<=-p[0]:return False
    P=gap_poly(H,p)
    return P.eval(0)>0 and P.count_roots(-sp.oo,sp.oo)==0

def poly(c,x):return sum(v*x**i for i,v in enumerate(c))
def harmonic(c,t,L):
    c0,c1,c2,c3=c
    # H = t^3 c0 X + t²c1 Y/2 + t c2[(L+1)X-L-cos2]/[2(3-L)]
    # leading quadratic: [-(L+1)*2+8]*s² = (6-2L)*s²
    denom=2*(3-L)
    return (-L*t*c2/denom,-t*c2/denom,-c3/8,t**3*c0+(L+1)*t*c2/denom,t*t*c1/2+c3/4)
rng=Random(413974)
banks=levels=cols=positive=negative=checks=0
maxt=maxu=0
for L in [Q(0),Q(2),Q(5,2)]:
 for k in range(5):
    C=[tuple(Q(rng.randrange(-16,17),rng.choice([1,7,13])) for j in range(4)) for i in range(6+k)]
    C += [tuple(Q(i==j) for i in range(4)) for j in range(4)]
    C=list(dict.fromkeys(C))
    X0=sorted({Q(rng.randrange(-90,91),21) for j in range(2*(8+k))})[:8+k]
    Y0=[]
    for i,x in enumerate(X0):
        a=poly(C[i%len(C)],x);e=Q((-1)**i,10**(2+i%3))
        while any(a+e==poly(c,x) for c in C):e/=2
        Y0.append(a+e)
    rows=list(zip(X0,Y0));tab={(i,j):y<poly(c,x) for (i,(x,y)),(j,c) in product(enumerate(rows),enumerate(C))}
    rho=min(abs(y-poly(c,x)) for x,y in rows for c in C)
    for te in range(1,200):
        t=Q(1,2**te);H=[harmonic(c,t,L) for c in C]
        if all(abs(support(h,unit(t*x))/t**3-poly(c,x))<rho/4 for x,y in rows for h,c in zip(H,C)):break
    else:raise AssertionError('Taylor patch')
    for ue in range(1,300):
        eps=Q(1,2**ue)
        N=[(1+eps*r,eps*u,eps*v,eps*cx,eps*cy) for r,u,v,cx,cy in H]
        assert all(r==1+L*u for r,u,v,cx,cy in N)
        if any(r<=10*(abs(u)+abs(v))+abs(cx)+abs(cy) for r,u,v,cx,cy in N):continue
        dirs=[unit(t*x) for x,y in rows]
        P=[tuple((1+eps*t**3*y)*p for p in d) for (x,y),d in zip(rows,dirs)]
        ok=True
        for (i,j),v in tab.items():
            if v:
                if not inside(N[j],P[i]):ok=False;break
            else:
                if support(N[j],dirs[i])>=dot(P[i],dirs[i]):ok=False;break
        if ok:break
    else:raise AssertionError('true support incidence')
    banks+=1;cols+=len(C);checks+=len(tab);positive+=sum(tab.values());negative+=len(tab)-sum(tab.values())
    maxt=max(maxt,te);maxu=max(maxu,ue)
 levels+=1

critical=critinside=critoutside=arc_checks=0
for e in [1,3,5,8]:
    delta=Q(1,10**e)
    ca,_=unit(delta);cb,_=unit(2*delta)
    A=1+2*ca*cb;w=A/3;d=ca+cb
    Z=[unit(x*delta) for x in [Q(-3),Q(-3,2),Q(0),Q(3,2),Q(3)]]
    expected=[True,False,True,False,True]
    lo,hi=Q(0),Q(1,2)
    for j in range(1000):
        m=(lo+hi)/2;c,s=unit(m);v=2*c*s
        H=(A,w,v,-2*d*c,-2*d*s)
        N=[cmul((c,s),z0) for z0 in Z]
        vals=[support(H,n) for n in N]
        if all((x>0)==b and x!=0 for x,b in zip(vals,expected)):break
        if c*c-s*s>w:lo=m
        else:hi=m
    else:raise AssertionError('critical signs')
    for k in range(1,300):
        eps=Q(1,10**k)
        R=(1+eps*A,eps*w,eps*v,-2*eps*d*c,-2*eps*d*s)
        assert R[0]==1+3*R[1]
        if R[0]<=10*(abs(R[1])+abs(R[2]))+abs(R[3])+abs(R[4]):continue
        if all(inside(R,n) if b else support(R,n)<1 for n,b in zip(N,expected)):break
    else:raise AssertionError('critical radial signs')
    # Circle points have alternating actual membership => 4 proper crossings.
    # Their angular span is <=12 delta since n=params -3delta..+3delta rotated.
    assert all(dot(n,n)==1 for n in N)
    critical+=1;critinside+=3;critoutside+=2;arc_checks+=4

print('harmonic-2 subcritical support graphs',levels,'actual cubic banks',banks,'true smooth support bodies',cols,'strict physical table tests',checks,'inside Sturm proofs',positive,'outside support witnesses',negative,'max dyadic t/u',maxt,maxu)
print('critical slope-3 exact harmonic graph stocks',critical,'true alternating radial inside/outside',critinside,critoutside,'forced proper crossings',arc_checks,'ALL PASS')
