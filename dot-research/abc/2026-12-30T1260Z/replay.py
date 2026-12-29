#!/usr/bin/env python3
"""Exact rational four-site crossing trace witness, conjugated ellipses and bit scales."""
from fractions import Fraction as F
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def mul(k,a):return (k*a[0],k*a[1])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def br(x):return max(x.numerator.bit_length(),x.denominator.bit_length())
def elliptical(p,A,B):return (p[0]/A)**2+(p[1]/B)**2
def exact_nested(A,B):
    assert 1<=A and B>A*A
    D=1/(A*A)-1/B;C=1/(A*A)-1/(B*B)
    eta=min(F(1,2),D/C)
    eps=min(B*eta*D/4,(B-1)/2)
    d=B-1-eps;center=(F(0),d);t0=1-eta
    P=lambda t:(1-t*t)/(A*A)+(d+t)**2/(B*B)-1
    assert P(-1)<0 and P(t0)>0 and P(1)<0
    # Exact rational circle approximation of y=t0 from below (parameter z).
    l,h=F(0),F(1)
    for zcount in range(4096):
        z=(l+h)/2;y=2*z/(1+z*z)
        if y<=t0:l=z
        else:h=z
        if l>0 and P(2*l/(1+l*l))>0:break
    else:raise AssertionError("rational direction not found")
    x=(1-l*l)/(1+l*l);y=2*l/(1+l*l)
    U=[(0,-1),(x,y),(0,1),(-x,y)]
    for j in range(1,4096):
        s=F(1,2**j)
        Pts=[add(center,mul(1+s if i%2==0 else 1-s,v)) for i,v in enumerate(U)]
        if all((elliptical(p,A,B)<1)==(i%2==0) and (dot(sub(p,center),sub(p,center))<1)==(i%2==1) and elliptical(p,A,B)!=1 for i,p in enumerate(Pts)):
            if all(cr(sub(Pts[(i+1)%4],Pts[i]),sub(Pts[(i+2)%4],Pts[i]))>0 for i in range(4)):return center,Pts,zcount+1,j
    raise AssertionError("strict rational pair traces missing")
def conj(T,p):return (dot(T[0],p),dot(T[1],p))
def covariance(T,A,B):
    return (T[0][0]**2*A*A+T[0][1]**2*B*B,T[0][0]*T[1][0]*A*A+T[0][1]*T[1][1]*B*B,T[1][0]**2*A*A+T[1][1]**2*B*B)
def metric(p,S):
    a,b,c=S;D=a*c-b*b
    assert D>0
    return (c*p[0]**2-2*b*p[0]*p[1]+a*p[1]**2)/D
for N in [8,16,32,64,128]:
    A=F(3,2);B=A*A+F(1,2**N)
    # ill-conditioned rational conjugation, rotate/shear actual shapes.
    T=((F(3,5),-F(4,5)*F(1,2**(N//2))), (F(4,5),F(3,5)*F(1,2**(N//2))))
    S=covariance(T,F(1),F(1));L=covariance(T,A,B)
    c,P,dirbits,radbits=exact_nested(A,B);Q=[conj(T,p) for p in P];h=conj(T,c)
    assert all((metric(p,L)<1)==(i%2==0) and (metric(sub(p,h),S)<1)==(i%2==1) for i,p in enumerate(Q))
    assert all(cr(sub(Q[(i+1)%4],Q[i]),sub(Q[(i+2)%4],Q[i]))>0 for i in range(4))
    maxin=max(map(br,S+L));maxout=max(br(v) for p in Q+[h] for v in p)
    assert maxout<16*maxin
    print("gap_exponent",N,"actual_covariance_bits",maxin,"actual_center_site_bits",maxout,"direction_choices",dirbits,"radial_steps",radbits)
print("All exact rational crossing diagonals and polynomial-bit controls passed.")
