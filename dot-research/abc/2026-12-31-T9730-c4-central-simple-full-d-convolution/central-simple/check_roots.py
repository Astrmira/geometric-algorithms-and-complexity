#!/usr/bin/env python3
"""Root-system missing-direction controls and literal rank-one character inequalities.
The analytic character estimate follows the proof; these are finite exact checks."""
from fractions import Fraction
import itertools
import random
rng=random.Random(591238)
def cartan(kind,n):
    A=[[2*int(i==j) for j in range(n)] for i in range(n)]
    def edge(i,j,a=-1,b=-1): A[i][j]=a; A[j][i]=b
    if kind in ('A','B','C','F','G'):
        for i in range(n-1): edge(i,i+1)
        if kind=='B': edge(n-2,n-1,-1,-2)
        if kind=='C': edge(n-2,n-1,-2,-1)
        if kind=='F': edge(1,2,-1,-2)
        if kind=='G': edge(0,1,-3,-1)
    elif kind=='D':
        for i in range(n-2): edge(i,i+1)
        edge(n-3,n-1)
    elif kind=='E':
        for i in range(n-2): edge(i,i+1)
        edge(2,n-1)
    return A
families=[('A',n,n*(n+1)) for n in range(1,9)]
families += [(k,n,2*n*n) for k in ('B','C') for n in range(2,9)]
families += [('D',n,2*n*(n-1)) for n in range(4,9)]
families += [('E',6,72),('E',7,126),('E',8,240),('F',4,48),('G',2,12)]
rootcounts=paths=prefixes=phasebanks=missing=exponents=0
for typ,n,Nexpected in families:
    A=cartan(typ,n)
    simple=[tuple(int(j==i) for j in range(n)) for i in range(n)]
    roots=set(simple); todo=list(simple)
    while todo:
        x=todo.pop()
        for i in range(n):
            y=list(x); y[i]-=sum(A[i][j]*x[j] for j in range(n)); y=tuple(y)
            if y not in roots: roots.add(y);todo.append(y)
            assert len(roots)<=Nexpected
    assert len(roots)==Nexpected
    rootcounts+=len(roots)
    pos=sorted(x for x in roots if all(v>=0 for v in x))
    assert len(pos)*2==len(roots)
    for i in range(n):
        pathmap={i:[i]}; stack=[i]
        while stack:
            j=stack.pop()
            for k in range(n):
                if j!=k and A[j][k] and k not in pathmap:
                    pathmap[k]=pathmap[j]+[k];stack.append(k)
        for j,path in pathmap.items():
            assert path[0]==i and path[-1]==j
            x=[0]*n
            for k in path:
                x[k]+=1
                assert tuple(x) in roots
                prefixes+=1
            paths+=1
    # Phase-defined closed proper root subsystems (all small phases + random larger).
    for mod in (2,3,5,7):
        phases=itertools.product(range(mod),repeat=n) if mod<=3 and n<=6 else (tuple(rng.randrange(mod) for k in range(n)) for _ in range(300))
        for t in phases:
            if not any(t): continue
            outside=[x for x in pos if sum(x[i]*t[i] for i in range(n))%mod]
            assert outside
            for i in range(n):
                assert any(x[i]>0 for x in outside)
                missing+=1
            phasebanks+=1
    S=2*len(pos)+n+2
    p0=Fraction(S,S-1); q0=Fraction(2*S,S+2)
    assert 1<p0<2 and 1<q0<2 and 1/p0+1/q0==Fraction(3,2)
    assert Fraction(2,1)-2/q0==2/p0-1 and 0<2/p0-1<1
    exponents+=1

# SU(2) character U_m(cos θ) by exact Chebyshev recurrence;
# |χ_m(θ)|² sin² θ <=1 follows from the elementary sine formula.
chars=0
for den in range(2,14):
    for num in range(-den+1,den):
        c=Fraction(num,den); u,v=Fraction(1),2*c
        for k in range(150):
            w=u if k==0 else v
            assert (1-c*c)*w*w<=1
            if k>=1: u,v=v,2*c*v-u
            chars+=1
print(f"root systems={len(families)} roots={rootcounts}; Dynkin paths={paths} prefixes={prefixes}; proper phase subsystems={phasebanks} missing-direction checks={missing}; exact Fourier exponents={exponents}; SU2 character controls={chars}; MATCH")
