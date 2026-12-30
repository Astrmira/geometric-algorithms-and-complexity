from fractions import Fraction as Q
from itertools import product
from collections import Counter
import sympy as sp
z=sp.symbols('z')
U=Q(1,10);V=Q(1,1000)
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def support(t):
    x,y=unit(t);c2=x*x-y*y;s2=2*x*y;c4=2*c2*c2-1;s4=2*s2*c2
    h=1+U*c2+V*c4;hp=-2*U*s2-4*V*s4
    return h,hp
def point(t):
    x,y=unit(t);h,hp=support(t)
    return h*x-hp*y,h*y+hp*x
def curvature(t):
    x,y=unit(t);c2=x*x-y*y;c4=2*c2*c2-1
    return 1/(1-3*U*c2-15*V*c4)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def det(p,q):return p[0]*q[1]-p[1]*q[0]
def qpoly(e):return sp.Poly(e,z,domain=sp.QQ)
Z=1+z*z;X=1-z*z;Y=2*z
C2=X*X-Y*Y;S2=2*X*Y;C4=2*C2*C2-Z**4;S4=2*S2*C2
H=Z**4+U*C2*Z**2+V*C4
Hp=-2*U*S2*Z**2-4*V*S4
PX=H*X-Hp*Y;PY=H*Y+Hp*X;Den=Z**5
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
assert 1-3*U-15*V>0 and U>20*V>0
assert 12*U+240*V!=0 and -12*U+240*V!=0
counts=Counter();banks=0;members=0
for axis,M,C,sgn in product((0,1),(20,60),(4,),(-1,1)):
    t=Q(1,M) if axis==0 else 1-Q(1,M);s0=-t if axis==0 else 1/t
    n1,n2=unit(t),unit(s0)
    assert curvature(t)==curvature(s0)
    co,si=dot(n2,n1),det(n2,n1);assert co*co+si*si==1
    s=s0+sgn*Q(1,C*M**3);p1,p2=point(t),point(s)
    cx=p1[0]-(co*p2[0]-si*p2[1]);cy=p1[1]-(si*p2[0]+co*p2[1])
    def local(p):
        x,y=p[0]-cx,p[1]-cy;return co*x+si*y,-si*x+co*y
    assert local(p1)==p2 and dot(p2,unit(s))==support(s)[0]
    F_A=qpoly(X*Y)
    Bx=co*(PX-cx*Den)+si*(PY-cy*Den);By=-si*(PX-cx*Den)+co*(PY-cy*Den)
    F_B=qpoly(Bx*By)
    def classify(w):
        W=local(point(w));n=unit(w);N=(co*n[0]+si*n[1],-si*n[0]+co*n[1]);c2=N[0]*N[0]-N[1]*N[1];HH=1+U*c2+V*(2*c2*c2-1)
        return -1 if dot(W,N)>HH else member(W,s0,M)
    samples=[]
    for j in range(-12,13):
        w=t+Q(j,8*M);m=classify(w) if j else 0;members+=1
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
print("PASS: positive curvature nondegenerate extrema and exact actual rigid-placement sign triples.")
