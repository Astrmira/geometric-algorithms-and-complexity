#!/usr/bin/env python3
"""Exact optimizer controls, extending prior rational one-sided cap verifier."""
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
        t=min(a[0]for a,b in C)-1;V=[((a[0]-t,*a[1:]),b)for a,b in C];Qm=mask.copy();mass=[Q(1,N)]*N
    else:
        lo=max(min(a[0]for (a,b),M in zip(C,mask)if i in M)for i in range(N))
        hi=min(max(a[0]for (a,b),M in zip(C,mask)if i in M)for i in range(N))
        assert lo<=hi
        M=len(C);v=Q(1,M);theta=Q(2,N)
        med=sorted(a[0]for a,b in C)[(M-1)//2]
        t=min(hi,max(lo,med))
        left=sum(v for a,b in C if a[0]<t);right=sum(v for a,b in C if a[0]>t)
        todo=max(Q(0),theta-left)
        assert todo<=1-left-right and left+todo<=1-theta
        V=[];Qm=[];mass=[];Xmax=max(abs(p[1])for p in P)
        for (a,b),M in zip(C,mask):
            eps=min(Q(1,4),min(abs(capscore(p,(a,b)))for p in P)/(4*(1+Xmax)))
            if a[0]!=t:eps=min(eps,abs(a[0]-t)/2)
            q=min(v,todo) if a[0]==t else v
            if a[0]==t:todo-=q
            for sg,y in [(-1,q),(1,v-q)]:
                V.append(((a[0]-t+sg*eps,*a[1:]),b));Qm.append(M);mass.append(y)
        assert todo==0 and sum(mass)==1
        assert min(sum(y for (a,b),y in zip(V,mass)if sg*a[0]>0)for sg in [-1,1])>=theta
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
    T=[];Msk=[];Sg=[];Y=[];seen={}
    for (a,b),M,y in zip(V,Qm,mass):
        z=scale((Q(1),-L*a[0],*(-x for x in a[1:])),1/(2*(1+eta*b)))
        sg=1 if a[0]>0 else -1
        if z in seen:
            j=seen[z];assert Msk[j]==M and Sg[j]==sg;Y[j]+=y
        else:seen[z]=len(T);T.append(z);Msk.append(M);Sg.append(sg);Y.append(y)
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
    if r==1:
        x=[Q(1,N)]*N+[Q(0)]*len(T);x[N+shortest[0]]=Q(1,N)
        yy=[Q(1,N)]+[Q(0)]*(N-1)+Y
        W=1+Q(1,N)
    else:
        x=[Q(1,N-2)]*N+[Q(0)]*len(T)
        W=Q(N,N-2);yy=[Q(0)]*N+[W*y for y in Y]
    assert sum(x)==sum(yy)==W
    assert all(sum(x[i]for i in range(n)if j in cover[i])>=1 for j in range(n))
    assert all(sum(yy[j]for j in cover[i])<=1 for i in range(n))
    core=sum(x[:N])
    assert [z/core for z in x[:N]]==[Q(1,N)]*N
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
    return dict(r=r,N=N,d=d,horizontalTilt=c>0,sites=n,actualK=r+1,exactW=str(W),coreMass=str(core/W),certifiedPrimalRows=n,certifiedDualCols=n,comparisons=n*n)
def run():
    banks=[physical(r,N,c)for r,N,c in [(1,3,0),(1,6,1),(1,8,3),(2,4,0),(2,5,1),(2,6,0),(2,7,1),(2,8,2)]]
    return dict(banks=banks,totalComparisons=sum(x['comparisons']for x in banks),dualCols=sum(x['certifiedDualCols']for x in banks))
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
