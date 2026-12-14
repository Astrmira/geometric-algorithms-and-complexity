"""Finite checks of the dyadic schedules and strict tiny chart; no asymptotic simulation."""
from fractions import Fraction as F
from itertools import product
for z in range(11,100001):
    p=1<<((8*z//11).bit_length()-1)
    assert 11*p<=8*z<=29*p and 44*p<=32*z
    assert 3*p<=8*(4*p-z)<=21*p and 5*4*p<=15*z
print('99990 covered dyadic exponents; VC and local thresholds checked')
def V(t):
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dist(a,b):
    return sum((x-y)**2 for x,y in zip(a,b))
def check(C):
    points=[]
    for h,f in product(range(3),[F(1),F(3,2)]):
        x=f*F(1,C**(4*(1+3**h)))
        pts=(x,*V(F(1,C**(3*3**h))))
        points.append((h,pts))
    for _,P in points:
        for _,Q in points:
            assert dist((P[0],0,0),Q)==1+(P[0]-Q[0])**2
            assert (dist((P[0],0,0),Q)>1)==(P!=Q)
    for a,t in product(range(3),repeat=2):
        u=F(1,16*C**(4*(1+3**a)))
        center=(2*u/(1+u*u),*(2*u*u*x/(1+u*u) for x in V(F(1,C**(3*3**t)))))
        for h,P in points:
            assert dist(center,P)!=1 and (dist(center,P)<1)==(a<h<=t)
for i in (16,32,64):
    check(2**i)
print('108 tangent distances and 162 strict interval signs passed exactly')
