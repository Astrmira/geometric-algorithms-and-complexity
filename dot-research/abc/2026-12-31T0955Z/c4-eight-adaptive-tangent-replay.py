from fractions import Fraction as F
import math
from functools import lru_cache
from itertools import product
@lru_cache(None)
def tangent_exact(G,s):
    assert 1/G<s<G
    @lru_cache(None)
    def arc(y):
        if y>1:
            lo,hi=arc(1/y);return p0/2-hi,p1/2-lo
        if y>F(1,2):
            lo,hi=arc((1-y)/(1+y));return p0/4-hi,p1/4-lo
        z=sum(y**(4*i+1)/(4*i+1)-y**(4*i+3)/(4*i+3) for i in range(12))
        return z,z+y**49/49
    a,b=arc(F(1,5));c,d=arc(F(1,239));p0,p1=16*a-4*d,16*b-4*c
    assert F(314,100)<p0<p1<F(355,113)
    t2=(G-s)/(G*(s*G-1));T=10**11
    lo=F(math.isqrt((T*T*t2)//1),T);hi=lo+F(1,T)
    assert lo*lo<=t2<hi*hi
    v=2*(arc(hi*G)[1]-s*arc(lo)[0])/p0
    assert v>=0
    return F(math.ceil(10**7*v),10**7),lo,hi
# Independent 28-term alternating arctangent intervals, rounded outward pi.
def small(x):
    assert 0<=x<=F(1,2)
    lo=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(28))
    return lo,lo+x**57/57
a,b=small(F(1,5));c,d=small(F(1,239));D0=10**30
P0=F(((16*a-4*d)*D0).__floor__(),D0)
P1=F(((16*b-4*c)*D0).__ceil__(),D0)
@lru_cache(None)
def atan(x):
    if x>1:
        a,b=atan(1/x);return P0/2-b,P1/2-a
    if x>F(1,2):
        a,b=atan((1-x)/(1+x));return P0/4-b,P1/4-a
    return small(x)
count=0;minslack=None;fine=0
for G in map(F,(2,3,9,10,17,50)):
 for p in map(F,('1/100000','1/1000','1/10','1/4','1/2','3/4','9/10','999/1000','99999/100000')):
    s=1/G+(G-1/G)*p;z,a,b=tangent_exact(G,s)
    for t in [F(0),F(1,1000),F(1,10),F(1,2),F(1),F(2),F(10),F(1000),a,b,(a+b)/2]:
        slack=2*s*atan(t)[0]+z*P0-2*atan(G*t)[1]
        assert slack>=0,(G,s,t,slack)
        count+=1
        if t in (a,b,(a+b)/2):fine+=1
        minslack=slack if minslack is None else min(minslack,slack)
print("metrics",6,"slopes",54,"exact physical tangent inequalities",count,"near extremizer",fine,"minimum certified slack",float(minslack))
