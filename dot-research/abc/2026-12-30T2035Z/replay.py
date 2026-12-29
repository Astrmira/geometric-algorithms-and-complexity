#!/usr/bin/env python3
"""Dyadic interval verifier for near-nodal irreducible cubic shape laws."""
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
def raw(s,lam,e,t,de):
    m=6-F(2,3)*lam*lam
    A=de*t**3; h=s+t*e
    q=m*s*s/2-A/h;qp=m*s+A/h**2;qpp=m-2*A/h**3
    y=2*q/(1+sqrt(1+4*q/h))
    den=1+2*y/h
    yp=(qp+(y/h)**2)/den
    ypp=(qpp-2*(yp-y/h)**2/h)/den
    return y,yp,ypp
def law(s,lam,e,t,de):
    y,yp,ypp=raw(s,lam,e,t,de)
    y0,yp0,_=raw(F(0),lam,e,t,de)
    m=6-F(2,3)*lam*lam
    g=-lam*s+y-y0-yp0*s
    gp=-lam+yp-yp0
    assert ypp.l>=m/2 and ypp.h<=m
    if s>0:assert gp.l>=-lam and gp.h<=-lam/2
    return g,gp
def gj(A,B,w):
    L=A*w*w+B
    return -L*sqrt(L)/2, w*A*L*L/2
def ellipse(a,b,w,h0):
    den=sqrt(b*b+a*a*w*w)
    return a*a*w/den,h0-b*b/den,a,b
def sign(p,E):
    X,Y=p;h,v,a,b=E
    return ((X-h)/a)**2+((Y-v)/b)**2-1
columns=[(F(1,2),F(0),F(0)),(F(1,3),F(11,6),F(-1)),
         (F(1,5),F(5,2),F(-2)),(F(3,4),F(-1),F(1)),
         (F(7,8),F(3,4),F(4)),(F(2,5),F(4),F(-3))]
def Q(q,x):
    z,c,d=q
    return -z*x**3-x*x/z+c*x+d
rows=[]
for x in [F(1,2),F(3,2),F(5,2),F(7,2),F(1,4),F(4),F(9,2)]:
    vals=sorted(set(Q(q,x) for q in columns))
    for a,b in zip(vals,vals[1:]):
        rows.append((x,(a+b)/2))
# Ensure the physical control contains ABAB private alternations for designated pair:
assert all((Q(columns[1],F(2*j+1,2))>Q(columns[0],F(2*j+1,2)))==(j%2==1) for j in range(4))
def replay(lam,k):
    e=F(1,2**k);de=e**4;t=e**8
    assert min(q[0] for q in columns)>e
    m=6-F(2,3)*lam*lam
    assert 2*e<=m/8
    b0=min(F(1,2),lam/(2*m),1/(1024*m))
    assert t<=b0
    budget_checks=0
    for s in [F(0),t*e,t/4,t/2,t,b0/4,b0/2,b0]:
        y,yp,ypp=raw(s,lam,e,t,de)
        assert ypp.l>=m/2 and ypp.h<=m
        budget_checks+=2
    U0=(3-lam)/(3+lam);w0=-sqrt(U0);L0=U0+1
    Ap=2+2*lam/3
    D0=F(3,4)*sqrt(L0)*Ap
    E0=6*U0/(9-lam*lam);C0=D0*E0
    H=-w0*Ap*L0*L0/2
    ss=t*(1-e);gs,gps=law(ss,lam,e,t,de)
    A=exp(2*ss-2*gs/3);B=exp(-2*ss-2*gs/3)
    U=exp(-4*ss)*(3+gps)/(3-gps)
    w=-sqrt(U-E0*de*t)
    G,J=gj(A,B,w)
    ell=C0/H*de*t;W=H*t*ell**3
    Gbase=G+C0*de*t*t
    Jbase=J+H*t
    E=[]
    for z,c,d in columns:
        s=t*(z-e);g,gp=law(s,lam,e,t,de)
        a,b=exp(g+s),exp(g-s)
        ww=w+H*t*ell**2*c
        E.append(ellipse(a,b,ww,W*d))
    true=false=ambiguous=0
    # Fixed common interior point: reference limiting center at s=0, slope w0, height0.
    common=ellipse(I(1),I(1),w0,I(0))[:2]
    for E_j in E:
        assert sign(common,E_j).h<0
    for j,(X,Y) in enumerate(rows):
        x=ell*X;y=w*x+Gbase*x*x+Jbase*x*x*x+W*Y
        for q,E_j in zip(columns,E):
            val=sign((x,y),E_j)
            target=Y<Q(q,X)
            if val.h<0:
                assert target;true+=1
            elif val.l>0:
                assert not target;false+=1
            else:
                ambiguous+=1
    print("lambda",lam,"e",e,"columns",len(E),"rows",len(rows),"true",true,"false",false,"unresolved",ambiguous,"common interior",len(E),"budget checks",budget_checks)
    assert ambiguous==0
    return true,false
total=[0,0]
for lam,k in product(map(F,["1/4","1","2","11/4"]),[6,7,8]):
    x=replay(lam,k);total=[a+b for a,b in zip(total,x)]
print("TOTAL strict physical",total)
