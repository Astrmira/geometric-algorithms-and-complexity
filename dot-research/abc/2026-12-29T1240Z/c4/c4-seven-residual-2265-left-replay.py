#!/usr/bin/env python3
from fractions import Fraction as F
from math import isqrt
import json
G=F(453,200);K=G*G;m=1-1/K
C0=F(49,10);C1=K
# Previous necessary scalar AM-GM strictly fails at C0.
R=m*(C0-1)-2
assert R>0 and 4*(1/K+m/C0)>R*R
T=10**12
def sqlo(v):
    assert v>=0
    n=isqrt((T*T*v)//1);a=F(n,T)
    assert a*a<=v<(a+F(1,T))**2
    return a
def sqhi(v):return sqlo(v)+F(1,T)
U0=sqhi(C0-K*(C0-1)**2/(K-1)**2)
assert U0<F(7,10)
assert 1-2*K*(C0-1)/(K-1)**2<0 # Umax^2 decreasing on interval
assert K>5 and K<F(26,5) and C0>=F(49,10)
# r0 >= 2sqrt(C)/(sqrt(C)-1) >= 2G/(G-1)>7/2.
assert 2*G/(G-1)>F(7,2)
assert F(7,2)*(C0-1)-2*C0>F(15,4)
# if J<=r, ratio T1/E lower decreases when raising J to r:
# derivative numerator <= -3C+r+2+2U(C-1)<0 for U<.7,r<C.
# derivative of R(r) bounded below by -(3K-1)/E^2;
# ell'/ell >=1/(K-7/2)>1/2; |R'|/K<1/4.
assert 1/(K-F(7,2))>F(1,2)
assert (3*K-1)/(K*F(15,4)**2)<F(1,4)
# kappa physical lower and upper from scalar inequality
rhs=(K-1)**2-2*K
assert C0/rhs>F(1,2)
assert rhs/(1+(C0-1)/K)<5
def bounds(Clo,Chi,klo,khi):
    def y(c,k):return k+c/k
    # min y at given c, on k interval; sqrt lower bound if critical lies inside
    def ymin(c):
        if khi*khi<=c:return y(c,khi)
        if klo*klo>=c:return y(c,klo)
        return 2*sqlo(c)
    def ymax(c):return max(y(c,klo),y(c,khi))
    # r0 decreases in C at fixed kappa, and increases in y at fixed C
    rlo=(ymin(Chi)+2*Chi)/(Chi-1)
    rhi=(ymax(Clo)+2*Clo)/(Clo-1)
    rmhi=m*Chi-klo/K
    if rlo>=rmhi or rlo>=Chi:return ("empty",None)
    Uhi=sqhi(Clo-K*(Clo-1)**2/(K-1)**2)
    yhi=ymax(Chi)
    Rlo=(rlo-2*Uhi+1)/(K*(yhi+2*Uhi))
    assert Rlo>0
    lb=1+(rlo+klo)/(Chi-rlo)*(1+Rlo)-K
    if lb>=0:return ("positive",lb)
    return ("split",lb)
counter={"empty":0,"positive":0,"splits":0,"depth":0};best=None
def rec(Clo,Chi,klo,khi,d=0):
    global best
    tag,lb=bounds(Clo,Chi,klo,khi)
    counter["depth"]=max(counter["depth"],d)
    if tag!="split":
        counter[tag]+=1
        if lb is not None and (best is None or lb<best):best=lb
        return "E" if tag=="empty" else "P"
    if d>=48:raise AssertionError((Clo,Chi,klo,khi,lb))
    counter["splits"]+=1
    # split where absolute interval sensitivity larger; compare normalized ranges
    if (Chi-Clo)/(C1-C0) >= (khi-klo)/F(9,2):
        mid=(Clo+Chi)/2;return [0,rec(Clo,mid,klo,khi,d+1),rec(mid,Chi,klo,khi,d+1)]
    mid=(klo+khi)/2;return [1,rec(Clo,Chi,klo,mid,d+1),rec(Clo,Chi,mid,khi,d+1)]
tree=rec(C0,C1,F(1,2),F(5))
print(json.dumps(dict(G=str(G),counter=counter,minimum=str(best),tree=tree),separators=(",",":")))
