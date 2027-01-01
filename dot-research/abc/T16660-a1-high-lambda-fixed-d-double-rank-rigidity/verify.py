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

def lower_rank_stock(lam,t,s):
    groups=[2]*t+[1]*s;N=2*t+s;h=t+s
    assert h>=2 and exact_high(lam,t,s) and lam<2
    l=float(lam);cmax=(l+sqrt(3*(4-l*l)))/4
    D=N-1
    for power in range(3,14):
        e=10.**(-power);c=cmax-e
        A=(1-l*l)/2+l*c;B=1-(l-1)**2/2
        if t and l*l+1-2*l*c >=4*(1-c*c):continue
        rows=[]
        if t and s:
            a=A-e;b=B-e;P=c*c+(t-1)*a;Qv=1+(s-1)*b
            if P<=0 or Qv<=0 or -sqrt(P*Qv/(t*s))>=A:continue
            for v in simplex(t):
                rows.append([sqrt(P/t)]+[sqrt(max(0,c*c-P/t))*x for x in v]+[0.]*(s-1))
            for v in simplex(s):
                rows.append([-sqrt(Qv/s)]+[0.]*(t-1)+[sqrt(max(0,1-Qv/s))*x for x in v])
        elif t:
            if -c*c/(t-1)>=A:continue
            rows=[[c*x for x in v]for v in simplex(t)]
        else:
            if -1/(s-1)>=B:continue
            rows=simplex(s)
        assert len(rows)==h and all(len(v)==h-1 for v in rows)
        gates=[];U=[];parents=[];off=h-1
        for i,m in enumerate(groups):
            center=rows[i]+[0.]*(D-h+1)
            gate=ratunit(center);gates.append(scalev(gate,lam))
            if m==1:U.append(ratunit(center));parents.append(i)
            else:
                for sg in [-1,1]:
                    x=center.copy();x[off]=sg*sqrt(1-c*c)
                    U.append(ratunit(x));parents.append(i)
                off+=1
        assert off==D
        for cut in [Q(1,10**6),Q(1,10**9),Q(1,10**12),Q(1,10**15)]:
            X=[scalev(u,1-cut)for u in U]
            gate_d=[d2(x,gates[i])for x,i in zip(X,parents)]
            if not all(gate_d[i]<d2(X[i],X[j])for i in range(N)for j in range(N)if i!=j):continue
            assert all(norm(g)==lam*lam for g in gates)
            C,R=actual_check(gates,X,parents)
            # Independent individual pair-leaf cap exact (not just group averages).
            if lam>=Q(1932,1000):
                rad=3*(4-lam*lam)
                Acap=((2-lam*lam)/4,lam/4)
                for i in range(2*t):
                    for j in range(N):
                        if j==i:continue
                        val=plus(Acap,(-dot(X[i],X[j]),Q(0)))
                        assert ssign(val,rad)>0
            return dict(lam=str(lam),t=t,s=s,dim=D,rows=R,comparisons=C)
    raise AssertionError((lam,t,s))
def run():
    banks=[]
    for l in map(Q,["1932/1000","97/50","39/20","197/100","199/100","1999/1000"]):
        P=[(t,s)for t in range(1,7)for s in range(3)if t+s>=2 and exact_high(l,t,s)]
        P=sorted(P,key=lambda z:(2*z[0]+z[1],z))
        for i in sorted(set([0,len(P)-1,len(P)//2,len(P)//3,2*len(P)//3])):
            banks.append(lower_rank_stock(l,*P[i]))
    # Exact near-Λ_t regular simplex controls at minimal rank.
    bd=boundary_thresholds()
    for t in range(2,11):
        lam=Q(bd[t-2]["below"])
        banks.append(lower_rank_stock(lam,t,0))
    return dict(banks=banks,totalRows=sum(x["rows"]for x in banks),comparisons=sum(x["comparisons"]for x in banks),boundary=bd)
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
