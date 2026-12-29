#!/usr/bin/env python3
"""Joint affine slope/clearance approximate Minkowski-order obstruction."""
from fractions import Fraction as F
def test(mode,m,k,N):
    # Normalize lambda = 1+1/m, 1, or 1-1/m; q=e^(t/m).
    # Therefore a-axis ratio q^(2m +/-1), b-axis ratio q^(+/-1).
    a=F(mode,m)
    lam=1+a;E=3-lam
    delta=min(F(1,10**6*k),E*E/F(10**6*k));r=1-delta
    q=1+F(1,k)
    for j in range(1,N):
        A=q**(mode*j);B=q**((2*m+mode)*j)
        assert r*B>1
        if A<r:continue # the rK disk cannot fit at all in shorter axis
        assert B*r>A*A
        Dr=(r-1/B)**2-(1-(A/B)**2)*(1-(r/A)**2)
        assert Dr>0
        D1=(1/A-A/B)**2
        assert D1>0
        assert Dr==D1-(1-r)*( (1+r)*(1+1/(A*A)-1/(B*B))-2/B)
    if mode>0:
        # Actual large gaps; exact deficit and prior support ratio.
        J=100*m
        A=(1+F(1,m))**J;B=(1+F(1,m))**((2*m+1)*J)
        if A>=1:
            up=B*(1-A*A/B)**2/(A*A*(B-1))
            assert up<delta/16 and 1/A<F(1,4)
    print("lambda",lam,"delta",delta,"incomparable_samples",N,"all_gaps",N-1)
for args in [(1,2,100,31),(1,4,200,41),(1,8,400,51),(0,1,100,31),(-1,3,100,31),(-1,6,200,41),(-1,1,100,31)]:
    test(*args)
# Exact lambda=1 threshold with r= rational chosen on either side of 1/sqrt(2).
for r in [F(3,4),F(5,7),F(7,10),F(2,3)]:
    B=F(10**6);A=F(1)
    D=(r-1/B)**2-(1-B**-2)*(1-r*r)
    assert (D>0)==(2*r*r>1)
    print("lambda1 retained_scale",r,"far_gap_obstruction",D>0)
print("All exact full-slope small-clearance and lambda=1 phase controls passed.")
