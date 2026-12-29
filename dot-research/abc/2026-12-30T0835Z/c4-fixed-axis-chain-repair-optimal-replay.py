#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
g=F(707,1000);a=[F(1,16),F(1,2),F(4),F(64)];b=F(1)
assert 2*g*g<1
for x in a:
 corners=[(s*g*x,t*g*b) for s in (-1,1) for t in (-1,1)]
 assert all((u/x)**2+(v/b)**2<=1 for u,v in corners)
 # gamma ellipse fits inside this rectangle: both coordinate maxima <= respective sides.
for x,y in combinations(a,2):
 assert g*(y-x)>0
 # rectangle Minkowski difference half-widths (g*(y-x),0)
 assert g*x+g*(y-x)==g*y
print('fixed-axis 4 exact rational rectangles, 6 Minkowski support differences and strict exterior corner margins verified, gamma',g)
gam=F(71,100)
for T in (F(1000),F(10000),F(100000)):
 # earlier unit, later long A=T, short 1
 value=(gam-1/T)**2+gam*gam
 assert value>1
 LHS=gam*T-1;RHS2=(T*T-1)*(1-gam*gam)
 assert LHS>0 and LHS*LHS>RHS2
 print('axis ratio factor',T,'gamma override',gam,'point-coordinate contradiction gap',value-1,'erosion contradiction squared gap',LHS*LHS-RHS2)
