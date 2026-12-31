#!/usr/bin/env python3
from fractions import Fraction as Q
from math import comb

checks=0
for den in range(2,61):
    for A in range(den):
        a=Q(A,den)
        for D in range(den-A+1):
            d=Q(D,den)
            if a<=Q(1,2):
                M=a+d+(Q(1,2)-a)*(1-a-d)/(1-a)
                assert M==Q(1,2)+d/(2*(1-a))
            else:
                M=(a+d)/(2*a)
                assert M==Q(1,2)+d/(2*a)
            assert M>=(1+d)/2
            checks+=1
# Symbolic powers in Gaussian line convolution integral, including arbitrary p.
pchecks=0
for den in range(1,20):
    for num in range(den+1,3*den+2):
        p=Q(num,den)
        r=1/(2*p-1)
        assert 2*p==1+1/r
        # (2*pi)^(-p*r)*(pi/p)^(r/2)*sigma^(-(2*p-1)*r)
        # times 2*sigma*sqrt(pi/(p*r)).
        exponent_two=1-p*r
        exponent_pi=-p*r+r/2+Q(1,2)
        exponent_sigma=-(2*p-1)*r+1
        exponent_p=-r/2-Q(1,2)
        assert exponent_two==(p-1)/(2*p-1)
        assert exponent_pi==exponent_sigma==0
        assert exponent_p==-p/(2*p-1)
        assert 2*p*r==2*p/(2*p-1)
        pchecks+=1
assert Q(2**4*5**5,3**6)==Q(50000,729)
print("PASS",checks,"exact half-mass inequalities;",pchecks,"reverse-Young Gaussian exponent controls")
print("PASS physical threshold G_*^10=50000/729")
