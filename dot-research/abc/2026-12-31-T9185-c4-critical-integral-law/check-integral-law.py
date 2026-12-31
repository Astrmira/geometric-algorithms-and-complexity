#!/usr/bin/env python3
"""Exact rational controls for shell accumulation and normalized dyadic sum.
Regular-variation facts and physical probability estimates are proved/cited
separately. Integer shell powers and dyadic log proxies avoid floating point.
"""
from fractions import Fraction as F
from collections import Counter
import math
stats=Counter()
def log2_floor(n):return n.bit_length()-1
for J in [16,32,64,128,256,512,1024,2048,4096]:
    for r in [-3,-2,-1,0,1,2,3]:
        s=sum((F(i)**r for i in range(1,J+1)),F(0))
        if r<-1: assert 1<=s<=2
        elif r==-1:
            L=log2_floor(J)
            assert F(L,2)<=s<=L+1
        else:
            assert F(J**(r+1),2**(r+1))<=s<=J**(r+1)
        stats['power_shell_integral_controls']+=1
    # Proxy for g(s)^3=1/[s log(s)]: sum dyadic shell-index blocks.
    s=sum((F(1,i*max(1,log2_floor(i))) for i in range(2,J+1)),F(0))
    L=log2_floor(J);H=sum(F(1,j) for j in range(1,L+1))
    assert H/4<=s<=H
    stats['iterated_critical_integral_controls']+=1
# Verify exact finite versions of normalized upper saddle sum bounded by
# the concrete split i<=6(j+1), geometric fine tail beyond.
for P in [0,1,2,4,8]:
    total=F(0)
    for j in range(41):
        row=sum((min(F(2)**(j-i),F(2)**(-4*j)*(1+i)**P)
                 for i in range(0,12*(j+1))),F(0))
        # first branch bound for tail i>6(j+1), polynomial branch before it
        bound=F(2)**(-4*j)*(6*(j+1)+1)**(P+1)+F(2)**(j-6*(j+1))
        assert row<=bound;total+=row
        stats['normalized_dyadic_row_controls']+=1
    assert total>0
    stats['fixed_polynomial_envelope_controls']+=1
# h=n^-6/5 A^-1/5, b=n^3h^2, mu=bA, far=n^3h^3.
h=(F(-6,5),F(-1,5));mu=(3+2*h[0],1+2*h[1])
pf=(3+3*h[0],3*h[1]);assert tuple(a+b for a,b in zip(mu,pf))==(0,0)
assert (6+5*h[0],1+5*h[1])==(0,0)
stats['exact_integral_balance_controls']+=2
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
