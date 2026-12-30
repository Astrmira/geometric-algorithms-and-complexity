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
def norm(p):return sum(x*x for x in p)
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

def sgn(x):return (x>0)-(x<0)
def direction_d(U,T):return det([U[i] for i in T])
def check_dominance(U):
    n=len(U);B=max(1,max(abs(z) for u in U for z in u));M=1000*B**5+1
    assert all(direction_d(U,T) for T in combinations(range(n),3))
    P=[tuple(z*M**(i+1) for z in u) for i,u in enumerate(U)]
    A=[(*p,1) for p in P];L=[(*p,norm(p),1) for p in P]
    aff=0;cos=0
    for T in combinations(range(n),4):
        assert sgn(det([A[i] for i in T]))==-sgn(direction_d(U,T[1:]));aff+=1
    for T in combinations(range(n),5):
        assert sgn(det([L[i] for i in T]))==sgn(direction_d(U,T[1:-1]));cos+=1
    return P,aff,cos
def predicted_tets(U):
    n=len(U);tets=set();side_checks=0
    for T in combinations(range(n),4):
        i,j,k,l=T;s=sgn(direction_d(U,(j,k,l)))
        ok=i==0 or sgn(direction_d(U,(j,k,i)))==s
        for r in range(i+1,l):
            if r==j or r==k:continue
            side_checks+=1
            if sgn(direction_d(U,(j,k,r)))==s:ok=False
        if ok:tets.add(T)
    return tets,side_checks
def predicted_pole(U):
    n=len(U);faces=set()
    for i,j,k in combinations(range(n),3):
        v=[-sgn(direction_d(U,(j,k,r))) if r>i else sgn(direction_d(U,(i,j,k))) for r in range(n) if r not in (i,j,k)]
        if len(set(v))<=1:faces.add((i,j,k,n))
    return faces
def brackets(U):
    n=len(U);R=set()
    for j in range(1,n-2):
        for k in range(j+1,n-1):
            interior={sgn(direction_d(U,(j,k,r))) for r in range(j+1,k)}
            for s in [-1,1]:
                if s in interior:continue
                i=next((r for r in range(j-1,0,-1) if sgn(direction_d(U,(j,k,r)))==s),0)
                l=next((r for r in range(k+1,n) if sgn(direction_d(U,(j,k,r)))==s),None)
                if l is not None:R.add((i,j,k,l))
    return R
def extended_history(X,order):
    E=set();born=[];retired=set();nvis=0;edge_checks=0
    for v in order:
        if len(born)<3:
            visible=set(born)
        else:
            B=boundary([X[i] for i in born])
            B=[born[i] for i in B]
            visible={u for i,j in zip(B,B[1:]+B[:1])
                    if cr(X[i],X[j],X[v])<0 for u in [i,j]}
            if visible:
                Bnew={([*born,v])[k] for k in boundary([X[i] for i in [*born,v]])}
                tangents=visible&Bnew;gone=visible-Bnew
                assert len(tangents)==2
                assert not (gone&retired)
                retired|=gone
            else:
                assert all(cr(X[i],X[j],X[v])>0 for i,j in zip(B,B[1:]+B[:1]))
        for u in visible:
            e=tuple(sorted((u,v)));assert e not in E
            E.add(e);nvis+=1
        born.append(v)
    # Independent geometric noncrossing test of the actual segments.
    for e,f in combinations(E,2):
        if set(e)&set(f):continue
        a,b=(X[i] for i in e);c,d=(X[i] for i in f)
        assert not (cr(a,b,c)*cr(a,b,d)<0 and cr(c,d,a)*cr(c,d,b)<0)
        edge_checks+=1
    assert len(E)<=max(0,3*len(order)-6) if len(order)>=3 else len(E)<=1
    return E,nvis,len(retired),edge_checks
def split_graph(X,T):
    n=len(X);E=set();C=dict(level_blocks=0,visible_edges=0,retirement_edges=0,planar_pair_checks=0,covered_tets=0);by_level={}
    def rec(lo,hi,lev):
        if hi-lo<2:return
        mid=(lo+hi)//2
        L,lv,lr,lc=extended_history(X,list(range(mid-1,lo-1,-1)))
        R,rv,rr,rc=extended_history(X,list(range(mid,hi)))
        E.update(L|R);by_level.setdefault(lev,set()).update(L|R)
        C['level_blocks']+=2;C['visible_edges']+=lv+rv;C['retirement_edges']+=lr+rr;C['planar_pair_checks']+=lc+rc
        for i,j,k,l in T:
            if lo<=i<mid<=l<hi and i>0:
                assert ((i,j) in L) if j<mid else ((k,l) in R)
                C['covered_tets']+=1
        rec(lo,mid,lev+1);rec(mid,hi,lev+1)
    rec(0,n,0)
    assert C['covered_tets']==sum(1 for T0 in T if T0[0]>0)
    # The coloring passes a degree-deletion bound, independent of
    # mathematical per-level planarity estimate.
    V=set(range(1,n));Q=set(V);stack=[];D=0
    while Q:
        v=min(Q,key=lambda v:sum(tuple(sorted((v,u))) in E for u in Q if u!=v))
        d=sum(tuple(sorted((v,u))) in E for u in Q if u!=v);D=max(D,d)
        Q.remove(v);stack.append(v)
    color={}
    for v in reversed(stack):
        used={color[u] for u in color if tuple(sorted((u,v))) in E}
        color[v]=next(i for i in range(len(V)+1) if i not in used)
    p=max(range(max(color.values())+1),key=lambda c:list(color.values()).count(c))
    I={v for v,c in color.items() if c==p}
    assert all(not set(T0)<=I for T0 in T)
    C.update(graph_edges=len(E),levels=len(by_level),color_degeneracy=D,independent=len(I))
    return C,I
def sampleU(seed,n,style):
    rng=random.Random(seed)
    X=[]
    if style=='convex':
        p=list(range(n));rng.shuffle(p);X=[(i,i*i) for i in p]
    else:
        while len(X)<n:
            p=(rng.randrange(-20,21),rng.randrange(-20,21))
            if p in X or any(cr(a,b,p)==0 for a,b in combinations(X,2)):continue
            X.append(p)
    signs=[rng.choice([-1,1]) for _ in X] if style=='mixed' else [1]*n
    return [tuple(s*z for z in (*p,1)) for p,s in zip(X,signs)]
out=[]
for style in ['random','convex','mixed']:
    for seed in range(6):
        n=7+seed%5+(style=='mixed')*2
        U=sampleU(seed+20261230,n,style);P,a,c=check_dominance(U)
        T,sc=predicted_tets(U);assert T==brackets(U)
        F,fs=inscribed(P);D,ds=delaunay(P)
        assert T==D
        assert F==T|predicted_pole(U)
        # Choose the larger fixed z-hemisphere. Points all have z=+/-1.
        sign=1 if sum(u[2] for u in U)>=0 else -1
        sel=[i for i,u in enumerate(U) if u[2]==sign]
        W=[U[i] for i in sel]
        X=[tuple(sign*z for z in u[:2]) for u in W]
        H,sc2=predicted_tets(W)
        assert H==brackets(W)
        Psub=[P[i] for i in sel];actual,ds2=delaunay(Psub)
        assert actual==H
        subset={tuple(sel.index(i) for i in t) for t in T if set(t)<=set(sel)}
        assert subset<=H
        C,I=split_graph(X,H);assert all(not set(t)<=I for t in subset)
        out.append(dict(style=style,n=n,affine_minors=a,cospherical_minors=c,
             literal_sphere_signs=fs,delaunay_signs=ds,side_checks=sc,tets=len(T),
             facets=len(F),hemisphere=len(sel),hemisphere_tets=len(H),hemisphere_delaunay_signs=ds2,
             hemisphere_side_checks=sc2,original_subset_tets=len(subset),**C))
# On every permutation of convex direction stocks 4..8, independently
# compare bracketing with the cylindrical four-side empty rectangle
# condition in the rank/time diagram, including special first label.
rect=[]
for n in range(4,9):
    checks=0;vcount=0;min_alpha=n;max_edges=0
    for Xord in permutations(range(1,n)):
        # Normalize rotation and reversal without changing any circular arc.
        order=(0,*Xord)
        if order[1]>order[-1]:continue
        U=[(x,x*x,1) for x in order]
        E=brackets(U)
        R=set()
        for i,j,k,l in combinations(range(n),4):
            a,b=sorted([order[j],order[k]])
            # The chosen arc is the one containing l.
            inside=lambda r:(a<order[r]<b)==(a<order[l]<b)
            ok=i==0 or inside(i)
            if ok and all(not inside(r) for r in range(i+1,l) if r not in (j,k)):R.add((i,j,k,l))
        assert R==E;checks+=len(E);vcount+=1
    rect.append(dict(n=n,normalized_permutations=vcount,rectangle_edges=checks))
print(json.dumps(dict(stocks=out,cylinder_controls=rect),indent=2))
