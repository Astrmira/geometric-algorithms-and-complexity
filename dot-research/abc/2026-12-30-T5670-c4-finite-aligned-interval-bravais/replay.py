#!/usr/bin/env python3
from math import isqrt
from fractions import Fraction as F
from functools import total_ordering
@total_ordering
class A:
    def __init__(self,a=0,b=0):
        if isinstance(a,A):
            assert b==0; self.a=a.a;self.b=a.b
        else:self.a=F(a);self.b=F(b)
    def __hash__(x):return hash((x.a,x.b))
    def __repr__(x):return '(%s,%s)'%(x.a,x.b)
    def __add__(x,y):
        y=A(y);return A(x.a+y.a,x.b+y.b)
    __radd__=__add__
    def __neg__(x):return A(-x.a,-x.b)
    def __sub__(x,y):return x+-A(y)
    def __rsub__(x,y):return A(y)+-x
    def __mul__(x,y):
        y=A(y);return A(x.a*y.a+3*x.b*y.b,x.a*y.b+x.b*y.a)
    __rmul__=__mul__
    def inv(x):
        d=x.a*x.a-3*x.b*x.b;assert d
        return A(x.a/d,-x.b/d)
    def __truediv__(x,y):return x*A(y).inv()
    def __rtruediv__(x,y):return A(y)*x.inv()
    def __pow__(x,n):
        if n<0:return x.inv()**(-n)
        r=A(1)
        for _ in range(n):r*=x
        return r
    def sign(x):
        a,b=x.a,x.b
        if not b:return (a>0)-(a<0)
        if not a:return (b>0)-(b<0)
        if a>0 and b>0:return 1
        if a<0 and b<0:return -1
        return ((a*a>3*b*b)-(a*a<3*b*b))*(1 if a>0 else -1)
    def __eq__(x,y):
        y=A(y);return x.a==y.a and x.b==y.b
    def __lt__(x,y):return (x-A(y)).sign()<0
def mm(X,Y):return tuple(tuple(sum(X[i][h]*Y[h][j] for h in range(2)) for j in range(2)) for i in range(2))
def trans(X):return tuple(zip(*X))
def det(X):return X[0][0]*X[1][1]-X[0][1]*X[1][0]
def dot(G,v,w):return v[0]*(G[0][0]*w[0]+G[0][1]*w[1])+v[1]*(G[1][0]*w[0]+G[1][1]*w[1])
def norm(G,v):return dot(G,v,v)
def clip(P,G,w):
    n=norm(G,w); H=[n-2*dot(G,p,w) for p in P];out=[]
    for p,q,v,z in zip(P,P[1:]+P[:1],H,H[1:]+H[:1]):
        if v>=0:out.append(p)
        if (v<0<z) or (z<0<v):
            t=v/(v-z);out.append(tuple(a+(b-a)*t for a,b in zip(p,q)))
    return out
def radius(G):
    Tr=G[0][0]+G[1][1];d=det(G);assert d>0
    B=1
    while B*B<2*Tr*Tr/d:B+=1
    B+=1
    L=A(B+1);P=[(-L,-L),(L,-L),(L,L),(-L,L)]
    V=[(i,j) for i in range(-B,B+1) for j in range(-B,B+1) if (i,j)!=(0,0) and norm(G,(i,j))<=2*Tr]
    V.sort(key=lambda w:norm(G,w))
    for w in V:
        P=clip(P,G,w);assert P
    R=max(norm(G,p) for p in P)
    assert R<=Tr/2 and all(2*dot(G,p,w)<=norm(G,w) for p in P for w in V)
    # All omitted lattice cuts cannot matter by norm bound and Cauchy-Schwarz.
    return R,len(P),len(V)
sqrt3=A(0,1);A0=3*sqrt3/4
# Exact algebraic critical root and rational k brackets.
def P(w):return 81*w**4+216*w**3+18*w*w-96*w-43
lo,hi=F(1,3),F(1)
assert P(lo)<0<P(hi)
for _ in range(220):
    mid=(lo+hi)/2
    if P(mid)<0:lo=mid
    else:hi=mid
assert F(7210,10000)<lo<hi<F(7211,10000)
def csq(w):return 4*w/((3*w-1)*(w+1))
Z=10**60
def rootbounds(q):
    n=isqrt(q.numerator*Z*Z//q.denominator)
    return F(n,Z),F(n+1,Z)
klo=rootbounds(csq(hi))[0]+rootbounds(csq(hi)-1)[0]
khi=rootbounds(csq(lo))[1]+rootbounds(csq(lo)-1)[1]
assert F(186428959982940,10**14)<klo<khi<F(186428959982942,10**14)
print('critical k certified between 1.86428959982940 and 1.86428959982942')

def params(k):
    c=(k+1/k)/2; d=(k-1/k)/2; h=d*d/(c*c)
    if k==1:return c,d,F(1),F(1),F(1)
    def f(w):return 3*w*w-(2-4*h)*w-1
    lo,hi=F(1,3),F(1)
    assert f(lo)<0<f(hi)
    for _ in range(150):
        m=(lo+hi)/2
        if f(m)<0:lo=m
        else:hi=m
    z=sum(rootbounds((lo+hi)/2))/2
    return c,d,lo,hi,z
def m2(w):return (3*w+1)**2/((3*w-1)*(w+1)**3)
def H(k,z):
    c=(k+1/k)/2;d=(k-1/k)/2
    return c*(c*c*(9*z+6/z+1/z**3)-12*d*d/z)/16
def sheargram(q,z):
    c=(q+1/q)/2;d=(q-1/q)/2
    m=c*(z+1/z)/2;e=c*(z-1/z)/2
    return ((3*(m+d*sqrt3/2+e/2),A(3*(m/2+e))),
            (A(3*(m/2+e)),3*(m-d*sqrt3/2+e/2)))
def triangle_radius(G):
    a=G[0][0];b=G[1][1];d=G[0][1]
    return a*b*(a+b-2*d)/(4*det(G))
tot=[0]*5
for k in map(F,[1,'101/100','11/10','3/2','7/4','9/5','37/20','93/50','187/100',2]):
    c,d,lo,hi,z=params(k)
    below=(k<klo)
    if below:
        assert m2(lo)<F(27,16)
    else:
        assert k>khi and m2(hi)>F(27,16)
    Hk=H(k,z)
    assert (A(Hk)<A0)==below
    gmin=sheargram(1/k,z);gmax=sheargram(k,z)
    assert triangle_radius(gmin)==triangle_radius(gmax)==Hk
    for s in range(7):
        q=(1/k)*(1-F(s,6))+k*F(s,6)
        G=sheargram(q,z);assert det(G)==F(27,4)
        tr=triangle_radius(G);assert tr<=Hk
        R,nv,nc=radius(G)
        assert R<=tr
        if below:
            assert 0<=G[0][1]<=min(G[0][0],G[1][1]) and R==tr
            tot[3]+=1
        tot[0]+=1;tot[1]+=nv;tot[2]+=nc
    print('contrast k',k,'subcritical',below,'endpoint exact sign',(A(Hk)-A0).sign(),
          'actual intermediate controls',7)
# True two-primitive endpoint/midpoint countercontrast; physical equilateral base.
def gram_diag(q):
    return ((3*q,3*q/2),(3*q/2,(3*q+9/q)/4))
k=A(2);s=k/sqrt3
def pm(s):return (3*s*s+1)**2/(16*s**3)
for i,q in enumerate([sqrt3/k,sqrt3,sqrt3*k]):
    G=gram_diag(q);R,nv,nc=radius(G)
    assert R==(A0 if i==1 else pm(s))
    if i!=1:assert R<A0
    tot[4]+=1
    print('endpoint/midpoint physical q',q,'actual R²',R)
print('totals actual interval cells/vertices/cuts/exact acute same primitive/endpoint contrast cells',*tot)
