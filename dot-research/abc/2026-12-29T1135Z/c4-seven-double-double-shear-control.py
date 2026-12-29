#!/usr/bin/env python3
"""Exact rational check of the double-double shear bound at the known upper family's limiting coordinates."""
from fractions import Fraction as F

# These outward intervals are the existing Fraction checker output
# for z,w,d in c4-seven-upper-local-slack-result.json. Center difference
# is (z,w), one split horizontal, the other (1,d).
z=(F(-105355097,100000000), F(-13169387,12500000))
w=(F(52348191,100000000), F(1635881,3125000))
v=(F(133159197,50000000), F(53263679,20000000))
def add(a,b):return a[0]+b[0],a[1]+b[1]
def neg(a):return -a[1],-a[0]
def mul(a,b):
    T=[x*y for x in a for y in b]
    return min(T),max(T)
def div(a,b):
    assert b[0]*b[1]>0
    return mul(a,(1/b[1],1/b[0]))
# cot angle of u=(1,0) with d=(z,w) is -z/w.
# cot angle of v=(1,s) is (z+w*s)/(z*s-w).
cu=div(neg(z),w)
cv=div(add(z,mul(w,v)),add(mul(z,v),neg(w)))
S=add(cu,cv)
assert S[0]>0
G=F(233,100)
assert S[0]>G-1/G
# Also record a stronger decimal-rational lower bracket.
G2=F(2336,1000)
assert S[0]>G2-1/G2
print("cotangent sum interval",*[str(x) for x in S])
print("decimal interval",*[float(x) for x in S])
print("double-double shear alone requires ratio g >",G2)
