#!/usr/bin/env python3
"""Exact sharp finite guard-class price controls."""
from fractions import Fraction as Q
from itertools import combinations
from math import comb,lcm
from functools import reduce
import json,hashlib
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def sc(a,x):return tuple(v*x for v in a)
def bit(i):return 1<<i
def has(m,i):return bool(m&bit(i))
def row(p):
    d=lcm(*(Q(x).denominator for x in p));a=tuple(int(Q(x)*d)for x in p)
    return a,d,norm(a)
def margin(u,v):return 2*u[1]*dot(u[0],v[0])-u[2]*v[1]
def guards(q):
    for m in range(1,20):
        s=m*m;P=[]
        for a in range(1<<s):
            if all(4*(a^b).bit_count()>s for b in P):P.append(a)
            if len(P)==q:
                G=[tuple(Q(1 if has(a,i)else -1,m)for i in range(s))for a in P]
                assert all(norm(g)==1 for g in G)and all(dot(a,b)<Q(1,2)for a,b in combinations(G,2))
                return G
    raise AssertionError("guard code")
def scalar(n,ks):
    # Increasing distinct class cap sizes, all proper.
    assert sorted(set(ks))==ks and 1<=ks[0]<n and ks[-1]<n
    opts=[Q(1)]+[Q(n,n-k)for k in ks]
    F=lambda s:s+sum(max(Q(0),1-s*Q(n-k,n))for k in ks)
    s=min(opts,key=lambda s:(F(s),s));price=F(s)
    y=[max(Q(0),1-s*Q(n-k,n))for k in ks]
    # Exact dual on uniform indexed rows in each class. u-row z handles s=1.
    d=[Q(int(v>0))for v in y];remain=1-sum(d[j]*Q(n-k,n)for j,k in enumerate(ks))
    if s==1:z=remain
    else:
        z=Q(0);j=next(j for j,k in enumerate(ks)if s==Q(n,n-k))
        d[j]=remain/Q(n-ks[j],n)
    assert 0<=z and all(0<=a<=1 for a in d)
    assert z+sum(d)==price
    assert z+sum(v*Q(n-k,n)for v,k in zip(d,ks))==1
    return price,s,y,d,z
def physical(n,ks,down=False):
    q=len(ks);d=n-1
    if down:
        assert ks[-1]<=n-2
        P=[(0,)*d]+[tuple(int(i==j)for i in range(d-1))+(0,)for j in range(d-1)]+[(Q(1,d),)*(d-1)+(-1,)]
    else:P=[(0,)*d]+[tuple(int(i==j)for i in range(d))for j in range(d)]
    P=[tuple(map(Q,p))for p in P]
    G=guards(q);gdim=len(G[0]);eta=Q(1,64)
    V=[]
    for p in P:
        if down:V.append((1+eta*p[-1],*(eta*v for v in p[:-1]),*([Q(0)]*gdim)))
        else:V.append((Q(1),*(eta*v for v in p),*([Q(0)]*gdim)))
    U=[sc(v,1/norm(v))for v in V]
    B=[];masks=[];classes=[]
    for j,k in enumerate(ks):
        for A in combinations(range(n),k):
            if down:
                f=[Q(1)if i in A else (Q(-1,4)if d in A else Q(-2*d))for i in range(d)]
                a=tuple(f[0]-v for v in f[1:])+(Q(1),);c=f[0]
                b=sc((Q(1),*a[:-1]),1/(2*(1+eta*c)))
            else:
                f=[int(i not in A)for i in range(n)];a=tuple(Q(v-f[0])for v in f[1:]);c=Q(1,2)-f[0]
                b=((1-eta*c)/2,*(v/2 for v in a))
            r=[dot(a,p)-c for p in P]
            assert all(r)
            assert [i for i,z in enumerate(r)if z<0]==list(A)
            B.append(b);masks.append(sum(bit(i)for i in A));classes.append(j)
    bound=max(sum(map(abs,b))for b in B);L=16*gdim*(1+bound)
    T=[b+sc(G[j],L)for b,j in zip(B,classes)]
    Z=U+T;N=len(Z)
    assert len(set(Z))==N
    rows=list(map(row,Z));allz=(1<<N)-1
    shortest=[min((j for j,k in enumerate(classes)if k==i),key=lambda j:norm(T[j]))for i in range(q)]
    selected={n+j for j in shortest}
    cover=[];stats=dict(UU=0,UT=0,TU=0,TT=0,cross=0,dominators=0,subset=0,bad_classes=0,brute=0)
    for i,u in enumerate(rows):
        M=0
        for j,v in enumerate(rows):
            z=margin(u,v)
            if z>0:M|=bit(j)
            if i<n and j<n:assert z>0;stats["UU"]+=1
            elif i<n:
                assert(z<0 if has(masks[j-n],i)else z>0);stats["UT"]+=1
            elif j<n:assert z<0;stats["TU"]+=1
            else:
                stats["TT"]+=1
                if classes[i-n]!=classes[j-n]:
                    assert z<0;stats["cross"]+=1
                elif i in selected:
                    assert z>0;stats["dominators"]+=1
        cover.append(M)
    # Check true guard absence criterion using actual coverage, not assumed caps.
    for m in range(1,q+1):
        for A in combinations(range(n),m):
            M=reduce(int.__or__,(cover[i]for i in A),0)
            bad={classes[j]for j in range(len(T))if not has(M,n+j)}
            assert len(bad)>=q-m+1
            assert bad=={j for j,k in enumerate(ks)if k>=m}
            stats["subset"]+=1;stats["bad_classes"]+=len(bad)
    if comb(N,q)<=1000000:
        for ids in combinations(range(N),q):
            assert reduce(int.__or__,(cover[i]for i in ids),0)!=allz;stats["brute"]+=1
    assert reduce(int.__or__,(cover[i]for i in [0]+[n+j for j in shortest]),0)==allz
    price,s,y,dv,z=scalar(n,ks)
    xx=[s/n]*n+[Q(0)]*len(T)
    for i,j in enumerate(shortest):xx[n+j]=y[i]
    yy=[z]+[Q(0)]*(n-1)+[dv[j]/comb(n,ks[j])for j in classes]
    assert sum(xx)==sum(yy)==price
    xp=[(i,v)for i,v in enumerate(xx)if v]
    yp=[(j,v)for j,v in enumerate(yy)if v]
    assert all(sum(v for i,v in xp if has(cover[i],j))>=1 for j in range(N))
    assert all(sum(v for j,v in yp if has(cover[i],j))<=1 for i in range(N))
    # Original abstract LP: largest k class alone, uniform primal/dual exact.
    k=ks[-1];W0=Q(n,n-k)
    assert all(Q(n-M.bit_count(),n-k)>=1 for M in masks)
    dual=[Q(1,comb(n-1,k))if j==q-1 else Q(0)for j in classes]
    assert sum(dual)==W0 and all(sum(v for v,M in zip(dual,masks)if not has(M,i))==1 for i in range(n))
    # General lower/upper envelope from abstract dual and primal, actual rows.
    lowdual=[1-1/W0]+[Q(0)]*(n-1)+[v/W0 for v in dual]
    ep=[(j,v)for j,v in enumerate(lowdual)if v]
    assert sum(lowdual)==2-1/W0 and all(sum(v for j,v in ep if has(cover[i],j))<=1 for i in range(N))
    assert 2-1/W0<=price<=min(W0,1+q*(1-1/W0))
    return dict(n=n,ks=ks,q=q,down=down,sites=N,dimension=len(Z[0]),K=q+1,W0=str(W0),price=str(price),s=str(s),primalY=list(map(str,y)),dualClassMass=list(map(str,dv)),dualU=str(z),checks=stats,digest=hashlib.sha256(repr(Z).encode()).hexdigest())
def run():
    scalar_count=0;asym_count=0
    for n in range(3,81):
        for q in range(2,n):
            ks=list(range(1,q+1));w,s,*_=scalar(n,ks)
            f=min(Q(n+(q-j)*(q-j+1)//2,n-j)for j in range(q+1))
            assert w==f
            if n>2*q-1:assert w==Q(n+1,n-q+1)
            scalar_count+=1
        for k in range(2,n):
            w,*_=scalar(n,[1,k]);assert w==1+Q(k,n-1);asym_count+=1
    banks=[]
    for n,q,down in [(3,2,False),(4,2,False),(5,3,True),(6,3,False),(6,4,True),(8,7,False),(9,8,False)]:
        banks.append(physical(n,list(range(1,q+1)),down))
    for n,k,down in [(5,3,True),(7,5,True),(8,4,False),(8,7,False)]:
        banks.append(physical(n,[1,k],down))
    stats={k:sum(B["checks"][k]for B in banks)for k in banks[0]["checks"]}
    return dict(banks=banks,scalarChecks=scalar_count,asymScalarChecks=asym_count,totals=stats)
if __name__=="__main__":print(json.dumps(run(),sort_keys=True,indent=2))
