#!/usr/bin/env python3
"""Exact one-sided cap reverse controls and trigonometric orbit obstruction."""
from fractions import Fraction as Q
from itertools import combinations
from math import gcd,lcm
from random import Random
import json
R=Random(418)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def scale(a,b):return tuple(x*b for x in a)
def poly_mul(a,b):
    C=[Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):C[i+j]+=x*y
    return C
def prodpoly(I,T):
    P=[Q(1)]
    for i in I:
        t=T[i];P=poly_mul(P,[t*t,-2*t,Q(1)])
    return P
def val(P,t):return sum(x*t**i for i,x in enumerate(P))
def capscore(p,C):return p[0]-dot(p[1:],C[0])-C[1]
def capmask(P,C):
    z=[capscore(p,C)for p in P];assert all(z)
    return frozenset(i for i,a in enumerate(z)if a<0)
def row(p):
    d=lcm(*(Q(x).denominator for x in p))
    a=tuple(int(Q(x)*d)for x in p)
    return a,d,norm(a)
def margin(u,v):
    a,d,N=u;b,f,M=v
    return 2*d*dot(a,b)-N*f
def cap_input(r,N,c):
    d=2*r+c
    ts=[Q(i+1,N+3)for i in range(N)]
    Y=[tuple(Q((i*(2*j+3)+j)%13,12)for j in range(c))for i in range(N)]
    # if trailing coordinate exists, initial supporting normals are horizontal
    # wrt chosen vertical. Tiny exact tilt makes each cap strictly downward.
    if c:P=[(Y[i][-1],)+tuple(t**j for j in range(1,2*r+1))+Y[i][:-1]for i,t in enumerate(ts)]
    else:P=[(t**(2*r),)+tuple(t**j for j in range(1,2*r))for t in ts]
    C=[];masks=[]
    for I in combinations(range(N),r):
        poly=prodpoly(I,ts)
        gap=min(val(poly,ts[j])for j in range(N)if j not in I)
        assert gap>0 and all(val(poly,ts[j])==0 for j in I)
        if c:
            eps=gap/4;tau=gap/2
            a=tuple(-x/eps for x in poly[1:])+(Q(0),)*(c-1)
            b=(tau-poly[0])/eps
        else:
            a=tuple(-x for x in poly[1:-1]);b=gap/2-poly[0]
        assert capmask(P,(a,b))==frozenset(I)
        C.append((a,b));masks.append(frozenset(I))
    return P,C,masks
def physical(r,N,c):
    P,C,mask=cap_input(r,N,c);d=len(P[0]);P0=P.copy()
    if r==1:
        t=min(a[0]for a,b in C)-1;V=[((a[0]-t,*a[1:]),b)for a,b in C];Qm=mask.copy()
    else:
        lo=max(min(a[0]for (a,b),M in zip(C,mask)if i in M)for i in range(N))
        hi=min(max(a[0]for (a,b),M in zip(C,mask)if i in M)for i in range(N))
        assert lo<=hi;t=(lo+hi)/2
        V=[];Qm=[];Xmax=max(abs(p[1])for p in P)
        for (a,b),M in zip(C,mask):
            eps=min(Q(1,4),min(abs(capscore(p,(a,b)))for p in P)/(4*(1+Xmax)))
            if a[0]!=t:eps=min(eps,abs(a[0]-t)/2)
            for sg in [-1,1]:
                V.append(((a[0]-t+sg*eps,*a[1:]),b));Qm.append(M)
    P=[(p[0]-t*p[1],*p[1:])for p in P]
    for H,M in zip(V,Qm):assert capmask(P,H)==M
    for i in range(N):
        for sg in ([1]if r==1 else [-1,1]):
            assert any(i in M and sg*a[0]>0 for (a,b),M in zip(V,Qm))
    B=max(sum(map(abs,a[1:]))for a,b in V)
    L=1+8*(1+B)/min(abs(a[0])for a,b in V)
    Z=max(Q(1),max(sum(map(abs,p))for p in P),max(abs(b)for a,b in V))
    eta=1/(32*(1+Z))
    U=[]
    for p in P:
        v=(1+eta*p[0],eta*p[1]/L,*(eta*x for x in p[2:]));U.append(scale(v,1/norm(v)))
    T=[];Msk=[];Sg=[];seen={}
    for (a,b),M in zip(V,Qm):
        z=scale((Q(1),-L*a[0],*(-x for x in a[1:])),1/(2*(1+eta*b)))
        sg=1 if a[0]>0 else -1
        if z in seen:
            j=seen[z];assert Msk[j]==M and Sg[j]==sg
        else:seen[z]=len(T);T.append(z);Msk.append(M);Sg.append(sg)
    Pts=U+T;n=len(Pts);Rows=list(map(row,Pts))
    assert len(set(Pts))==n
    shortest=[min((j for j,z in enumerate(Sg)if z==sg),key=lambda j:norm(T[j]))for sg in ([1]if r==1 else [-1,1])]
    cover=[]
    for i,u in enumerate(Rows):
        maskset=set()
        for j,v in enumerate(Rows):
            z=margin(u,v)
            if i<N and j<N:assert z>0
            if i<N<=j:assert (z>0)==(i not in Msk[j-N]) and z!=0
            if j<N<=i:assert z<0
            if i>=N and j>=N and Sg[i-N]!=Sg[j-N]:assert z<0
            if i-N in shortest and j>=N and Sg[i-N]==Sg[j-N]:assert z>0
            if z>0:maskset.add(j)
        cover.append(maskset)
    assert all(len(set().union(*(cover[i]for i in I)))<n for I in combinations(range(n),r))
    assert len(set().union(cover[0],*(cover[N+j]for j in shortest)))==n
    # Chosen nonuniform empirical weights, exact normalized support recovered.
    w=[Q(i+1)for i in range(N)];w=[x/sum(w)for x in w]
    beta=max(sum(w[i]for i in M)for M in Msk)
    x=[z/(1-beta)for z in w]+[Q(0)]*len(T)
    assert all(sum(x[i]for i in range(n)if j in cover[i])>=1 for j in range(n))
    assert sum(x)==1/(1-beta)
    # Exact small-ball transfer of the full actual incidence table.
    maxnorm=max(Q(z[2],z[1]**2)for z in Rows)
    minpos=min(Q(margin(u,v)*v[1],u[2]*v[2])for i,u in enumerate(Rows)for j,v in enumerate(Rows)if j in cover[i])
    s=min(Q(1,2),1/(1+maxnorm),minpos/2);ss=s*s
    assert all(ss*Q(z[2],z[1]**2)<1 for z in Rows)
    assert all((margin(u,v)*v[1]*ss.denominator > ss.numerator*u[2]*v[2])==(j in cover[i])for i,u in enumerate(Rows)for j,v in enumerate(Rows))
    for i,u in enumerate(U):
        v=scale(u,1/norm(u));p=((v[0]-1)/eta,v[1]*L/eta,*(z/eta for z in v[2:]))
        p=(p[0]+t*p[1],*p[1:])
        assert p==P0[i]
    return dict(r=r,N=N,d=d,horizontalTilt=c>0,sites=n,actualK=r+1,beta=str(beta),feasibleW=str(sum(x)),comparisons=n*n)
def cmul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def cadd(a,b):return a[0]+b[0],a[1]+b[1]
def cscale(a,s):return a[0]*s,a[1]*s
def cconj(a):return a[0],-a[1]
def cpow(a,k):
    if k<0:return cpow(cconj(a),-k)
    z=(Q(1),Q(0))
    for i in range(k):z=cmul(z,a)
    return z
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def rank(A):
    B=[[Q(x)for x in a]for a in A];n=len(B);m=len(B[0]);r=0
    for j in range(m):
        i=next((i for i in range(r,n)if B[i][j]),None)
        if i is None:continue
        B[i],B[r]=B[r],B[i];z=B[r][j];B[r]=[a/z for a in B[r]]
        for i in range(r+1,n):
            z=B[i][j]
            if z:B[i]=[a-z*b for a,b in zip(B[i],B[r])]
        r+=1
        if r==n:break
    return r
def trig(r):
    roots=[unit(Q(i+1,100*r))for i in range(r)]
    P={0:(Q(1),Q(0))}
    for a in roots:
        L={0:(Q(1),Q(0)),1:cscale(cconj(a),Q(-1,2)),-1:cscale(a,Q(-1,2))}
        N={}
        for i,u in P.items():
            for j,v in L.items():N[i+j]=cadd(N.get(i+j,(0,0)),cmul(u,v))
        P=N
    assert all(P[-j]==cconj(P[j])for j in range(1,r+1))
    assert all(any(P[j])for j in range(1,r+1))
    def evalp(a):
        z=(Q(0),Q(0))
        for k,u in P.items():z=cadd(z,cmul(u,cpow(a,k)))
        return z
    assert all(evalp(a)==(0,0)for a in roots)
    for i in range(-10,11):assert evalp(unit(Q(i,7)))[0]>=0 and evalp(unit(Q(i,7)))[1]==0
    orbit=[]
    for j in range(2*r+3):
        a=unit(Q(j-r,3))
        row=[]
        for k in range(1,r+1):row+=list(cmul(P[k],cpow(a,-k)))
        orbit.append(row)
    assert rank(orbit)==2*r
    # Formal cyclic Fourier mean/orthogonality: each nonzero harmonic frequency
    # survives as a distinct modulus, and no nonconstant harmonic sums to a constant.
    M=2*r+1;freq=list(range(1,r+1))+list(range(-r,0))
    assert len({k%M for k in freq})==2*r and all(k%M for k in freq)
    return dict(r=r,nonzeroHarmonics=r,orbitRank=2*r,roots=len(roots),formalOrbit=M,positiveTests=21)
def run():
    banks=[physical(r,N,c)for r,N,c in [(1,5,0),(1,6,1),(2,6,0),(2,7,1),(2,8,2)]]
    return dict(banks=banks,totalComparisons=sum(x['comparisons']for x in banks),trig=[trig(r)for r in range(1,9)])
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
