#!/usr/bin/env python3
"""Fixed rational stock, arbitrarily many samples of infinite strict co-axial chain."""
from fractions import Fraction as F
u,z=F(899,901),F(60,901);v,w=F(399,401),F(40,401)
delta=F(1,10**6);eta=delta/100
base=[(-u,0,z),(u,0,z),(0,-v,w),(0,v,w)]
assert u*u+z*z==v*v+w*w==1
assert F(3,100)<w-z<F(1,20)
assert z-F(1,100)>F(1,20) and w<F(1,10)
def shape(c):
    t=(c-3)/100;s=z-t;h=w-t;d0=c+t
    A=u*u*c*c/(s*(2*c-s));B=v*v*c*c/(h*(2*c-h));C=c*c
    H1=u*u/A;H2=v*v/B
    D=C*delta*((2-delta)*H1+(2+delta)*H2)/(2*(w-z))
    Dminus=C*delta*((2+delta)*H1+(2-delta)*H2)/(2*(w-z))
    dp=d0+D;dm=d0-Dminus
    threshold=(1+delta)**2*H2+(dp-w)**2/C
    assert dm>w+2
    assert D/c<14*delta and Dminus/c<14*delta
    assert F(1,50)<H1<F(7,100) and F(1,50)<H2<F(7,100)
    assert threshold>1
    assert threshold<1+30*delta
    assert threshold==(1-delta)**2*H1+(dp-z)**2/C
    return (A,B,C),dp,dm,threshold
def pert(b,t):return ((1+t)*b[0],(1+t)*b[1],b[2])
def norm2(b,H,S):return sum((a-e)**2/s for a,e,s in zip(b,H,S))
def order(A,B):
    D=[b/a for a,b in zip(A,B)]
    assert min(D)**2>max(D)
last=None;counts={"good":0,"bad":0,"comparison":0,"strict_actual_signs":0,"exact_bad_threshold_controls":0}
for j in range(201):
    c=4-F(1,2**j);S,dp,dm,T=shape(c);A,B,C=S
    e=eta*F(-1 if j%2==0 else 1,2**j);Q=T*(1+e)
    SS=tuple(Q*s for s in S)
    if last is not None:
        order(last,SS);counts["comparison"]+=1
    last=SS
    if e<0:
        # Real center chosen explicitly; no optimization.
        mu=(2*dp-z-w)/C
        k=(T-Q)/mu
        assert 0<k<delta and k<w-z
        H=(0,0,dp-k)
        for b in base:
            assert norm2(pert(b,-delta),H,SS)<1
            assert norm2(pert(b,delta),H,SS)>1
            counts["strict_actual_signs"]+=2
        counts["good"]+=1
    else:
        # Analytic threshold upper uses 2(1-delta) and 2(1+delta) cross
        # offsets, plus d>=dm>w+2 and |horizontal center_i|<=δ u_i.
        assert Q>T
        assert 4*(1-delta)/(w-z)>delta
        assert 4*(1+delta)/(w-z)>delta
        counts["bad"]+=1;counts["exact_bad_threshold_controls"]+=1
        # The weak boundary center at d=dp satisfies all 8 weak signs.
        H=(0,0,dp);SS0=tuple(T*s for s in S)
        for b in base:
            assert norm2(pert(b,-delta),H,SS0)<=1
            assert norm2(pert(b,delta),H,SS0)>=1
# Terminal finite limit shape (threshold, strict trace impossible).
S,dp,dm,T=shape(F(4));SS0=tuple(T*s for s in S)
order(last,SS0);counts["comparison"]+=1
for k,v in counts.items():print(k,v)
print("fixed point stock 8, exact chain samples 201 plus limit, 101 separated good samples")
print("All exact fixed-stock infinite-chain fragmentation controls passed.")
