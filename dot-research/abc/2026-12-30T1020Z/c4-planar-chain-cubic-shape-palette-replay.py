#!/usr/bin/env python3
"""Rational actual circle radius palette lower and exact confinement."""
from fractions import Fraction as F
from itertools import combinations
def prime(k):
    return k>1 and all(k%d for d in range(2,int(k**.5)+1))
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def norm2(p):return sum(x*x for x in p)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def stock(m,cluster=1):
    p=next(p for p in range(m+1,2*m) if prime(p) and p>3)
    B=3*p
    A=sorted(sum((pow(i,j,p))*B**(j-1) for j in (1,2,3)) for i in range(1,m+1))
    L=64*max(A)**2;g=F(1,L);ts=[F(a,L) for a in A];T=ts[-1]
    assert T< F(1,4) and 2*T**3<g/2
    sums=[sum(ts[i] for i in I) for I in combinations(range(m),3)]
    assert len(set(sums))==len(sums)
    eta=g**6/F(2**20);tau=eta*g**6/F(2**20);eps=tau**3
    K=6*g**-2;r=4*K*eta
    assert 32*K*tau<F(1,2) and 33*tau<eta and r<g/100
    assert r+2*eps<g/50 and 3*eta<g**3
    P=[]
    for i,t in enumerate(ts):
        D=1+t*t
        for sign in (-1,1):
            H=(t**3+sign*eta)/D
            rad=1+eps*H/2
            for j in range(cluster):
                v=t+sign*tau+eps*tau*F(j,cluster)
                U=circle(v);P.append((i,sign,tuple(rad*x for x in U),U))
    for i,_,x,N in P:
        assert all(dot(N,y)<dot(N,x) for _,_,y,_ in P if x!=y)
    windows=[];signs=0
    for I in combinations(range(m),3):
        a,b,c=[ts[i] for i in I]
        c0=-a*b*c;c1=a*b+a*c+b*c;c2=-a-b-c
        y=((c0+c2)/2,(c0-c2)/2,c1/2)
        assert max(map(abs,y))<1
        center=tuple(-eps*z/2 for z in y[1:])
        R2=1-eps*y[0]+norm2(center)
        assert R2>0
        mid=1-eps*y[0];rad=eps*(r+2*eps)
        assert abs(R2-mid)<=rad
        windows.append((mid-rad,mid+rad))
        for i,sign,P0,_ in P:
            t=ts[i];D=1+t*t
            W=(t-a)*(t-b)*(t-c)
            score=(norm2(P0)-1)/eps+y[0]+y[1]*P0[0]+y[2]*P0[1]
            scaled=D*score
            # Check coefficientwise error bound directly at actual sites,
            # independent of the witness coefficients.
            U=circle(t);diff=tuple(D*(q-u0) for q,u0 in zip(P0,U))
            assert sum(map(abs,diff))<=32*tau
            raderr=D*(norm2(P0)-1)/eps-t**3-sign*eta
            assert abs(raderr)<=tau
            assert abs(scaled-W-sign*eta)<=tau+32*tau*max(map(abs,y))
            expected=sign<0 if i in I else W<0
            assert (score<0)==expected
            assert abs(scaled)>eta/2
            d2=norm2(tuple(q-b0 for q,b0 in zip(P0,center)))
            assert (d2<R2)==expected and d2!=R2
            signs+=1
    windows.sort()
    assert all(a[1]<b[0] for a,b in zip(windows,windows[1:]))
    # all actual sites exposed, strict radius incompatibility from global band
    print("m",m,"cluster",cluster,"physical_sites",len(P),"distinct_disjoint_radius_windows",len(windows),"actual_circle_signs",signs)
for m,c in [(5,1),(8,1),(13,1),(7,3)]:
    stock(m,c)
print("All rational circle shape-palette controls passed.")
