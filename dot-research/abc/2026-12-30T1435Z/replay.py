#!/usr/bin/env python3
"""Exact higher-dimensional support Hessian and directed shape order replay."""
from fractions import Fraction as F
from random import Random
from itertools import product
rng=Random(8410193)
def eye(d):return [[F(i==j) for j in range(d)] for i in range(d)]
def tr(A):return [list(x) for x in zip(*A)]
def mul(A,B):return [[sum(x*y for x,y in zip(row,col)) for col in tr(B)] for row in A]
def diag(x):return [[a if i==j else F(0) for j in range(len(x))] for i,a in enumerate(x)]
def inv(A):
    n=len(A); M=[list(row)+Ei for row,Ei in zip(A,eye(n))]
    for j in range(n):
        k=next(k for k in range(j,n) if M[k][j]);M[k],M[j]=M[j],M[k]
        den=M[j][j];M[j]=[v/den for v in M[j]]
        for i in range(n):
            if i!=j:
                num=M[i][j];M[i]=[x-num*y for x,y in zip(M[i],M[j])]
    return [row[n:] for row in M]
def dot(n,m):return sum(a*b for a,b in zip(n,m))
def matvec(A,n):return [dot(row,n) for row in A]
def val(A,n,u):return dot(n,matvec(A,u))
def hess_sq(A,n,u):
    z=val(A,n,n); assert z>0
    p=val(A,u,u)*z-val(A,n,u)**2
    assert p>=0
    return p*p/(z**3)
def e(d,j):return [F(i==j) for i in range(d)]
def dplus(x,y):
    v=[b-a for a,b in zip(x,y)]
    assert sum(v)==0
    return max(v)-2*min(v)
def norm_logs(d):
    v=[rng.randrange(-4,5) for i in range(d-1)]
    return v+[-sum(v)]

pairs=checks=fail=conchecks=confail=0
for d in (2,3,4,5,6,8):
    for _ in range(72):
        T=eye(d)
        for k in range(2*d):
            i,j=rng.sample(range(d),2)
            t=F(rng.randint(-3,3),rng.randint(1,3))
            T[i]=[v+t*w for v,w in zip(T[i],T[j])]
        TiT=tr(inv(T))
        assert mul(T,inv(T))==eye(d)
        A=mul(T,tr(T))
        rad=[F(rng.randint(1,8),rng.randint(1,8)) for i in range(d)]
        C=mul(mul(T,diag([a*a for a in rad])),tr(T))
        lo=min(rad);hi=max(rad)
        mni=rad.index(lo);mxi=rad.index(hi)
        if mni==mxi:mxi=(mni+1)%d
        for X,Y,order,ni,ui in ((A,C,lo*lo>=hi,mxi,mni),(C,A,hi*hi<=lo,mni,mxi)):
            if order:
                for _ in range(18):
                    n=[F(rng.randrange(-5,6)) for i in range(d)]
                    if not any(n):n[0]=F(1)
                    u=[F(rng.randrange(-5,6)) for i in range(d)]
                    assert hess_sq(Y,n,u)>=hess_sq(X,n,u);checks+=1
            else:
                n=matvec(TiT,e(d,ni));u=matvec(TiT,e(d,ui))
                assert hess_sq(Y,n,u)<hess_sq(X,n,u);fail+=1
        for X,Y,order,ni in ((A,C,lo>=1,mni),(C,A,hi<=1,mxi)):
            if order:
                for _ in range(9):
                    n=[F(rng.randrange(-5,6)) for i in range(d)]
                    assert val(Y,n,n)>=val(X,n,n);conchecks+=1
            else:
                n=matvec(TiT,e(d,ni))
                assert val(Y,n,n)<val(X,n,n);confail+=1
        pairs+=1
print("Actual SPD pairs",pairs,"true Hessian comparisons",checks,
      "negative Hessian directions",fail,"true support comparisons",conchecks,
      "negative support directions",confail)

triangles=sharp=repairs=states=0
for d in (2,3,4,5,6,8):
    zero=[0]*d
    v=[d-1]+[-1]*(d-1)
    w=[-x for x in v]
    assert dplus(zero,v)==d+1 and dplus(zero,w)==2*d-1
    assert F(dplus(zero,w),dplus(w,zero))==F(2*d-1,d+1)
    sharp+=1
    for _ in range(500):
        x,y,z=(norm_logs(d) for i in range(3))
        p,q=dplus(x,y),dplus(y,x)
        assert dplus(x,z)<=p+dplus(y,z)
        if p:
            assert F(d+1,2*d-1)<=F(p,q)<=F(2*d-1,d+1)
        triangles+=1
    for _ in range(70):
        n=rng.randint(2,6)
        B=[norm_logs(d) for i in range(n)]
        g=[rng.randrange(-6,7) for i in range(n)]
        l=[0]
        for i in range(1,n):l.append(l[-1]+dplus(B[i-1],B[i]))
        z=[x-y for x,y in zip(g,l)]
        D=max(z[i]-z[j] for i in range(n) for j in range(i,n))
        f=[l[i]+min(z[i:]) for i in range(n)]
        def feasible(delta):
            global states
            prev=set(range(g[0]-delta,g[0]+1))
            for i in range(1,n):
                cur=set()
                for x in range(g[i]-delta,g[i]+1):
                    for y in prev:
                        # Direct actual generalized log-semiaxis order,
                        # without using the directed distance expression.
                        axes=[x-y+B[i][j]-B[i-1][j] for j in range(d)]
                        if 2*min(axes)>=max(axes):
                            cur.add(x);break
                    states+=1
                prev=cur
                if not cur:return False
            return bool(prev)
        assert feasible(D) and (D==0 or not feasible(D-1))
        assert all(g[i]-D<=f[i]<=g[i] for i in range(n))
        for i in range(1,n):
            axes=[f[i]-f[i-1]+B[i][j]-B[i-1][j] for j in range(d)]
            assert 2*min(axes)>=max(axes)
        repairs+=1
print("Directed triangle/asymmetry controls",triangles,"sharp dimensions",sharp,
      "optimal sequence repairs",repairs,"independent reachable state checks",states)
print("All exact directed ellipsoid Minkowski-order controls passed.")
