"""Exact Taylor-certified product-box oracle for a physical sine-length cycle.
Candidate floats are only a threshold-selection aid; verify_box is authoritative.
No geometry/atlas dependencies; production checker must regenerate a real cycle.
"""
from fractions import Fraction as F
from math import factorial, sin, pi, floor, ceil
from functools import lru_cache

def atan_interval(x,terms):
    x=F(x);s=sum(((-1)**j*x**(2*j+1)/F(2*j+1)) for j in range(terms));t=s+(-1)**terms*x**(2*terms+1)/F(2*terms+1)
    return min(s,t),max(s,t)
_A=atan_interval(F(1,5),32);_B=atan_interval(F(1,239),12)
_PI=(16*_A[0]-4*_B[1],16*_A[1]-4*_B[0])
PI=(F(314159265358979323846,10**20),F(314159265358979323847,10**20))
assert PI[0]<_PI[0]<_PI[1]<PI[1]

@lru_cache(maxsize=4096)
def sine_interval(t):
    t=F(t);assert 0<=t<=F(1,2)
    if not t:return F(0),F(0)
    if t==F(1,2):return F(1),F(1)
    x=PI[0]*t
    # 12 terms end with a negative term, so lower on [0,pi/2], next is upper.
    lo=sum(((-1)**j*x**(2*j+1)/factorial(2*j+1)) for j in range(12))
    hi=lo+x**25/factorial(25)+(PI[1]-PI[0])*t
    return max(F(0),lo),min(F(1),hi)

def prod(v):
    z=F(1)
    for a in v:z*=a
    return z

def verify_box(L,U):
    L=list(map(F,L));U=list(map(F,U));assert len(L)==len(U)>0
    assert all(0<x<=F(1,2) for x in L+U)
    lower=prod(sine_interval(x)[0] for x in L);upper=prod(sine_interval(x)[1] for x in U)
    assert lower>upper, 'product bound does not separate'
    return lower,upper

def choose(n,d,grid=10**6):
    """Returns (swap,L,U,fold,score), or None. Angles in units pi.
    L,U exact rational strings; fold is denominator side per chosen candidate.
    A U=1/2 component needs no denominator row. Swap reverses cycle product.
    """
    assert len(n)==len(d)>0
    if min(n+d)<=0 or max(n+d)>=1:return None
    na=[min(a,1-a) for a in n];da=[min(a,1-a) for a in d]
    swap=0
    if prod_float(na)<prod_float(da):n,d=d,n;na,da=da,na;swap=1
    # Integer common clearance; round outward conservatively. Upper .5 allowed.
    def bounds(h):
        L=[F(floor(x*grid)-h,grid) for x in na]
        U=[min(F(1,2),F(ceil(x*grid)+h,grid)) for x in da]
        return L,U
    def goodnum(h):
        L,U=bounds(h)
        return min(L)>0 and prod_float(L)>prod_float(U)
    lo=0;hi=min(floor(x*grid) for x in na)
    if not goodnum(lo):return None
    while hi-lo>1:
        h=(hi+lo)//2
        if goodnum(h):lo=h
        else:hi=h
    # Reserve additional clearance for rational confirmation instead of hunting exact boundary.
    for h in (max(0,3*lo//4),max(0,lo//2),0):
        L,U=bounds(h)
        try:verify_box(L,U)
        except AssertionError:continue
        return swap,[str(x) for x in L],[str(x) for x in U],[int(x>0.5) for x in d],h/grid
    return None

def prod_float(v):
    p=1.
    for x in v:p*=sin(pi*float(x))
    return p
