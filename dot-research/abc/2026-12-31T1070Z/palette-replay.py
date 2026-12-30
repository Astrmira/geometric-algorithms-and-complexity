#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations, permutations
from math import isqrt
import random, json
def det(M):
    A=[list(map(int,r)) for r in M];n=len(A);d=1;s=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if A[j][i]),None)
        if j is None:return 0
        if j!=i:A[i],A[j]=A[j],A[i];s=-s
        p=A[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                z=A[j][k]*p-A[j][i]*A[i][k]
                assert z%d==0
                A[j][k]=z//d
            A[j][i]=0
        d=p
    return s*A[-1][-1]
def cr(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def boundary(P):
    if len(P)<=2:return list(range(len(P)))
    Q=sorted(range(len(P)),key=lambda i:P[i])
    def chain(L):
        S=[]
        for i in L:
            while len(S)>=2 and cr(P[S[-2]],P[S[-1]],P[i])<=0:S.pop()
            S.append(i)
        return S
    return chain(Q)[:-1]+chain(Q[::-1])[:-1]
def bedges(B):
    return {tuple(sorted((i,j))) for i,j in zip(B,B[1:]+B[:1])} if len(B)>1 else set()
def solve(A,B):
    n=len(A);D=det(A);assert D
    return [F(det([r[:j]+[B[i]]+r[j+1:] for i,r in enumerate(A)]),D) for j in range(n)]
def norm(p):return sum(x*x for x in p)
def sphere(P,T):
    p=P[T[0]];Q=[P[i] for i in T[1:]]
    C=solve([[2*(x-y) for x,y in zip(q,p)] for q in Q],[norm(q)-norm(p) for q in Q])
    R=sum((x-y)**2 for x,y in zip(p,C))
    return C,R
def sqrtceil(r):
    a=isqrt(r.numerator//r.denominator)
    return a if a*a==r else a+1
def ceil(x):return -((-x.numerator)//x.denominator)
def hull(P):
    A=[(*p,1) for p in P];R=set();checks=0
    for T in combinations(range(len(P)),3):
        v=[det([A[i] for i in T+(j,)]) for j in range(len(P)) if j not in T]
        assert all(v)
        if all(x>0 for x in v) or all(x<0 for x in v):R.add(T)
        checks+=len(v)
    return R,checks
def delaunay(P):
    # Independent from sphere center solves: 5x5 determinant vs affine
    # orientation. With rows (x,y,z,norm,1), Laplace expansion in norm
    # at the last row gives NEGATIVE affine determinant times power.
    A=[(*p,1) for p in P];L=[(*p,norm(p),1) for p in P];R=set();checks=0
    for T in combinations(range(len(P)),4):
        ori=det([A[i] for i in T]);assert ori
        v=[det([L[i] for i in T+(j,)]) for j in range(len(P)) if j not in T]
        assert all(v)
        if all(x*ori<0 for x in v):R.add(T)
        checks+=len(v)
    return R,checks
def inscribed(P):
    L=[(2*x,2*y,2*z,norm((x,y,z))-1,norm((x,y,z))+1) for x,y,z in P]+[(0,0,0,1,1)]
    for r in L:assert sum(x*x for x in r[:4])==r[4]**2
    R=set();checks=0
    for T in combinations(range(len(L)),4):
        v=[det([L[i] for i in T+(j,)]) for j in range(len(L)) if j not in T]
        assert all(v)
        if all(x>0 for x in v) or all(x<0 for x in v):R.add(T)
        checks+=len(v)
    return R,checks

def proj(P,d):return [tuple(x for j,x in enumerate(p) if j!=d) for p in P]
def make(seed,n,s):
    rng=random.Random(seed);P=[]
    # First three distinct coordinate ranks; generic projections.
    while len(P)<3:
        p=tuple(rng.randrange(-30,31) for _ in range(3))
        if any(any(p[d]==v[d] for d in range(3)) for v in P):continue
        if any(cr(*proj(P+[p],d))==0 for d in range(s)) if len(P)==2 else False:continue
        P.append(p)
    D=[None]*3;checks=0
    while len(P)<n:
        d=rng.randrange(s);sign=rng.choice([-1,1]);other=[j for j in range(3) if j!=d]
        # Choose unselected coordinates free of collisions and giving
        # a generic planar stock in the selected direction.
        while True:
            p=[0,0,0]
            for j in other:p[j]=rng.randrange(-50,51)
            if any(any(p[j]==v[j] for j in other) for v in P):continue
            A=proj(P,d);a=tuple(p[j] for j in other)
            if any(cr(x,y,a)==0 for x,y in combinations(A,2)):continue
            break
        M=1
        for T in combinations(P,3):
            W=[[v[j] for j in other]+[1] for v in T]
            C=solve(W,[v[d] for v in T]);z=sum(C[t]*a[t] for t in range(2))+C[2]
            M=max(M,ceil(abs(z))+1);checks+=1
        for T in combinations(range(len(P)),4):
            C,R=sphere(P,T);M=max(M,ceil(abs(C[d]))+sqrtceil(R)+1);checks+=1
        while True:
            p[d]=sign*M;p=tuple(p)
            # Every other direction projection fails only at finitely
            # many values of the chosen coordinate: distinct coordinates.
            if all(p[d]!=v[d] for v in P) and all(
                all(cr(x,y,proj([p],l)[0])!=0 for x,y in combinations(proj(P,l),2)) for l in range(s)):
                break
            p=list(p);M+=1
        for T in combinations(P,3):
            W=[[v[j] for j in other]+[1] for v in T]
            C=solve(W,[v[d] for v in T]);z=sum(C[t]*a[t] for t in range(2))+C[2]
            assert sign*(p[d]-z)>0
        for T in combinations(range(len(P)),4):
            C,R=sphere(P,T)
            assert sum((x-y)**2 for x,y in zip(p,C))>R
        P.append(p);D.append(d)
    return P,D,checks
def control(P,D,s):
    n=len(P);H=set();born=set();colors=[];oldtri=None;oldt=None;C=dict(hull_signs=0,delaunay_signs=0,sphere_signs=0,horizon=0,placing=0)
    for k in range(1,n+1):
        e=set()
        for d in range(s):
            b=boundary(proj(P[:k],d));born.update(b);e|=bedges(b)
        new=e-H;assert all(k-1 in a for a in new)
        neighbors={j for a in new for j in a if j!=k-1}
        assert len(neighbors)<=2*s
        colors.append(next(i for i in range(2*s+1) if all(colors[j]!=i for j in neighbors)))
        H|=e
        if k<4:continue
        tri,v=hull(P[:k]);C['hull_signs']+=v
        tets,v=delaunay(P[:k]);C['delaunay_signs']+=v
        assert all(any(set(e)<=set(t) for e in H) for t in tri|tets)
        if oldtri is not None:
            vis=set()
            for T in oldtri:
                j=next(j for j in range(k-1) if j not in T)
                a=det([(*P[i],1) for i in T+(j,)])
                b=det([(*P[i],1) for i in T+(k-1,)])
                if a*b<0:vis.add(T)
            edge=lambda R:{e for t in R for e in combinations(t,2)}
            horizon=edge(vis)&edge(oldtri-vis)
            assert horizon==bedges(boundary(proj(P[:k-1],D[k-1])))
            assert tri==(oldtri-vis)|{tuple(sorted(e+(k-1,))) for e in horizon}
            newt={T+(k-1,) for T in vis}
            assert tets==oldt|newt;C['horizon']+=len(horizon);C['placing']+=len(newt)
        oldtri,oldt=tri,tets
    F,v=inscribed(P);C['sphere_signs']=v
    assert F==oldt|{t+(n,) for t in oldtri}
    color=max(range(2*s+1),key=lambda c:sum(colors[i]==c for i in born))
    cover=born-{i for i in born if colors[i]==color}
    assert len(cover)<=2*s*len(born)//(2*s+1)
    assert all(set(t)&cover for t in F)
    return dict(n=n,s=s,directions_used=sorted(set(D[3:])),union_edges=len(H),historical_labels=len(born),cover=len(cover),facets=len(F),max_bits=max(abs(x).bit_length() for p in P for x in p),**C)
out=[]
for s in [1,2,3]:
    for t in range(4):
        n=7+t
        P,D,checks=make(7887+s*100+t,n,s)
        out.append(dict(plane_sphere_choices=checks,**control(P,D,s)))
print(json.dumps(out,indent=2))
