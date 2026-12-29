#!/usr/bin/env python3
"""Exact rotated-parabola four-gap witnesses with flat C-infinity law bump data."""
from fractions import Fraction as F
from itertools import combinations
from math import prod
Z=F(0);O=F(1)
def pow2(k):return F(1<<k) if k>=0 else F(1,1<<(-k))
def bit(q):return max(abs(q.numerator).bit_length(),q.denominator.bit_length())
def rr(T,e):return (2+T*e*e)/(2-T)
def fdata(zs,e):
    T=sum(zs);r=rr(T,e);u=[e*z for z in zs]
    s2=sum(x*y for x,y in combinations(u,2))
    s3=sum(x*y*z for x,y,z in combinations(u,3));s4=prod(u)
    A=r+e*e;g=A*s2-(r*e*e+1);k=-A*s3
    C=(g-e*k)/(1+e*e);D=(e*g+k)/(1+e*e)
    h=-C/(2*r);v=-D/2;W=r*h*h+v*v-A*s4
    return r,W,h,v
def run(b,m):
    l=1-pow2(-b);h=1-pow2(-b-1);dist=1-h;mid=(l+h)/2
    Tc=2-2/mid;z0=Tc/4
    M=8*m**4+1
    L=[j+M*j*j+M*M*j**3+M**3*j**4 for j in range(1,m+1)]
    # Keep all sums strictly between the midpoint and three-quarters of r-block.
    Tc_hi=2-2/(mid+(h-mid)/2)
    z=[z0+(Tc_hi-Tc)*F(t,5*L[-1]) for t in L]
    C=list(combinations(range(m),4))
    Q=[(I,[z[j] for j in I],rr(sum(z[j] for j in I),Z)) for I in C]
    roots=sorted(r for I,x,r in Q)
    assert len(set(roots))==len(Q)
    d=min(min(b-a for a,b in zip(roots,roots[1:])),roots[0]-l,h-roots[-1])/16
    target=min(pow2(-b)*d**b*dist**b,d/1000)
    # Tiny epsilon from the exact bit length of target, then explicit verification of every node.
    k=max(16,(target.denominator.bit_length()-target.numerator.bit_length())//2+16)
    for extra in [0,8,16,32,64]:
        e=pow2(-k-extra)
        nodes=[(I,fdata(Zs,e)) for I,Zs,r0 in Q]
        if all(abs(W-1/(4*r))<=target and abs(r-r0)<d for (I,(r,W,hh,v)),(_,_,r0) in zip(nodes,Q)):break
    else:raise AssertionError("bump amplitude")
    R=sorted(r for I,(r,W,hh,v) in nodes)
    assert R[0]-d>l and R[-1]+d<h and all(b-a>2*d for a,b in zip(R,R[1:]))
    assert all(W>0 for I,(r,W,hh,v) in nodes)
    # Four-sum trace windows; choose a common rational gap much smaller than
    # the minimum difference between distinct sums of z nodes.
    sums=sorted(sum(Zs) for I,Zs,r0 in Q)
    sep=min(b-a for a,b in zip(sums,sums[1:]))
    gap=min(sep/100,min(b-a for a,b in zip(z,z[1:]))/100)
    stock=[]
    for t in z:
        for sign in [-1,1]:
            u=e*(t+sign*gap)
            stock.append((u*u-e*u,e*u*u+u))
    wins=[];checks=0;heavy=0
    for I,(r,W,hh,v) in nodes:
        a,bb,c,dd=I
        T=sum(z[j] for j in I)
        lo,hi=rr(T-4*gap,e),rr(T+4*gap,e)
        assert l<lo<r<hi<h
        wins.append((lo,hi))
        n=0
        for j,(x,y) in enumerate(stock):
            exp=(2*a<j<2*bb+1 or 2*c<j<2*dd+1)
            phys=r*(x-hh)**2+(y-v)**2-W
            assert phys!=0 and (phys<0)==exp
            checks+=1;n+=exp
        assert n==2*(bb-a+dd-c)
        heavy+=n>=len(stock)//2
    wins.sort();assert all(a[1]<b[0] for a,b in zip(wins,wins[1:]))
    # all bump supports are disjoint, and |amplitude|/radius<=1/1000
    # implies the explicit smooth normalized bump derivative perturbation <3/1000.
    return len(nodes),checks,heavy,k+extra,bit(d),bit(target),max(bit(x) for p in stock for x in p)
tot=[0,0,0]
for b,m in [(2,6),(5,8),(10,10),(20,12)]:
    q=run(b,m);tot=[a+c for a,c in zip(tot,q[:3])]
    print("block",b,"stock",2*m,"interpolation nodes, strict signs, half-heavy, epsilon bits, bump radius bits, target bits, stockbits",q,flush=True)
print("TOTAL",tot)
