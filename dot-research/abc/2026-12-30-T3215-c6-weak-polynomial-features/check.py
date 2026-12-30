#!/usr/bin/env python3
from itertools import combinations
from fractions import Fraction as F
from math import gcd
from collections import Counter,defaultdict
import random,json
def canon(a,b,c):
    g=gcd(a,b,c);assert g
    a,b,c=a//g,b//g,c//g
    if a<0 or (a==0 and b<0):a,b,c=-a,-b,-c
    return a,b,c
def line(p,q):
    a=p[1]-q[1];b=q[0]-p[0];return canon(a,b,-a*p[0]-b*p[1])
def ev(l,p):return l[0]*p[0]+l[1]*p[1]+l[2]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def mat(K,u):return (K[0][0]*u[0]+K[0][1]*u[1], K[1][0]*u[0]+K[1][1]*u[1])
def support(P,l,K,strict):
    u=l[:2];v0=mat(K,u)
    if v0==(0,0):vs=[u,(-u[0],-u[1])]
    else:vs=[(-v0[1],v0[0]),(v0[1],-v0[0])]
    for v in vs:
        low=[-dot(v,p) for p in P if ev(l,p)>0];up=[-dot(v,p) for p in P if ev(l,p)<0]
        lo=max(low) if low else None;hi=min(up) if up else None
        if lo is not None and hi is not None and (lo>=hi if strict else lo>hi):continue
        if lo is None and hi is None:b=F(0)
        elif lo is None:b=F(hi-1)
        elif hi is None:b=F(lo+1)
        else:b=F(lo+hi,2)
        m=(*v,b)
        assert all(ev(l,p)*ev(m,p)>0 if strict and ev(l,p)!=0 else ev(l,p)*ev(m,p)>=0 for p in P)
        assert dot(u,mat(K,v))==0
        return m
    return None
def choose(l,m,axes,strict,K):
    u=l[:2];v=m[:2];D=cross(u,v)
    for d in axes:
        if D:
            a=F(cross(d,v),D);b=F(cross(u,d),D)
            if a>=0 and b>=0 and (strict or a>0 or K==((1,0),(0,0))):
                # Weak cases in the rank-one pencil may use endpoint direction, later
                # exclude tie points at the other factor.
                return d,a,b
        else:
            for I,z in enumerate((u,v)):
                if cross(d,z)==0 and dot(d,z)>0:
                    a=F(d[0],z[0]) if z[0] else F(d[1],z[1])
                    return d,a if I==0 else F(0),a if I==1 else F(0)
    raise AssertionError((l,m,K,strict))
def run(P,K,strict):
    A=[(1,0),(0,1),(-1,0),(0,-1)]
    if not strict and K==((1,0),(0,1)):A+=[(1,1),(1,-1),(-1,1),(-1,-1)]
    if K==((1,0),(0,0)):A=[(0,1),(0,-1)]
    LS={line(p,q) for p,q in combinations(P,2)};charges=defaultdict(set);freq=Counter();n=0
    for l in LS:
        C=[i for i,p in enumerate(P) if ev(l,p)==0];r=len(C)
        if r<(3 if strict else 4):continue
        m=support(P,l,K,strict)
        if m is None:continue
        d,a,b=choose(l,m,A,strict,K);assert (a*l[0]+b*m[0],a*l[1]+b*m[1])==d
        s=lambda p:a*ev(l,p)+b*ev(m,p)
        # use closed halves in strict case; in weak choose open halves unless
        # the target-line coefficient a>0, in which case ties cannot be off L.
        closed=strict or a>0
        left=[i for i in C if s(P[i])<=0] if closed else [i for i in C if s(P[i])<0]
        right=[i for i in C if s(P[i])>=0] if closed else [i for i in C if s(P[i])>0]
        side=-1 if len(left)>=len(right) else 1;W=left if side==-1 else right
        assert len(W)>=(r+1)//2 if strict else len(W)>=r//2
        # Normalize direction to unoriented fixed axis, then use a single tie
        # ordering reversed between prefix and suffix.
        base=d if d[0]>0 or (d[0]==0 and d[1]>0) else (-d[0],-d[1])
        side*=1 if base==d else -1
        order=sorted(range(len(P)),key=lambda i:(dot(base,P[i]),i),reverse=side>0);rank={i:j for j,i in enumerate(order)}
        W=sorted(W,key=rank.get);assert len(W)>=2
        for i in W[1:]:
            prev=[ev(l,P[j]) for j in order[:rank[i]+1]]
            assert min(prev)>=0 or max(prev)<=0
            key=(base,side,i);charges[key].add(l);assert len(charges[key])<=2
        n+=1;freq[r]+=1
    total=sum((r-(2 if strict else 3))*v for r,v in freq.items())
    q=sum(len(x) for x in charges.values());assert total<=2*q
    assert q<=(8 if strict else 16)*len(P)
    return dict(mode="strict" if strict else "weak",K=K,vertices=len(P),richLines=n,mass=total,charges=q,richness=dict(freq))
from itertools import combinations
from fractions import Fraction as F
from collections import defaultdict
import json,math,random,runpy,sys
def covec(P,I,i,G,H):
    a,b=I[0],I[-1]
    c=next(j for j in range(len(P[i])) if P[a][j]!=P[b][j])
    t=F(P[b][c]-P[i][c],P[b][c]-P[a][c]);assert 0<t<1
    wt={j:min(t,1-t)/(2*len(I)) for j in I[1:-1] if j!=i}
    # Coordinate normalized to 0 at a and 1 at b:
    beta=1-t-sum(w*F(P[j][c]-P[a][c],P[b][c]-P[a][c]) for j,w in wt.items())
    alpha=1-sum(wt.values())-beta;wt[a]=alpha;wt[b]=beta
    assert all(z>0 for z in wt.values()) and sum(wt.values())==1
    assert all(sum(w*P[j][u] for j,w in wt.items())==P[i][u] for u in range(len(P[i])))
    return (sum(w*G[j] for j,w in wt.items())-G[i],sum(w*H[j] for j,w in wt.items())-H[i]),wt
def weak_audit(P,L,G,H,d):
    inc=defaultdict(dict);mass=signs=0
    for key,(I,h,values) in L.items():
        assert len(I)>=d+1 and all(v>=0 for v in values) and all(values[i]==0 for i in I)
        # Affine components implicitly checked by barycentric exact evaluations below.
        for i in I[1:-1]:
            z,wt=covec(P,I,i,G,H);inc[i][key]=(z,wt);mass+=1
    maximum=0;maxzero=0
    for i,HERE in inc.items():
        maximum=max(maximum,len(HERE));assert len(HERE)<=2*d
        for key in HERE:
            I,h,q=L[key];zeros=0
            for j,(z,wt) in HERE.items():
                b=h[0]*z[0]+h[1]*z[1]
                assert b==sum(w*q[k] for k,w in wt.items())-q[i] and b>=0
                signs+=1
                if b==0:zeros+=1
                if j==key:assert b==0
            assert 1<=zeros<=d;maxzero=max(maxzero,zeros)
    assert mass<=2*d*len(P)
    return dict(vertices=len(P),d=d,lines=len(L),mass=mass,maxInteriorAtPoint=maximum,maxZeroGroup=maxzero,exactResidualComparisons=signs)
def audit_grid(P,K,line,ev,support):
    if K==((1,0),(0,1)):
        G=[x*x-y*y for x,y in P];H=[x*y for x,y in P]
    elif K==((0,1),(1,0)):
        G=[x*x for x,y in P];H=[y*y for x,y in P]
    else:
        G=[x*y for x,y in P];H=[y*y for x,y in P]
    L={}
    for l in {line(a,b) for a,b in combinations(P,2)}:
        I=[i for i,p in enumerate(P) if ev(l,p)==0]
        if len(I)<3:continue
        I=sorted(I,key=lambda i:P[i]);m=support(P,l,K,False)
        if m is None:continue
        a,b,c=l;u,v,w=m
        if K==((1,0),(0,1)):h=(a*u,a*v+b*u);assert a*u==-b*v
        elif K==((0,1),(1,0)):h=(a*u,b*v);assert a*v+b*u==0
        else:h=(a*v+b*u,b*v);assert a*u==0
        L[l]=(I,h,[ev(l,p)*ev(m,p) for p in P])
    return weak_audit(P,L,G,H,2)
def star(d):
    P=[(0,0)]+[(t,m*t) for m in range(2*d) for t in range(-(d//2+1),d//2+2) if t]
    G=[math.prod(y-m*x for m in range(d)) for x,y in P]
    H=[math.prod(y-m*x for m in range(d,2*d)) for x,y in P]
    L={}
    for m in range(2*d):
        I=sorted([i for i,(x,y) in enumerate(P) if y==m*x],key=lambda i:P[i][0])
        h=(1,0) if m<d else (0,1);q=G if m<d else H;L[m]=(I,h,q)
    z=weak_audit(P,L,G,H,d);assert z['maxInteriorAtPoint']==2*d and z['maxZeroGroup']==d
    return z

if __name__=='__main__':
    R=random.Random(51921)
    for P in [[(i,j) for i in range(k) for j in range(k)] for k in (3,4,6,9)]+[R.sample(list((i,j) for i in range(-9,10) for j in range(-9,10)),n) for n in (30,50)]:
        for K in (((1,0),(0,1)),((0,1),(1,0)),((1,0),(0,0))):print(json.dumps(dict(kind='quadratic',K=K,**audit_grid(P,K,line,ev,support)),sort_keys=True))
    for d in (2,4,6,10):print(json.dumps(dict(kind='sharp local polynomial star',**star(d)),sort_keys=True))
