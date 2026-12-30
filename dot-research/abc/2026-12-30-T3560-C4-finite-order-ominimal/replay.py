from fractions import Fraction as Q
from itertools import product
from collections import Counter
import sympy as sp
z=sp.symbols('z')
U=Q(1,16);V=-Q(1,1680)
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def support(t):
    x,y=unit(t);c2=x*x-y*y;s2=2*x*y;c6=4*c2*c2*c2-3*c2;s6=3*s2-4*s2*s2*s2
    h=1+U*c2+V*c6;hp=-2*U*s2-6*V*s6
    return h,hp
def point(t):
    x,y=unit(t);h,hp=support(t)
    return h*x-hp*y,h*y+hp*x
def curvature(t):
    x,y=unit(t);c2=x*x-y*y;c6=4*c2*c2*c2-3*c2
    return 1/(1-3*U*c2-35*V*c6)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def det(p,q):return p[0]*q[1]-p[1]*q[0]
def qpoly(e):return sp.Poly(e,z,domain=sp.QQ)
Z=1+z*z;X=1-z*z;Y=2*z
C2=X*X-Y*Y;S2=2*X*Y;C6=4*C2*C2*C2-3*C2*Z**4;S6=3*S2*Z**4-4*S2*S2*S2
H=Z**6+U*C2*Z**4+V*C6
Hp=-2*U*S2*Z**4-6*V*S6
PX=H*X-Hp*Y;PY=H*Y+Hp*X;Den=Z**7
def member(w,s0,M):
    # Exact graph certificate via monotone tangent-coordinate bisection:
    # lower chord bound plus contained ball proves interior, upper true
    # supporting tangent proves exterior. No approximate membership is accepted.
    N=unit(s0);T=(-N[1],N[0]);x,y=dot(w,T),dot(w,N)
    assert abs(x)<Q(4,5) and y>0
    l=s0-Q(4,M);h=s0+Q(4,M);pL=point(l);pH=point(h)
    assert dot(unit(l),N)>0 and dot(unit(h),N)>0
    xL,yL=dot(pL,T),dot(pL,N);xH,yH=dot(pH,T),dot(pH,N)
    assert xL<=x<=xH
    for iteration in range(130):
        if dot(w,unit(l))>support(l)[0] or dot(w,unit(h))>support(h)[0]:return -1
        yy=yL+(yH-yL)*(x-xL)/(xH-xL)
        if y<yy:return 1
        m=(l+h)/2;p=point(m);xx,yM=dot(p,T),dot(p,N)
        if x==xx:
            if y==yM:return 0
            return 1 if y<yM else -1
        if xx<x:l=m;xL,yL=xx,yM
        else:h=m;xH,yH=xx,yM
    return 0 # no unsupported membership claim
def color_interval(F,l,h):
    co=[Q(int(c.p),int(c.q)) for c in F.all_coeffs()]
    def calc(l,h,depth=0):
        lo=hi=Q(0)
        for c in co:
            z=[lo*l,lo*h,hi*l,hi*h];lo=min(z)+c;hi=max(z)+c
        if lo>0:return 1
        if hi<0:return -1
        if depth>=7:return 0
        m=(l+h)/2;a=calc(l,m,depth+1)
        if not a:return 0
        b=calc(m,h,depth+1);return a if a==b else 0
    S=calc(l,h)
    if S:return S
    al,ah=F.eval(l),F.eval(h)
    if al*ah>0 and F.count_roots(l,h)==0:return 1 if al>0 else -1
    return 0
# Exact shape premise: radius>0 and nondegenerate axes.
assert 1-3*abs(U)-35*abs(V)>0
# rho'=delta sin^3(2phi), i.e. axes are genuinely cubic stationary zeros.
assert 6*U==Q(3,8) and 210*V==-Q(1,8)
assert 12*U+1260*V==0 and -12*U-1260*V==0
counts=Counter();banks=0;members=0
for axis,M,C,sgn in product((0,1),(20,60),(1,4,16,64),(-1,1)):
    t=Q(1,M) if axis==0 else 1-Q(1,M);s0=-t if axis==0 else 1/t
    n1,n2=unit(t),unit(s0)
    assert curvature(t)==curvature(s0)
    co,si=dot(n2,n1),det(n2,n1);assert co*co+si*si==1
    s=s0+sgn*Q(1,C*M**5);p1,p2=point(t),point(s)
    cx=p1[0]-(co*p2[0]-si*p2[1]);cy=p1[1]-(si*p2[0]+co*p2[1])
    def local(p):
        x,y=p[0]-cx,p[1]-cy;return co*x+si*y,-si*x+co*y
    assert local(p1)==p2 and dot(p2,unit(s))==support(s)[0]
    F_A=qpoly(X*Y)
    Bx=co*(PX-cx*Den)+si*(PY-cy*Den);By=-si*(PX-cx*Den)+co*(PY-cy*Den)
    F_B=qpoly(Bx*By)
    def classify(w):
        W=local(point(w));n=unit(w);N=(co*n[0]+si*n[1],-si*n[0]+co*n[1]);c2=N[0]*N[0]-N[1]*N[1];HH=1+U*c2+V*(4*c2*c2*c2-3*c2)
        return -1 if dot(W,N)>HH else member(W,s0,M)
    samples=[]
    for j in range(-40,41):
        w=t+Q(j,30*M);m=classify(w) if j else 0;members+=1
        if m:samples.append((w,m))
    intervals=[]
    for (l,a),(h,b) in zip(samples,samples[1:]):
        if a!=b:
            for it in range(12):
                k=(l+h)/2;m=classify(k);members+=1
                if not m:
                    k=(2*l+h)/3;m=classify(k);members+=1
                if not m:break
                if m==a:l=k
                else:
                    assert m==b;h=k
            intervals.append((l,h))
    print('bank',axis,M,sgn,'intervals',len(intervals),flush=True)
    if len(intervals)>=3:
        banks+=1
        for I in zip(intervals,intervals[1:],intervals[2:]):
            ca=tuple(color_interval(F_A,l,h) for l,h in I);cb=tuple(color_interval(F_B,l,h) for l,h in I)
            if 0 not in ca+cb:
                for sign in (-1,1):
                    assert not (all(x==sign for x in ca[:2]) and all(x==sign for x in cb[1:])),(axis,M,C,sgn,ca,cb)
                    assert not (all(x==sign for x in ca[1:]) and all(x==sign for x in cb[:2]))
                counts[(axis,ca,cb)]+=1
print("actual nonellipse support-control membership tests",members,"banks with genuine >=3 sign-changing intersections",banks)
for k,v in sorted(counts.items(),key=str):print(k,v)
print("fully color-certified triple sample banks",sum(counts.values()))
assert banks>=2 and sum(counts.values())>=2
print("PASS: positive curvature cubic-degenerate extrema and exact actual rigid-placement sign triples.")


from fractions import Fraction as Q
from math import factorial
from itertools import product
import random

def comp(k,d):
    if d==1:return [(k,)]
    return [(i,)+t for i in range(k+1) for t in comp(k-i,d-1)]
def moment(m,A,D):
    total=Q(0);fact=factorial
    for j1,j2,j3,t in comp(m,4):
        coeff=Q(fact(m),fact(j1)*fact(j2)*fact(j3)*fact(t))
        simplex=Q(2*fact(j1)*fact(j2)*fact(j3),fact(j1+j2+j3+2))
        uniform=Q(1,t+1)
        total+=coeff*A[0]**j1*A[1]**j2*A[2]**j3*(-D)**t*simplex*uniform
    return total
rng=random.Random(1824);count=0
for m in range(1,16,2):
    lb=Q(2,(m+2)*(m+3));assert moment(m,(Q(0),Q(1),Q(1)),Q(1))==lb
    for _ in range(40):
        A=tuple(Q(rng.randrange(20),9)+(i>0) for i in range(3))
        assert moment(m,A,Q(1))>=lb;count+=1
    print("odd order",m,"exact Beta simplex lower",lb)
for m in range(2,12,2):
    for _ in range(40):
        A=tuple(Q(rng.randrange(-9,10),9) for i in range(3));D=Q(rng.randrange(-9,10),9)
        if all(x==0 for x in A) and D==0:continue
        assert moment(m,A,D)>0;count+=1
print("independent exact simplex moments",count)
print("PASS: Hermite–Genocchi limit expectation lower and even-order positivity.")
