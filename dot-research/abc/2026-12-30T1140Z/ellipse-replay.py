#!/usr/bin/env python3
"""Exact four-proper-crossing witness for every normalized ellipse obstruction class."""
from fractions import Fraction as F
def nested(A,B):
    assert 1<=A<=B and B>A*A
    D=1/(A*A)-1/B;C=1/(A*A)-1/(B*B)
    assert D>0 and C>0
    eta=min(F(1,2),D/C)
    t0=1-eta
    bare=2*eta*D-eta*eta*C
    assert bare>=eta*D>0
    eps=min(B*eta*D/4,(B-1)/2)
    d=B-1-eps
    P=lambda t:(1-t*t)/(A*A)+(d+t)**2/(B*B)-1
    assert P(-1)<0 and P(t0)>0 and P(1)<0
    # Actual quadratic has two roots strictly between -1 and 1, one on each
    # side of t0; each gives two different circle points ±sqrt(1-t²).
    # P changes sign at each root, so all four intersections are proper.
    coef=(1/(B*B)-1/(A*A),2*d/(B*B),1/(A*A)+d*d/(B*B)-1)
    assert coef[0]<0 and coef[1]**2-4*coef[0]*coef[2]>0
    return eps,d,t0,coef
cases=[
 (F(1),F(2)),(F(2),F(5)),(F(11,10),F(1211,1000)),
 (F(3,2),F(9,4)+F(1,10**8)),(F(3),F(100)),
 (F(4,5),F(6,5)),(F(1,5),F(1,2)),(F(7,10),F(9,10)),
 (F(1,2),F(1)),
]
for A,B in cases:
    assert A<=B
    assert not (B<=A*A or B*B<=A)
    if A<1<B:
        # On the circle y parameter, x²=1-y².
        P=lambda t:(1-t*t)/(A*A)+t*t/(B*B)-1
        assert P(0)>0>P(1)
        print("crossed_axes",A,B,"four_proper_contacts")
    else:
        if B<=1:A,B=1/B,1/A;flag="reversed_normalization"
        else:flag="nested_axes"
        eps,d,t0,coef=nested(A,B)
        print(flag,A,B,"inward_offset",eps,"exact_four_contacts")
print("All rational four-proper-crossing constructions passed.")
