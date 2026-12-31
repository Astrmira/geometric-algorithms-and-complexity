#!/usr/bin/env python3
"""Exact physical strip triple exclusions on one fixed rationally parametrized nonconic oval."""
from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
from functools import reduce
import random
rng=random.Random(67311)
amp=F(1,100)
def pt(t):
    a=(1-t*t)/(1+t*t); b=2*t/(1+t*t)
    r=1+amp*(4*a*a*a-3*a)
    return (r*a,r*b)
def tan(t):
    a=(1-t*t)/(1+t*t); b=2*t/(1+t*t)
    ap=-4*t/(1+t*t)**2;bp=2*(1-t*t)/(1+t*t)**2
    r=1+amp*(4*a*a*a-3*a); rp=amp*(12*a*a-3)*ap
    return (rp*a+r*ap,rp*b+r*bp)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,c):return tuple(x*c for x in a)
def bil(a,b):return (a[0]*b[0],a[0]*b[1]+a[1]*b[0],a[1]*b[1])
def det(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def introw(row):
    d=reduce(lcm,(x.denominator for x in row),1)
    r=[int(x*d) for x in row];g=reduce(gcd,(abs(x) for x in r))
    return tuple(x//g for x in r),F(d,g)
def pair_info(p,q):
    P,Q=pt(p),pt(q); e=sub(Q,P);n=(-e[1],e[0]);L2=dot(e,e);mid=mul(add(P,Q),F(1,2))
    E=mul(bil(e,e),1/L2);B=mul(bil(e,n),1/L2);N=mul(bil(n,n),1/L2)
    s=dot(tan(p),e)/dot(tan(p),n)+dot(tan(q),e)/dot(tan(q),n)
    row=add(mul(B,2),mul(E,s))
    return row,(e,n,L2,mid,E,B,N)
def errors(p,q,h,info):
    row,(e,n,L2,mid,E,B,N)=info
    def D(t):
        r=sub(pt(t),mid);u=dot(r,e);v=dot(r,n)
        return v,add(add(mul(N,-v),mul(B,-2*u)),mul(E,-(u*u-L2*L2/4)/v))
    P={};Q={}
    for z,S in [(p,P),(q,Q)]:
        for t in (z-h,z+h):
            v,f=D(t);sign=1 if v>0 else -1
            assert sign not in S;S[sign]=f
    X=sub(mul(sub(P[1],Q[-1]),1/L2),row)
    Y=add(mul(sub(Q[1],P[-1]),1/L2),row)
    return max(sum(abs(x) for x in X),sum(abs(x) for x in Y))
stocks=rows=triples=guards=0
for k in (3,4,5,6,8):
    for rep in range(2):
        P=sorted(F(i,10000) for i in rng.sample(range(-10000,-5000),k))
        Q=sorted(F(i,10000) for i in rng.sample(range(5000,10000),k))
        pairs=[(p,q) for p in P for q in Q]
        infos=[pair_info(p,q) for p,q in pairs]
        introws=[introw(x[0]) for x in infos]
        maxnorm=F(0)
        for i,j,l in combinations(range(len(pairs)),3):
            (a,ca),(b,cb),(c,cc)=[introws[ix] for ix in (i,j,l)]
            trace=(1,0,1)
            d=det(a,b,c)
            assert d!=0,('zero determinant',k,rep,i,j,l)
            cvec=(F(det(trace,b,c),d)*ca,F(det(a,trace,c),d)*cb,F(det(a,b,trace),d)*cc)
            assert add(add(mul(infos[i][0],cvec[0]),mul(infos[j][0],cvec[1])),mul(infos[l][0],cvec[2]))==trace
            maxnorm=max(maxnorm,sum(abs(x) for x in cvec))
            triples+=1
        h=F(1,10**20)
        while True:
            etas=[errors(p,q,h,info) for (p,q),info in zip(pairs,infos)]
            if maxnorm*max(etas)<F(1,2):break
            h/=10**6
        assert all(abs(p-q)>2*h for p,q in combinations(P+Q,2))
        assert maxnorm*max(etas)<1
        rows+=len(pairs);guards+=4*len(pairs);stocks+=1
        print(f"k={k} n={6*k} cross pairs={k*k} triple bound < 1/2, h denominator digits={len(str(h.denominator))}")
print(f"physical stocks={stocks}; exact pair forms={rows}; exact independent triple exclusions={triples}; guard inequality coefficient checks={guards}; MATCH")
