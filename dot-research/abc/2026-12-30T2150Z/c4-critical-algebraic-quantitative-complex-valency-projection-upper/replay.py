#!/usr/bin/env python3
from fractions import Fraction as F
from math import factorial,comb
from itertools import product
pchecks=0
for p,k in product(range(1,19),range(1,101)):
    q=2*p
    assert k**q<=factorial(q)*comb(k+q,q)
    pchecks+=1
print("Taylor series majorant exact integer inequalities",pchecks)
def verify(a,b,pts):
    L=b-a
    def dist2(u,v):
        off=a-u if u<a else u-b if u>b else F(0)
        return off*off+v*v
    delta2=min(dist2(u,v) for u,v in pts)
    assert delta2>0
    k=F(1,4)*min(F(1),delta2/(L*L))
    cut=sorted(set([a,b]+[u for u,v in pts if a<u<b]))
    comparisons=0
    for l,r in zip(cut,cut[1:]):
        z=(l+r)/2;span=r-l
        for u,v in pts:
            assert not l<u<r
            d2=(z-u)**2+v*v
            assert d2>=span*span/4+delta2
            assert span*span*(F(1,2)+k)**2<=span*span/4+delta2/2<d2
            comparisons+=1
    return len(cut)-1,comparisons,k
total=[0,0]
for j in [3,8,16,32,64]:
    d=F(1,2**j)
    for pts in [[(F(0),d),(F(1,3),d/2),(F(1),-d)],
                [(F(-1,16),d),(F(1,8),2*d),(F(1,8),-d),(F(1,2),d),(F(7,8),-3*d),(F(1)+d,F(0))]]:
        n,c,k=verify(F(0),F(1),pts)
        total[0]+=n;total[1]+=c
        print("separation exponent",j,"exceptional points",len(pts),"segments",n,"strict disk checks",c)
print("TOTAL projection segments and strict complex-distance checks",total)
