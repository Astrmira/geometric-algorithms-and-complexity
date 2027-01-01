#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20270101)
V=[(F(1),F(0)),(F(3,5),F(4,5)),(F(-3,5),F(4,5))]
pairs=[(0,1),(1,2),(0,2)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def qf(Q,v,w):
    a,b,c=Q
    return a*v[0]*w[0]+b*(v[0]*w[1]+v[1]*w[0])+c*v[1]*w[1]
def inverse(R,S):
    u1=1/(F(7,16)+F(25,32)*(R+R*S))
    u2=R*u1; u3=S*u2
    q11=u1;q12=F(25,48)*(u2-u3);q22=F(25,32)*(u2+u3)-F(9,16)*u1
    assert q11+q22==1 and q11>0 and q22>0 and q11*q22>q12*q12
    Q=(q11,q12,q22)
    assert [qf(Q,v,v) for v in V]==[u1,u2,u3]
    return Q
def pmul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def ev(a,x):return sum(v*x**j for j,v in enumerate(a))
counts=dict(charts=0,index_identities=0,anchor_types=0,root_banks=0,strict_guard_signs=0,pressure_scalings=0,variance_checks=0)
for v in V:assert dot(v,v)==1
for i,j in pairs:
    v,w=V[i],V[j]; normal=add(v,w); tangent=add(v,mul(-1,w))
    assert dot(normal,tangent)==0 and dot(normal,normal)>0
    A=F(1,2);B=dot(v,w)/2
    assert -A<B<A
    # Negative-branch self anchor t=y=-1. The physical gradient is
    # alpha*(v+w) and points outward, and quadratic shape is Q0=I/2.
    alpha=2*(A-B)/(1+dot(v,w))
    grad=mul(alpha,normal)
    assert dot(grad,v)==dot(grad,w)==2*(A-B)>0
    for k in (-13,-11,-9,-7):
        t=F(k,10); y=1/t
        q=A*(t+y+2)**2+2*(B-A)*(t*y-1)
        assert q>0 and t*t*q==A*(t+1)**4
    counts["anchor_types"]+=1
for R,S in product([F(991,1000),F(997,1000),F(1),F(1003,1000),F(1009,1000)],repeat=2):
    Q=inverse(R,S); counts["charts"]+=1
    vals=[qf(Q,v,v) for v in V]
    assert vals[2]/vals[0]==(vals[1]/vals[0])*(vals[2]/vals[1])
    counts["index_identities"]+=1
    for i,j in pairs:
        v,w=V[i],V[j]; A=qf(Q,v,v); B=qf(Q,v,w); D=qf(Q,w,w)
        assert A*D>B*B
        for rep in range(6):
            R3=[-1+F(k,10000) for k in rng.sample(range(-12,13),3)]
            r4=(D/A)/(R3[0]*R3[1]*R3[2])
            roots=sorted(R3+[r4])
            if len(set(roots))!=4:continue
            assert all(F(-103,100)<r<F(-97,100) for r in roots)
            poly=[A]
            for r in roots:poly=pmul(poly,[-r,F(1)])
            assert poly[0]==D and poly[4]==A
            Lx=poly[3]; Ly=poly[1]; L0=poly[2]-2*B
            for t,expected in ((roots[0]-F(1,1000),1),((roots[0]+roots[1])/2,-1),
                               ((roots[1]+roots[2])/2,1),((roots[2]+roots[3])/2,-1),
                               (roots[3]+F(1,1000),1)):
                y=1/t
                z=add(mul(t,v),mul(y,w))
                q=qf(Q,z,z)+Lx*t+Ly*y+L0
                assert t*t*q==ev(poly,t) and expected*q>0
                counts["strict_guard_signs"]+=1
            counts["root_banks"]+=1
for ell in (F(1,100),F(1,50),F(1,7)):
  for f in (F(2),F(3,7),F(11,13)):
    for j in range(-30,31):
        s=ell*F(j,15)
        w=lambda x: f**6*max(F(0),ell-abs(x))
        w3=(f/2)**6*max(F(0),2*ell-abs(s))
        assert 32*w3==w(s/2)
        assert f*ell==(f/2)*(2*ell)
        counts["pressure_scalings"]+=1
# Exact variance-forcing identity on finite couplings with equal symmetric marginals.
vals=[F(i,100) for i in range(-8,9)]
for _ in range(400):
    y=vals[:];rng.shuffle(y)
    zi=sum((x+z)**2 for x,z in zip(vals,y))
    diag=4*sum(x*x for x in vals)
    dev=sum((x-z)**2 for x,z in zip(vals,y))
    assert diag-zi==dev
    if y!=vals:assert dev>0
    counts["variance_checks"]+=1
print("physical three-asymptote interior LP MATCH")
for k,v in counts.items():print(k,v)
