#!/usr/bin/env python3
"""Fixed-K dimension threshold: exact Radon sample witnesses and old R15M physical replays."""
from fractions import Fraction as Q
from itertools import combinations,product
from math import comb
from random import Random
import json
R=Random(264)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def scale(a,t):return tuple(x*t for x in a)
def radon(X):
    d=len(X[0]);m=len(X);assert m==d+2
    M=[[Q(1)for _ in X]]+[[Q(x[j])for x in X]for j in range(d)]
    n=len(M);p=[];r=0
    for c in range(m):
        j=next((i for i in range(r,n)if M[i][c]),None)
        if j is None:continue
        M[r],M[j]=M[j],M[r];a=M[r][c];M[r]=[x/a for x in M[r]]
        for i in range(n):
            if i!=r and M[i][c]:
                a=M[i][c];M[i]=[x-a*y for x,y in zip(M[i],M[r])]
        p.append(c);r+=1
        if r==n:break
    f=next(j for j in range(m)if j not in p)
    v=[Q(0)]*m;v[f]=1
    for i,c in enumerate(p):v[c]=-M[i][f]
    A=[i for i,z in enumerate(v)if z>0];B=[i for i,z in enumerate(v)if z<0]
    assert A and B and sum(v)==0
    assert all(sum(z*x[j]for z,x in zip(v,X))==0 for j in range(d))
    if len(A)>len(B):A,B=B,A
    assert len(A)<=m//2
    return tuple(A),tuple(B)
def isolation_controls():
    records=[]
    # True same-site physical covers; enumerate exact small samples and cap hits.
    for d,n in [(2,6),(3,7),(4,8),(5,9)]:
        count=0;stocks=0;duplicates=0;weighted=0;subsets=0
        p=(d+2)//2
        for it in range(120):
            U=list({tuple(R.randrange(-5,6)for _ in range(d))for i in range(n+4)})
            U=[x for x in U if any(x)][:n]
            if len(U)<n:continue
            # Exact inverse support and halfspace misses induced by actual rows.
            V=[scale(x,Q(1,norm(x)))for x in U]
            caps=[{i for i,u in enumerate(U)if 2*dot(u,t)<=norm(u)}for t in U]
            allS=[C for q in range(1,p+1)for C in combinations(range(n),q)]
            if not all(any(set(C)<=B for B in caps)for C in allS):continue
            W=[R.randrange(1,9)for _ in U];a=sum(W);mu=[Q(w,a)for w in W]
            delta=max(sum(mu[j]for j in C)for C in caps)
            Cmax=sum(comb(d+2,q)*(1-(1-delta)**(d+2-q))for q in range(1,p+1))
            assert Cmax>=1
            stocks+=1;weighted+=len(allS)
            # For each subset, choose a genuine failing row of minimum mass.
            chosen={C:min((B for B in caps if set(C)<=B),key=lambda B:sum(mu[j]for j in B))for C in allS}
            for z in range(30):
                X=R.choices(range(n),weights=W,k=d+2)
                duplicates+=len(set(X))<len(X)
                A,B=radon([V[j]for j in X]);S=tuple(sorted(set(X[j]for j in A)))
                cap=chosen[S]
                assert any(X[j] in cap for j in B)
                count+=1
            if stocks>=8:break
        records.append(dict(d=d,stocks=stocks,radonSamples=count,duplicateSamples=duplicates,subsetCaps=weighted))
    return records
def pmul(a,b):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def old_moment(r,m):
    d=2*r;k=m-r+1
    layers=[(q,I)for q in range(1,r+1)for I in combinations(range(m),q)]
    const=[4]+[1]*(d-1)
    for b in range(4,31):
        delta=Q(1,2**b)
        B=[tuple(c+(delta*j)**(i+1)for i,c in enumerate(const))for j in range(m)]
        U=[scale(x,1/norm(x))for x in B]
        T=[]
        for q,I in layers:
            P=[1]
            for j in I:P=pmul(P,[j*j,-2*j,1])
            v=tuple(Q(P[l])*delta**(2*q-l)if l<=2*q else Q(0)for l in range(1,d+1))
            C=dot(const,v)-delta**(2*q)*(Q(P[0])-Q(1,2))
            if C<=0:break
            T.append(scale(v,1/(2*C)))
        if len(T)!=len(layers):continue
        X=U+T;n=len(X)
        expected=[[ (j<m or i not in layers[j-m][1]) if i<m else (j>=m and layers[i-m][0]==layers[j-m][0]) for j in range(n)]for i in range(n)]
        N=[norm(x)for x in X]
        margins=[[2*dot(x,y)-N[i]for y in X]for i,x in enumerate(X)]
        if not all(z!=0 and (z>0)==expected[i][j]for i,row in enumerate(margins)for j,z in enumerate(row)):continue
        assert len(set(X))==n
        break
    else:raise AssertionError((r,m))
    w=[Q(1,k)]*m+[Q(0)]*len(layers);w[m+next(i for i,z in enumerate(layers)if z[0]==r)]=Q(1,k)
    y=[Q(0)]*m+[Q(1,comb(m,r))if q==r else Q(r,k*comb(m,r-1))if q==r-1 else Q(0)for q,I in layers]
    W=Q(m+1,k)
    assert sum(w)==sum(y)==W
    assert all(sum(w[i]for i in range(n)if expected[i][j])>=1 for j in range(n))
    assert all(sum(y[j]for j in range(n)if expected[i][j])<=1 for i in range(n))
    # Hyperbolic common rational shrink; exact positive/negative margins.
    pos=[margins[i][j]/(N[i]*N[j])for i in range(n)for j in range(n)if expected[i][j]]
    z=min(pos+[1/max(N)])
    den=1
    while Q(1,den*den)>=z:den*=2
    assert all((margins[i][j]>Q(1,den*den)*N[i]*N[j])==expected[i][j]for i in range(n)for j in range(n))
    return dict(r=r,m=m,dimension=d,K=r+1,W=str(W),sites=n,orderedComparisons=n*n,deltaPower=b,hyperbolicScaleDenominator=den)
def beta_bounds():
    arr=[]
    for d in range(1,17):
        m=d+2;p=m//2;L=sum(comb(m,q)*(m-q)for q in range(1,p+1))
        f=lambda x:sum(comb(m,q)*(1-(1-x)**(m-q))for q in range(1,p+1))
        a=Q(1,L);b=Q(1)
        assert f(a)<=1 and f(b)>1
        for _ in range(100):
            z=(a+b)/2
            if f(z)>=1:b=z
            else:a=z
        assert f(a)<=1<=f(b)
        arr.append(dict(d=d,linear=str(Q(1,L)),lo=str(a),hi=str(b)))
    return arr
def run():
    old=[old_moment(r,m)for r,m in [(2,4),(2,5),(2,8),(3,6),(3,7),(4,8)]]
    return dict(oldMoment=old,oldComparisons=sum(x["orderedComparisons"]for x in old),isolation=isolation_controls(),beta=beta_bounds())
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
