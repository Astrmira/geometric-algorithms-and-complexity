#!/usr/bin/env python3
from itertools import combinations,product
from fractions import Fraction as F
from math import gcd,lcm,atan2,pi
from collections import Counter,defaultdict
import random,json
def det(A):
    A=[list(r) for r in A];N=len(A);old=1;s=1
    for i in range(N-1):
        j=next((j for j in range(i,N) if A[j][i]),None)
        if j is None:return 0
        if i!=j:A[i],A[j]=A[j],A[i];s=-s
        p=A[i][i]
        for j in range(i+1,N):
            for k in range(i+1,N):
                n=A[j][k]*p-A[j][i]*A[i][k];assert n%old==0;A[j][k]=n//old
            A[j][i]=0
        old=p
    return s*A[-1][-1]
def rowint(p):
    z=[F(1),*map(F,p)];D=lcm(*(x.denominator for x in z));R=[int(D*x) for x in z];g=gcd(*R);return [x//g for x in R]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def facets(P):
    rows=list(map(rowint,P));FS={};tr=0
    for I in combinations(range(len(P)),4):
        H=[rows[i] for i in I];n=[(-1)**j*det([r[:j]+r[j+1:] for r in H]) for j in range(5)]
        if not any(n):continue
        g=gcd(*n);n=[x//g for x in n];s=set();zero=[]
        for i,r in enumerate(rows):
            z=dot(n,r);tr+=1
            if z==0:zero.append(i)
            else:s.add(z>0)
            if len(s)>1:break
        if len(s)>1:continue
        assert s and set(I)<=set(zero)
        # outward normal for the later cone control
        if s=={True}:n=[-x for x in n]
        FS[tuple(zero)]=n
    assert FS and set().union(*map(set,FS))==set(range(len(P)))
    return FS,tr
def cross(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P):
    P=sorted(set(P))
    if len(P)<=1:return P
    L=[];R=[]
    for x in P:
        while len(L)>=2 and cross(L[-2],L[-1],x)<=0:L.pop()
        L.append(x)
    for x in reversed(P):
        while len(R)>=2 and cross(R[-2],R[-1],x)<=0:R.pop()
        R.append(x)
    return L[:-1]+R[:-1]
def relint(x,P):
    H=hull(P)
    if len(H)==1:return x==H[0]
    if len(H)==2:
        a,b=H
        return cross(a,b,x)==0 and dot((x[0]-a[0],x[1]-a[1]),(x[0]-b[0],x[1]-b[1]))<0
    return all(cross(a,b,x)>0 for a,b in zip(H,H[1:]+H[:1]))

def kernel(a,b):
    import sympy as S
    K=S.Matrix([a,b]).nullspace();assert len(K)==2
    return [tuple(F(x) for x in z) for z in K]
def key(z):
    D=lcm(*(x.denominator for x in z));R=[int(x*D) for x in z];g=gcd(*R)
    return tuple(x//g for x in R) if g else (0,0)
def weaksep(A,B):
    for H in (A,B):
        for p,q in zip(H,H[1:]+H[:1]):
            n=(q[1]-p[1],p[0]-q[0]);a=[dot(n,x) for x in A];b=[dot(n,x) for x in B]
            if max(a)<=min(b) or max(b)<=min(a):return True
    return False
def on(a,b,p):
    return cross(a,b,p)==0 and min(a[0],b[0])<=p[0]<=max(a[0],b[0]) and min(a[1],b[1])<=p[1]<=max(a[1],b[1])
def intersect_edges(e,f):
    a,b=e;c,d=f
    if {a,b}&{c,d}:return False
    ua,ub=cross(a,b,c),cross(a,b,d);va,vb=cross(c,d,a),cross(c,d,b)
    if ua*ub<0 and va*vb<0:return True
    return ((ua==0 and on(a,b,c))or(ub==0 and on(a,b,d))or(va==0 and on(c,d,a))or(vb==0 and on(c,d,b)))
def run(name,P,randomer):
    P=[tuple(map(F,p)) for p in P];FC,ft=facets(P);N=len(P)
    projs=[([int(x==i) for x in range(4)],[int(x==j) for x in range(4)]) for i,j in combinations(range(4),2)]
    while len(projs)<16:
        a=[randomer.randrange(-4,5) for _ in range(4)];b=[randomer.randrange(-4,5) for _ in range(4)]
        if any(a[i]*b[j]!=a[j]*b[i] for i,j in combinations(range(4),2)):projs.append((a,b))
    st=Counter()
    for a,b in projs:
        K=kernel(a,b);S=[(dot(a,p),dot(b,p)) for p in P];Q=set(S);NR=len(Q)
        B=defaultdict(list)
        for I,n in FC.items():
            r=key(tuple(dot(n[1:],k) for k in K));B[r].append(I)
        st['projections']+=1;st['rayGroups']+=len(B)-int((0,0) in B)
        st['maxRays']=max(st['maxRays'],len(B)-int((0,0) in B))
        zero=[0]*N
        for I in B.get((0,0),[]):
            assert len(hull([S[i] for i in I]))==2
            for i in I:zero[i]+=1;assert zero[i]<=2
            st['zeroRayFacets']+=1
        st['zeroRayIncidences']+=sum(zero);assert sum(zero)<=2*N
        for r,Is in B.items():
            if r==(0,0):continue
            st['maxRayGroupFacets']=max(st['maxRayGroupFacets'],len(Is))
            HH=[hull([S[i] for i in I]) for I in Is]
            assert all(len(H)>=3 for H in HH)
            for A,H in combinations(HH,2):assert weaksep(A,H);st['sameRayPolygonPairs']+=1
            V=defaultdict(set);interior=Counter();boundary=0;inc=0
            for j,(I,H) in enumerate(zip(Is,HH)):
                M=Counter(S[i] for i in I);assert max(M.values())<=2
                inc+=len(I)
                for p in Q:
                    q=[cross(x,y,p) for x,y in zip(H,H[1:]+H[:1])]
                    if min(q)>0:interior[p]+=1;assert interior[p]<=1
                BB=set();edges=set()
                for p,q in zip(H,H[1:]+H[:1]):
                    Verts=sorted([x for x in Q if on(p,q,x)])
                    assert len(Verts)>=2
                    for e in zip(Verts,Verts[1:]):
                        e=tuple(sorted(e));assert e[0]!=e[1];edges.add(e)
                    BB.update(Verts)
                assert len(edges)==len(BB)
                boundary+=len(BB)
                for e in edges:V[e].add(j);assert len(V[e])<=2
                assert all(p in BB or interior[p] for p in M)
            assert len(V)<=3*NR-6 and boundary<=2*len(V)
            for e,f in combinations(V,2):
                assert not intersect_edges(e,f)
                st['planarEdgePairs']+=1
            assert inc<=2*(sum(interior.values())+boundary)<=14*NR
            st['nonzeroFacets']+=len(Is);st['nonzeroIncidences']+=inc
            st['polygonBoundaryIncidences']+=boundary;st['polygonInteriorIncidences']+=sum(interior.values());st['maxIncidenceOverN']=max(st['maxIncidenceOverN'],float(F(inc,N)))
    print(json.dumps(dict(name=name,N=N,facets=len(FC),facetSignTests=ft,**st),sort_keys=True),flush=True)
if __name__=='__main__':
    R=random.Random(79123)
    T=[(F(1),0),(F(-3,5),F(4,5)),(F(-3,5),F(-4,5))]
    Q=[(1,0),(F(3,5),F(4,5)),(0,1),(-1,0),(0,-1)]
    stocks=[('cube4',list(product((-1,1),repeat=4))),('cross4',[tuple(s*int(i==j) for i in range(4)) for j in range(4) for s in (-1,1)]),('triangle-pentagon',[a+b for a in T for b in Q]),('pentagon-product',[a+b for a in Q for b in Q]),('moment4',[(t,t*t,t**3,t**4) for t in range(-5,6)])]
    for name,P in stocks:run(name,P,R)
