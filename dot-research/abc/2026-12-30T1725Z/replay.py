#!/usr/bin/env python3
"""Exact quadratic-field physical tangent disk checks for sparse affine scales."""
from fractions import Fraction as F
from itertools import product

def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def mul(a,b,D):
    x,y=a;z,w=b
    return (x*z+y*w*D,x*w+y*z)
def sc(c,a):return tuple(c*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sign(a,D):
    x,y=a
    if x==0:return (y>0)-(y<0)
    if y==0:return (x>0)-(x<0)
    if x*y>0:return (x>0)-(x<0)
    v=x*x-y*y*D
    if v==0:return 0
    return ((x>0)-(x<0))*((v>0)-(v<0))

stock=set(circle(F(i,24)) for i in range(-48,49))|{(F(-1),F(0))}
chis=(F(3,5),F(4,5),F(12,13),F(24,25))
placements=signs=strict=core=0
for chi,H in product(chis,map(F,(2,4,8,16))):
    if H*H*(1-chi*chi)<=1:continue
    L=H**3  # exact λ=2 affine law normalized relative axes
    assert L>H
    for x,y in stock:
        if abs(x)>chi:continue
        P=(L*x,H*y)
        Q=(x/L,y/H)
        D=Q[0]**2+Q[1]**2
        assert D>1/H**4
        assert Q[0]**2/D<chi*chi
        core+=1
        # n=Q/sqrt(D) = (Q/D)*sqrt(D).
        for u,v in stock:
            # P−n+(u,v) lies on actual translated previous disk.
            X=(P[0]+u,-Q[0]/D)
            Y=(P[1]+v,-Q[1]/D)
            pw=add(sc(1/L**2,mul(X,X,D)),sc(1/H**2,mul(Y,Y,D)))
            pw=add(pw,(F(-1),F(0)))
            z=sign(pw,D)
            assert z<=0
            same=(u*u*D==Q[0]**2 and v*v*D==Q[1]**2 and u*Q[0]>=0 and v*Q[1]>=0)
            if not same:assert z<0;strict+=1
            signs+=1
        placements+=1
print("Actual tangent placements",placements,"strict previous-core contact checks",core,
      "exact quadratic-field boundary signs",signs,"strict except true tangent",strict)
# Finite scale grouping: exact rational spacing in an arbitrary parameter stock.
scale=[F(i*i,12)+F(i%3,17) for i in range(60)]
Delta=F(7,3)
S=sorted(set(scale))
M=max(sum(x<=s<x+Delta for s in S) for x in S)
colors=[]
for s in S:
    for row in colors:
        if s-row[-1]>=Delta:row.append(s);break
    else:colors.append([s])
assert len(colors)==M
assert all(row[i]-row[i-1]>=Delta for row in colors for i in range(1,len(row)))
print("Greedy sparse-scale colors",len(colors),"maximum local multiplicity",M,"distinct scales",len(S))
print("All exact separated-scale erosion tangent controls passed.")
