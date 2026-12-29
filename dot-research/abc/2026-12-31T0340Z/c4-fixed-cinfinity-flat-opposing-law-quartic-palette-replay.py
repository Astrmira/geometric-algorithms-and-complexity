#!/usr/bin/env python3
"""Exact quartic witnesses for a C-infinity flat OPPOSING-axis shape law."""
from fractions import Fraction as F
from itertools import product
from math import prod
Z=F(0);O=F(1);ref=[F(-2),F(-1),O,F(2)]
def pow2(k):return F(1<<k) if k>=0 else F(1,1<<(-k))
def bit(q):return max(abs(q.numerator).bit_length(),q.denominator.bit_length())
def rr(T,e):return (2+T*e*e)/(2-T)
def W0(r):return 1/(4*r)+F(5,2)+9*r/4
def fdata(zs,e):
    T=sum(zs);r=rr(T,e);u=[a+e*z for a,z in zip(ref,zs)]
    s2=sum(u[i]*u[j] for i in range(4) for j in range(i+1,4))
    s3=sum(prod(u[j] for j in range(4) if j!=i) for i in range(4));s4=prod(u)
    A=r+e*e;g=A*s2-(r*e*e+1);k=-A*s3
    C=(g-e*k)/(1+e*e);D=(e*g+k)/(1+e*e)
    h=-C/(2*r);v=-D/2;W=r*h*h+v*v-A*s4
    return r,W,h,v
def run(b,m):
    l=1-pow2(-b);h=1-pow2(-b-1);dist=1-h;mid=(l+h)/2
    Tc=2-2/mid;z0=Tc/4;Tc_hi=2-2/(mid+(h-mid)/2)
    M=m+1
    L=[[k*M**j for k in range(1,m+1)] for j in range(4)]
    z=[[z0+(Tc_hi-Tc)*F(t,5*L[-1][-1]) for t in g] for g in L]
    Q=[(I,[z[j][k] for j,k in enumerate(I)],rr(sum(z[j][k] for j,k in enumerate(I)),Z))
       for I in product(range(m),repeat=4)]
    roots=sorted(r for I,x,r in Q)
    assert len(set(roots))==len(Q)
    d=min(min(bb-a for a,bb in zip(roots,roots[1:])),roots[0]-l,h-roots[-1])/16
    target=min(pow2(-b)*d**b*dist**b,d/1000,d*d/100000)
    k=max(16,target.denominator.bit_length()-target.numerator.bit_length()+16)
    for extra in [0,8,16,32,64]:
        e=pow2(-k-extra)
        nodes=[(I,fdata(Zs,e)) for I,Zs,r0 in Q]
        if all(abs(W-W0(r))<=target and abs(r-r0)<d for (I,(r,W,hh,v)),(_,_,r0) in zip(nodes,Q)):break
    else:raise AssertionError("opposing bump amplitude")
    R=sorted(r for I,(r,W,hh,v) in nodes)
    assert R[0]-d>l and R[-1]+d<h and all(bb-a>2*d for a,bb in zip(R,R[1:]))
    assert all(W>0 for I,(r,W,hh,v) in nodes)
    sums=sorted(sum(Zs) for I,Zs,r0 in Q)
    sep=min(bb-a for a,bb in zip(sums,sums[1:]))
    within=min(bb-a for g in z for a,bb in zip(g,g[1:]))
    gap=min(sep/100,within/100)
    stock=[]
    for j in range(4):
        for t in z[j]:
            for sign in [-1,1]:
                u=ref[j]+e*(t+sign*gap)
                stock.append((u*u-e*u,e*u*u+u))
    assert len(set(stock))==8*m
    wins=[];checks=0;heavy=0
    for I,(r,W,hh,v) in nodes:
        a,bb,c,dd=[j*m+i for j,i in enumerate(I)]
        T=sum(z[j][k] for j,k in enumerate(I))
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
    return len(nodes),checks,heavy,k+extra,bit(d),bit(target),max(bit(x) for p in stock for x in p)
tot=[0,0,0]
for b,m in [(2,3),(5,4),(10,5),(20,4)]:
    q=run(b,m);tot=[a+c for a,c in zip(tot,q[:3])]
    print("block",b,"stock",8*m,"interpolation nodes, strict signs, half-heavy, epsilon bits, bump radius bits, target bits, stockbits",q,flush=True)
print("TOTAL",tot)
