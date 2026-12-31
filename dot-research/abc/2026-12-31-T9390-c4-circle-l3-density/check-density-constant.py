#!/usr/bin/env python3
"""Exact rational convolution, interpolation, L³ block and density controls."""
from fractions import Fraction as F
from collections import Counter
import random
rng=random.Random(20261231);stats=Counter()
def convgrid(f):
    M=len(f)
    return [sum(f[i]*f[(r-i-1)%M] for i in range(M))/M for r in range(M)]
def convat(f,r,t):
    M=len(f)
    return sum(f[i]*((1-t)*f[(r-i-1)%M]+t*f[(r-i)%M]) for i in range(M))/M
for M in [7,12,16,25,32,48]:
    for _ in range(20):
        a=[F(rng.randrange(0,20)) for i in range(M)]
        if not sum(a):a[0]=1
        f=[v*M/sum(a) for v in a];g=[x**3 for x in f]
        A=convgrid(f);C=convgrid(g)
        assert sum(A)/M==1 and sum(C)/M==(sum(g)/M)**2
        for r in range(M):
            for t in [F(0),F(1,4),F(1,3),F(1,2),F(3,4),F(1)]:
                z=convat(f,r,t);v=convat(g,r,t)
                assert z==(1-t)*A[r]+t*A[(r+1)%M]
                assert v==(1-t)*C[r]+t*C[(r+1)%M]
                assert z**5<=v
                stats['exact_pointwise_holder_and_interpolation']+=1
        if M>=12:
            h=F(1,M);K=F(rng.randrange(1,5),2)
            R=[max(0,x-K) for x in f]
            lam=[h*sum(f[(i+j)%M] for j in range(-5,6)) for i in range(M)]
            bet=[h*sum(R[(i+j)%M] for j in range(-5,6)) for i in range(M)]
            If=sum(x**3 for x in f)/M;Ir=sum(x**3 for x in R)/M
            cap=11**3*h*h
            assert sum(x**3 for x in lam)<=cap*If
            assert sum(a*b*b for a,b in zip(bet,lam))**3<=cap**3*Ir*If**2
            stats['exact_L3_block_holder_controls']+=1
# Fixed extreme levels, exact mass correction and convolution stability.
for a,b in [(F(0),F(2)),(F(1,4),F(2)),(F(1,2),F(3)),(F(0),F(5))]:
    p=(1-a)/(b-a);m3=(1-p)*a**3+p*b**3
    for M in [17,31,67,113]:
        f=[b if rng.randrange(p.denominator)<p.numerator else a for _ in range(M)]
        g=[v**3 for v in f];C0=convgrid(g)
        k=(p*M).numerator//(p*M).denominator
        hi=[i for i,x in enumerate(f) if x==b]
        if len(hi)>k:
            for i in hi[k:]:f[i]=a
        elif len(hi)<k:
            los=[i for i,x in enumerate(f) if x==a]
            for i in los[:k-len(hi)]:f[i]=b
        rem=p*M-k
        if rem:
            j=next(i for i,x in enumerate(f) if x==a)
            f[j]=a+(b-a)*rem
        assert sum(f)/M==1 and all(a<=v<=b for v in f)
        g1=[v**3 for v in f];C1=convgrid(g1)
        assert sum(g1)/M<=m3
        l1=sum(abs(x-y) for x,y in zip(g,g1))/M
        assert max(abs(x-y) for x,y in zip(C0,C1))<=2*b**3*l1
        stats['exact_density_calibration_controls']+=1
# Arc length chosen to have a rational fifth root.
for q in [2,3,4,5]:
    l=F(1,q**5);root=F(1,q)
    # Twice the triangular convolution integral =2*l^-6/5*(5/6)*l^(6/5).
    assert 2/root**6*F(5,6)*l*root==F(5,3)
    stats['exact_uniform_arc_constant_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
