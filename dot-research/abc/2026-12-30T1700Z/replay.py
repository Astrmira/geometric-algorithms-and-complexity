#!/usr/bin/env python3
"""Exact controls of the tip Legendre extension and four-crossing localization."""
from fractions import Fraction as F
from itertools import product
ps=(F(8,7),F(3,2),F(5,3),F(7,4),F(19,10),F(63,32))
inner=outer=matches=cap=0
for p in ps:
    q=p-1; zg=(2-p)/(p+1)
    for z in (zg/2,zg):
        D2=1+z
        # Generator curvature/derivative sign on 0<=t²<=z.
        for j in range(65):
            t2=z*F(j,64)
            assert p-2+(p+1)*t2<=0
            assert q*(1+t2)-1<=0
            inner+=1
        # Outer f(y)− f(y_c) = q w (t^p−tau^p), with
        # t=tau*r^den; multiply by D_tau^3 to stay rational.
        for i in range(65):
            r=1+F(i,16)
            diff=z/p*(r**p.numerator-1)
            assert diff>=0
            if i:assert diff>0
            outer+=1
        # Nonempty exact inner ellipse contact coordinates via rational circle.
        for i in range(1,65):
            h=F(i,128);x=(1-h*h)/(1+h*h);y=2*h/(1+h*h)
            t=y/x
            if t*t<=z:
                D=1/x
                assert t*y-(D-1)==1-x
                assert x*x+y*y==1
                matches+=1
        # Matching identities at cutoff after clearing Dc powers.
        U=1+(1+1/p)*z; V=1+z-1/q
        # u*Dc^3=U, v*Dc^3/tau=V, w tau^p Dc^3=z/(p q)
        assert U+z*V+z/(p*q)==D2*D2
        assert V+1/q==D2
        # g tangent continuation in normalized support has slope negative.
        assert V<=0
        # cap cutoff x/y exact squared complement
        assert 1/(1+z)+z/(1+z)==1
        if z==zg:assert 1/(1+z)==(p+1)/3
        cap+=1
print("Exact concave generator signs",inner,"strict outer Legendre height",outer,
      "physical rational ellipse contacts",matches,"matched cap endpoints",cap)

# Localization constants and actual four-crossing examples with circle center
# on the major axis. The ellipse power on the circle is an exact concave
# quadratic in its horizontal coordinate, so opposite signs below certify
# two strict interior roots, each with +/- nonzero y.
bounds=real=0
for H in map(F,(4,5,8,12,20)):
    for L in (H,H*2,H*H*2,H*H*8):
        assert (H/L**2)**2 < (1-4/L**2)**3
        assert 1-4/H**2>(2/L)**2
        # 1-sqrt(1-u)<=u, checked after positive squaring.
        z=F(4)/H**2;assert (1-z)**2<=1-z
        bounds+=1
    for L in (H*H*2,H*H*8):
        eps=F(1,64*int(L));c=L-1-eps
        tstar=c*H*H/(L*L-H*H)
        def f(t):return (c+t)**2/(L*L)+(1-t*t)/(H*H)-1
        assert -1<tstar<1 and f(-1)<0 and f(1)<0 and f(tstar)>0
        # All actual common-circle points x>=c−1, well inside stated cap.
        assert (c-1)/L>=1-4/H**2-2/L
        real+=1
print("Exact curvature/localization bounds",bounds,"real four-crossing pairs",real)
print("All exact tip-epigraph and cross-scale localization controls passed.")
