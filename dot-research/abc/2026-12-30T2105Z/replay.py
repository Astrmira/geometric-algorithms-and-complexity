#!/usr/bin/env python3
"""Exact rational tests of the general perturbed-node pole normal form."""
from fractions import Fraction as F
from math import isqrt, factorial
from itertools import product
BITS=640
UNIT=2**BITS
def lo(x):return F((x*UNIT).__floor__(),UNIT)
def hi(x):return F((x*UNIT).__ceil__(),UNIT)
class I:
    def __init__(self,l,h=None):
        self.l=lo(F(l)); self.h=hi(F(l if h is None else h)); assert self.l<=self.h
    def __add__(a,b):
        b=iv(b);return I(a.l+b.l,a.h+b.h)
    __radd__=__add__
    def __neg__(a):return I(-a.h,-a.l)
    def __sub__(a,b):return a+(-iv(b))
    def __rsub__(a,b):return iv(b)+(-a)
    def __mul__(a,b):
        b=iv(b);v=[x*y for x in [a.l,a.h] for y in [b.l,b.h]];return I(min(v),max(v))
    __rmul__=__mul__
    def __truediv__(a,b):
        b=iv(b);assert b.l*b.h>0;return a*I(1/b.h,1/b.l)
    def __rtruediv__(a,b):return iv(b)/a
    def __pow__(a,n):
        assert n>=0
        if n==0:return I(1)
        if n%2==0:
            z=a**(n//2)
            v=[z.l*z.l,z.h*z.h]
            return I(0 if z.l<=0<=z.h else min(v),max(v))
        return a*(a**(n-1))
def iv(x):return x if isinstance(x,I) else I(x)
def sqrt(x):
    x=iv(x);assert x.l>=0
    L=isqrt((x.l*UNIT*UNIT).__floor__())
    H=isqrt((x.h*UNIT*UNIT).__ceil__())+1
    return I(F(L,UNIT),F(H,UNIT))
def exp(x):
    x=iv(x);m=max(abs(x.l),abs(x.h));assert m<=1
    # Taylor remainder ≤ 3 |x|^(n+1)/(n+1)! on [-1,1].
    n=0;bound=3*m
    while bound>F(1,UNIT*4):
        n+=1;bound=3*m**(n+1)/factorial(n+1)
    def poly(z):
        s=F(1);v=F(1)
        for j in range(1,n+1):
            v=v*z/j;s+=v
        return s
    return I(poly(x.l)-bound,poly(x.h)+bound)
from random import Random
rng=Random(20261229)
def derivs(x,y,B,C,D,E,F0):
    Fy=x+2*B*y+D*x*x+2*E*x*y+3*F0*y*y
    Fx=y+3*C*x*x+2*D*x*y+E*y*y
    p=-Fx/Fy
    Fxx=6*C*x+2*D*y
    Fxy=1+2*D*x+2*E*y
    Fyy=2*B+2*E*x+6*F0*y
    q=-(Fxx+2*Fxy*p+Fyy*p*p)/Fy
    return p,q
def branch(x,B,C,D,E,F0):
    def poly(u):return u+B*u*u+x*(C+D*u+E*u*u+F0*u**3)
    a,b=-8*abs(x),8*abs(x)
    assert poly(a)<0<poly(b)
    # derivative ≥1/2 on interval (exact coarse estimate).
    assert 1-2*abs(B)*b-abs(x)*(abs(D)+2*abs(E)*b+3*abs(F0)*b*b)>F(1,2)
    for i in range(160):
        z=(a+b)/2
        v=poly(z)
        if v==0:a=b=z;break
        if v>0:b=z
        else:a=z
    return I(a,b)*x
def rho_for(x,y,B,C,D,E,F0):
    return -(x*y+B*y*y+C*x**3+D*x*x*y+E*x*y*y+F0*y**3)
def abs_bound(v):return max(abs(v.l),abs(v.h))
def gseries(x,y,B,C,D,E,F0,N=4):
    x=iv(x);y=iv(y)
    X=[x,I(1)]+[I(0)]*(N-1)
    Y=[y]+[I(0)]*N
    def add(a,b):return [u+v for u,v in zip(a,b)]
    def smul(c,a):return [c*u for u in a]
    def mul(a,b):
        return [sum((a[i]*b[k-i] for i in range(k+1)),I(0)) for k in range(N+1)]
    X2=mul(X,X);X3=mul(X2,X)
    Fy=x+2*B*y+D*x*x+2*E*x*y+3*F0*y*y
    for k in range(1,N+1):
        Y2=mul(Y,Y);Y3=mul(Y2,Y)
        terms=[mul(X,Y),smul(B,Y2),smul(C,X3),smul(D,mul(X2,Y)),smul(E,mul(X,Y2)),smul(F0,Y3)]
        coeff=sum((p[k] for p in terms),I(0))
        Y[k]=-coeff/Fy
    return [factorial(k)*Y[k] for k in range(N+1)]
checks=0;rat=[F(0)]*5;h_rat=[F(0)]*3
for i in range(30):
    B,C,D,E,F0=[F(rng.randint(-8,8),4) for j in range(5)]
    q=F(rng.randint(-4,4),4)
    if abs(q+C)<F(1,4):q+=1
    for k,sgn in product([8,12,16],[-1,1]):
        x=sgn*F(1,2**k);y=q*x*x
        rho=rho_for(x,y,B,C,D,E,F0)
        assert rho!=0
        ph=branch(x,B,C,D,E,F0)
        a=gseries(x,y,B,C,D,E,F0)
        b=gseries(x,ph,B,C,D,E,F0)
        for j in range(5):
            err=a[j]-b[j]+(-1)**j*factorial(j)*rho/x**(j+1)
            v=abs_bound(err)*abs(x)**j/abs(rho)
            assert v<10000
            rat[j]=max(rat[j],v)
        # Add any affine shear slope; compute the exact deficit derivative differences.
        w=F(-3,2)
        def H(p):
            g1=p[1]+w;g2=p[2];g3=p[3];g4=p[4]
            return [6-F(2,3)*g1*g1-g2,-sgn*(F(4,3)*g1*g2+g3),
                    -F(4,3)*(g2*g2+g1*g3)-g4]
        ha=H(a);hb=H(b);sigma=1 if rho*x>0 else -1
        for j in range(3):
            leading=2*sigma*abs(rho)*(-1)**j*F(factorial(j+2),2)/abs(x)**(j+3)
            err=ha[j]-hb[j]-leading
            v=abs_bound(err)*abs(x)**(j+2)/abs(rho)
            assert v<10000
            h_rat[j]=max(h_rat[j],v)
        checks+=1
print("near-node rational marks",checks,"value-through-fourth derivative controls",5*checks,"deficit derivative controls",3*checks)
print("observed max normalized R residuals",[float(r) for r in rat])
print("observed max normalized h residuals",[float(r) for r in h_rat])
