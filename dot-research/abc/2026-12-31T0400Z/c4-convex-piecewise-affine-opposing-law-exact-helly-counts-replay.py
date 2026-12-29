#!/usr/bin/env python3
"""Exact 4k and 6k minimal enclosing obstructions for convex piecewise-affine laws."""
from fractions import Fraction as F
Z=F(0);O=F(1)
def pow2(k):return F(1<<k) if k>=0 else F(1,1<<(-k))
def sqrtlo(q,bits):
    from math import isqrt
    D=1<<bits;t=isqrt(q.numerator*D*D//q.denominator)
    return F(t,D)
def sqrtmid(q,bits):return sqrtlo(q,bits)+pow2(-bits-1)
def bit(r):return max(abs(r.numerator).bit_length(),r.denominator.bit_length())
def lines(k):
    r=O;W=F(4);L=[];tar=[]
    for j in range(k):
        m=1+F(j,10*k);b=W-m*r
        L.append((m,b));tar.append((r+F(1,4*k),r+F(3,4*k)))
        r+=F(1,k);W+=m/k
    return L,[r for a in tar for r in a]
def W(L,r):return max(a*r+b for a,b in L)
def val(P,r,LL,h=Z,v=Z):
    x,y=P;return r*(x-h)**2+(y-v)**2-W(LL,r)
def test4(k):
    L,T=lines(k)
    for ebit in [8,12,16,20,24,32,40,48]:
        e=pow2(-ebit);s=e/F(4*k);delta=s*s/F(100)
        lines2=[]
        for j,(a,b) in enumerate(L):
            c=(T[2*j]+T[2*j+1])/2
            lines2.extend([(a-e,b+e*c+delta),(a+e,b-e*c+delta)])
        if not all(a>0 and b>0 for a,b in lines2) or len(set(a for a,b in lines2))!=2*k:continue
        for B in [4*ebit+32,6*ebit+64]:
            V=[(sqrtmid(a,B),sqrtmid(b,B)) for a,b in lines2]
            if not all(2*abs(x*x-a)+abs(y*y-b)<delta/2 for (a,b),(x,y) in zip(lines2,V)):continue
            P=[(sgn*x,sgn*y) for x,y in V for sgn in [-1,1]]
            if len(set(P))!=4*k:continue
            ok=True;checks=0
            for i,r in enumerate(T):
                E=r*V[i][0]**2+V[i][1]**2
                if E<=W(L,r):ok=False;break
                t=1-sqrtlo(W(L,r)/E,B)+pow2(-B)
                for j in [0,1]:
                    skip=2*i+j;h,v=[t*z for z in P[2*i+1-j]]
                    if not all(val(q,r,L,h,v)<0 for l,q in enumerate(P) if l!=skip):ok=False;break
                    checks+=len(P)-1
                if not ok:break
            if ok:return len(P),checks,ebit,B,max(bit(x) for q in P for x in q)
    raise AssertionError("4k")
def flat(h):
    L=1-h*h/64;d=h*h/(4*L)
    P=[(-L,Z),(L,Z),(L-d,h)]
    y=h/4+d*d/(2*h);R=L*L+y*y
    w3=y/h;w1=(1-(d/L)*w3)/2;w2=1-w1-w3
    wt=(w1,w2,w3);assert R>1 and all(x>0 for x in wt)
    C=[(h*h,Z),(-d/2,h/2),(Z,Z)]
    return P,C,wt
def test6(k):
    L,T=lines(k);e=None
    for eb in range(8,80,4):
        eps=pow2(-eb);lines2=[]
        for j,(a,b) in enumerate(L):
            lines2.extend([(a-eps,b+eps*T[2*j]),(a+eps,b-eps*T[2*j+1])])
        if not all(a>0 and b>0 for a,b in lines2) or len(set(a for a,b in lines2))!=2*k:continue
        if all(a*r+b<W(L,r) for i,(a,b) in enumerate(lines2) for j,r in enumerate(T) if i!=j):
            e=eps;break
    assert e is not None
    for hb in range(8,200,4):
        H=pow2(-hb);Flt,C,Wt=flat(H);B=4*hb+32
        stock=[];Cen=[]
        for i,r in enumerate(T):
            a,b=lines2[i];v=(sqrtmid(a,B),sqrtmid(b,B));rho=sqrtmid(r,B)
            w=(-v[1]/rho,v[0]*rho)
            def map(p):return tuple(p[0]*x+p[1]*y for x,y in zip(v,w))
            X=[map(p) for p in Flt];Y=[map(c) for c in C]
            # Exact positive-weight variance above W at own target proves
            # infeasibility for arbitrary center, despite rational rounding.
            mu=[sum(t*p[j] for t,p in zip(Wt,X)) for j in [0,1]]
            v0=sum(t*(r*(x-mu[0])**2+(y-mu[1])**2) for t,(x,y) in zip(Wt,X))
            if not v0>W(L,r):break
            stock.extend(X);Cen.extend(Y)
        if len(stock)!=6*k or len(set(stock))!=6*k:continue
        ok=True;checks=0
        for i,r in enumerate(T):
            for j in range(3):
                skip=3*i+j;u,v=Cen[skip]
                if not all(val(p,r,L,u,v)<0 for k0,p in enumerate(stock) if k0!=skip):
                    ok=False;break
                checks+=len(stock)-1
            if not ok:break
        if ok:return len(stock),checks,eb,hb,B,max(bit(x) for q in stock for x in q)
    raise AssertionError("6k")
tot=[0,0]
for k in [1,2,3,5,8]:
    a=test4(k);b=test6(k);tot[0]+=a[1];tot[1]+=b[1]
    print("pieces",k,"full palette stock/strict signs/tilt bits/gridbits/stockbits",a,"finite 2k palette stock/strict signs/tiltbits/heightbits/gridbits/stockbits",b,flush=True)
print("TOTAL strict deletion signs",tot)
