from fractions import Fraction as F
from itertools import product, combinations
from math import prod
import random
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def sc(k,a):return k*a[0],k*a[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def evalP(z,p,U,A,K):
    d=sub(z,p); a=det(d,A); b=det(U,d)
    return a*a+K*b*b-2*b
def canonical(K,t):
    den=1+K*t*t
    if not den:return None
    p=(2*t/den,2*t*t/den)
    U=(1-K*p[1],p[0]); A=(-K*p[0],1-K*p[1])
    assert det(U,A)==1
    return p,U,A,K
def hjet(S,T):
    p,U,A,K=S;q,W,B,L=T
    c=sub(q,p); D=det(U,W)
    H=det(c,add(U,W))
    Hs=-D+det(c,A); Ht=-D+det(c,B)
    Hss=det(W,A)-1-K*det(c,U)
    Htt=-det(U,B)+1-L*det(c,W)
    return H,Hs,Ht,Hss,Htt
def coef(S):
    o=evalP((F(0),F(0)),*S)
    xp=evalP((F(1),F(0)),*S); xm=evalP((F(-1),F(0)),*S)
    yp=evalP((F(0),F(1)),*S); ym=evalP((F(0),F(-1)),*S)
    xx=(xp+xm)/2-o; yy=(yp+ym)/2-o
    x=(xp-xm)/2; y=(yp-ym)/2
    xy=evalP((F(1),F(1)),*S)-xx-yy-x-y-o
    return xx,xy,yy,x,y,o
def transform(S,T,o):
    p,U,A,K=S
    def mv(v):return T[0]*v[0]+T[1]*v[1],T[2]*v[0]+T[3]*v[1]
    return add(mv(p),o),mv(U),mv(A),K
frames=0; same=0; jets=0; lambda_checks=0; mixed=0; polychecks=0
all_frames=[]
ts=[F(i,j) for i in range(-4,5) for j in (3,5)]
for K in (F(-3),F(-1),F(0),F(1),F(2),F(5,3)):
    for T,o in [((F(1),F(0),F(0),F(1)),(F(0),F(0))),
                ((F(2),F(1),F(1),F(1)),(F(3),F(-2))),
                ((F(1),F(-2),F(2),F(-3)),(F(-1),F(7,5)))]:
        assert T[0]*T[3]-T[1]*T[2]==1
        fs=[]
        for t in sorted(set(ts)):
            S=canonical(K,t)
            if S is None:continue
            S=transform(S,T,o);fs.append(S); all_frames.append(S)
            assert det(S[1],S[2])==1
            assert evalP(S[0],*S)==0
            frames+=1
        for S,Tt in combinations(fs,2):
            assert coef(S)==coef(Tt)
            vals=hjet(S,Tt)
            assert vals==(0,0,0,0,0)
            same+=1;jets+=5
            p,U,A,Ks=S;q,W,B,Kt=Tt
            D=det(U,W)
            if D:
                c=sub(q,p)
                lam=det(U,c)/D
                assert c==sc(lam,add(U,W))
                assert det(W,A)==det(U,B)==D/lam-1
                assert Ks==Kt==(2-D/lam)/(lam*D)
                assert sub(A,B)==sc(Ks,c)
                lambda_checks+=1
rng=random.Random(99017)
for i in range(4000):
    S,T=rng.sample(all_frames,2)
    cs,ct=coef(S),coef(T)
    H,Hs,Ht,Hss,Htt=hjet(S,T)
    if cs==ct: assert H==0
    if det(S[1],T[1]) and (H,Hs,Ht,Hss,Htt)==(0,0,0,0,0):
        assert cs==ct
    if cs!=ct: mixed+=1
    # Coefficients in p frame recover the canonical polynomial exactly.
    p,U,A,K=S
    o=evalP(p,*S);ap=evalP(add(p,U),*S);am=evalP(sub(p,U),*S)
    bp=evalP(add(p,A),*S);bm=evalP(sub(p,A),*S)
    both=evalP(add(add(p,U),A),*S)
    assert (o,ap,am,bp,bm,both)==(0,1,1,K-2,K+2,K-1)
    polychecks+=6
def polyroots(roots):
    out=[F(1)]
    for r in roots:
        nxt=[F(0)]*(len(out)+1)
        for i,a in enumerate(out):nxt[i]+=a;nxt[i+1]-=r*a
        out=nxt
    return out
def evalpoly(co,t):
    v=F(0)
    for a in co:v=v*t+a
    return v
def quad(Q,b,c,x):
    return Q[0]*x[0]**2+2*Q[1]*x[0]*x[1]+Q[2]*x[1]**2+b[0]*x[0]+b[1]*x[1]+c
def spd(Q):return Q[0]>0 and Q[0]*Q[2]>Q[1]**2
selectors=0; outsider=0; shape_invariants=0
stock=[F(i,9) for i in range(1,16)]
for i,j in combinations(range(1,len(stock)-1),2):
    if j-i<3:continue
    p,q=stock[i],stock[j]
    for r,s in ((p,q),(p+F(1,45),q-F(1,45))):
        coeff=polyroots((p,r,q,s))
        a4,a3,a2,a1,a0=coeff
        # Actual parabola strict pair boundary separation, arbitrary stock guards.
        Q=(1+a3*a3/4,a3/2,F(1)); b=(a1,a2-Q[0]); c=a0
        assert spd(Q)
        assert -2*Q[1]/Q[2]==p+r+q+s
        for t in stock:
            val=quad(Q,b,c,(t,t*t));assert val==evalpoly(coeff,t)
            assert val==0 if t in (p,q) else val>0
            if t not in (p,q):outsider+=1
        selectors+=1;shape_invariants+=1
        # Hyperbola: product, all roots lie in the positive chart.
        Q=(F(1),F(0),a0); b=(a3,a1); c=a2
        assert spd(Q) and Q[2]/Q[0]==p*r*q*s
        for t in stock:
            val=quad(Q,b,c,(t,1/t));assert t*t*val==evalpoly(coeff,t)
            assert val==0 if t in (p,q) else val>0
            if t not in (p,q):outsider+=1
        selectors+=1;shape_invariants+=1
def mul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def cj(a):return a[0],-a[1]
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
cs=[circle(F(i,11)) for i in range(-7,8)]
for i,j in combinations(range(1,len(cs)-1),2):
    if j-i<3:continue
    p,q=cs[i],cs[j]
    # f=(1-p·x)(1-q·x)+2(||x||²-1), same on unit circle.
    Q=(2+p[0]*q[0],(p[0]*q[1]+p[1]*q[0])/2,2+p[1]*q[1])
    b=(-p[0]-q[0],-p[1]-q[1]);c=F(-1)
    assert spd(Q)
    Z=((Q[0]-Q[2])/4,-Q[1]/2)
    assert Z!=(0,0)
    zz=mul(p,q)
    assert mul(Z,mul(zz,zz))==cj(Z)
    for t in cs:
        val=quad(Q,b,c,t)
        assert val==0 if t in (p,q) else val>0
        if t not in (p,q):outsider+=1
    selectors+=1;shape_invariants+=1
print("MATCH",frames,same,jets,lambda_checks,mixed,polychecks,selectors,outsider,shape_invariants)
