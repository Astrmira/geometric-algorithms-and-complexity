#!/usr/bin/env python3
"""Exact discrete dyadic and rational coefficient controls, not a small-set theorem simulation."""
from fractions import Fraction as Q
from random import Random
rng=Random(4701)
checks=0
for k in range(1,13):
    D=2**k;q=Q(1,2*D)
    beta=2-Q(3,2)*(1-q)/(1-q/2)
    assert beta==Q(1,2)+Q(3,2*(2**(k+2)-1))
    for _ in range(60):
        # Nonnegative decreasing-ratio weights, finite tail.
        w=[Q(rng.randrange(1,100))]
        for j in range(15):
            w.append(w[-1]*q*Q(rng.randrange(101),100))
        mass=sum(w)
        for j in range(len(w)):
            assert sum(w[j:])<=q**j*mass
        assert sum(x*Q(1,2)**j for j,x in enumerate(w))/mass >= (1-q)/(1-q/2)
        checks+=1
    for d in range(2,20):
        p=Q(d+1,d);r=1/(2*p-1)
        assert 2*p*r==1+r
        assert 2*(2-r)-3*(1-r)==2*p*r
assert Q(1,2)+Q(3,2*(2**4-1))==Q(3,5)
assert Q(1,2)+Q(3,2*(2**5-1))==Q(17,31)
print("PASS",checks,"finite geometric-scale domination controls; exact codimension energy and interpolation identities")
