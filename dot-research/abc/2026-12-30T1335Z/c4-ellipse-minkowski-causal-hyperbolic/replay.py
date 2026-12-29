#!/usr/bin/env python3
"""Fraction-only physical comparator and integer homothetic repair controls."""
from fractions import Fraction as F
from itertools import product
from random import Random

def sc(s,A): return tuple(s*x for x in A)
def sub(A,B): return tuple(x-y for x,y in zip(A,B))
def det(A):
    a,b,c=A
    return a*c-b*b
def inv(A):
    a,b,c=A
    return sc(1/det(A),(c,-b,a))
def trprod(A,B):
    a,b,c=A; d,e,f=B
    return a*d+2*b*e+c*f
def psd(A):
    a,b,c=A
    return a>=0 and c>=0 and det(A)>=0
def val(A,n):
    a,b,c=A; x,y=n
    return a*x*x+2*b*x*y+c*y*y
def negw(A):
    a,b,c=A
    if a<0:return F(1),F(0)
    if c<0:return F(0),F(1)
    assert det(A)<0
    if a>0:return -b,a
    assert b
    return -(c+1)/(2*b),F(1)
def B(r,t):
    c=(1-t*t)/(1+t*t); s=2*t/(1+t*t)
    return (r*r*c*c+s*s/(r*r),(r*r-1/(r*r))*c*s,r*r*s*s+c*c/(r*r))

stock=sorted(set(B(r,t) for r in map(F,(1,2,3,4)) for t in (F(0),F(1,5),F(1,2),F(2,3),F(1))))
normals=sorted(set((F(1),F(k,j)) for j in range(1,7) for k in range(-12,13))|{(F(0),F(1))})
cases=signs=bad=contain=contain_bad=0
for A,D,q in product(stock,stock,map(F,(F(1,2),F(2,3),1,F(4,3),F(3,2),2,3))):
    assert det(A)==det(D)==1
    C=sc(q**6,D)
    M=sub(sc(q*q,A),D)
    mink=psd(M)
    trace=trprod(inv(A),D)
    formula=q>=1 and trace<=q*q+1/(q*q)
    assert mink==formula
    # Compare directly with exact squared curvature radii for physical C.
    def check(n):
        return val(A,n)**3 *det(C)**2 >=val(C,n)**3 *det(A)**2
    if mink:
        for n in normals:
            assert check(n);signs+=1
    else:
        n=negw(M);assert val(M,n)<0 and not check(n)
        bad+=1
    N=sub(C,A)
    con=psd(N)
    formula1=q>=1 and trace<=q**6+1/q**6
    assert con==formula1
    if con:
        for n in normals:
            assert val(C,n)>=val(A,n);contain+=1
    else:
        assert val(N,negw(N))<0;contain_bad+=1
    cases+=1
print("SPD determinant-one stock",len(stock),"ordered physical pairs/scales",cases,
      "curvature checks",signs,"strict failures",bad,
      "support containment checks",contain,"strict failures",contain_bad)

# Exact integer log2 trajectory from diagonal matrices. Reversal of orientation
# is represented by the signed anisotropy coordinate s.
rng=Random(928457)
repairs=integer_steps=feas_checks=0
for _ in range(500):
    n=rng.randint(2,7)
    s=[rng.randint(-3,3) for i in range(n)]
    g=[rng.randint(-6,8) for i in range(n)]
    ell=[0]
    for i in range(1,n):
        ell.append(ell[-1]+abs(s[i]-s[i-1]))
    for K in (1,3):
        z=[g[i]-K*ell[i] for i in range(n)]
        D=max(z[i]-z[j] for i in range(n) for j in range(i,n))
        f=[K*ell[i]+min(z[i:]) for i in range(n)]
        # Independently enumerate all reachable integer log scales in range.
        def feasible(delta):
            global feas_checks
            prev=set(range(g[0]-delta,g[0]+1))
            for i in range(1,n):
                # Actual generalized eigenvalue inequality in powers of two.
                a=B(F(2)**s[i-1], F(0))
                b=B(F(2)**s[i], F(0))
                test=set()
                for x in range(g[i]-delta,g[i]+1):
                    for y in prev:
                        if x<y: continue
                        # avoid fractional powers: raise both sides to K.
                        # determinant-one diagonal B means threshold e^(2Δ/K).
                        if all((b[j]/a[j])**K<=F(2)**(2*(x-y)) for j in (0,2)):
                            test.add(x);break
                    feas_checks+=1
                prev=test
                if not prev:return False
            return bool(prev)
        assert D>=0 and feasible(D) and (D==0 or not feasible(D-1))
        assert all(g[i]-D<=f[i]<=g[i] for i in range(n))
        assert all(f[i]-f[i-1]>=K*abs(s[i]-s[i-1]) for i in range(1,n))
        repairs+=1;integer_steps+=n
print("integer trajectory repairs",repairs,"physical positions",integer_steps,"independent transition state checks",feas_checks)
print("All exact ellipse causal-order and optimal repair controls passed.")
