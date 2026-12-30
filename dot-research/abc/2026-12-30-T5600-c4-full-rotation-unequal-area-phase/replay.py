#!/usr/bin/env python3
# Exact actual planar Voronoi cells; all arithmetic in Fraction.
from fractions import Fraction as F
from math import isqrt
from functools import lru_cache
def mm(A,B):
    return tuple(tuple(sum(A[i][h]*B[h][j] for h in range(2)) for j in range(2)) for i in range(2))
def trans(A):return tuple(zip(*A))
def det(A):return A[0][0]*A[1][1]-A[0][1]*A[1][0]
def inv(A):
    q=det(A);return ((A[1][1]/q,-A[0][1]/q),(-A[1][0]/q,A[0][0]/q))
def gram(x,y,u=F(0)):
    # physical W=[[x,sqrt(3)u],[sqrt(3)u,y]]; columns of physical B are (sqrt(3),0),(sqrt(3)/2,3/2)
    return ((3*x,(3*x+9*u)/2),((3*x+9*u)/2,(3*x+9*y+18*u)/4))
def components(G):
    x=G[0][0]/3;u=(2*G[0][1]-3*x)/9;y=(4*G[1][1]-3*x-18*u)/9
    return x,y,u
def phi(x,y,u=F(0)):return x*((x+3*y)**2-36*u*u)/16
def pminus(K):return (3*K*K+1)**2/(16*K**3)
def first(K):return 3*(K*K+3)**2/(16*K**3)
def threshold(K):
    if K<=3:return min(pminus(K),first(K))
    else:
        assert 2<=K<=F(23,5)
        return first(K)
def norm(G,v):return G[0][0]*v[0]**2+2*G[0][1]*v[0]*v[1]+G[1][1]*v[1]**2
def dot(G,v,w):return v[0]*(G[0][0]*w[0]+G[0][1]*w[1])+v[1]*(G[1][0]*w[0]+G[1][1]*w[1])
def ceil_sqrt(q):
    m=isqrt(q.numerator//q.denominator)
    return m+(m*m<q)
def clip(P,G,w):
    n=norm(G,w)
    vals=[n-2*dot(G,p,w) for p in P];out=[]
    for p,q,h,j in zip(P,P[1:]+P[:1],vals,vals[1:]+vals[:1]):
        if h>=0:out.append(p)
        if (h<0<j) or (j<0<h):
            t=h/(h-j);out.append(tuple(a+(b-a)*t for a,b in zip(p,q)))
    return out
@lru_cache(None)
def true_radius(G):
    Tr=G[0][0]+G[1][1];d=det(G)
    assert d>0 and G[0][0]>0
    B=ceil_sqrt(2*Tr*Tr/d)+1
    # Start with square bigger than known true Voronoi cell by the rounding bound.
    L=F(B+1)
    P=[(-L,-L),(L,-L),(L,L),(-L,L)]
    V=[]
    for i in range(-B,B+1):
        for j in range(-B,B+1):
            w=(i,j)
            if w!=(0,0) and norm(G,w)<=2*Tr:V.append(w)
    V.sort(key=lambda w:norm(G,w))
    for w in V:
        P=clip(P,G,w);assert P
    # Every omitted vector has norm²>2Tr; all clipped vertices at radius²<=Tr/2
    # certify omitted halfplanes are redundant by Cauchy-Schwarz.
    R=max(norm(G,p) for p in P)
    assert R<=Tr/2
    assert all(2*dot(G,p,w)<=norm(G,w) for p in P for w in V)
    return R,len(P),len(V)
def pplus(K):return (K*K+3)**2/(16*K)
def upper(K):return pplus(K) if K*K<=3 else 9*(K+1/K)/16
G0=gram(F(1),F(1))
total=[0]*7
for K in map(F,[1,'6/5','3/2','17/10','7/4',2,3,4,5,8,12]):
    U=upper(K);longer=0;greatest=F(0)
    for r in [F(i,13) for i in range(-10,11)]+[F(0),F(1,3),F(1),F(2),F(5),F(12)]:
        c=(1-3*r*r)/(1+3*r*r);s=2*r/(1+3*r*r)
        assert c*c+3*s*s==1
        x=K*c*c+3*s*s/K;y=3*K*s*s+c*c/K;u=(K-1/K)*c*s
        G=gram(x,y,u);assert det(G)==F(27,4)
        R,nv,nc=true_radius(G);assert R<=U
        greatest=max(greatest,R)
        total[0]+=1;total[1]+=nv;total[2]+=nc
        # Independently inspect all possible shortest vectors using the Hermite
        # bound and the Euclidean smallest-eigenvalue lower bound 1/K.
        # Original squared norm=3(i²+ij+j²) >= 3/2(i²+j²).
        M=ceil_sqrt(2*K)+1
        vec=[(i,j) for i in range(-M,M+1) for j in range(-M,M+1) if (i,j)!=(0,0)]
        amin=min(norm(G,w) for w in vec)
        assert amin<=3
        near=min(norm(G0,w) for w in vec if norm(G,w)==amin)
        total[3]+=len(vec)
        if near>3:
            assert K>=3 and R<pminus(K)<=U
            longer+=1;total[4]+=1
        if r==0 and K*K<=3:assert R==U
    if K>=3:
        assert pminus(K)>max(F(9,4)/K+3*K/16,F(21,16))
    if K*K>=3:
        H=K+1/K;m=K+3/K;X=3/m
        assert m*m*(4*X*X-3*H*X+3)/3==6-2*K*K<=0
    print('K',K,'formula U',U,'tested orientations 27, max tested',greatest,'longer-shortest',longer)
# True physical rectangular extremizers with algebraic K but rational Gram.
# Low root x <= sqrt(3)/2; H determines the genuine eigenvalues.
C=((F(1),F(1)),(F(0),F(-1)))
for x in map(F,['43/50','3/4','2/3','1/2','1/3','1/4','1/10','1/20','1/100','1/1000']):
    assert x*x<F(3,4)
    H=(4*x*x+3)/(3*x)
    y=H-x;u=x/3
    assert x*y-3*u*u==1 and H>0 and H*H>=F(16,3)
    # The smaller root check, so this is precisely the first event.
    assert 4*x*x-3*H*x+3==0 and 8*x<3*H
    G=gram(x,y,u)
    D=mm(trans(C),mm(G,C))
    assert D==((3*x,0),(0,F(9,4)/x))
    # Independent physical rectangle cell: the four halfplanes from +/- unit
    # axes cut to [-1/2,1/2]^2 in this actual basis. Every other lattice vector's
    # halfplane holds there since for integer m,n we have |m|<=m², |n|<=n².
    P=[(F(-1),F(-1)),(F(1),F(-1)),(F(1),F(1)),(F(-1),F(1))]
    for w in [(1,0),(-1,0),(0,1),(0,-1)]:P=clip(P,D,w)
    assert set(P)=={(F(i,2),F(j,2)) for i in [-1,1] for j in [-1,1]}
    R=max(norm(D,p) for p in P);assert R==9*H/16
    total[5]+=4
    # Cross-check directly in the original non-diagonal Gram for moderate aspect.
    if x>=F(1,10):
        r,nv,nc=true_radius(G);assert r==R
        total[6]+=1
    print('rectangular extremizer x_r',x,'trace H',H,'actual radius²',R)
print('totals orientations/vertices/cuts/vector_checks/longer_shortest/rect_corners/full_rect_clips',*total)
