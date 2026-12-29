#!/usr/bin/env python3
"""Exact actual nonellipsoidal box lower transfer in dimensions 2,3,4.
John ellipsoid is unit ball for a cube by uniqueness and signed permutation symmetry.
A diagonal affine map gives the stated actual principal semiaxes.
"""
from fractions import Fraction as F
from itertools import product
from math import gcd

def ceil(x):return -(-x.numerator//x.denominator)
def isprime(m):return m>=2 and all(m%d for d in range(2,int(m**.5)+1))
def box_power(P,C,D,a):
    # Actual local rectangular-box membership: orthonormal principal
    # coordinates along D and its perpendicular, with all other coordinates 0.
    x,y=P[0]-C[0],P[1]-C[1]; h,k=D
    long=x*h+y*k; trans=x*k-y*h; q=h*h+k*k
    return long*long,a*a*q,trans*trans,q
def check(power,r0,yes,d):
    l,ln,t,tn=power
    if yes:
        assert 4*l*r0.denominator**2<ln*r0.numerator**2
        assert t==0
        assert l*r0.denominator**2<ln*r0.numerator**2 and t*r0.denominator**2<tn*r0.numerator**2
    else:
        assert t>4*d*d*tn
        assert t>tn
def control(d,m,r,L,delta):
    assert isprime(m) and r%2==0
    n=r*m; R=4*r*m*m; a=ceil(F(2*d*R*L)/(1-delta))
    assert a>=F(2*d*R*L)/(1-delta)
    # Remaining actual half-axes may be any values between 1 and a.
    halfaxes=(a,*([F(2)]*(d-2)),1)
    grid=list(product(range(1,n+1),repeat=2))
    lines=list(product(range(1,m//2+1),range(1,n//2+1),range(1,m+1)))
    points=set();pr=du=true=false=0
    for h,x,y in lines:
        assert gcd(h,m)==1
        # Coordinates scaled by d times the previous ellipsoid transfer.
        p=(4*d*n*L*h,4*d*(m*x-h*y))
        assert p not in points;points.add(p)
        c=(4*d*m*x+2*d*m*(r-1)*h,4*d*m*L*y+2*d*m*L*(r-1)*m)
        u=(h,L*m)
        count=0
        for X,Y in grid:
            yes=(m*(X-x)-h*(Y-y)==0);count+=yes
            check(box_power((4*d*m*X,4*d*m*L*Y),c,u,a),1-delta,yes,d)
            # Physical dual line body and test point; extras remain at zero.
            dc=(d*m*n*L,4*d*m*X-d*m*Y);duvec=(n*L,-Y)
            check(box_power(p,dc,duvec,a),1-delta,yes,d)
            pr+=1;du+=1;true+=yes;false+=not yes
        assert count==r
    print("dimension",d,"grid",n,"line labels",len(lines),"actual box halfaxes",halfaxes,
          "angle tan cap",F(1,L),"true/false each",true,false,
          "primal box signs",pr,"dual box signs",du)
    return pr,du

total=[0,0]
for args in ((2,3,2,1,F(1,3)),(3,5,2,4,F(1,2)),(4,7,2,16,F(2,3))):
    for i,v in enumerate(control(*args)):total[i]+=v
print("Total exact actual box signs",*total)
print("All exact nonellipsoidal John-axis transfers passed.")
