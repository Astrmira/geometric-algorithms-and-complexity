#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product

def replay(lam,k):
    m=6-F(2,3)*lam*lam
    e=F(1,2**k); E=e**4;t=e**3
    delta=m*E**3/8
    b=min(F(1,2),lam/(2*m))
    assert 2*E<t<=b
    def gp(s):return -lam+m*s-delta/E**2+delta/(s+E)**2
    def gpp(s):return m-2*delta/(s+E)**3
    def f(s):return 2*delta/(s+E)**3
    def h(s):return 6-F(2,3)*gp(s)**2-gpp(s)
    tests=0
    for s in [F(0),E/2,E,2*E,t/4,t/2,3*t/4,t,b]:
        assert -lam<=gp(s)<=-lam/2
        assert 3*m/4<=gpp(s)<=m
        assert f(s)<=h(s)<=f(s)+4*lam*m*s/3
        tests+=3
    # Exact primitives: I0 = ∫ f, I1 = ∫ s f.
    def I0(x,y):return delta*((x+E)**-2-(y+E)**-2)
    def F1(s):return -2*delta/(s+E)+delta*E/(s+E)**2
    def I1(x,y):return F1(y)-F1(x)
    f0=I0(F(0),t);f1=I1(F(0),t)
    assert m*E/16 <= f0 <= m*E/8
    assert m*E*E/108 <= I1(E,2*E)<= f1 <= m*E*E/8
    # Exact rigorous lower/upper enclosures for h integrals and normalized moment.
    h0_lo=f0;h0_hi=f0+2*lam*m*t*t/3
    h1_lo=f1;h1_hi=f1+4*lam*m*t**3/9
    moment_lo=h1_lo/(t*h0_hi);moment_hi=h1_hi/(t*h0_lo)
    assert e/F(100)<=moment_lo<=moment_hi<=8*e
    mid_hi=I0(t/4,3*t/4)+4*lam*m/3*((3*t/4)**2-(t/4)**2)/2
    assert mid_hi/h0_lo <= 100*e*e
    assert h(F(0))==m/4
    print("lambda",lam,"k",k,"e",e,"moment/e enclosure",float(moment_lo/e),float(moment_hi/e),"middle fraction/e² bound",float(mid_hi/h0_lo/e**2))
    return tests+7
total=0
for lam,k in product(map(F,["1/4","1","3/2","2","11/4","29/10"]),[4,8,16,32]):
    total+=replay(lam,k)
print("total rational inequality groups",total)
