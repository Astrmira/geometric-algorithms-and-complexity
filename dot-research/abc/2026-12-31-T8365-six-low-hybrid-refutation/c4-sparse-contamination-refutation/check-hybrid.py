# Exact physical circle-boundary + disk-interior guard controls.
from fractions import Fraction as F
from itertools import product
checks=success=0
for e in range(3,9):
    g=F(1,2**e)
    for j in range(1,5):
        h=g/F(2**j); r=h*h/g
        assert r<=g and g*r==h*h
        for t in [g/4,g/3,g/2]:
            Xs=2*t*t/(1+t*t);Ys=-2*t/(1+t*t)
            assert (Xs-1)**2+Ys**2==1
            assert -g<=Ys<-g/4
            assert Xs*(2-Xs)/Ys==Ys
            for k in [F(1,10),F(1,2),F(1),F(4),F(9),F(16),F(25),F(36)]:
                a=k*h*h
                for i in range(-10,11):
                    u=F(i,2)*h
                    if a<=u*u:continue
                    for bo in range(-12,13):
                        B=F(bo,4)*g
                        Fs=a*Xs*(Xs-2)+(B+2*u*Xs)*Ys+Ys*Ys
                        for Xr,Yr in product([F(2,3),F(1),F(4,3)],[r/2,r]):
                            assert (Xr-1)**2+Yr**2<1
                            Fr=a*Xr*(Xr-2)+(B+2*u*Xr)*Yr+Yr*Yr
                            checks+=1
                            if Fs>0 and Fr>0:
                                success+=1
                                assert a<25*r*g
assert success>0
print("Exact physical hybrid-guard candidates:",checks,"both excluded:",success)
# Same-bin and all-bin exponents for rational samples across 0<gamma<1.
for i in range(1,100):
    gamma=F(i,100);c=(4-gamma)/3
    for E,S,R in product(range(3),range(2),range(2)):
        if E+S+R==0:continue
        base=2*c-E+(2-c)*R
        if E==1:local=base-2*c
        elif E==2:local=base-c
        elif R:local=base-3*c
        else:local=base-2*c-1
        assert local<=0
        if E:glob=base-2*c
        elif S:glob=base-1-2*c
        else:glob=base-(2*c-1)-2*c
        assert glob<0
print("Exact overlap margins for gamma=0.01..0.99 checked")
