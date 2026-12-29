#!/usr/bin/env python3
"""Fixed 8-site trace, arbitrary fragmentation along a strict R^3 ellipsoid chain."""
from fractions import Fraction as F
u,z=F(899,901),F(60,901);v,w=F(399,401),F(40,401)
assert u*u+z*z==v*v+w*w==1
assert u>F(99,100) and v>F(99,100) and w-z>F(3,100)
assert z-F(1,100)>F(1,20) and w<F(1,10)
base=[(-u,0,z),(u,0,z),(0,-v,w),(0,v,w)]
def shape(c):
    t=(c-3)/100;s=z-t;h=w-t
    return (u*u*c*c/(s*(2*c-s)),v*v*c*c/(h*(2*c-h)),c*c),(0,0,c+t)
def dist2(x,c,S):return sum((a-b)**2/s for a,b,s in zip(x,c,S))
def perturb(x,t):return ((1+t)*x[0],(1+t)*x[1],x[2])
def order(A,B):
    D=[b/a for a,b in zip(A,B)]
    assert min(D)**2>max(D)
def test(m):
    q=1+F(1,1000*m);delta=F(1,1000000*m)
    good=0;bad=0;signs=0;comparisons=0
    last=None
    for i in range(2*m+1):
        c=3+F(i,2*m);S,H=shape(c);Q=F(1) if i%2==0 else q
        SS=tuple(Q*Q*s for s in S)
        assert min(S)>=1 and max(S)<64
        if last is not None:
            order(last,SS);comparisons+=1
        last=SS
        for b in base:
            assert dist2(b,H,S)==1
            if Q==1:
                assert dist2(perturb(b,-delta),H,S)<1
                assert dist2(perturb(b,delta),H,S)>1
                signs+=2
        if Q==1:good+=1
        else:
            # If all paired signs held, anchored-center S-norm would obey:
            # <= q delta (sqrt(A)/u + sqrt(B)/v + 2c/(w-z)).
            # Use sqrt(A),sqrt(B)<8, c<=4, all rational.
            BOUND=Q*delta*(8/u+8/v+8/(w-z))
            assert 1+BOUND<Q-delta
            bad+=1
    print("m",m,"good",good,"bad",bad,"adjacent_strict_summand_checks",comparisons,"real_endpoint_strict_signs",signs)
for m in [1,2,5,13,40,100]:
    test(m)
print("All eight-site arbitrary-fragmentation rational controls passed.")
