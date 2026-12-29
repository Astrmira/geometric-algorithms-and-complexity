#!/usr/bin/env python3
"""Exact physical verification: four-gap Sidon hyperbola stock forces quartic palette size."""
from fractions import Fraction as F
from itertools import combinations,product
from random import Random
rng=Random(20261229)

def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c

def prod(a):
    r=F(1)
    for x in a:r*=x
    return r

def phys(roots,r=None):
    if r is None:r=1/prod(roots)
    coeff=[r]
    for u in roots:coeff=mul(coeff,[-u,F(1)])
    assert coeff[0]==1 and coeff[4]==r
    d,e,c=coeff[1:4]
    h=-c/(2*r);v=-d/2;W=r*h*h+v*v-e
    assert W>0
    return r,h,v,W

def test(P,E,goal):
    r,h,v,W=E
    true=0
    for i,(x,y) in enumerate(P):
        val=r*(x-h)**2+(y-v)**2-W
        assert val!=0 and (val<0)==goal(i)
        true+=val<0
    return true
def replay(m,w):
    M=8*m**4+1
    labels=[j+M*j*j+M*M*j**3+M**3*j**4 for j in range(1,m+1)]
    eps=w/(1000000*labels[-1]**2);tau=eps/1000
    X=[1+eps*l for l in labels]
    xs=[x+off for x in X for off in [-tau,tau]]
    P=[(x,1/x) for x in xs];n=len(P)
    assert sorted(set(xs))==xs
    idx=list(combinations(range(m),4));sums=[sum(labels[j] for j in I) for I in idx]
    assert len(set(sums))==len(sums)
    windows=[];ratios=[];counts={};heavy=signs=true=0
    for a,b,c,d in idx:
        roots=[X[j] for j in [a,b,c,d]]
        lo=prod(x-tau for x in roots);hi=prod(x+tau for x in roots)
        z=prod(roots);assert lo<z<hi
        windows.append((lo,hi))
        E=phys(roots);ratios.append(E[0])
        k=test(P,E,lambda i:2*a<i<=2*b or 2*c<i<=2*d)
        assert k==2*((b-a)+(d-c))
        counts[k]=counts.get(k,0)+1
        heavy+=k>=n/2
        signs+=n;true+=k
    windows.sort();assert all(b<c for (_,b),(c,_) in zip(windows,windows[1:]))
    assert max(ratios)/min(ratios)<(1+w)**2
    # Check some arbitrary tail and interior two-block traces, plus one-block traces with r=1.
    for i in range(40):
        if i%2:
            a,b,c,d=sorted(rng.sample(range(n+1),4))
            inds=[a,b,c,d]
            def gap(j):
                if j==0:return xs[0]-tau/2
                if j==n:return xs[-1]+tau/2
                return (xs[j-1]+xs[j])/2
            E=phys([gap(j) for j in inds]);assert 1/(1+w)**2<E[0]<=1
            k=test(P,E,lambda j:a<=j<b or c<=j<d)
            assert k==(b-a)+(d-c)
        else:
            a,b=sorted(rng.sample(range(n+1),2))
            l=xs[0]-tau/2 if a==0 else (xs[a-1]+xs[a])/2
            u=xs[-1]+tau/2 if b==n else (xs[b-1]+xs[b])/2
            E=phys([l,u,F(-1),-1/(l*u)],F(1));k=test(P,E,lambda j:a<=j<b)
            assert k==b-a
        signs+=n;true+=k
    bits=max(max(abs(z.numerator).bit_length(),z.denominator.bit_length()) for p in P for z in p)
    print("n",n,"width",w,"mandatory windows",len(windows),"heavy half-mass windows",heavy,"exact physical signs",signs,"count by depth",counts,"stock bits",bits)
    return len(windows),heavy,signs,true

total=[0,0,0,0]
for m,w in product([5,8,12,16],[F(1,8),F(1,65536)]):
    z=replay(m,w);total=[a+b for a,b in zip(total,z)]
print("TOTAL windows, heavy windows, exact signs, true",total)
