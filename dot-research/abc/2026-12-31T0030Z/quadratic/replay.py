#!/usr/bin/env python3
"""Exact quadratic lower on the number of fixed ratios for clustered positive hyperbola stocks."""
from fractions import Fraction as F
from itertools import combinations,product

def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c

def replay(m,w):
    M=4*m*m
    L=[M*j+j*j for j in range(1,m+1)]
    eps=w/(100000*m**6);tau=eps/100
    X=[1+eps*l for l in L]
    vals=[x+off for x in X for off in [-tau,F(0),tau]]
    P=[(x,1/x) for x in vals]
    n=len(P)
    assert sorted(set(vals))==vals
    sums=[L[i]+L[j] for i,j in combinations(range(m),2)]
    assert len(set(sums))==len(sums)
    bounds={}
    for i,j in combinations(range(m),2):
        u,v=X[i],X[j]
        # Every actual ellipse with exactly these two middle sites must have inverse-ratio
        # parameter product lying strictly inside this interval.
        lo=(u-tau)*u*(v-tau)*v
        hi=u*(u+tau)*v*(v+tau)
        bounds[(3*i+1,3*j+1)]=(lo,hi)
    ordered=sorted(bounds.values())
    assert all(b<c for (_,b),(c,_) in zip(ordered,ordered[1:]))
    # Construct an actual axis-aligned ellipse for every pair of sites, all in the narrow palette.
    signs=true=0;rvalues=[]
    for i,j in combinations(range(n),2):
        x,z=vals[i],vals[j]
        roots=[x-tau/4,x+tau/4,z-tau/4,z+tau/4]
        assert sorted(set(roots))==roots
        prod=F(1)
        for u in roots:prod*=u
        r=1/prod;rvalues.append(r)
        coeff=[r]
        for u in roots:coeff=mul(coeff,[-u,F(1)])
        assert coeff[0]==1 and coeff[4]==r
        d,e,c=coeff[1:4]
        h=-c/(2*r);v=-d/2;W=r*h*h+v*v-e
        assert W>0
        if (i,j) in bounds:
            lo,hi=bounds[(i,j)];assert lo<prod<hi
        for k,(u,y) in enumerate(P):
            value=r*(u-h)**2+(y-v)**2-W
            assert value!=0 and (value<0)==(k==i or k==j)
            signs+=1;true+=value<0
    assert max(rvalues)/min(rvalues)<(1+w)**2
    bits=max(max(abs(v.numerator).bit_length(),v.denominator.bit_length()) for p in P for v in p)
    print("stock n",n,"width",w,"disjoint mandatory ratio windows",len(bounds),"pair witnesses",len(rvalues),"exact physical signs",signs,"true",true,"stock bits",bits)
    return len(bounds),signs,true
total=[0,0,0]
for m,w in product([3,6,9,12],[F(1,8),F(1,65536)]):
    z=replay(m,w);total=[a+b for a,b in zip(total,z)]
print("TOTAL disjoint ratio windows, physical signs, true",total)
