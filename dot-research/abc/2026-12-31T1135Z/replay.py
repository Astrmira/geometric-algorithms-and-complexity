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

def sgn(x):return (x>0)-(x<0)
def direction(a):
    x,y=a;D=1+x*x+y*y;return (2*x,2*y,D-2,D)
def aff(u):return list(u)
def regular_row(u,w):return [*u[:3],w*u[3],u[3]]
def physical_rows(u,w,E):
    S=u[:3];D=u[3];r=E+w
    A=[*(r*x for x in S),E*D]
    # Subtract homogeneous constant from squared-norm column.
    C=[*(E*r*x for x in S),(r*r-E*E)*D,E*E*D]
    L=[*(2*E*r*x for x in S),(r*r-E*E)*D,(r*r+E*E)*D]
    return A,C,L
def hull(A):
    n=len(A);F=set();checks=0
    for T in combinations(range(n),3):
        v=[det([A[i] for i in T+(j,)]) for j in range(n) if j not in T]
        assert all(v)
        if len({sgn(x) for x in v})==1:F.add(T)
        checks+=len(v)
    return F,checks
def lower(A,L):
    n=len(A);F=set();checks=0
    for T in combinations(range(n),4):
        ori=det([A[i] for i in T]);assert ori
        v=[det([L[i] for i in T+(j,)]) for j in range(n) if j not in T]
        assert all(v)
        if all(x*ori<0 for x in v):F.add(T)
        checks+=len(v)
    return F,checks
def sphere_hull(L):
    n=len(L);F=set();checks=0
    for T in combinations(range(n),4):
        v=[det([L[i] for i in T+(j,)]) for j in range(n) if j not in T]
        assert all(v)
        if len({sgn(x) for x in v})==1:F.add(T)
        checks+=len(v)
    return F,checks
def stock(seed,n,cyclic=False):
    rng=random.Random(seed);U=[]
    if cyclic:return [direction((i,i*i)) for i in range(1,n+1)]
    while len(U)<n:
        u=direction((rng.randrange(-25,26),rng.randrange(-25,26)))
        if u in U or any(det(list(T)+[u])==0 for T in combinations(U,3)):continue
        U.append(u)
    return U
def choose_weights(U,seed,extreme=False):
    if extreme:
        # Exact affine interpolation of every old 4-subset at new label.
        W=[0,1,2]
        for j in range(3,len(U)):
            best=0
            for T in combinations(range(j),4):
                A=[list(U[i]) for i in T];d=det(A);assert d
                # Barycentric coefficients of u_j (homogeneous row U_j)
                # by row replacement of A; w interpolant = sum lambda*w.
                val=sum(F(det(A[:r]+[U[j]]+A[r+1:])*U[T[r]][3],d*U[j][3])*W[T[r]] for r in range(4))
                best=max(best,val)
            W.append(best.numerator//best.denominator+1+2*max(W))
        return W
    rng=random.Random(seed)
    while True:
        W=[rng.randrange(-40,41) for u in U]
        if all(det([regular_row(U[i],W[i]) for i in T]) for T in combinations(range(len(U)),5)):return W
def do(U,W,extreme=False,cyclic=False):
    n=len(U);A=[aff(u) for u in U];L=[regular_row(u,w) for u,w in zip(U,W)]
    T,regchecks=lower(A,L);F,hullchecks=hull(A)
    aff0={q:sgn(det([A[i] for i in q])) for q in combinations(range(n),4)}
    cos0={q:sgn(det([L[i] for i in q])) for q in combinations(range(n),5)}
    assert all(aff0.values()) and all(cos0.values())
    E=(1<<20)*(1+max(abs(x) for x in W));doublings=0
    while True:
        rows=[physical_rows(u,w,E) for u,w in zip(U,W)]
        B,C,S=map(list,zip(*rows))
        if (all(sgn(det([B[i] for i in q]))==d for q,d in aff0.items()) and
           all(sgn(det([C[i] for i in q]))==d for q,d in cos0.items())):break
        E*=2;doublings+=1;assert doublings<2048
    assert max(abs(Fraction(w,E)) for w in W)<F0(1,1<<20)
    actual,checks=lower(B,C);assert actual==T
    hull1,hc=hull(B);assert hull1==F
    S.append([0,0,0,1,1]);sf,sc=sphere_hull(S)
    assert sf==T|{t+(n,) for t in F}
    C0=dict(n=n,extreme=extreme,cyclic=cyclic,regular_tets=len(T),actual_facets=len(sf),
         affine_minors=len(aff0),coherent_minors=len(cos0),regular_signs=regchecks,
         actual_delaunay_signs=checks,regular_hull_signs=hullchecks,actual_hull_signs=hc,
         actual_sphere_signs=sc,eps_den_bits=E.bit_length(),doublings=doublings,
         weight_bits=max(abs(w).bit_length() for w in W))
    if extreme:
        histT=set();vischecks=0;degree_sum=0
        for k in range(4,n+1):
            if k==4:histT.add((0,1,2,3));continue
            oldF,_=hull(A[:k-1]);newF,_=hull(A[:k])
            vis={T0 for T0 in oldF if T0 not in newF}
            for T0 in oldF:
                r=next(i for i in range(k-1) if i not in T0)
                assert ((det([A[i] for i in T0+(r,)])*det([A[i] for i in T0+(k-1,)])<0)==(T0 in vis))
                vischecks+=1
            nbr={r for t in newF if k-1 in t for r in t if r!=k-1}
            assert len(vis)==len(nbr)-2
            degree_sum+=len(nbr)
            histT.update(t+(k-1,) for t in vis)
        assert histT==T
        C0.update(visible_checks=vischecks,degree_sum=degree_sum,history_tets=len(histT))
        if cyclic:
            assert len(T)==(n-3)*(n-2)//2
            assert all(any(t[j+1]==t[j]+1 for j in range(3)) for t in T)
            C0['alternating_independent']=len(range(0,n,2))
    return C0
# Avoid naming collision between physical hull F and Fraction.
from fractions import Fraction as F0
Fraction=F0
out=[]
for mode in ['generic','extreme','cyclic']:
    for t in range(4):
        n=7+t+(mode=='cyclic')*2
        U=stock(20261230+t,n,mode=='cyclic')
        W=choose_weights(U,721+t,mode!='generic')
        out.append(do(U,W,mode!='generic',mode=='cyclic'))
# Exact expectation over all insertion permutations, caching prefix hulls.
expect=[]
for k0 in range(4):
    n=6+k0%3;U=stock(3388+k0,n,k0==3)
    degrees={};face_checks=0
    for k in range(4,n+1):
        for subset in combinations(range(n),k):
            H,s=hull([U[i] for i in subset]);face_checks+=s
            E={tuple(sorted((subset[a],subset[b]))) for t in H for a,b in combinations(t,2)}
            deg={i:sum(i in e for e in E) for i in subset}
            assert sum(deg.values())==6*k-12
            degrees[sum(1<<i for i in subset)]=deg
    total=0;count=0
    for order in permutations(range(n)):
        mask=sum(1<<i for i in order[:4]);v=1
        for x in order[4:]:
            mask|=1<<x;v+=degrees[mask][x]-2
        total+=v;count+=1
    formula=4*n+10-12*sum((F0(1,j) for j in range(1,n+1)),F0(0))
    assert F0(total,count)==formula
    expect.append(dict(n=n,permutations=count,total_tets=total,expected=str(formula),prefix_hull_signs=face_checks))
print(json.dumps(dict(stocks=out,expectation_controls=expect),indent=2))
