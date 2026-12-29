#!/usr/bin/env python3
"""Exact rational enclosing-Helly obstructions from supporting tangents of convex W."""
from fractions import Fraction as F
from math import isqrt
Z=F(0);O=F(1)
def sqrtmid(q,bits):
    D=1<<bits;t=isqrt(q.numerator*D*D//q.denominator)
    return F(2*t+1,2*D)
def bit(n):return max(abs(n.numerator).bit_length(),n.denominator.bit_length())
def W1(r):return 2+r+r*r/4
def dW1(r):return 1+r/2
def W2(r):return 2+r+r*r*r/8
def dW2(r):return 1+3*r*r/8
def run(m,l,u,W,dW,kappa,K):
    gap=(u-l)/(m-1);r=[l+i*gap for i in range(m)]
    delta=(K/F(8)+kappa/F(6))*gap*gap/2
    assert K*gap*gap/8<delta<kappa*gap*gap/6
    fullmargin=delta-K*gap*gap/8
    xy2=[(dW(t),W(t)-t*dW(t)+delta) for t in r]
    assert all(x>0 and y>0 for x,y in xy2)
    # Exact affine tangent controls at all selected r_j.
    for i,t in enumerate(r):
        for j,(a,b) in enumerate(xy2):
            if i==j:assert t*a+b==W(t)+delta
            else:assert t*a+b<=W(t)-2*delta
    for B in range(8,256,4):
        V=[(sqrtmid(x,B),sqrtmid(y,B)) for x,y in xy2]
        errors=[u*abs(x*x-a)+abs(y*y-b) for (x,y),(a,b) in zip(V,xy2)]
        # This verifies uniform full-stock non-enclosability on ALL r in I:
        # use nearest tangent line and subtract the maximum proven rounding error.
        if max(errors)>=fullmargin/2:continue
        P=[tuple(s*x for x in v) for v in V for s in [-1,1]]
        if len(set(P))!=2*m:continue
        good=True;ss=0
        for i,t in enumerate(r):
            E=W(t)+delta;f=3*delta/(4*E)
            assert delta/E<F(8,9)
            for j in [0,1]:
                skip=2*i+j
                # center moves towards the retained antipodal endpoint
                hh,vv=[f*x for x in P[2*i+1-j]]
                for k,(x,y) in enumerate(P):
                    if k==skip:continue
                    if t*(x-hh)**2+(y-vv)**2>=W(t):good=False;break
                    ss+=1
                if not good:break
            if not good:break
        if good:break
    else:raise AssertionError("rounded strict witness")
    return (len(P),ss,m*m,B,max(bit(x) for p in P for x in p))
tot=[0,0]
for m in [2,4,8,16,32]:
    v=run(m,F(3,4),O,W1,dW1,F(1,2),F(1,2))
    tot=[a+b for a,b in zip(tot,v[1:3])]
    print("quadratic physical law, stock/signs/tangentcontrols/gridbits/stockbits",v)
for m in [3,6,12]:
    v=run(m,F(9,10),O,W2,dW2,F(27,40),F(3,4))
    tot=[a+b for a,b in zip(tot,v[1:3])]
    print("cubic physical law, stock/signs/tangentcontrols/gridbits/stockbits",v)
print("TOTAL strict deletion signs and tangent margins",tot)
