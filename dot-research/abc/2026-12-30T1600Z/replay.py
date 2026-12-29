#!/usr/bin/env python3
"""Exact radical-free support and vertical-gradient obstruction controls."""
from fractions import Fraction as F
from itertools import product
cases=(F(8,7),F(3,2),F(5,3),F(7,4),F(19,10),F(63,32))
inner=outer=arcs=obs=0
for p in cases:
    q=p-1; t02=(2-p)/q; D02=1+t02
    # Represent F(t)*D(t0) exactly for t=t0 z^den, so t^p is
    # algebraically eliminated at all these sampled argument values.
    a0=D02-t02/p; b0=t02/p
    assert a0==F(2)/p
    assert a0*a0/D02==4*q/(p*p)
    assert q*D02==1
    assert p*2*a0==2*(q*D02+1)
    for i in range(65):
        z=F(i,64)
        t2=t02*z**(2*p.denominator)
        fp=a0+b0*z**p.numerator
        assert fp*fp<=D02*(1+t2) # F^2<=D(t)^2
        # F−tF' and F' nonnegative, multiplied by D0.
        assert a0+(1-p)*b0*z**p.numerator>0
        if i:assert p*b0*z**p.numerator>=0
        # DM(t)^2 = [D'/t^(p−1)]^2 relative to the t0 value:
        # t^(4−2p)/(1+t²) versus t0^(4−2p)/(1+t0²).
        assert z**(4*p.denominator-2*p.numerator)*D02<=1+t2
        inner+=1
    for i in range(65):
        t2=t02*(1+F(i,8))
        # Expected signs of G' and G'' after multiplication by positive factors.
        assert q*(1+t2)-1>=0
        assert (p-2)+(p+1)*t2>=0
        # G/2−tG'/2, times D^3 positive
        assert p*(1+t2)+t2>0
        outer+=1
    for k in range(1,65):
        z=F(k,64);x=(1-z*z)/(1+z*z);y=2*z/(1+z*z)
        assert x*x+y*y==1
        if x*x<=q:
            assert x==0 or y*y/(x*x)>=t02
            arcs+=1
    # Choose a rational normal whose w=x^2 lies strictly between q and
    # chi^2=(q+1)/2 at s0=0; then a rational small step preserves the arc
    # while decreasing the actual y-support coordinate.
    chi2=(q+1)/2
    v=F(1);u=None
    for k in range(1,3000):
        z=F(k,100)
        w=z*z/(z*z+1)
        if q<w<chi2:u=z;break
    assert u is not None
    for n in (10**3,10**4,10**5):
        z=1+F(1,n)
        a=z**(2*p.numerator)
        b=z**(2*(p.numerator-p.denominator))
        w1=(a*u)**2/((a*u)**2+b*b)
        y0sq=1/(1+u*u)
        y1sq=b**4/((a*u)**2+b*b)
        if w1<chi2 and y1sq<y0sq:
            assert q<w1<chi2
            obs+=1
    print("p",p,"chi_opt^2",q,"t0^2",t02,"A^2",a0*a0/D02,
          "actual obstruction normal",u,v,"requested chi^2",chi2)
assert obs>=len(cases)
print("Exact inner-support comparisons",inner,"outer generator comparisons",outer,
      "retained boundary signs",arcs,"actual gradient obstructions",obs)
print("All exact zero-margin central-slab chain controls passed.")
