#!/usr/bin/env python3
from itertools import combinations
from fractions import Fraction
from collections import Counter
H=[(10**8,0),(5*10**7,86602540),(-5*10**7,86602540),(-10**8,0),(-5*10**7,-86602540),(5*10**7,-86602540)]
Q=[(-8273,3156),(-742,-1104),(-6800,7695),(3630,5468),(-3033,2772),(-8982,1191),(-918,-6586),(-3730,3238),(4486,-4282),(-4080,-3478)]
Qp=Q+[(5000,17321)]
W0=[6,15,12,7,10,13,6,11,15,7,9,1,8]
W1=[0,9,6,1,4,7,0,5,9,1,3,10,2]
def area(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P):
    X=sorted(P)
    def chain(A):
        C=[]
        for p in A:
            while len(C)>=2 and area(C[-2],C[-1],p)<=0:C.pop()
            C.append(p)
        return C
    return chain(X)[:-1]+chain(X[::-1])[:-1]
for R in (Q,Qp):
    P=H+R
    assert len(set(P))==len(P) and all(area(*t) for t in combinations(P,3))
    assert set(hull(P))==set(H)
    for x,y in combinations(R,2):
        assert area(x,y,H[0])*area(x,y,H[3])<0
        # additional direct side count check independent of asserted gate theorem
        assert 2<=sum(area(x,y,h)>0 for h in H)<=4
    C=Counter(len(hull(t)) for t in combinations(P,7));assert max(C)<=6
    print("actual stock",len(P),"hull",len(H),"GP triples",len(list(combinations(P,3))),"gate pairs",len(list(combinations(R,2))),"seven-subset hull histogram",sorted(C.items()))
def wind(P,W):
    E=list(zip(W,W[1:]+W[:1]))
    def vec(e):
        i,j=e;return P[j][0]-P[i][0],P[j][1]-P[i][1]
    def half(v):
        x,y=v;return int(y<0 or y==0 and x<0)
    def cmp(e,f):
        a,b=vec(e),vec(f)
        if half(a)!=half(b):return half(a)-half(b)
        cross=a[0]*b[1]-a[1]*b[0]
        assert cross
        return -1 if cross>0 else 1
    assert all(i!=j for i,j in E)
    # True consecutive turn determinants, including wrap; allow backtracks if
    # opposite directions, never identical directed edges. This bank has none.
    allcross=[a[0]*b[1]-a[1]*b[0] for a,b in zip(map(vec,E),map(vec,E[1:]+E[:1]))]
    assert all(allcross)
    cuts=[i for i,(e,f) in enumerate(zip(E,E[1:]+E[:1])) if cmp(e,f)>0]
    assert len(W)==13 and len(cuts)==2
    print("actual winding",len(W),len(cuts),"descent indices",cuts,"turn signs",['+' if d>0 else '-' for d in allcross])
wind(H+Q,W0);wind(Qp,W1)
def tables(P):
    n=len(P);D=2*max(abs(y) for x,y in P)+1
    I=sorted(range(n),key=lambda i:D*P[i][0]+P[i][1]);R=[(D*P[i][0]+P[i][1],P[i][1]) for i in I]
    L=sorted((Fraction(R[j][1]-R[i][1],R[j][0]-R[i][0]),i,j) for i,j in combinations(range(n),2))
    L=[(i,j) for _,i,j in L];M=[]
    for E in (L,L[::-1]):
        A=[]
        for i in range(n):
            r=[-n]*n;r[i]=0
            for x,y in E:
                if r[x]>=0:r[y]=max(r[y],r[x]+1)
            A.append(r)
        M.append(A)
    return M,I
def potentials(P):
    (U,C),I=tables(P);n=len(P)
    a=[0]*n
    for _ in range(n):
        b=[max(a[i]+U[i][j] for i in range(j+1)) for j in range(n)]
        z=[max(b[j]+C[i][j]-6 for j in range(i,n)) for i in range(n)]
        if all(x<=y for x,y in zip(z,a)):
            assert all(U[i][j]<=b[j]-a[i]<=6-C[i][j] for i in range(n) for j in range(i,n))
            return max(U[i][j]+C[i][j] for i,j in combinations(range(n),2)),(I,a,b)
        a=list(map(max,a,z))
    return max(U[i][j]+C[i][j] for i,j in combinations(range(n),2)),None
for name,P,expect in [('Q',Q,True),('H+Q',H+Q,False),("Q'",Qp,False),("H+Q'",H+Qp,False)]:
    k,z=potentials(P)
    assert k==6 and (z is not None)==expect
    print("period6",name,"K",k,"feasible",z is not None)
    if z is not None:print("valid potentials",z)
print("actual K6 inner gate winding obstruction MATCH")
