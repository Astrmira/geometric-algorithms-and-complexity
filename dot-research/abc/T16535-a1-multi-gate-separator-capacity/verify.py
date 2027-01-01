#!/usr/bin/env python3
"""Exact rational multi-gate separator capacity controls."""
from fractions import Fraction as Q
from math import sin,cos,tan,pi,isqrt,factorial
from itertools import combinations
from random import Random
import json,math
rng=Random(20270101)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def sc(a,t):return tuple(t*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def unit(angle):
    angle=(angle+pi)%(2*pi)-pi
    if abs(abs(angle)-pi)<1e-14:return Q(-1),Q(0)
    t=Q(tan(angle/2)).limit_denominator(10**12)
    u=((1-t*t)/(1+t*t),2*t/(1+t*t))
    assert norm(u)==1
    return u
def atanbound(x,n):
    s=sum(((-1)**i*x**(2*i+1)/Q(2*i+1)for i in range(n)),Q(0))
    t=(-1)**n*x**(2*n+1)/Q(2*n+1)
    return min(s,s+t),max(s,s+t)
def pibound():
    a,b=atanbound(Q(1,5),35);c,d=atanbound(Q(1,239),15)
    return 16*a-4*d,16*b-4*c
PI=pibound()
def cosbound(x,n=28):
    z=Q(1);term=Q(1);xx=x*x
    for i in range(1,n):
        term=-term*xx/((2*i-1)*(2*i));z+=term
    err=abs(term*xx/((2*n-1)*(2*n)))
    return z-err,z+err
def acosbound(x):
    x=Q(x);assert 0<=x<=1
    if x==1:return Q(0),Q(0)
    if x==0:return PI[0]/2,PI[1]/2
    if x==Q(1,2):return PI[0]/3,PI[1]/3
    lo=Q(0);hi=Q(2)
    for _ in range(51):
        mid=(lo+hi)/2;a,b=cosbound(mid)
        if a>x:lo=mid
        elif b<x:hi=mid
        else:
            a,b=cosbound(mid,48)
            if a>x:lo=mid
            elif b<x:hi=mid
            else:raise AssertionError("cos interval undecided")
    return lo,hi
def theta0(lam):
    a,b=acosbound((lam-1)/2)
    return PI[0]-2*b,PI[1]-2*a
def gstar(lam):
    a,b=acosbound(lam/2)
    return 2*PI[0]/3-2*b,2*PI[1]/3-2*a
def less2pi(ab):
    lo,hi=ab
    if hi<2*PI[0]:return True
    if lo>=2*PI[1]:return False
    raise AssertionError("undecidable angular equality: rational parameters chosen away from mixed threshold")
def globalM(lam):
    if lam>=3:return 1
    if lam==2:return 5
    a,b=theta0(lam);m=2
    while less2pi((m*a,m*b)):m+=1
    return m-1
def exact_graph(gates,leaves):
    k=len(gates);n=len(leaves);P=gates+leaves
    assert len(set(P))==len(P) and k>=1
    G=[set()for _ in P]
    for i in range(k):
        for j in range(len(P)):
            if i!=j:G[i].add(j);G[j].add(i)
    nearest=[min(range(k),key=lambda i:d2(gates[i],x))for x in leaves]
    D=[d2(gates[i],x)for i,x in zip(nearest,leaves)]
    rows=0
    for i in range(len(P)):
        for j in range(len(P)):
            if i==j:continue
            z=j if j in G[i] else nearest[j-k]
            assert z in G[i] and d2(P[z],P[j])<d2(P[i],P[j]);rows+=1
    # Induced graph outside gates really consists of these isolated representatives.
    assert all(not any(j>=k for j in G[i])for i in range(k,len(P)))
    assert all(D[i]<d2(leaves[i],leaves[j])for i in range(n)for j in range(n)if i!=j)
    # Same-nearest-gate strict angular separation without floating angles.
    for i,j in combinations(range(n),2):
        if nearest[i]==nearest[j]:
            a=sub(leaves[i],gates[nearest[i]]);b=sub(leaves[j],gates[nearest[i]])
            z=dot(a,b)
            assert z<=0 or 4*z*z<norm(a)*norm(b)
    return rows
def realize(lam,dirs,gate_dirs,k):
    G=[sc(u,lam)for u in gate_dirs]
    while len(G)<k:
        G.append((lam+2+len(G),Q(0)))
    assert len(set(G))==k and min(norm(v)for v in G)==lam*lam
    for K in [1000,100000,10**7,10**9,10**12,10**15]:
        r=1-Q(1,K);P=[sc(u,r)for u in dirs]
        if all(min(d2(g,P[i])for g in G)<min((d2(P[i],P[j])for j in range(len(P))if j!=i),default=Q(10**50))for i in range(len(P))):
            assert all(norm(p)<1 for p in P)
            return dict(radius=str(r),rows=exact_graph(G,P))
    raise AssertionError("strict radial approximation failed")

def run():
    stars=[]
    pent=[(Q(1),Q(0)),(Q(7,25),Q(24,25)),(Q(-4,5),Q(3,5)),(Q(-4,5),Q(-3,5)),(Q(7,25),Q(-24,25))]
    assert all(norm(u)==1 for u in pent)and all(dot(a,b)<Q(1,2)for a,b in combinations(pent,2))
    for k in range(1,9):
        G=[(Q(100*i),Q(0))for i in range(k)]
        P=[add(g,u)for g in G for u in pent]
        stars.append(dict(k=k,components=len(P),rows=exact_graph(G,P)))
    banks=[]
    for lam in map(Q,["11/10","6/5","3/2","19/10","2","11/5","5/2","29/10","3","7/2"]):
        M=globalM(lam)
        dirs=[unit(2*pi*i/M)for i in range(M)]
        assert all(d2(a,b)>(lam-1)**2 for a,b in combinations(dirs,2)) if M>1 else True
        z=realize(lam,dirs,dirs,M);banks.append(dict(lam=str(lam),k=M,components=M,**z))
        if lam>=2:
            for k in [1,2,3,5,8]:
                m=min(k,M);U=[unit(2*pi*i/m)for i in range(m)]
                z=realize(lam,U,U,k);banks.append(dict(lam=str(lam),k=k,components=m,**z))
    return dict(stars=stars,near=banks,totalRows=sum(b["rows"]for b in stars+banks))
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
