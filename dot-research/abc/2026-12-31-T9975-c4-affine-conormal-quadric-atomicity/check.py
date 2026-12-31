from fractions import Fraction as F
from itertools import combinations,product
from math import prod
import random
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mm(A,B):return [tuple(dot(a,b) for b in zip(*B)) for a in A]
def mv(A,v):return tuple(dot(a,v) for a in A)
def tr(A):return list(zip(*A))
def eye(n):return [tuple(F(i==j) for j in range(n)) for i in range(n)]
def det(A):
    a=[list(map(F,r)) for r in A];s=F(1);n=len(a)
    for i in range(n):
        k=next((k for k in range(i,n) if a[k][i]),None)
        if k is None:return F(0)
        if k!=i:a[i],a[k]=a[k],a[i];s=-s
        x=a[i][i];s*=x;a[i]=[z/x for z in a[i]]
        for k in range(i+1,n):
            x=a[k][i]
            if x:a[k]=[u-x*v for u,v in zip(a[k],a[i])]
    return s
def inv(A):
    a=[list(map(F,r))+list(e) for r,e in zip(A,eye(len(A)))];n=len(A)
    for i in range(n):
        k=next(k for k in range(i,n) if a[k][i]);a[i],a[k]=a[k],a[i]
        x=a[i][i];a[i]=[z/x for z in a[i]]
        for k in range(n):
            if k==i:continue
            x=a[k][i]
            if x:a[k]=[u-x*v for u,v in zip(a[k],a[i])]
    return [tuple(r[n:]) for r in a]
def neg(A):return [tuple(-x for x in a) for a in A]
def scale(A,c):return [tuple(c*x for x in a) for a in A]
def diag(a):return [tuple(x if i==j else F(0) for j in range(len(a))) for i,x in enumerate(a)]
def cross_rel(p,q,g,h):return dot(g,q)==dot(h,p)
rng=random.Random(92017)
abstract=0;recover=0;nontrans=0;edges=0
for k in (2,3,4,5,6):
    for trial in range(4):
        B=[tuple(F(rng.randrange(-4,5),7) for j in range(k)) for i in range(k)]
        C=[tuple(B[i][j]+B[j][i]+(i==j) for j in range(k)) for i in range(k)]
        D=[tuple(F(rng.randrange(-7,8),11) for j in range(k)) for i in range(k)]
        if B==tr(B) or D==tr(D):continue
        As=[B,tr(B),C,D,tr(D)]
        assert len({tuple(A) for A in As})==5
        Xs=[];Gs=[]
        for i,A in enumerate(As):
            ts=[F(3+i*k+j,31) for j in range(k)]
            X=[tuple(t**u for u in range(k)) for t in ts]
            G=[mv(A,x) for x in X]
            assert det(X)
            # Anchors on transpose side recover A from X_i^T A=G_i^T.
            AG=[mv(tr(A),x) for x in X]
            rec=mm(inv(X),AG)
            assert rec==A
            recover+=1;Xs.append(X);Gs.append(G)
        for i,j in product(range(len(As)),repeat=2):
            if As[j]==tr(As[i]):
                assert all(cross_rel(x,y,g,h) for x,g in zip(Xs[i],Gs[i]) for y,h in zip(Xs[j],Gs[j]))
                edges+=k*k
            else:
                # A nonzero polynomial coefficient matrix for the residual
                # on the product moment curve must have a nonzero grid entry.
                assert any(not cross_rel(x,y,g,h) for x,g in zip(Xs[i],Gs[i]) for y,h in zip(Xs[j],Gs[j]))
                nontrans+=1
        abstract+=1
quadric=0;curvature=0;quadpairs=0
for d in (2,3,4,5,6,7):
    I=eye(d+1); T=[list(r) for r in I]
    # volume-one affine shear, scaling and translation
    T[0][0]=F(2);T[1][1]=F(1,2);T[0][1]=F(3,7)
    T[0][-1]=F(2,3);T[1][-1]=F(-4,5)
    T=list(map(tuple,T)); assert det(T)==1
    Ti=inv(T)
    for typ in ("sphere","parabola","hyperbola"):
        if typ=="sphere": S=diag([F(1)]*d+[F(-1)])
        if typ=="parabola":
            S=[list(r) for r in diag([F(1)]*(d-1)+[F(0),F(0)])]
            S[d-1][d]=-1;S[d][d-1]=-1;S=list(map(tuple,S))
        if typ=="hyperbola": S=diag([F(1)]*(d-1)+[F(-1),F(1)])
        Sp=mm(tr(Ti),mm(S,Ti));assert det(S)==det(Sp)==-1
        fs=[]
        for j in range(1,8):
            a=tuple(F(rng.randrange(-2,3),20) for i in range(d-1))
            t=dot(a,a)
            if typ=="sphere":p=tuple(2*x/(1+t) for x in a)+((1-t)/(1+t),)
            if typ=="parabola":p=a+(t/2,)
            if typ=="hyperbola":p=tuple(2*x/(1-t) for x in a)+((1+t)/(1-t),)
            X=p+(F(1),);X=mv(T,X)
            assert X[-1]==1 and dot(X,mv(Sp,X))==0
            G=mv(neg(Sp),X);N=G[:-1]
            assert G[-1]==-dot(N,X[:-1])
            Q=[tuple(row[:d]) for row in Sp[:d]]
            # Tangent basis v_i perpendicular to N, rational; compute
            # determinant of tangent restriction in orthonormal frame by Gram ratio.
            j0=next(i for i,x in enumerate(N) if x)
            V=[]
            for j in range(d):
                if j==j0:continue
                v=[F(0)]*d;v[j]=1;v[j0]=-N[j]/N[j0]
                assert dot(N,v)==0;V.append(tuple(v))
            gram=[[dot(a,b) for b in V] for a in V]
            tan=[[dot(a,mv(Q,b)) for b in V] for a in V]
            assert det(gram)>0 and det(tan)>0
            assert all(det([r[:i] for r in tan[:i]])>0 for i in range(1,d))
            assert dot(N,N)*det(tan)==det(gram)
            curvature+=1;quadric+=1;fs.append((X,G))
        for (X,G),(Y,H) in combinations(fs,2):
            assert cross_rel(X,Y,G,H)
            quadpairs+=1
# Exact finite step-graphon K_{k,2} Jensen checks.
graphon=0
for k,n in product(range(2,8),range(2,8)):
    for _ in range(5):
        p=[F(i+1,n*(n+1)//2) for i in range(n)]
        f=[[rng.randrange(2) for j in range(n)] for i in range(n)]
        beta=sum(p[i]*p[j]*f[i][j] for i,j in product(range(n),repeat=2))
        t=sum(p[y]*p[z]*sum(p[x]*f[x][y]*f[x][z] for x in range(n))**k for y,z in product(range(n),repeat=2))
        assert t>=beta**(2*k)
        graphon+=1
print("MATCH",abstract,recover,nontrans,edges,quadric,curvature,quadpairs,graphon)
