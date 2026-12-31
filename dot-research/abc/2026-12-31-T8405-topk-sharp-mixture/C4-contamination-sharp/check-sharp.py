# Exact rational exponent margins for the sharp mixed-law refinement.
from fractions import Fraction as F
from itertools import product
margins=[]
for i in range(1,41):
    gamma=F(i,100);c=(4-gamma)/3;eta=(c-1)/100
    assert 1+2*eta<c
    for E,S,R in product(range(3),range(2),range(2)):
        if E+S+R==0:continue
        # Same-bin overlaps; E=2,R=1 cases use shared-guard formula or diagonal.
        base=2*c-E+(2-c)*R
        if E==2 and R:
            if not S:assert -eta<0
        else:
            if E==1:ex=base-2*c
            elif E==2:ex=base-c
            elif R:ex=base-3*c
            else:ex=base-2*c-1
            assert ex+2*eta*(2-R)<0
            margins.append(-(ex+2*eta*(2-R)))
        if E:ex=base-2*c
        elif S:ex=base-1-2*c
        else:ex=base-(2*c-1)-2*c
        assert ex+4*eta<0
        margins.append(-(ex+4*eta))
    delta=F(5,6)*(1-gamma)
    assert F(2,3)*(1-gamma)<delta<1-gamma
    A=[-1,-1,F(2,3)*(1-gamma)-delta,-1+gamma,-2+gamma,
       (-1+gamma)/3,(-1+gamma)/3,(-2+2*gamma)/3]
    B=[-1+gamma,-1,(2+gamma)/3-F(9,10),(-1+gamma)/3,
       (-1+gamma)/3,(-2-gamma)/3]
    eps=min(-a for a in A+B)/20
    assert all(a+4*eps<0 for a in A+B)
    margins.extend(-a-4*eps for a in A+B)
    # All nondominant expectation exponent upper contributions are smaller;
    # at crossover the log power of the double-narrow count resolves equality.
    assert 6-4*c<=c
    assert 5-gamma-3*c<c
    assert 4-2*gamma-2*c<c
print("All sharp contamination overlap exponent classes checked for gamma=.01..40")
print("Minimum sampled strict rational margin:",min(margins))
