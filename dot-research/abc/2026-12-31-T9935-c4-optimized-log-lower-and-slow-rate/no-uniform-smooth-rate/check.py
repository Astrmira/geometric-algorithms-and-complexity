from fractions import Fraction as F
from itertools import product,combinations
def xy(t,d):return t,1/t+d*t*t
def tangent(t,d):return F(1),-1/t**2+2*d*t
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def rot(a):return -a[1],a[0]
def bil(Q,a,b):return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def FF(Q,p,q,d):
    a,b=xy(p,d),xy(q,d);c=sub(b,a);n=rot(c);den=dot(c,c)
    T=tangent(p,d);W=tangent(q,d)
    S=dot(T,c)/dot(T,n)+dot(W,c)/dot(W,n)
    return (2*bil(Q,c,n)+S*bil(Q,c,c))/den
def actual(Q,p,q,ts,d):
    a,b=xy(p,d),xy(q,d);c=sub(b,a);n=rot(c);den=dot(c,c)
    cc,cn,nn=bil(Q,c,c),bil(Q,c,n),bil(Q,n,n)
    lo=[];hi=[]
    for t in ts:
        if t in (p,q):continue
        w=xy(t,d);v=(w[0]-(a[0]+b[0])/2,w[1]-(a[1]+b[1])/2)
        X,Y=dot(v,c),dot(v,n);assert Y
        D=-nn*Y-2*cn*X-cc*(X*X-den*den/4)/Y
        (hi if Y>0 else lo).append(D)
    return not hi or not lo or max(hi)<min(lo)
identity=0;perturb=0;selectors=0;outsiders=0;near_singular=0;robust=0
for den in (100,180,240):
    h=F(1,den)
    ts=[1+i*h for i in range(25)]+[F(3,2)+i*h for i in range(25)]
    pairs=list(product(ts[4:21:4],ts[29:46:4]))
    for p,q in pairs:
        z=p*q
        for shift in (F(0),-h/100,h/100,-h/4,h/4):
            a=1/(1+z*z)+shift;b=1-a
            for cross in (F(0),F(1,2),F(-1,2),F(999,1000)):
                c=cross*z/(1+z*z)
                Q=(a,c,b)
                if a<=0 or a*b<=c*c:continue
                f0=FF(Q,p,q,F(0))
                formula=z*a-b/z
                assert f0==formula;identity+=1
                if cross==F(999,1000):near_singular+=1
                for d in (h*h/100,h**3):
                    fd=FF(Q,p,q,d)
                    # Uniform finite banks on separated hyperbola windows.
                    assert abs(fd-f0)<=100*d
                    perturb+=1
                    if actual(Q,p,q,ts,d):
                        selectors+=1;outsiders+=len(ts)-2
                        assert abs(f0)<=100*h
                        assert a>F(1,10) and b>F(1,10)
                        assert abs(z*z-b/a)<=1000*h
                        robust+=1
print("MATCH",identity,perturb,selectors,outsiders,near_singular,robust)
