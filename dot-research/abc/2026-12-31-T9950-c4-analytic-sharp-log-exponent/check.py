from fractions import Fraction as F
from itertools import product,combinations
import random
def xy(t):
    if t is None: C,S=F(-1),F(0)
    else: C,S=(1-t*t)/(1+t*t),2*t/(1+t*t)
    r=1+C**3/100
    return r*C,r*S
def tangent(t):
    C,S=(1-t*t)/(1+t*t),2*t/(1+t*t)
    Cp,Sp=-4*t/(1+t*t)**2,2*(1-t*t)/(1+t*t)**2
    r=1+C**3/100;rp=3*C*C*Cp/100
    return rp*C+r*Cp,rp*S+r*Sp
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def rot(a):return -a[1],a[0]
def mat(Q,a,b):return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def calc(p,q):
    c=sub(xy(q),xy(p));z=rot(c);den=dot(c,c)
    T,W=tangent(p),tangent(q)
    S=dot(T,c)/dot(T,z)+dot(W,c)/dot(W,z)
    L=((S*c[0]**2+2*c[0]*z[0])/den,
       (2*S*c[0]*c[1]+2*(c[0]*z[1]+c[1]*z[0]))/den,
       (S*c[1]**2+2*c[1]*z[1])/den)
    return c,z,den,S,L
def form(p,q,r,k):
    c,z,n,S,L=calc(p,q)
    a=(k-S*r)/2
    Q=tuple((r*c[i]*c[j]+(1-r)*z[i]*z[j]+a*(c[i]*z[j]+z[i]*c[j]))/n for i,j in ((0,0),(0,1),(1,1)))
    assert Q[0]+Q[2]==1 and Q[0]>0 and Q[0]*Q[2]>Q[1]**2
    assert dot(Q,L)==k
    return Q
def serves(Q,p,q,ts):
    a,b=xy(p),xy(q); c=sub(b,a);z=rot(c);den=dot(c,c)
    cc,cz,zz=mat(Q,c,c),mat(Q,c,z),mat(Q,z,z)
    lo=[];hi=[]
    for t in ts:
        if t in (p,q):continue
        w=xy(t);d=(w[0]-(a[0]+b[0])/2,w[1]-(a[1]+b[1])/2)
        X,Y=dot(d,c),dot(d,z);assert Y
        Z=-zz*Y-2*cz*X-cc*(X*X-den*den/4)/Y
        (hi if Y>0 else lo).append(Z)
    return not hi or not lo or max(hi)<min(lo)
signed=0;outsiders=0;weights=0;diagonal=0
for p in (F(-1,3),F(0),F(1,4),F(1)):
    for dt in (F(1),F(1,3),F(1,10),F(1,100),F(1,1000)):
        q=p+dt
        c,z,n,S,L=calc(p,q)
        # Rational exact L and S stay bounded even on very short chords.
        assert abs(S)<20 and all(abs(x)<40 for x in L)
        diagonal+=1
        a=n/10000
        h=min(dt/1000,a/1000,F(1,10000))
        for sign in (-1,1):
            # One corresponding gap of order h, the three other guards tiny.
            if sign>0:guards=(p-h,p+h*h,q-h*h,q+h*h)
            else:guards=(p-h*h,p+h,q-h*h,q+h*h)
            ts=sorted(set(guards+(p,q,F(-3),F(-2),F(-1),F(3),F(5))))+[None]
            for r in (5*a/4,3*a/2,7*a/4):
                for f in (sign*h/10000,sign*h/5000):
                    Q=form(p,q,r,f)
                    determinant=Q[0]*Q[2]-Q[1]**2
                    assert a/2<determinant<2*a
                    # Weight 1/det is within factor 2 of 1/lambda_min for trace 1.
                    strip_area=(a/2)*(h/10000)/2
                    assert h/100000<strip_area/determinant<h/1000
                    weights+=1
                    assert serves(Q,p,q,ts)
                    signed+=1;outsiders+=len(ts)-2
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
common=0;comparisons=0
for den in (40,80):
    h=F(1,den)
    P=[i*h for i in range(-5,6)];R=[1+j*h for j in range(-5,6)]
    Ls={(p,q):calc(p,q)[4] for p,q in product(P,R)}
    for p,q in product(P[3:8:2],R[3:8:2]):
        L=Ls[p,q]
        Q=form(p,q,F(1,100),h/100)
        RQ=form(p,q,F(3,100),h/50)
        for e,Lf in Ls.items():
            comparisons+=1
            if abs(dot(Q,Lf))<=h/20 and abs(dot(RQ,Lf))<=h/20:
                cr=cross(L,Lf)
                assert dot(cr,cr)*F(2,100)**2<=100*h*h*dot(L,L)*dot(Lf,Lf)
                common+=1
rng=random.Random(22899)
transport=0;deficient=0
for trial in range(60):
    # Exact finite measure surrogate for global incidence mass inequality.
    E=60;V=20;mu=[F(rng.randrange(1,5),100) for _ in range(V)]
    p=[F(rng.randrange(1,5),100000) if i<15 else F(rng.randrange(1,7),1000) for i in range(E)]
    es=[rng.sample(range(6),rng.randrange(2,6)) if i<15 else rng.sample(range(6,V),rng.randrange(2,6)) for i in range(E)]
    mass=[sum(mu[j] for j in s) for s in es]
    lam=[sum(p[i] for i in range(E) if j in es[i]) for j in range(V)]
    assert sum(mu[j]*lam[j] for j in range(V))==sum(p[i]*mass[i] for i in range(E))
    eta=F(1,200);low=[j for j in range(V) if 0<lam[j]<eta]
    h0=min(mass)
    bad=[i for i in range(E) if sum(mu[j] for j in es[i] if j not in low)<h0/2]
    rhs=sum(mu[j]*lam[j] for j in low)
    assert sum(p[i] for i in bad)*h0/2<=rhs<=eta*sum(mu[j] for j in low)
    transport+=1;deficient+=len(bad)
print("MATCH",signed,outsiders,weights,diagonal,common,comparisons,transport,deficient)
