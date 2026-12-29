#!/usr/bin/env python3
"""Exact clearance-dependent bridge gap and finite rational precision checks."""
from fractions import Fraction as F
from random import Random
from itertools import product
ps=(F(8,7),F(3,2),F(5,3),F(7,4),F(19,10),F(63,32))
M=F(1000)
control=0
for p in ps:
    a,b=p.numerator,p.denominator
    q=p-1
    assert M*M*q**3>16
    for kbits in (0,1,4,16,32,64,128,256,512):
        gamma=F(1,2**kbits)
        chi=max(F(31,32),1-gamma/2)
        assert chi>1-gamma and chi<1
        assert 1-chi*chi>=F(63,1024)*gamma
        # c_g=r^b, k=M/r^a, r=2^j. The bound kc_g≤sqrt(1−chi²)/2
        # follows at j linear in the clearance bit count, exact throughout.
        j=24+kbits
        r=F(2**j); c=r**b; k=M/r**a
        assert (k*c)**2*4<=1-chi*chi
        assert k*c*c>1
        tm2=(k*k*c**4-1)/(c*c-k*k*c**4)
        assert tm2<1/(chi*chi)-1
        control+=1
print("Exact clearance-dependent bridge gap cases",control,"minimum clearance",F(1,2**512))

rng=Random(987421)
precision=tip=0
for B in (3,5,8,12,20,30):
    M0=2**B
    def rat():
        return F(rng.randrange(-M0+1,M0),rng.randrange(1,M0))
    for i in range(1000):
        x=rat();h=rat();a=abs(rat())
        if not a:continue
        # Restrict to actual queried true horizontal slab.
        if abs(x-h)>a:continue
        d=a-abs(x-h)
        if d==0:tip+=1;continue
        assert d>=F(1,2**(3*B))
        assert d/a>=F(1,2**(4*B))
        precision+=1
print("Exact rational bit-clearance true site controls",precision,"exact tips skipped",tip)
print("All exact quantitative tip-clearance controls passed.")
