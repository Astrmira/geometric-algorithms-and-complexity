#!/usr/bin/env python3
from fractions import Fraction as Q
from itertools import product
from random import Random
from math import prod
import json
R=Random(871)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def evalp(P,x):return sum(a*x**i for i,a in enumerate(P))
def pmul(a,b):
    c=[Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def interpolate_controls():
    checks=0
    for D in range(2,13,2):
        for _ in range(30):
            P=[Q(R.randrange(-10,11),R.randrange(1,9))for j in range(D+1)]
            T=[Q(x,1001)for x in sorted(R.sample(range(0,1002),D+1))]
            sep=min(b-a for a,b in zip(T,T[1:]))
            tau=max(abs(evalp(P,t))for t in T)
            out=[Q(0)]*(D+1)
            for i,t in enumerate(T):
                pol=[Q(1)];den=Q(1)
                for j,u in enumerate(T):
                    if i!=j:pol=pmul(pol,[-u,Q(1)]);den*=t-u
                for j,a in enumerate(pol):out[j]+=a*evalp(P,t)/den
            assert out==P
            assert all(abs(a)<=(D+1)*2**D*tau/sep**D for a in P)
            checks+=D+1
    return checks
def phi(t,y,D):return tuple(t**i for i in range(1,D+1))+tuple(y)
def grid_bank(r,c,L):
    D=2*r;h=Q(1,L);M=L**c;P=[];cells=[];k=0
    for i in range(L):
        for J in product(range(L),repeat=c):
            z=k%M;k+=1;t=(Q(i)+Q(1,2))*h+Q(z+1,(M+1)*10*L*L)
            y=[(Q(j)+Q(1,2))*h for j in J]
            P.append(phi(t,y,D));cells.append((i,J))
    assert len(set(P))==len(P)==L**(c+1)
    assert len(set(x[0]for x in P))==len(P)
    # coordinate monotonicity on the parameter box: squared image cell distance
    # maximized at some cell corner, independent of the point inside it.
    C=D*D+c+1;corner=0
    for p,(i,J)in zip(P,cells):
        for bit in product([0,1],repeat=c+1):
            t=Q(i+bit[0])*h;y=[Q(j+b)*h for j,b in zip(J,bit[1:])]
            X=phi(t,y,D)
            assert d2(p,X)<=C*C*h*h;corner+=1
    n=len(P);balls=slabs=0
    for j in range(35):
        tau=R.choice([h,min(Q(1),2*h),min(Q(1),3*h),Q(1)])
        a=R.choice(P)
        z=Q(sum(d2(x,a)<=tau*tau for x in P),n)
        # each coordinate of parameters within tau; jitter+mesh count bound
        B=(2*tau+3*h)**(c+1)
        assert z<=B;balls+=1
        w=[R.randrange(-5,6)for i in range(D+c)]
        if not any(w):w[0]=1
        a=dot(R.choice(P),w)
        z=Q(sum((dot(x,w)-a)**2<=tau*tau*norm(w)for x in P),n)
        # Exact coarse interpolation-bound-derived constant for widened slab.
        Cslab=20*(D+1)**2*(1+C)
        assert z**D<=Cslab**D*tau;slabs+=1
    return dict(r=r,c=c,L=L,grid=n,corners=corner,balls=balls,slabs=slabs)
def fan_checks():
    cnt=0
    for d in range(2,17):
        for r in range(1,d+1):
            C=set(range(d-r))
            tips=set(range(d-r,d+1))
            F=[C|{i}for i in tips]
            for q in range(1,r+1):
                for J in __import__('itertools').combinations(range(r+1),q):
                    U=set().union(*(F[j]for j in J))
                    assert len(U)<=d;cnt+=1
            assert set().union(*F)==set(range(d+1))
    return cnt
def run():
    banks=[grid_bank(r,c,L)for r,c,L in [(1,0,7),(2,1,8),(2,2,5),(3,0,12),(3,2,4),(4,1,6),(4,3,3)]]
    return dict(polynomialChecks=interpolate_controls(),banks=banks,fanChecks=fan_checks())
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
