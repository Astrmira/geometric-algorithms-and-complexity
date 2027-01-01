#!/usr/bin/env python3
"""Exact block-moment linear algebra controls for cofacial normal-span rank theorem.
These are algebraic mechanism controls, not finite hyperplane-null measures."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
import json
R=Random(20270101)
def rref(A,n=None):
    if n is None:n=len(A[0])if A else 0
    B=[[Q(x)for x in z]for z in A];m=len(B);r=0;p=[]
    for j in range(n):
        i=next((i for i in range(r,m)if B[i][j]),None)
        if i is None:continue
        B[r],B[i]=B[i],B[r];a=B[r][j];B[r]=[z/a for z in B[r]]
        for i in range(m):
            if i!=r and B[i][j]:
                a=B[i][j];B[i]=[x-a*y for x,y in zip(B[i],B[r])]
        p.append(j);r+=1
        if r==m:break
    return B,p
def rank(A,n=None):return len(rref(A,n)[1])
def null(A,n):
    B,p=rref(A,n);ans=[]
    for j in range(n):
        if j in p:continue
        x=[Q(0)]*n;x[j]=1
        for i,k in enumerate(p):x[k]=-B[i][j]
        ans.append(x)
    return ans
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def W(blocks,t):
    d=sum(blocks);out=[];off=0
    for n in blocks:
        a=[0]*d
        for j in range(n):a[off+j]=t**j
        off+=n;out.append(a)
    return out
def matvec(A,x):return [dot(a,x)for a in A]
def bank(blocks,l0):
    d=sum(blocks);h=max(blocks);s=len(blocks);ambient=d+l0
    r=ambient//2;assert ambient==2*r and h>r and s>=2
    a=lambda q:sum(min(z,q)for z in blocks)
    q0=next(q for q in range(1,h+1)if a(q)-a(q-1)==1)
    assert q0<=r and all(a(q)==d-h+q for q in range(q0-1,h+1))
    base=[W(blocks,Q(j+2))for j in range(h)]
    # arbitrary invertible integer triangular coordinate change
    M=[[int(i==j)+(R.randrange(-2,3)if j>i else 0)for j in range(d)]for i in range(d)]
    base=[[matvec(M,x)for x in A]for A in base]
    V=[]
    for i in range(h):
        B=[x for j,A in enumerate(base)if j!=i for x in A]
        w=null(B,d);assert len(w)==1
        assert any(dot(x,w[0])!=0 for x in base[i]);V.append(w[0])
    assert rank(V,d)==h
    # Intersections of q0-1 chosen normals are spanned by complement v_i.
    subsets=0
    for J in combinations(range(h),q0-1):
        A=[x for j in J for x in base[j]];U=[V[j]for j in range(h)if j not in J]
        assert all(dot(a,u)==0 for a in A for u in U)
        assert rank(A,d)==a(q0-1) and rank(U,d)==d-a(q0-1)
        subsets+=1
    tests=0
    for j in range(h+3,h+13):
        U=[matvec(M,x)for x in W(blocks,Q(j))]
        # rank quotient on W0 <=1: dim(M_new ∩ W0) >= h-1.
        C=[[dot(w,v)for v in V]for w in U]
        assert rank(C,h)<=1;tests+=1
        # Every coordinate subset rank <=1 directly, via rank capacity.
        for J in combinations(range(h),q0-1):
            A=[x for t in J for x in base[t]]+U
            assert rank(A,d)<=a(q0)
        # full generic r common normal span exactly captured inside W0
        J=R.sample(range(h),r-1);T=[x for t in J for x in base[t]]+U
        assert rank(T,d)==a(r)
        C=[[dot(x,v)for v in V]for x in T]
        Z=null(C,h);assert len(Z)==h-r==d-a(r)
        # Lift kernel of T restricted to W0, compare to full kernel dimension.
        U0=[[sum(z[i]*V[i][j]for i in range(h))for j in range(d)]for z in Z]
        assert rank(U0,d)==len(null(T,d))==h-r and all(dot(t,u)==0 for t in T for u in U0)
    return dict(blocks=blocks,ambient=ambient,projectedCommonDim=l0+h,rankProfile=[a(q)for q in range(h+1)],q0=q0,subsets=subsets,tests=tests)
def pcoef(a,b):
    c=[Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def moment_normals():
    # Known moment-curve hyperplane-null example. Independent normal polynomials.
    stats=0
    for r in range(2,9):
        d=2*r
        for t in [Q(-2,3),Q(-1,5),Q(0),Q(1,3),Q(4,5)]:
            base=[t*t,-2*t,Q(1)];rows=[]
            for j in range(d-1):
                g=pcoef(base,[Q(1)] if j==0 else [Q(1)]+[Q(0)]*(j-1)+[Q(1,4)])
                g+=[Q(0)]*(d+1-len(g))
                rows.append(g[1:])
                assert sum(z*t**i for i,z in enumerate(g))==0
                assert sum(i*z*t**(i-1)for i,z in enumerate(g)if i)==0
                for u in [Q(-1),Q(-1,2),Q(1,7),Q(1,2),Q(1)]:
                    assert sum(z*u**i for i,z in enumerate(g))>=0
                stats+=1
            assert rank(rows,d)==d-1
    return stats
def flat_counterexample(r):
    # simplex face of dimension r plus outside-to-anchor edges
    d=2*r;A=set(range(r+1));O=set(range(r+1,2*r+1))
    types=[A]+[{0,j}for j in O]
    # any <=r such support types occupy <=2r simplex vertices, hence common facet
    checks=0
    for q in range(1,r+1):
        for L in combinations(range(len(types)),q):
            assert len(set().union(*(types[i]for i in L)))<=2*r;checks+=1
    return checks
def run():
    bs=[([1,3],0),([2,4],0),([1,1,4],0),([1,2,5],0),([1,3,6],0),([2,2,6],0),
        ([1,4,7],0),([3,3,6],0),([2,3,7],0),([1,4,6],1),([1,2,6],1),([1,5],2),
        ([1,2,3,8],0),([1,1,1,9],0),([2,2,3,9],0)]
    out=[]
    for B,z in bs:
        if (sum(B)+z)%2 or max(B)<=(sum(B)+z)//2:continue
        out.append(bank(B,z))
    return dict(blockMoment=out,normalPolynomialChecks=moment_normals(),flatCoFacialChecks=sum(flat_counterexample(r)for r in range(2,9)))
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
