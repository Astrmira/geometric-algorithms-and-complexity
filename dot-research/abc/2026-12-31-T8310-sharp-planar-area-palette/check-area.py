# Exact rational controls for the deterministic geometry and overlap exponents.
from fractions import Fraction as F
from itertools import product
from math import floor
eps=F(1,100)
# Lower witness same-bin overlap exponents (must be negative).
same=[]
for E,H in [(0,1),(0,2),(1,0),(1,1),(1,2),(2,0),(2,1)]:
    if E==0: x=F(-4+H,3)+eps*(5-H)
    elif E==1: x=-1+F(H,3)+eps*(4-H)
    else: x=F(-2+H,3)+eps*(4-H)
    assert x<0
    same.append(x)
# Lower all-bin Efron-Stein exponents.
allbin=[]
for E,H in product(range(3),repeat=2):
    if not (E or H): continue
    if E: x=F(8,3)-E+F(H,3)+eps*(4-H)
    else: x=F(4+H,3)+eps*(5-H)
    assert x<F(8,3)
    allbin.append(x)
# Upper variance exponents under s = O(n^-8/3).
upper=[]
for E,H in product(range(3),repeat=2):
    if not (E or H): continue
    if H==0 or H==1 and E<=1: pow_s=F(2)
    elif H==2 and E==0: pow_s=F(3,2)
    else: pow_s=F(1)
    x=8-E-H-F(8,3)*pow_s
    assert x<F(8,3)
    upper.append(x)

# Physical fixed-aspect upper lemma in a diameter-2 chord-coordinate box.
# Normalize Q_YY=1 after rotating diag(h^2,1) by angle with tan=t.
def conic(a,u,b,X,Y,L,d=F(1)):
    return a*X*(X-L)+(b+2*u*X)*Y+d*Y*Y
upper_checks=0
for e in range(6,12):
    h=F(1,2**e)
    for H in [64*h,128*h,256*h,F(1),F(2)]:
        if H>2 or H<64*h: continue
        for delta in [4096*h*h/H,8192*h*h/H,H]:
            if delta>H or H*delta<4096*h*h: continue
            for t in [-h,-h/2,F(0),h/2,h]:
                a=(h*h+t*t)/(1+h*h*t*t)
                u=(h*h-1)*t/(1+h*h*t*t)
                assert a-u*u>0
                assert (a+1)**2/(a-u*u)==(1+h*h)**2/(h*h)
                for L in [F(1,2),F(1),F(2)]:
                    assert conic(a,u,-H/2,0,0,L)==0
                    assert conic(a,u,-H/2,L,0,L)==0
                    assert conic(a,u,-H/2,L/2,0,L)<0
                    for X in [F(-2),F(-1),F(0),L/2,L,F(2)]:
                        for Y in [H,(H+2)/2,F(2),-delta,-(delta+2)/2,F(-2)]:
                            assert conic(a,u,-H/2,X,Y,L)>0
                            # Reflect the wide side with the same actual eigenvalues.
                            assert conic(a,-u,H/2,X,-Y,L)>0
                            upper_checks+=2

# Lower necessary geometry for chord L=1: a/d<9*x*y from both guard inequalities.
# Arbitrarily eccentric shapes with parameters on both sides of this bound.
lower_checks=selected=0
for e in range(5,9):
    h=F(1,2**e)
    for j in range(4):
        x,y=h*2**j,h/F(2**j)
        for k in [F(1,16),F(1,4),F(1),F(4),F(9),F(16),F(25)]:
            a=k*h*h
            for i in range(-6,7):
                u=F(i,2)*h
                if a-u*u<=0: continue
                for bo in range(-12,13):
                    b=F(bo,2)*h
                    for Xr,Xs in product([F(1,3),F(1,2),F(2,3)],repeat=2):
                        lower_checks+=1
                        if conic(a,u,b,Xr,x,1)>0 and conic(a,u,b,Xs,-y,1)>0:
                            selected+=1
                            assert a<9*x*y
assert selected>0
print("Same-bin overlap exponent maximum:",max(same))
print("All-bin overlap exponent maximum:",max(allbin))
print("Upper-count variance exponent maximum:",max(upper))
print("Fixed-spectrum upper strict-sign checks:",upper_checks)
print("Lower asymmetric guard exact candidates:",lower_checks,"both guards excluded:",selected)
