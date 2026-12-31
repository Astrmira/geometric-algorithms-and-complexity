#!/usr/bin/env python3
"""Exact exponent-relation checks and controlled analytic entropy endpoint slopes."""
from fractions import Fraction
import math
def logB_recip(t):
    return (-t*math.log(t)+(1-t)*math.log1p(-t))/2
def H(t):
    return -t*math.log(t)-(1-t)*math.log1p(-t)
def logB(p):
    pp=p/(p-1)
    return math.log(p)/(2*p)-math.log(abs(pp))/(2*pp)
count=endpoint=gauss=0
for p in [Fraction(i,12) for i in range(2,12)]:
    for q in [Fraction(i,13) for i in range(2,13)]:
        r=1/(1/p+1/q-1)
        s=r/(r-1)
        a,b=1/p-1,1/q-1
        c=a+b
        lam=a/c
        for th in [r*j/10 for j in range(1,10)]:
            al=(p-th)/(p*(1-th))
            be=(q-th)/(q*(1-th))
            ga=-th/(s*(1-th))
            assert 0<al<1 and 0<be<1 and 0<ga<1 and al+be+ga==2
            assert ga==c*th/(1-th) and al==1-lam*ga and be==1-(1-lam)*ga
            assert ((p-th)/(1-th))/al==p and ((q-th)/(1-th))/be==q
            assert (-th/(1-th))/ga==s
            count+=1
        exact=c/2*H(float(lam))
        sharp=logB(float(p))+logB(float(q))-logB(float(r))
        assert 0<exact<sharp+1e-12
        gauss+=1
for lam in [i/200 for i in range(1,200)]:
    for ga in [1e-4,1e-5,1e-6]:
        al=1-lam*ga
        be=1-(1-lam)*ga
        y=logB_recip(al)+logB_recip(be)+logB_recip(ga)
        assert abs(-y/ga-H(lam)/2)<ga*2+1e-8
        endpoint+=1
print(f"exact interpolation checks={count}; reverse threshold vs Gaussian={gauss}; endpoint slopes={endpoint}; MATCH")
