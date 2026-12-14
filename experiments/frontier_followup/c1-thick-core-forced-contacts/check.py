"""Exact scalar and geometry controls for the proof."""
from fractions import Fraction as F
from math import factorial
# e^(1000/64) dominates 8^5 with an explicit finite Taylor bound.
n=F(1000,64)
assert sum(n**j/factorial(j) for j in range(12))>8**5
assert F(3*4,64)<F(1,4)
checks=0
for b in range(2,40):
    eta=F(1,b*b)
    assert eta/(2*(F(1,b)-eta))<=F(1,b)
    assert (1-eta**2/8)**2 >= 1-eta**2/4
    for j in range(1,65):
        gamma=F(j,64)
        if eta>gamma/4:continue
        for R in [F(1),F(3,2),F(2)]:
            reduction=2*(R/2)*eta*(3*gamma/4)-eta**2
            assert reduction>=gamma*eta/2
            assert reduction/(2*R)>=gamma*eta*R/16
            checks+=1
print('depth, contact and conic inequalities:',checks)
print('packing diameter and repair-series controls passed')
