#!/usr/bin/env python3
"""Exact rational facet controls for the smooth-grid principal-direction obstruction.
All score signs use integer homogeneous coordinates; no numerical hull oracle.
"""
from itertools import combinations
from fractions import Fraction as Q
from math import gcd, lcm
import json

def det(A):
    n=len(A)
    if n==0: return 1
    M=[r[:] for r in A]
    den=1; sign=1
    for k in range(n-1):
        i=next((i for i in range(k,n) if M[i][k]),None)
        if i is None: return 0
        if i!=k: M[i],M[k]=M[k],M[i]; sign=-sign
        p=M[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                x=M[i][j]*p-M[i][k]*M[k][j]
                assert x%den==0
                M[i][j]=x//den
            M[i][k]=0
        den=p
    return sign*M[-1][-1]
def row(p):
    r=[Q(1),*map(Q,p)]
    D=lcm(*(x.denominator for x in r))
    a=[int(x*D) for x in r]
    G=gcd(*a)
    return [x//G for x in a]
def facets(P):
    A=list(map(row,P)); d=len(P[0]); F=set(); tests=0
    assert any(det([A[i] for i in I]) for I in combinations(range(len(P)),d+1))
    for I in combinations(range(len(P)),d):
        V=[A[i] for i in I]
        c=[(-1)**j*det([r[:j]+r[j+1:] for r in V]) for j in range(d+1)]
        if not any(c): continue
        S=[sum(a*x for a,x in zip(c,r)) for r in A]; tests+=len(S)
        assert all(S[i]==0 for i in I)
        if max(S)>0 and min(S)<0: continue
        assert max(S)!=min(S)
        F.add(tuple(i for i,s in enumerate(S) if s==0))
    return sorted(F),tests
def status(F,i,j):
    G=[set(T) for T in F if i in T and j in T]
    if not G:return 'none'
    return 'strict' if set.intersection(*G)=={i,j} else 'weak'
def r(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def torus(u,v):
    return tuple(Q(3,5)*z for z in r(u))+tuple(Q(4,5)*z for z in r(v))
def latitude(u,v):
    d=1+u*u+v*v
    return (Q(4,5)*2*u/d,Q(4,5)*2*v/d,Q(4,5)*(1-u*u-v*v)/d,Q(3,5))
labels=[(i,j) for i in range(-2,3) for j in range(-2,3)]
idx={p:i for i,p in enumerate(labels)}
ds=[(1,0),(0,1),(1,1),(1,-1)]
for D in (4,16,64):
    h=Q(1,D)
    for mode in ('product','mixed','latitude'):
        phys=[torus(i*h,j*h) if mode=='product' else torus((i+j)*h,(i-j)*h) if mode=='mixed' else latitude(i*h,j*h) for i,j in labels]
        assert len(set(phys))==25 and all(sum(x*x for x in p)==1 for p in phys)
        P=[p[:3] for p in phys] if mode=='latitude' else phys
        F,tests=facets(P)
        pair_status=[status(F,idx[d],idx[(-d[0],-d[1])]) for d in ds]
        row_indices=[idx[(i,0)] for i in range(-2,3)]
        row_edges=sum(status(F,i,j)=='strict' for i,j in combinations(row_indices,2))
        if mode=='product':assert pair_status==['weak','weak','none','none']
        if mode=='mixed':assert pair_status==['none','none','weak','weak']
        if mode=='latitude':assert row_edges<10
        print(json.dumps(dict(mode=mode,den=D,vertices=len(phys),facets=len(F),sign_tests=tests,symmetric=pair_status,row_strict_edges=row_edges),sort_keys=True))
