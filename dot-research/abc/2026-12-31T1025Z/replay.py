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
def heights(X,sign):
    P=[(*p,0) for p in X[:3]]
    checks=0
    for k in range(3,len(X)):
        x,y=X[k];M=1
        for T in combinations(P,3):
            C=solve([[a,b,1] for a,b,z in T],[z for a,b,z in T])
            h=C[0]*x+C[1]*y+C[2]
            M=max(M,ceil(abs(h))+1)
            checks+=1
        for T in combinations(range(k),4):
            C,R=sphere(P,T)
            M=max(M,ceil(abs(C[2]))+sqrtceil(R)+1)
            checks+=1
        P.append((x,y,M*sign[k]))
        # Literal independent signed plane and old circumball checks.
        for T in combinations(P[:-1],3):
            C=solve([[a,b,1] for a,b,z in T],[z for a,b,z in T])
            assert sign[k]*(P[-1][2]-(C[0]*x+C[1]*y+C[2]))>0
        for T in combinations(range(k),4):
            C,R=sphere(P,T)
            assert sum((x-y)**2 for x,y in zip(P[-1],C))>R
    return P,checks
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
def control(X,sign):
    P,hchecks=heights(X,sign);n=len(P);H=set();born=set();colors=[];oldb=set();oldtri=None;oldt=None
    C=dict(planes_and_spheres=hchecks,physical_hull_signs=0,delaunay_signs=0,sphere_hull_signs=0,horizon_edges=0,placing_tets=0,facets=0,interior_births=0,boundary_retirements=0)
    for k in range(1,n+1):
        B=boundary(X[:k]);E=bedges(B);born.update(B)
        newedges=E-H
        assert all(k-1 in e for e in newedges)
        neighbors={j for e in newedges for j in e if j!=k-1}
        assert len(neighbors)<=2
        colors.append(next(i for i in range(3) if all(colors[j]!=i for j in neighbors)))
        H|=E;assert all(colors[a]!=colors[b] for a,b in H)
        C['interior_births']+=k-1 not in B
        C['boundary_retirements']+=len(oldb-set(B));oldb=set(B)
        if k<4:continue
        tri,s=hull(P[:k]);C['physical_hull_signs']+=s
        tets,s=delaunay(P[:k]);C['delaunay_signs']+=s
        assert all(any(set(e)<=set(T) for e in H) for T in tri|tets)
        if oldtri is not None:
            vis=set()
            for T in oldtri:
                j=next(j for j in range(k-1) if j not in T)
                a=det([(*P[i],1) for i in T+(j,)])
                b=det([(*P[i],1) for i in T+(k-1,)])
                if a*b<0:vis.add(T)
            ed=lambda F:{e for T in F for e in combinations(T,2)}
            horizon=ed(vis)&ed(oldtri-vis)
            expect=bedges(boundary(X[:k-1]))
            assert horizon==expect
            assert tri==(oldtri-vis)|{tuple(sorted(e+(k-1,))) for e in horizon}
            newt={T+(k-1,) for T in vis}
            assert tets==oldt|newt
            C['horizon_edges']+=len(horizon);C['placing_tets']+=len(newt)
        oldtri,oldt=tri,tets
    facets,s=inscribed(P);C['sphere_hull_signs']=s
    assert facets==oldt|{T+(n,) for T in oldtri}
    assert all(any(set(e)<=set(T) for e in H) for T in facets)
    C['facets']=len(facets)
    # Include pole and every label never born on the projected hull.
    cmax=max(range(3),key=lambda c:sum(colors[i]==c for i in born))
    selected=set(born)-{i for i in born if colors[i]==cmax}
    assert all(set(T)&selected for T in facets)
    assert len(selected)<=2*len(born)//3
    if len(born)==3:assert len(selected)==2
    return dict(n=n,historical_labels=len(born),history_edges=len(H),transversal=len(selected),height_bits=max(abs(p[2]).bit_length() for p in P),**C)
def sample(seed,n,outer=False):
    rng=random.Random(seed);X=[(-50,-50),(50,-50),(0,60)] if outer else []
    while len(X)<n:
        R=10 if outer else 30
        p=(rng.randrange(-R,R+1),rng.randrange(-R,R+1))
        if p in X or any(cr(a,b,p)==0 for a,b in combinations(X,2)):continue
        X.append(p)
    return X,[rng.choice([-1,1]) for _ in X]
out=[]
for seed in range(12):
    X,S=sample(20261230+seed,7+seed%5,seed<4)
    out.append(control(X,S))
# Independent fixed-stock random-order identity, exact all permutations.
expect=[]
for seed in range(6):
    X,_=sample(781+seed,6+seed%2,seed<2);n=len(X);tot=0;visits=0
    for pr in permutations(X):
        born=set()
        for k in range(1,n+1):born.update(boundary(pr[:k]))
        tot+=len(born);visits+=1
    formula=sum((F(sum(len(boundary(Q)) for Q in combinations(X,j)),j*len(list(combinations(X,j)))) for j in range(1,n+1)),F(0))
    assert F(tot,visits)==formula
    expect.append(dict(n=n,permutations=visits,ever_hull_total=tot,expectation=str(formula)))
# For independent continuous product coordinates, rank permutations
# control the Pareto-maximum expectation H_n exactly.
pareto=[]
for n in range(1,9):
    pcount=0;visits=0
    for order in permutations(range(n)):
        best=-1
        for y in order[::-1]:
            if y>best:pcount+=1;best=y
        visits+=1
    assert F(pcount,visits)==sum((F(1,j) for j in range(1,n+1)),F(0))
    pareto.append(dict(n=n,permutations=visits,maxima=pcount))
print(json.dumps(dict(stocks=out,expectation_controls=expect,pareto_controls=pareto),indent=2))
