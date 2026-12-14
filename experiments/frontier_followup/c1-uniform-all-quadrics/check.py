"""Exact controls for margins, common singular shifts and threshold rounding."""
from fractions import Fraction as Q
from math import factorial,ceil
for d in range(1,513):
    gamma=Q(1,2**(6*d)*factorial(6)*(3*2**(6*d))**6)
    assert (3+4*2**d)*Q(1,2**(50*(d+1)))<gamma
print('uniform margin controls: 512')
for eps in (Q(1,2),Q(1,32),Q(1,1024)):
    for z in (-40,-1,0,1,40):
        # F=x²−y² all along the singular z-axis; shift −eps²/8.
        F=lambda x,y,z:x*x-y*y-eps**2/8
        assert F(0,0,z)<0<F(eps/2,0,z)
print('common singular-shift controls: 15')
n=0
for den in range(1,64):
    for num in range(1,den+1):
        t=Q(num,den)
        for j in range(1,40):
            assert int(j/t)-int((j-1)/t)<=ceil(1/t)<=2/t
            n+=1
print('threshold multiplicity controls:',n)
