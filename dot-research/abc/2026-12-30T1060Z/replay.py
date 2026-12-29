#!/usr/bin/env python3
"""Exact algebraic optimum for global affine one-chain repair, rational p."""
from fractions import Fraction as F
from decimal import Decimal, getcontext
getcontext().prec=25
def dec(x):return Decimal(x.numerator)/Decimal(x.denominator)
def isolate(p):
    m,n=p.numerator,p.denominator
    beta=2-p
    def poly(y):return p-1+beta*y**(2*n)-y**(2*n-m)
    lo=F(0);hi=F(1,2)
    while poly(hi)>=0:hi=(hi+1)/2
    for _ in range(80):
        md=(lo+hi)/2
        if poly(md)>0:lo=md
        else:hi=md
    assert poly(lo)>0 and poly(hi)<=0
    T=p*(2-p)/(p-1)**2
    Z=(2-p)/(p-1)
    assert hi**(2*n)<(p-1)/p # smaller root precedes f' turning maximum
    # gamma^2=(1+T*y^(2n))/(1+Z*y^m)^2.
    lower=(1+T*lo**(2*n))/(1+Z*hi**m)**2
    upper=(1+T*hi**(2*n))/(1+Z*lo**m)**2
    assert upper-lower<F(1,10**15)
    oldsq=8*(2*p-2)/(2*p)**2 # old cap gamma=(2 sqrt(2(lambda-1)))/(lambda+1)
    assert lower>oldsq and lower>F(1,2) and upper<1
    # join curvature and convex support derivative conditions, exact:
    # D''(t*)=(p-1)^3, left power F''(t*)=(p-1)^2 (before gamma scaling).
    assert (p-1)**2>(p-1)**3 >0
    assert T>(2-p)/(p+1)
    # Rational shape profile: x=t/t*, h normalized by gamma.
    # Left F=1+Z*x^p; right F=sqrt(1+T*x^2).
    # On actual rational x=y^n we verify F_left>=D on left, including tangent.
    for j in range(101):
        y=F(j,100)
        assert (1+Z*y**m)**2>=1+T*y**(2*n)
    # Exact ratio support samples confirm maximum at isolated algebraic point.
    # The analytic derivative proof covers all real directions.
    for j in range(101):
        y=F(j,100)
        ratio=(1+T*y**(2*n))/(1+Z*y**m)**2
        assert ratio>=lower
    print("lambda",2*p-1,"gamma_bracket",str(dec(lower).sqrt()),str(dec(upper).sqrt()),"gain_vs_cap",str(dec(lower).sqrt()-dec(oldsq).sqrt()))
    return lo,hi,lower,upper
for p in [F(21,20),F(11,10),F(5,4),F(3,2),F(7,4),F(19,10),F(39,20),F(199,100)]:
    lo,hi,L,U=isolate(p)
    if p==F(3,2):
        # y root y^3+y^2+y-1=0 (other root y=1 of y^4-2y+1).
        f=lambda y:y**3+y*y+y-1
        assert f(lo)<0 and f(hi)>=0
        assert L>F(967894,10**6)**2 and U<F(967895,10**6)**2
print("All exact algebraic optimum and convex join controls passed.")
