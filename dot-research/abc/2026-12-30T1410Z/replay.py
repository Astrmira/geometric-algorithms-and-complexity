#!/usr/bin/env python3
"""Exact metric-cover comparator and geometric-count checks."""
from fractions import Fraction as F
from itertools import product

def ceil(x):return -(-x.numerator//x.denominator)
def metric(r,t):
    c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
    return (c*c/(r*r)+s*s*r*r,(1/(r*r)-r*r)*c*s,s*s/(r*r)+c*c*r*r)
def sc(q,A):return tuple(q*x for x in A)
def sub(A,B):return tuple(x-y for x,y in zip(A,B))
def psd(M):
    a,b,c=M
    return a>=0 and c>=0 and a*c-b*b>=0
def det(M):a,b,c=M;return a*c-b*b
def compare(A,B,z):
    assert det(A)==det(B)==1
    assert psd(sub(sc(z*z,A),B))
    assert psd(sub(sc(z*z,B),A))

deltas=(F(1,4),F(1,2),F(3,4))
betas=(F(0),F(1,1024),F(1,64),F(1,4),F(1),F(2))
radii=tuple(map(F,(1,2,3,8,32,128)))
lo=hi=0
for delta,beta,r,k in product(deltas,betas,radii,range(5)):
    tau=delta/64; eta=r*r; t=beta*F(k,16)
    A=metric(r,t)
    if eta*beta<=tau:
        B=metric(r,F(0))
        compare(A,B,1+tau)
        assert (1+tau)**2*(1-delta)<=1-delta/2
        lo+=1
    else:
        rr=max(F(1),r/(1+delta/1024))
        # The rational rotation parameters differ by at most δ/(1024 η);
        # actual angle difference ≤ twice this. All comparisons below are
        # nevertheless checked directly via exact PSD, not floating angles.
        tt=max(F(0),t-delta/(1024*rr*rr))
        B=metric(rr,tt)
        compare(A,B,1+delta/16)
        hi+=1
print("Exact normalized metric comparisons",lo+hi,"low-angle invisible",lo,"high-aspect charts",hi)

counts=levels=total=0
for delta,beta,K in product(deltas,betas,map(F,(1,2,8,32,128))):
    tau=delta/64; c=1+tau/4
    if beta==0 or K*beta<=tau:continue
    eta0=max(F(1),tau/beta)
    eta=eta0; J=0; n=0
    while eta<=K:
        # Conservative endpoint-inclusive angular representative count.
        assert eta*beta>=tau
        q=ceil(2*eta*beta/tau)+1
        assert q<=4*eta*beta/tau
        J+=q;n+=1;eta*=c
    # Since every successive aspect is multiplied by c, sum of all
    # representatives is ≤ c K/(c−1); the explicit J upper is checked.
    assert J<=4*c*K*beta/(tau*(c-1))
    counts+=1;levels+=n;total+=J
print("Exact high-aspect geometric covering counts",counts,
      "aspect levels",levels,"angular representatives counted",total)
print("All exact full-aspect rotating ellipse phase controls passed.")
