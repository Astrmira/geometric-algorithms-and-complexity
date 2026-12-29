#!/usr/bin/env python3
"""Exact congruent rotating ellipse transfer of the explicit integer line stock.
No probabilistic lower-bound claims are inferred from these small controls.
All physical coordinates are integers; common minor axis=1.
"""
from fractions import Fraction as F
from itertools import product
from math import gcd

def ceil(x):return -(-x.numerator//x.denominator)
def isprime(m):return m>=2 and all(m%d for d in range(2,int(m**.5)+1))
def power(P,C,D,a):
    x,y=P[0]-C[0],P[1]-C[1]
    h,k=D
    l=x*h+y*k
    q=x*k-y*h
    return l*l+a*a*q*q, a*a*(h*h+k*k)
def signs(v,w,r0,yes):
    if yes:
        # Stronger margin than robust inner scale.
        assert 4*v*r0.denominator**2<w*r0.numerator**2
    else:
        assert v>4*w

def control(m,r,L,delta):
    assert isprime(m) and r%2==0
    n=r*m; R=4*r*m*m; a=ceil(F(2*R*L,1)/(1-delta)); b=1
    assert a>=F(2*R*L)/(1-delta)
    grid=list(product(range(1,n+1),repeat=2))
    lines=list(product(range(1,m//2+1),range(1,n//2+1),range(1,m+1)))
    line_pts=set()
    primal_checks=dual_checks=inside=outside=0
    # e=1/L, primal coordinates first contracted horizontally then scaled
    # by 4*m*L so all ellipses have identical major=a/minor=1.
    # Dual coordinates first contracted vertically then scaled by 4*m*n*L.
    for h,x,y in lines:
        assert gcd(h,m)==1
        p=(4*n*L*h,4*(m*x-h*y))
        assert p not in line_pts; line_pts.add(p)
        c=(4*m*x+2*m*(r-1)*h,4*m*L*y+2*m*L*(r-1)*m)
        d=(h,L*m)
        ct=0
        for X,Y in grid:
            yes=(m*(X-x)-h*(Y-y)==0)
            if yes:ct+=1
            v,w=power((4*m*X,4*m*L*Y),c,d,a)
            signs(v,w,1-delta,yes)
            primal_checks+=1
            if yes:inside+=1
            else:outside+=1
            dc=(m*n*L,4*m*X-m*Y)
            dd=(n*L,-Y)
            v,w=power(p,dc,dd,a)
            signs(v,w,1-delta,yes)
            dual_checks+=1
        assert ct==r
    # Angle windows: tan offset from endpoint ≤ e (dual) / e/2 (primal).
    assert max(F(h,L*m) for h,_,_ in lines)<=F(1,2*L)
    assert max(F(Y,n*L) for _,Y in grid)<=F(1,L)
    print("grid",n,"x",n,"line inventory",len(lines),"K",a,
          "shrink_factor",1-delta,"angle_tan_cap",F(1,L),
          "true per orientation",inside,"false per orientation",outside,
          "primal exact",primal_checks,"dual exact",dual_checks)
    return primal_checks,dual_checks

total=[0,0]
for params in [(3,2,1,F(1,3)),(5,4,2,F(1,2)),(7,2,8,F(3,4)),(11,2,32,F(2,3))]:
    for i,v in enumerate(control(*params)):total[i]+=v
print("Total actual strict primal/dual signs",*total)
print("All exact angle-window congruent ellipse transfers passed.")
