"""Rational affine log(sin(pi*t)) support oracle, t in (0,1)."""
from fractions import Fraction as F
from math import factorial, floor, ceil, log,sin,cos,pi
from functools import lru_cache
import sys
sys.path.insert(0,'/tmp/c4-sine-product-box-final')
from sine_product_box_v2 import PI, sine_interval

def down(x,M):return F(floor(x*M),M)
def up(x,M):return F(ceil(x*M),M)

def log12(x,terms=24):
    x=F(x);assert 1<=x<=2
    z=(x-1)/(x+1)
    lo=2*sum(z**(2*j+1)/F(2*j+1) for j in range(terms))
    return lo,lo+2*z**(2*terms+1)/(F(2*terms+1)*(1-z*z))
LOG2=log12(F(2))
@lru_cache(maxsize=8192)
def positive_log(x):
    x=F(x);assert x>0
    q=0
    while x<1:x*=2;q-=1
    while x>2:x/=2;q+=1
    l,h=log12(x)
    A,B=q*LOG2[0],q*LOG2[1]
    return l+min(A,B),h+max(A,B)
@lru_cache(maxsize=4096)
def logsine(t):
    t=F(t);assert 0<t<1
    u=min(t,1-t);l,h=sine_interval(u)
    # Short exact outward rational approximations keep the log series cheap.
    ls=down(l,10**18);hs=up(h,10**18)
    if ls>0:l=ls
    h=min(F(1),hs)
    assert l>0
    return positive_log(l)[0],positive_log(h)[1]
@lru_cache(maxsize=4096)
def derivative(t):
    t=F(t);assert 0<t<1
    if t==F(1,2):return F(0),F(0)
    u=min(t,1-t);x=PI[0]*u
    # 12 cosine terms finish negative; next term upper, Lipschitz outward below.
    c0=sum((-1)**j*x**(2*j)/factorial(2*j) for j in range(12))
    c1=c0+x**24/factorial(24)
    c0=max(F(0),c0-(PI[1]-PI[0])*u);c1=min(F(1),c1)
    s0,s1=sine_interval(u);assert s0>0
    lo=PI[0]*c0/s1;hi=PI[1]*c1/s0
    return (lo,hi) if t<F(1,2) else (-hi,-lo)
@lru_cache(maxsize=4096)
def secant(l,h,M=10**6):
    l,h=F(l),F(h);assert 0<l<h<1
    a,b=logsine(l)[0],logsine(h)[0]
    m=down((b-a)/(h-l),M);c=down(min(a-m*l,b-m*h),M)
    return m,c
@lru_cache(maxsize=4096)
def tangent(t,M=10**6):
    t=F(t);assert 0<t<1
    l,h=derivative(t);m=down((l+h)/2,M)
    err=max(abs(m-l),abs(m-h));c=up(logsine(t)[1]-m*t+err,M)
    return m,c

def verify_support(lower,upper):
    # Returns exact affine coefficients for every local lower and global upper.
    assert len(lower)==len(upper)>0
    L=[secant(F(a),F(b)) for a,b in lower];U=[tangent(F(t)) for t in upper]
    return L,U

def numeric_choose(a,b,G=10**6):
    assert len(a)==len(b)>0
    if min(a+b)<=1/G or max(a+b)>=1-1/G:return None
    def ls(x):return log(sin(pi*x))
    swap=0
    if sum(map(ls,a))<sum(map(ls,b)):a,b=b,a;swap=1
    residual=sum(map(ls,a))-sum(map(ls,b))
    if residual<1e-7:return None
    # Lower interval width selectable; tangent at rounded denominator candidate.
    T=[F(round(x*G),G) for x in b];T=[max(F(1,G),min(F(G-1,G),t)) for t in T]
    def widths(w):
        z=[]
        for x in a:
            v=min(w,min(x,1-x)*.5)
            l=max(1,floor((x-v)*G));h=min(G-1,ceil((x+v)*G));z.append((F(l,G),F(h,G)))
        return z
    def predict(L):
        lo=sum(ls(float(l))+(ls(float(h))-ls(float(l)))*(x-float(l))/float(h-l) for x,(l,h) in zip(a,L))
        return lo-sum(map(ls,b))
    wlo=0.;whi=.49
    for _ in range(22):
        w=(wlo+whi)/2;L=widths(w)
        if predict(L)>residual*.4:wlo=w
        else:whi=w
    best=None
    # Several bounded widths; exact rational output verification each time.
    for w in (wlo, wlo*.5,wlo*.25,wlo*.1):
        L=widths(w)
        if any(not float(l)<x<float(h) for x,(l,h) in zip(a,L)):continue
        ls0,us0=verify_support(L,T)
        v=sum(float(m)*x+float(c) for (m,c),x in zip(ls0,a))-sum(float(m)*x+float(c) for (m,c),x in zip(us0,b))
        norm=max(1.,*(abs(float(m)) for m,c in ls0+us0),abs(float(sum(c for m,c in ls0)-sum(c for m,c in us0))))
        score=min(v/norm,min(min(x-float(l),float(h)-x) for x,(l,h) in zip(a,L)))
        if score>1e-8 and (best is None or score>best[0]):best=(score,swap,[[str(l),str(h)] for l,h in L],[str(t) for t in T])
    return best
