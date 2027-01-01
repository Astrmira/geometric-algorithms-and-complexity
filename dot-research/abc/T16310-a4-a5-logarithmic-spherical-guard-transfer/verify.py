#!/usr/bin/env python3
"""Exact geometric controls for logarithmic spherical-guard transfer."""
from fractions import Fraction as Q
from itertools import combinations
from math import comb,isqrt,lcm
from functools import reduce
import hashlib,json
def dot(p,q):return sum(a*b for a,b in zip(p,q))
def norm(p):return dot(p,p)
def sc(p,t):return tuple(a*t for a in p)
def bit(i):return 1<<i
def has(M,i):return bool(M&bit(i))
def row(p):
    d=lcm(*(Q(x).denominator for x in p))
    a=tuple(int(Q(x)*d)for x in p)
    return a,d,norm(a)
def margin(u,v):
    a,d,N=u
    b,f,M=v
    return 2*d*dot(a,b)-N*f
def guard(r):
    for m in range(1,20):
        s=m*m;pick=[]
        for h in range(1<<s):
            if all(4*(h^j).bit_count()>s for j in pick):pick.append(h)
            if len(pick)==r:
                G=[tuple(Q(1 if j&bit(i)else -1,m)for i in range(s))for j in pick]
                assert all(norm(g)==1 for g in G)
                assert all(dot(a,b)<Q(1,2)for a,b in combinations(G,2))
                return G,pick
    raise AssertionError("test guard not found")
def prep(P,C):
    n=len(P);allp=(1<<n)-1
    masks=[]
    for a,c in C:
        z=[dot(a,p)-c for p in P]
        assert all(z)
        M=sum(bit(i)for i,v in enumerate(z)if v<0)
        assert M!=allp
        masks.append(M)
    return masks
def check(P,C,x,y,r,name,down=False):
    P=[tuple(map(Q,p))for p in P];C=[(tuple(map(Q,a)),Q(c))for a,c in C]
    x=list(map(Q,x));y=list(map(Q,y));W=sum(x)
    n=len(P);d=len(P[0]);m=len(C)
    assert n>r>=2 and len(set(P))==n and W==sum(y)and W>=1
    assert min(x+y)>=0 and all(len(p)==d for p in P)
    masks=prep(P,C)
    for M in masks:assert sum(x[i]for i in range(n)if not has(M,i))>=1
    for i in range(n):assert sum(v for v,M in zip(y,masks)if not has(M,i))<=1
    # Check all nonempty U-subsets ≤r and store an explicit cap witness for each.
    witnesses=[]
    for k in range(1,r+1):
        for A in combinations(range(n),k):
            q=sum(bit(i)for i in A)
            j=next(j for j,M in enumerate(masks)if M&q==q)
            witnesses.append((q,j))
    G,labels=guard(r);s=len(G[0])
    mu=max(dot(a,b)for a,b in combinations(G,2))
    # Same output construction, independent exact comparisons.
    coordB=max(Q(1),max(sum(map(abs,p))for p in P),max(abs(c)for a,c in C))
    if down:
        assert all(a[-1]>0 for a,c in C)
        C=[(tuple(v/a[-1] for v in a),c/a[-1])for a,c in C]
        coordB=max(coordB,max(abs(c)for a,c in C))
    eta=1/(32*(1+coordB))
    V=[];B=[]
    for p in P:
        if down:V.append((1+eta*p[-1],*(eta*v for v in p[:-1]),*([Q(0)]*s)))
        else:V.append((Q(1),*(eta*v for v in p),*([Q(0)]*s)))
    for a,c in C:
        if down:B.append(sc((Q(1),*a[:-1]),1/(2*(1+eta*c))))
        else:B.append(((1-eta*c)/2,*(v/2 for v in a)))
    U=[sc(v,1/norm(v))for v in V]
    bound=max(sum(map(abs,b))for b in B)
    L=16*s*(1+bound)
    assert L>2*max(sum(map(abs,p))for p in U)
    assert L*L*(1-2*mu)>2*bound*bound
    T=[];tc=[];tm=[];ty=[];lookup={};copy={}
    for k,b in enumerate(B):
        for j,g in enumerate(G):
            t=b+sc(g,L)
            if t in lookup:
                z=lookup[t]
                assert tc[z]==j and tm[z]==masks[k]
                ty[z]+=y[k]
            else:
                z=len(T);lookup[t]=z
                T.append(t);tc.append(j);tm.append(masks[k]);ty.append(y[k])
            copy[k,j]=z
    assert len(set(U+T))==len(U+T)
    assert sum(ty)==W*r
    Z=U+T;N=len(Z);rows=list(map(row,Z));allz=(1<<N)-1
    shortest=[min((j for j,q in enumerate(tc)if q==i),key=lambda j:norm(T[j]))for i in range(r)]
    chosen={n+j for j in shortest}
    stats=dict(UU=0,UT=0,TU=0,TT=0,cross=0,same_shortest=0,abstract_subsets=len(witnesses),witness_classes=0,direct_r_subsets=0,hyperbolic=0,LP_prices=0)
    cover=[];minpos=None
    for i,u in enumerate(rows):
        M=0
        for j,v in enumerate(rows):
            z=margin(u,v)
            if z>0:
                M|=bit(j)
                a=z*v[1];b=u[2]*v[2]
                if minpos is None or a*minpos[1]<minpos[0]*b:minpos=a,b
            if i<n and j<n:
                assert z>0;stats["UU"]+=1
            elif i<n:
                assert (z<0 if has(tm[j-n],i)else z>0);stats["UT"]+=1
            elif j<n:
                assert z<0;stats["TU"]+=1
            else:
                stats["TT"]+=1
                if tc[i-n]!=tc[j-n]:
                    assert z<0;stats["cross"]+=1
                elif i in chosen:
                    assert z>0;stats["same_shortest"]+=1
        cover.append(M)
    # Independently test all witness cap copies against their chosen U subsets.
    for A,k in witnesses:
        for j in range(r):
            q=n+copy[k,j]
            for i in range(n):
                if has(A,i):assert not has(cover[i],q)
            stats["witness_classes"]+=1
    # Actual direct enumeration where tractable; all smaller selections extend.
    if comb(N,r)<=1000000:
        for ids in combinations(range(N),r):
            assert reduce(int.__or__,(cover[i]for i in ids),0)!=allz
            stats["direct_r_subsets"]+=1
    assert reduce(int.__or__,(cover[i]for i in [0]+[n+j for j in shortest]),0)==allz
    # Unit and optional weighted prices, independently check all constraints.
    prices={}
    for lam in [Q(1,3),Q(1,2),Q(1),Q(2),Q(5)]:
        costs=[Q(1)]*n+[lam]*len(T)
        xp=x+[Q(0)]*len(T);xq=[z/W for z in x]+[Q(0)]*len(T)
        for j in shortest:xq[n+j]=1-1/W
        for xx in (xp,xq):
            pos=[(i,v)for i,v in enumerate(xx)if v]
            for j in range(N):assert sum(v for i,v in pos if has(cover[i],j))>=1
        opt=min(dot(xp,costs),dot(xq,costs))
        g=min(W,r*lam);z=1-g/W
        yy=[z]+[Q(0)]*(n-1)+[g*v/(r*W)for v in ty]
        assert sum(yy)==opt
        pos=[(j,v)for j,v in enumerate(yy)if v]
        for i in range(N):assert sum(v for j,v in pos if has(cover[i],j))<=costs[i]
        prices[str(lam)]=str(opt);stats["LP_prices"]+=1
    # Hyperbolic exact comparison after small common scale.
    s0=min(Q(1,2),1/(1+max(Q(p[2],p[1]**2)for p in rows)),Q(*minpos)/2)
    s2=s0*s0
    assert all(s2*Q(v[2],v[1]**2)<1 for v in rows)
    for i,u in enumerate(rows):
        for j,v in enumerate(rows):
            z=margin(u,v)*v[1]*s2.denominator>s2.numerator*u[2]*v[2]
            assert z==has(cover[i],j);stats["hyperbolic"]+=1
    return dict(name=name,n=n,inputDim=d,rowCount=m,r=r,guardDim=s,guards=labels,mu=str(mu),down=down,outputDim=len(Z[0]),sites=N,K=r+1,W=str(W),unitPrice=prices["1"],weightedPrices=prices,checks=stats,digest=hashlib.sha256(repr(Z).encode()).hexdigest())
def simplex(n,r,down=False):
    d=n-1
    if not down:
        P=[(0,)*d]+[tuple(int(i==j)for i in range(d))for j in range(d)]
    else:
        # d lower projected hull points at z=0, last point at barycenter and z=-1;
        # affine dimension d. Every r-subset trace exists for r≤d−1.
        assert r<=d-1
        P=[(0,)*d]+[tuple(int(i==j)for i in range(d-1))+(0,)for j in range(d-1)]+[(Q(1,d),)*(d-1)+(-1,)]
    C=[]
    for S in combinations(range(n),r):
        if not down:
            f=[int(i not in S)for i in range(n)];C.append((tuple(v-f[0]for v in f[1:]),Q(1,2)-f[0]))
        else:
            # plane values on the projected d-vertex simplex; control inner interpolation.
            f=[Q(1)if i in S else (Q(-1,4)if d in S else Q(-2*d))for i in range(d)]
            a=tuple(f[0]-v for v in f[1:])+(Q(1),)
            C.append((a,f[0]))
    mask=prep(P,C)
    assert mask==[sum(bit(i)for i in S)for S in combinations(range(n),r)]
    return P,C,[Q(1,n-r)]*n,[Q(1,comb(n-1,r))]*len(C)
def signed(d):
    P=[tuple(s*int(i==j)for i in range(d))for j in range(d)for s in(-1,1)]
    n=len(P);C=[(p,Q(1,2))for p in P]
    assert prep(P,C)==[((1<<n)-1)^bit(i)for i in range(n)]
    return P,C,[Q(1)]*n,[Q(1)]*n
def run():
    banks=[]
    for n,r in [(4,2),(5,3),(7,4)]:
        banks.append(check(*simplex(n,r),r,f"arbitrary halfspaces on simplex {n}/{r}"))
    for n,r in [(6,3),(6,4),(8,6)]:
        banks.append(check(*simplex(n,r,True),r,f"full-dimensional downward simplex {n}/{r}",True))
    for d,r in [(2,3),(4,4),(6,7),(8,12)]:
        banks.append(check(*signed(d),r,f"signed cross-polytope {d}/{r}; normals no common open hemisphere"))
    guard_controls=[]
    for r in [2,3,4,5,8,9,12,16,24,32,48,64]:
        G,L=guard(r);s=len(G[0]);h=min((a^b).bit_count()for a,b in combinations(L,2))
        guard_controls.append(dict(r=r,s=s,minHamming=h,maxDot=str(1-Q(2*h,s)),templates=L))
    stats={k:sum(B["checks"][k]for B in banks)for k in banks[0]["checks"]}
    return dict(banks=banks,guards=guard_controls,totals=stats)
if __name__=="__main__":print(json.dumps(run(),sort_keys=True,indent=2))
