from fractions import Fraction as F
from itertools import combinations
from functools import cmp_to_key
import math
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def scale(a,s):return (a[0]*s,a[1]*s)
def prim(v):
    d=math.lcm(*(F(x).denominator for x in v));w=tuple(int(x*d) for x in v);g=math.gcd(*w)
    assert g;return tuple(x//g for x in w)
def facet(P,i,j,A,B):
    p,q=P[i],P[j];dx,dy=sub(q,p);lo=hi=None
    for k,s in enumerate(P):
        if k in (i,j):continue
        O=cross((dx,dy),sub(s,p));z=A*(s[0]-p[0])*(s[0]-q[0])+B*(s[1]-p[1])*(s[1]-q[1])
        if O>0:
            u=F(z,2*A*B*O);hi=u if hi is None else min(hi,u)
        elif O<0:
            u=F(z,2*A*B*O);lo=u if lo is None else max(lo,u)
        elif z<=0:return None
    if lo is not None and hi is not None and lo>=hi:return None
    M=(F(A*dx,2),F(B*dy,2))
    N=(-A*B*dy,A*B*dx)
    return M,N,lo,hi
def graph(P,A,B):return {ij for ij in combinations(range(len(P)),2) if facet(P,*ij,A,B) is not None}
def signs(f,v):
    M,N,lo,hi=f;u,w=dot(M,v),dot(N,v);S=set()
    if lo is None:
        if w:S.add(-1 if w>0 else 1)
        elif u:S.add(1 if u>0 else -1)
    else:
        z=u+w*lo
        if z:S.add(1 if z>0 else -1)
    if hi is None:
        if w:S.add(1 if w>0 else -1)
        elif u:S.add(1 if u>0 else -1)
    else:
        z=u+w*hi
        if z:S.add(1 if z>0 else -1)
    return S
def findsplit(P,G):
    A,B=G.numerator,G.denominator
    if len(graph(P,A,B)|graph(P,B,A))!=21:return None
    for i in range(7):
        fs=[[(x) for a,b in ((A,B),(B,A)) if (x:=facet(P,i,j,a,b)) is not None] for j in range(7) if j!=i]
        assert all(fs)
        dirs=set()
        for ff in fs:
         for M,N,lo,hi in ff:
            for t in (lo,hi):
                w=N if t is None else add(M,scale(N,t))
                v=prim((-w[1],w[0]));dirs.add(v);dirs.add(scale(v,-1))
        def half(v):return v[1]<0 or (v[1]==0 and v[0]<0)
        def cmp(a,b):
            if half(a)!=half(b):return 1 if half(a) else -1
            z=cross(a,b);return -1 if z>0 else 1 if z<0 else 0
        D=sorted(dirs,key=cmp_to_key(cmp))
        for a,b in zip(D,D[1:]+D[:1]):
            v=add(a,b)
            if v==(0,0):v=(-a[1],a[0])
            if all(set.union(*(signs(f,v) for f in ff))=={-1,1} for ff in fs):
                return i,prim(v)
    return None
def physical(P,G,i,v):
    m=max(map(abs,v));v=tuple(F(x,m) for x in v);p=P[i]
    width=max(max(x for x,y in P)-min(x for x,y in P),max(y for x,y in P)-min(y for x,y in P))
    for k in range(8,150):
        e=F(width,2**k);N=P[:i]+[add(p,scale(v,e)),sub(p,scale(v,e))]+P[i+1:]
        A,B=G.numerator,G.denominator
        if len(graph(N,A,B)|graph(N,B,A))==28:
            D=math.lcm(*(F(x).denominator for q in N for x in q));return k,[(int(x*D),int(y*D)) for x,y in N]
    raise AssertionError("sufficient split not realized after 149")

from random import Random
def winners(lines,lo=None,hi=None):
    T=set()
    for (a,b),(c,d) in combinations(lines,2):
        if b!=d:
            x=F(c-a,b-d)
            if (lo is None or lo<x) and (hi is None or x<hi):T.add(x)
    T=sorted(T);bounds=[lo]+T+[hi];out=[]
    for a,b in zip(bounds,bounds[1:]):
        if a is None and b is None:t=F(0)
        elif a is None:t=b-1
        elif b is None:t=a+1
        else:t=(a+b)/2
        vals=[a+b*t for a,b in lines];mx=max(vals);W=tuple(i for i,z in enumerate(vals) if z==mx)
        if not out or out[-1][1]!=W:out.append((t,W))
    return out
single=0;physical=0
for k in range(2,9):
 for l in range(2,9):
    A=[(-F(i*i,5),F(i)) for i in range(k)]
    B=[(F(j*j,5)+F(j,10),F(j)) for j in range(l)]
    X=[(-F(i*i),F(i)) for i in range(k)]
    Y=[(-F(j*j)-F(j,2),F(j)) for j in range(l)]
    # Critical values from both upper-envelope banks; all strict pair winner
    # changes are distinct, despite additional irrelevant intersections.
    T=sorted({F(c-a,b-d) for L in (X,Y) for (a,b),(c,d) in combinations(L,2) if b!=d})
    vals=[T[0]-1]+[(a+b)/2 for a,b in zip(T,T[1:])]+[T[-1]+1]
    pairs=set()
    for t in vals:
        W=[max(range(len(L)),key=lambda i:L[i][0]+L[i][1]*t) for L in (X,Y)]
        assert all(sum(a+b*t==L[i][0]+L[i][1]*t for a,b in L)==1 for L,i in zip((X,Y),W))
        pairs.add(tuple(W))
    assert len(pairs)==k+l-1
    eps=F(1,10**8);P=[scale(a,eps) for a in A]+[add((F(10),F(0)),scale(b,eps)) for b in B]
    E=graph(P,1,1);assert all((i,k+j) in E for i,j in pairs)
    single+=1;physical+=len(pairs)
def hull(P):
    def chain(L):
        S=[]
        for p in L:
            while len(S)>=2 and cross(sub(S[-1],S[-2]),sub(p,S[-1]))<=0:S.pop()
            S.append(p)
        return S
    P=sorted(set(P));return chain(P)[:-1]+chain(P[::-1])[:-1] if len(P)>1 else P
rng=Random(37415);checks=0;maxrat=F(0);facets=0
for _ in range(80):
    M=[(0,0)]
    while len(M)<7:
        p=(rng.randrange(-10,11),rng.randrange(-10,11))
        if p not in M:M.append(p)
    V=[]
    while len(V)<8:
        p=(rng.randrange(-6,7),rng.randrange(-6,7))
        if p not in V:V.append(p)
    h=len(hull(V));assert h>=2
    for A,B in ((1,1),(1,3),(5,1)):
        charges=0
        for j in range(1,len(M)):
            f=facet(M,0,j,A,B)
            if f is None:continue
            m,n,lo,hi=f;L=[(dot(m,v),dot(n,v)) for v in V]
            W=winners(L,lo,hi);ss={w[0] for t,w in W if len(w)==1}
            charges+=max(0,len(ss)-1);facets+=1
        assert charges<=h
        maxrat=max(maxrat,F(charges,h));checks+=1
print("sharp facet overlay banks",single,"literal strict physical cross pairs",physical,"normal fan charge banks",checks,"facets",facets,"largest usage/hull",maxrat)
