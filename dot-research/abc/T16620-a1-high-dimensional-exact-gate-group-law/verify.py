#!/usr/bin/env python3
"""High-dimensional separator exact group-size law controls. Python stdlib."""
from fractions import Fraction as Q
from itertools import combinations
from math import sqrt,isqrt
from random import Random
import json
rng=Random(61714)
def sign(x):return (x>0)-(x<0)
def ssign(z,D):
    a,b=z
    if not a:return sign(b)
    if not b:return sign(a)
    if a*b>0:return sign(a)
    return sign(a*a-D*b*b)*sign(a)
def plus(a,b):return a[0]+b[0],a[1]+b[1]
def scale(a,s):return a[0]*s,a[1]*s
def mul(a,b,D):return a[0]*b[0]+D*a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def exact_high(lam,t,s):
    D=3*(4-lam*lam)
    assert D>0 and t+s>=1
    x=((6-lam*lam)/8,lam/8)
    A=plus(scale(x,2),(Q(-1),Q(0)))
    B=1-(lam-1)**2/2
    if ssign(A,D)>=0:return True
    if t==0:return True
    P=plus(scale(x,2*t-1),(Q(1-t),Q(0)))
    if ssign(P,D)<=0:return False
    if s==0:return True
    Z=plus(scale(P,1+(s-1)*B),scale(mul(A,A,D),-t*s))
    return ssign(Z,D)>0
def feasible(lam,groups):
    assert all(i>=1 for i in groups)
    if any(lam*lam>=Q(2*m,m-1)for m in groups if m>1):return False
    if lam>=2:
        assert all(m==1 for m in groups)
        return len(groups)==1 or 1+(len(groups)-1)*(1-(lam-1)**2/2)>0
    if any(m>2 for m in groups):return True
    return exact_high(lam,groups.count(2),groups.count(1))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def norm(a):return dot(a,a)
def scalev(a,b):return tuple(x*b for x in a)
def ratunit(a):
    D=len(a);u=sqrt(sum(x*x for x in a));a=[x/u for x in a]
    s=1 if a[-1]>=0 else -1
    t=[Q(x/(1+s*a[-1])).limit_denominator(10**11)for x in a[:-1]]
    T=sum((x*x for x in t),Q(0));v=tuple(2*x/(1+T)for x in t)+(s*(1-T)/(1+T),)
    assert len(v)==D and norm(v)==1
    return v
def chol(M):
    n=len(M);L=[[0.]*n for _ in range(n)]
    for i in range(n):
        for j in range(i+1):
            z=M[i][j]-sum(L[i][h]*L[j][h]for h in range(j))
            if i==j:
                if z<=1e-13:return None
                L[i][j]=sqrt(z)
            else:L[i][j]=z/L[j][j]
    return L
def simplex(m):
    if m==1:return [[]]
    k=sqrt(m/(m-1));V=[]
    for j in range(m):
        v=[]
        for h in range(m-1):
            s=sqrt((h+1)*(h+2))
            v.append(k/s if j<=h else -k*(h+1)/s if j==h+1 else 0.)
        V.append(v)
    return V
def actual_check(gates,leaves,parents):
    assert len(set(gates+leaves))==len(gates+leaves)
    A=[d2(leaves[i],gates[parents[i]])for i in range(len(leaves))]
    checks=0
    for i,x in enumerate(leaves):
        assert norm(x)<1
        assert all(d2(x,g)>A[i]for j,g in enumerate(gates)if j!=parents[i])
        for j,y in enumerate(leaves):
            if i!=j:assert d2(x,y)>A[i];checks+=1
    # All other ordered rows are direct actual edges in clique+joins.
    assert len(set(parents))==len(gates)
    return checks,(len(gates)+len(leaves))*(len(gates)+len(leaves)-1)
def construct(lam,groups):
    assert feasible(lam,groups)
    K=len(groups);N=sum(groups);l=float(lam)
    cp=[]
    for m in groups:
        if m==1:cp.append(1.)
        else:
            b=2*m/(m-1);cp.append((l+sqrt((b-1)*(b-l*l)))/b)
    for power in range(3,15):
        e=10.**(-power)
        C=[x-e if m>1 else x for x,m in zip(cp,groups)]
        D=[l*l+1-2*l*c for c in C];A=[1-x/2 for x in D]
        if any(m>1 and D[i]>=2*m/(m-1)*(1-C[i]**2) for i,m in enumerate(groups)):continue
        M=[[C[i]**2 if i==j else (0. if min(A)>e else min(A[i],A[j])-e)for j in range(K)]for i in range(K)]
        L=chol(M)
        if L is None:continue
        gv=[];xv=[];parent=[];off=K
        for i,m in enumerate(groups):
            center=L[i]+[0.]*(N-K);gate=[v/C[i]for v in center];gv.append(scalev(ratunit(gate),lam))
            for v in simplex(m):
                y=center.copy()
                for j,a in enumerate(v):y[off+j]=sqrt(1-C[i]**2)*a
                xv.append(ratunit(y));parent.append(i)
            off+=m-1
        assert off==N
        for shrink in [Q(1,10**5),Q(1,10**8),Q(1,10**11),Q(1,10**14)]:
            X=[scalev(x,1-shrink)for x in xv]
            gate_d=[d2(x,gv[i])for x,i in zip(X,parent)]
            if not all(gate_d[i]<d2(X[i],X[j])for i in range(N)for j in range(N)if i!=j):continue
            assert all(norm(g)==lam*lam for g in gv)
            c,r=actual_check(gv,X,parent)
            return dict(lam=str(lam),groups=groups,dimension=N,components=N,strictComparisons=c,rows=r,slackPower=power)
    raise AssertionError(("physical construction failed",lam,groups))
def roots_bounded(x,D=10**30):
    x=Q(x);z=isqrt(x.numerator*D*D//x.denominator)
    return Q(z,D),Q(z+1,D)
def boundary_thresholds():
    rows=[]
    for t in range(2,21):
        c2=Q(t-1,2*t-1);A=2*c2-1
        assert c2+(t-1)*A==0
        a,b=roots_bounded(c2);f,g=roots_bounded(3*(1-c2))
        L,H=a+f,b+g
        den=10**7
        lo=Q((L*den).numerator//(L*den).denominator,den)-Q(1,den)
        hi=Q((H*den).numerator//(H*den).denominator+2,den)
        assert lo<L<H<hi and hi<2
        assert exact_high(lo,t,0) and not exact_high(hi,t,0)
        rows.append(dict(t=t,below=str(lo),above=str(hi),c2=str(c2)))
    return rows
def run():
    profiles=[];neg=0
    for l in map(Q,["11/10","7/5","3/2","8/5","17/10","9/5","19/10","193/100","97/50","39/20","197/100","199/100","1999/1000","2","23/10","5/2","14/5","3"]):
        if l<2:
            banks=[[2]*t+[1]*s for t in range(0,5)for s in range(0,5)if t+s>0]
            banks+=[[3,1],[3,2],[3,3],[4,1],[4,3,2],[5,1],[6,5],[8,4,1]]
        else:banks=[[1]*s for s in range(1,9)]
        vals=[g for g in banks if feasible(l,g)]
        neg+=len(banks)-len(vals)
        # fixed deterministic diverse samples, with largest few always included
        vals=sorted(vals,key=lambda x:(sum(x),len(x),x))
        idx=set([0,len(vals)-1,len(vals)//2,len(vals)//3,2*len(vals)//3])
        for j in sorted(idx):profiles.append(construct(l,vals[j]))
    # Every integer boundary checked by surd sign, independent of numerical construction.
    bd=boundary_thresholds()
    # Additionally exhaust mixed exact profiles, verify downward closure in t,s.
    checks=0;maxima=[]
    for l in [Q(1931,1000),Q(1932,1000),Q(97,50),Q(39,20),Q(197,100),Q(199,100),Q(1999,1000)]:
        ok={}
        for t in range(0,31):
            for s in range(0,31):
                if t+s==0:ok[t,s]=True
                else:ok[t,s]=exact_high(l,t,s)
                if ok[t,s]:
                    if t:assert ok[t-1,s]
                    if s:assert ok[t,s-1]
                checks+=1
        maxima.append(dict(lam=str(l),capacity=[max(2*t+s for (t,s),a in ok.items()if a and 1<=t+s<=k)for k in range(1,16)]))
    return dict(profiles=profiles,profileNegative=neg,thresholds=bd,mixedChecks=checks,maxima=maxima,actualRows=sum(p["rows"]for p in profiles),strictComparisons=sum(p["strictComparisons"]for p in profiles))
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
