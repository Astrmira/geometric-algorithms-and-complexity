#!/usr/bin/env python3
"""Independent rational zonal-harmonic recurrence and radial ratio controls."""
from fractions import Fraction
import math
import random
rng=random.Random(177503)
poly=ratios=direct=0; maxerr=0
for d in range(2,10):
    for x in [Fraction(i,11) for i in range(-11,12,2)]:
        vals=[]
        for l in range(45):
            a=Fraction(0); moment=Fraction(1)
            for j in range(l//2+1):
                if j: moment*=Fraction(2*j-1,d+2*j-2)
                a+=math.comb(l,2*j)*(-1)**j*x**(l-2*j)*(1-x*x)**j*moment
            vals.append(a)
        for l in range(1,len(vals)-1):
            assert (l+d-1)*vals[l+1]==(2*l+d-1)*x*vals[l]-l*vals[l-1]
            assert abs(vals[l])<=1
            poly+=1
    for eps in [.15,.05,.01,.001]:
        for _ in range(45):
            a=eps*rng.uniform(.04,1); b=eps*rng.uniform(.04,1)
            for t in [1e-9,1e-5,.05,.25,.5,.75,.95,1-1e-5,1-1e-9]:
                r=abs(a-b)+(a+b-abs(a-b))*t
                L=[(a+b+r)/2,(a+b-r)/2,(r+a-b)/2,(r-a+b)/2]
                def sinc(x):return math.sin(x)/x if x else 1.
                core=math.prod(sinc(v) for v in L)/(sinc(a)*sinc(b))**2
                ratio=sinc(r)/(sinc(a)*sinc(b))*core**((d-3)/2)
                assert abs(math.log(ratio))<=10*d*eps*eps
                ratios+=1
                if .05<=t<=.95 and eps>=.01:
                    zS=(math.cos(r)-math.cos(a)*math.cos(b))/(math.sin(a)*math.sin(b))
                    zE=(r*r-a*a-b*b)/(2*a*b)
                    numeric=(math.sin(r)/(math.sin(a)*math.sin(b)))/(r/(a*b))*((1-zS*zS)/(1-zE*zE))**((d-3)/2)
                    err=abs(numeric/ratio-1)
                    assert err<1e-7,(a,b,r,d,err)
                    direct+=1;maxerr=max(maxerr,err)
print(f"exact harmonic recurrences={poly}; uniform sinc ratio controls={ratios}; independent interior density comparisons={direct}; maximum relative mismatch={maxerr:.8g}; MATCH")
