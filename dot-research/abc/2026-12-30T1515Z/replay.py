#!/usr/bin/env python3
"""Near-singular affine-ball exact perturbation and actual-box controls."""
from fractions import Fraction as F
from itertools import product
from math import gcd

for k in range(2,25):
    s=F(1,2**(2*k));q=2*s;beta=1-s
    for j in range(9):
        # rational tangent-half-angle at most sqrt(s)/2
        u=F(j,16*2**k)
        c=(1-u*u)/(1+u*u);v=2*u/(1+u*u)
        assert c*c+v*v==1
        # T=R diag(1,q), operator bound follows from Frobenius bound.
        f=(c-1)**2+v*v+(q*v)**2+(q*c-1)**2
        assert f==(1-q)**2+2*(1+q)*(1-c)
        assert f<=beta*beta
print("Exact rational near-singular matrix bounds",23*9)
def boxscore(P,C,D,a,b):
    x,y=P[0]-C[0],P[1]-C[1];h,k=D
    dot=x*h+y*k;cross=x*k-y*h
    dd=h*h+k*k
    return dot*dot/(a*a*dd),cross*cross/(b*b*dd)
def check(v,w,yes,d,r):
    if yes:assert v<r*r/4 and w==0
    else:assert w>4*d*d
def control(d,m,r,k,delta):
    n=r*m; R=4*r*m*m;s=F(1,2**(2*k));q=2*s;beta=1-s
    e=F(1,2**(k+1));a=F(4);b=q
    assert a/b>=2*d*R/(e*(1-delta))
    grid=list(product(range(1,n+1),repeat=2))
    lines=list(product(range(1,m//2+1),range(1,n//2+1),range(1,m+1)))
    sp=q*4*d*m/e;sd=q*4*d*m*n/e
    signs=inside=outside=ct=0
    # Primal directions relative to vertical long axis; dual relative to
    # horizontal long axis (a rigid reorientation of the complete drawing).
    for h,x,y in lines:
        assert gcd(h,m)==1
        D=(e*h,F(m))
        tan2=(e*h/m)**2
        assert (1-q)**2+(1+q)*tan2<=beta*beta;ct+=1
        C=(sp*e*(F(x)+F((r-1)*h,2)),sp*(F(y)+F((r-1)*m,2)))
        Q=(sd*F(h,m),sd*e*F(m*x-h*y,m*n))
        for X,Y in grid:
            yes=(m*(X-x)-h*(Y-y)==0)
            P=(sp*e*X,sp*Y)
            check(*boxscore(P,C,D,a,b),yes,d,1-delta)
            DD=(F(n),-e*Y)
            assert (1-q)**2+(1+q)*(e*F(Y,n))**2<=beta*beta;ct+=1
            CC=(sd/4,sd*e*(F(X,n)-F(Y,4*n)))
            check(*boxscore(Q,CC,DD,a,b),yes,d,1-delta)
            signs+=1;inside+=yes;outside+=not yes
    print("dimension",d,"grid",n,"line count",len(lines),"original K",a,
          "deformation beta",beta,"compressed minor",q,
          "robust true",inside,"strict false",outside,
          "primal/dual actual box signs each",signs,"rational operator bounds",ct)
    return signs,ct
tot=bound=0
for params in ((2,3,2,10,F(1,3)),(3,5,2,12,F(1,2)),(4,7,2,14,F(2,3))):
    a,b=control(*params);tot+=a;bound+=b
print("Total actual compressed-box signs each orientation",tot,"map bounds",bound)
print("All exact near-singular deformation-ball controls passed.")
