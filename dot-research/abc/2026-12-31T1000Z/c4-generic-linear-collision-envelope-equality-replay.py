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
def det3(A,B,C):return cross(sub(B,A),sub(C,A))
def gp(M,A,B):
    if any(det3(*p)==0 for p in combinations(M,3)):return False
    for p in combinations(M,4):
        a=[]
        for i in range(4):
            q=p[:i]+p[i+1:];a.append((-1)**i*det3(*q))
        if sum(c*(A*x*x+B*y*y) for c,(x,y) in zip(a,p))==0:return False
    return True
def unique(L,t):
    vals=[a+b*t for a,b in L];mx=max(vals);S=[i for i,z in enumerate(vals) if z==mx]
    return S[0] if len(S)==1 else None
def critical(L,lo,hi):
    T=set()
    for (a,b),(c,d) in combinations(L,2):
        if b==d:
            assert a!=c
        else:
            x=F(c-a,b-d)
            if (lo is None or lo<x) and (hi is None or x<hi):T.add(x)
    return T
def predicted(M,V,A,B):
    if not gp(M,A,B):return None
    E=set();facets=0
    for i,j in combinations(range(len(M)),2):
        f=facet(M,i,j,A,B)
        if f is None:continue
        facets+=1;mi,n,lo,hi=f;dx,dy=sub(M[j],M[i]);mj=sub(mi,(A*dx,B*dy))
        X=[(dot(mi,u),dot(n,u)) for u in V[i]]
        Y=[(dot(mj,u),dot(n,u)) for u in V[j]]
        for L in (X,Y):
            for t,sg in ((lo,-1),(hi,1)):
                if t is None:
                    z=[sg*b for a,b in L]
                    if z.count(max(z))!=1:return None
                elif unique(L,t) is None:return None
        try:T0=critical(X,lo,hi);T1=critical(Y,lo,hi)
        except AssertionError:return None
        if T0&T1:return None
        T=sorted(T0|T1);bounds=[lo]+T+[hi]
        for a,b in zip(bounds,bounds[1:]):
            if a is None and b is None:t=F(0)
            elif a is None:t=b-1
            elif b is None:t=a+1
            else:t=(a+b)/2
            u,v=unique(X,t),unique(Y,t);assert u is not None and v is not None
            E.add((i,u,j,v))
    return E,facets
def actual(M,V,A,B,eps):
    P=[];L=[]
    for i,(p,U) in enumerate(zip(M,V)):
        for j,u in enumerate(U):P.append(add(p,scale(u,eps)));L.append((i,j))
    E=set()
    for a,b in graph(P,A,B):
        i,u=L[a];j,v=L[b]
        if i!=j:E.add((i,u,j,v))
    return E
rng=Random(141341);banks=0;rejected=0;facets=0;pairs=0;maxk=0
for it in range(150):
    m=rng.randrange(2,6)
    M=[]
    while len(M)<m:
        q=(rng.randrange(-12,13),rng.randrange(-12,13))
        if q not in M and all(det3(*p,q)!=0 for p in combinations(M,2)):M.append(q)
    V=[]
    for i in range(m):
        U=[];k=rng.randrange(1,5)
        while len(U)<k:
            q=(rng.randrange(-6,7),rng.randrange(-6,7))
            if q not in U and all(det3(*p,q)!=0 for p in combinations(U,2)):U.append(q)
        V.append(U)
    for A,B in ((1,1),(1,3),(4,1)):
        z=predicted(M,V,A,B)
        if z is None:rejected+=1;continue
        E,f=z
        for k in (8,16,24,32,48,64):
            if actual(M,V,A,B,F(1,2**k))==E:break
        else:raise AssertionError(("no eventual equality",M,V,A,B,E))
        assert actual(M,V,A,B,F(1,2**(k+8)))==E and actual(M,V,A,B,F(1,2**(k+16)))==E
        banks+=1;facets+=f;pairs+=len(E);maxk=max(maxk,k)
print("generic exact master/metric banks",banks,"rejected nongeneric",rejected,"old facets",facets,"predicted/actual cross pairs",pairs,"max exponent",maxk,"three decreasing eps equality checks",3*banks)
