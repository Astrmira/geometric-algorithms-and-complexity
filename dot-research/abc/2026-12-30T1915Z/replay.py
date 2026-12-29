#!/usr/bin/env python3
"""Strict rational incidence control for complete bipartite two-point ellipse traces."""
from fractions import Fraction as F
from itertools import product

def power(e):
    return F(2**e) if e>=0 else F(1,2**(-e))
def axes(lam, k):
    # s = denominator(lam) * k * ln 2, so every physical axis is rational.
    p,q=lam.numerator,lam.denominator
    return power((p+q)*k),power((p-q)*k)
def stock(lam,m,c,gamma):
    # Retain full monotone scale inequalities, choose integer physical s by exact search.
    def entry(k):
        a,b=axes(lam,k)
        return a,b,8*c*c*a/b**2
    def enough(k):
        a,b,p=entry(k)
        return b*b>=max(64*c*c,9*c*c/gamma)
    def adjacent(k,l):
        a,b,p=entry(k); A,B,P=entry(l)
        return P>64*p and P>2*a and enough(k) and enough(l)
    # Exact exponent arithmetic avoids linear-time searches over huge separated scales.
    p,q=lam.numerator,lam.denominator
    u,v=3*q-p,p+q
    need=0
    while 8*c*c*power(need)<=2:
        need+=1
    # For lambda=1, b=1; c below makes enough() true. For others choose endpoint.
    if lam>=1:
        k=0
        while not enough(k):
            k+=1
        keys=[k]
        while len(keys)<m:
            old=keys[-1]
            k=max(old+1+6//u,(v*old+need+u-1)//u)
            keys.append(k)
    else:
        k=0
        while not enough(k):
            k-=1
        keys=[k]
        while len(keys)<m:
            old=keys[0]
            k=min(old-1-6//u,(u*old-need)//v)
            keys.insert(0,k)
    assert all(enough(k) for k in keys)
    assert all(adjacent(k,l) for k,l in zip(keys,keys[1:]))
    return keys,[entry(k) for k in keys]
def replay(lam,m,gamma):
    # c may depend on margin to handle lambda=1.
    c=min(F(1,32), gamma/16)
    keys,shapes=stock(lam,m,c,gamma)
    ys=[c*(1+F(i,m-1)) for i in range(m)]
    gap=c/(m-1)
    Q=[(F(0),y) for y in ys]
    P=[(p,F(0)) for a,b,p in shapes]
    points=Q+P
    checks=true=tip=0
    for i,j in product(range(m),repeat=2):
        a,b,p=shapes[j]
        T=a/b**2
        delta=T*min(c*c,gap*gap)/8
        h=a-delta;v=ys[i]
        target={i,m+j}
        actual=set()
        for z,(x,y) in enumerate(points):
            vnorm=(x-h)**2/a**2+(y-v)**2/b**2
            assert vnorm!=1
            if vnorm<1:
                actual.add(z)
                true+=1
                assert 0 < x+delta <= gamma*a
                tip+=1
            checks+=1
        assert actual==target
    print("lambda",lam,"m",m,"gamma",gamma,"ellipses",m*m,"strict signs",checks,"true",true,"tip",tip,"exponent interval",[keys[0],keys[-1]])
    return checks,true,tip
total=[0,0,0]
for lam,gamma in product(map(F,["0","1/4","3/4","1","5/4","2","11/4","29/10"]),map(F,["1/16","1/4096"])):
    row=replay(lam,3 if lam>F(5,2) else 6,gamma)
    total=[x+y for x,y in zip(total,row)]
print("TOTAL",total)
