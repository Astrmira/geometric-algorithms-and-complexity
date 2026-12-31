#!/usr/bin/env python3
"""Exact rational actual-pair feasibility on a positively curved nonconic polar oval.
Also checks restricted sum interval and guard-window packing algebra."""
from fractions import Fraction as Q
import math
import random
rng=random.Random(162719)
eps=Q(1,100)
def point(t):
    a=(1-t*t)/(1+t*t);b=2*t/(1+t*t)
    r=1+eps*(4*a*a*a-3*a)
    return (r*a,r*b)
def tangent(t):
    a=(1-t*t)/(1+t*t);b=2*t/(1+t*t)
    ap=-4*t/(1+t*t)**2;bp=2*(1-t*t)/(1+t*t)**2
    r=1+eps*(4*a*a*a-3*a);rp=eps*(12*a*a-3)*ap
    return (rp*a+r*ap,rp*b+r*bp)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
banks=checks=outsiders=0
for k in range(45):
    p=Q(rng.randrange(-100,-50),100);q=Q(rng.randrange(50,100),100)
    P=point(p);Qp=point(q);e=sub(Qp,P);n=(-e[1],e[0]);mid=tuple((x+y)/2 for x,y in zip(P,Qp))
    L2=dot(e,e)
    s=dot(tangent(p),e)/dot(tangent(p),n)+dot(tangent(q),e)/dot(tangent(q),n)
    for den in (200,1000,10000):
        h=Q(1,den)
        ts={Q(i,5) for i in range(-20,21)}|{p-h,p+h,q-h,q+h}
        ts-= {p,q}
        UV=[(dot(sub(point(w),mid),e),dot(sub(point(w),mid),n)) for w in ts]
        assert all(v for u,v in UV)
        banks+=1
        for t in [Q(i,4000) for i in (4,5,6,7,8)]:
            for F in (-h/1000,Q(0),h/1000):
                c=(F-s*t)/2;d=1-t
                assert t>0 and t*d-c*c>0
                hi=[];lo=[]
                for u,v in UV:
                    D=-d*v-2*c*u-t*(u*u-L2*L2/4)/v
                    (hi if v>0 else lo).append(D)
                    outsiders+=1
                assert hi and lo and max(hi)<min(lo),(p,q,t,F)
                checks+=1
sumcontrols=0
for m in range(5,150):
    I=range(4,4+m);J=range(3*m,4*m)
    counts={}
    for i in I:
        for j in J:counts[i+j]=counts.get(i+j,0)+1
    central=[s for s,v in counts.items() if v>=m//2]
    assert len(central)>=m
    for s in central:
        pairs=[(i,s-i) for i in I if s-i in J]
        assert len({i for i,j in pairs})==len(pairs)==len({j for i,j in pairs})
        sumcontrols+=1
print(f"physical strip banks={banks}; exact SPD selector checks={checks}; outsider inequalities={outsiders}; restricted sum residue checks={sumcontrols}; MATCH")
