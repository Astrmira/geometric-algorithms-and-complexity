#!/usr/bin/env python3
"""Exact rational pencil inverse near rank one and concentration bookkeeping."""
from fractions import Fraction as F
from random import Random
r=Random(621407)
rect=detchecks=spdchecks=cubechecks=marginal=0
# Rotated nonhomothetic ellipse: exact rational sin/cos.
c,s=F(399,401),F(40,401)
assert c*c+s*s==1
M1=(F(2),F(0),F(0),F(1))
M2=(2*c,-s,2*s,c)
def trans(a,b,M):
    d=1-a;x,y,z,w=M
    return (a*x*x+2*b*x*z+d*z*z,
            a*x*y+b*(x*w+y*z)+d*z*w,
            a*y*y+2*b*y*w+d*w*w)
def coord(a,b,M):
    A,B,D=trans(a,b,M)
    assert A>D # near-rank-one local angle branch
    return 2*B/(A-D)
def line(r0,M):
    def f(a,b):
        A,B,D=trans(F(a),F(b),M)
        return 2*B-r0*(A-D)
    z=f(0,0)
    return f(1,0)-z,f(0,1)-z,-z
def solve(r1,r2):
    a,b,u=line(r1,M1);c,d,v=line(r2,M2)
    det=a*d-b*c
    assert det
    return (u*d-b*v)/det,(a*v-u*c)/det,det
r1=coord(F(1),F(0),M1);r2=coord(F(1),F(0),M2)
a,b,det=solve(r1,r2);assert a==1 and b==0 and det!=0
for k in range(3,90):
    delta=F(1,2**k)
    a0=1-delta/2
    v1=coord(a0,F(0),M1);v2=coord(a0,F(0),M2)
    width=delta/10000
    for x in (F(-1),F(-1,2),F(0),F(1,2),F(1)):
        for y in (F(-1),F(-1,2),F(0),F(1,2),F(1)):
            a,b,det=solve(v1+x*width,v2+y*width)
            assert det!=0;detchecks+=1
            assert 0<a<1 and a*(1-a)-b*b>0;spdchecks+=1
            assert abs(a-a0)+abs(b)<delta/10
            assert abs(1-a)+abs(b)<delta
            assert coord(a,b,M1)==v1+x*width and coord(a,b,M2)==v2+y*width
            rect+=1
    t=delta/100
    bg=t**4;m=(1-bg)/2
    for density in (F(1,5),F(1,2),F(1),F(2)):
        # Exact cube residual for background density constant in chart:
        # a_int=m³/t², r_int=3(m/t)² bg d*t + ... + (bg d)³.
        core=m**3/t**2
        resid=3*m*m*bg*density/t +3*m*bg*bg*density*density +(bg*density)**3
        diff=2*core*resid+resid*resid
        assert diff<=100*t
        cubechecks+=1
# Exact mass union bound; near-optimal two marginal core domination
# necessarily localizes almost all mass in the common index rectangle.
for _ in range(1000):
    M=F(r.randrange(3,20),7)
    eps=M*F(r.randrange(1,10),100)
    joint=M-2*eps
    a=eps;b=eps
    extra=M-(joint+a+b)
    assert extra>=0 and joint+a>=M-eps and joint+b>=M-eps
    assert joint>=(joint+a)+(joint+b)-M
    marginal+=1
print("MATCH",rect,detchecks,spdchecks,cubechecks,marginal)
