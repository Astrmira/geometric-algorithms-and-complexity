#!/usr/bin/env python3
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
# Genuine first-resonance automorphism in integer axial basis; AA^T=diag(1/3,3).
C=((F(0),F(-1)),(F(1),F(2)))
Ci=inv(C)
assert mm(C,Ci)==((1,0),(0,1))
# physical trace in this gram convention is x+y.
def check_candidate(K,use_first):
    if use_first:
        x=3/K;y=K/3;W=gram(x,y)
        G=mm(trans(C),mm(W,C))  # true second metric on the original fixed base lattice
    else:
        x=1/K;y=K;W=G=gram(x,y)
    tx,ty,tu=components(G)
    assert tx*ty-3*tu*tu==1 and tx+ty==K+1/K
    R,nv,nc=true_radius(G)
    expected=first(K) if use_first else pminus(K)
    assert phi(x,y)==expected
    return R,nv,nc,G
tot=[0]*6
for K in map(F,[1,'6/5','3/2','17/10','9/5','91/50','37/20',2,'5/2',3,'7/2',4,'23/5']):
    # Both primitives give analytic upper bounds; check the selected minimum via the actual metric cell.
    t=threshold(K); chosen=t==first(K)
    R,nv,nc,G=check_candidate(K,chosen)
    assert R==t
    # Test other known primitive as upper witness; its actual cell can have smaller
    # radius if a third primitive is better, never smaller than the proven threshold.
    Ro,nvo,nco,Go=check_candidate(K,not chosen)
    assert t<=Ro<=(pminus(K) if chosen else first(K))
    tot[0]+=2;tot[1]+=nv+nvo;tot[2]+=nc+nco
    # Additional exact physical rotations of Q, not synthetic arbitrary W.
    local=0
    for r in [F(i,13) for i in range(-8,9)]+[F(1,31),F(5,37),F(13,41),F(2),F(5),F(12)]:
        c=(1-3*r*r)/(1+3*r*r);s=2*r/(1+3*r*r) # sine=sqrt(3)*s
        assert c*c+3*s*s==1
        x=K*c*c+3*s*s/K;y=3*K*s*s+c*c/K;u=(K-1/K)*c*s
        G=gram(x,y,u)
        assert det(G)==F(27,4)
        R,nv,nc=true_radius(G)
        assert R>=t
        tot[0]+=1;tot[1]+=nv;tot[2]+=nc
        # Physical transformed metric of a different actual primitive.
        W=mm(trans(Ci),mm(G,Ci));wx,wy,wu=components(W)
        H=K+1/K
        assert wx*wy-3*wu*wu==1 and wy==H/3-wx/9 and 3/K<=wx<=3*K
        exact_cubic=wx*((4*wx/3-H)**2+12)/16
        assert exact_cubic==phi(wx,wy,wu)
        deriv=F(16,3)*(wx-H/2)**2+12-H*H/3
        assert deriv>0
        assert exact_cubic>=first(K)
        tot[3]+=1;local+=1
    print('K',K,'threshold',t,'chosen','first' if chosen else 'zero','other_true',Ro,'rotations',local)
# Enumerate bounded integer lattice maps to independently audit first resonance
# and the exact arithmetic absence of intermediate singular values. The proof
# of the norm exclusions does not depend on this finite enumeration.
res={}
for a in range(-5,6):
 for b in range(-5,6):
  for c in range(-5,6):
   for d in range(-5,6):
    if a*d-b*c!=1:continue
    A=((F(a),F(b)),(F(c),F(d)))
    G=mm(trans(A),mm(gram(F(1),F(1)),A));x,y,u=components(G)
    N=F(3,4)*(x+y-2)
    assert N.denominator==1 and N>=0
    res[N]=res.get(N,0)+1;tot[4]+=1
    if N==1:
        # cos six times the physical high left axis = -1; use full inverse
        # right-axis metric and high-left frame via A A^T.
        G0=gram(F(1),F(1));Ainv=inv(A)
        # A A^T as a physical quadratic form in lattice basis:
        # Bphys^T Aphys Aphys^T Bphys = G0 A G0^-1 A^T G0.
        Gleft=mm(G0,mm(A,mm(inv(G0),mm(trans(A),G0))))
        x,y,u=components(Gleft)
        assert x*y-3*u*u==1 and x+y==F(10,3)
        # cos(2α)=(x-y)/(K-K^-1) with K=3; cos6α=4 cos²? cos3φ=4cos³φ−3cosφ
        c2=(x-y)/F(8,3)
        assert 4*c2**3-3*c2==-1
        tot[5]+=1
assert sorted(res)[:3]==[0,1,4]
assert (11+4*isqrt(7))*8 <= 169 # coarse lower is not enough; exact comparison next
assert 7>F(81,32)**2
print('totals true_Voronoi/vertices/cuts/actual_cubic/automorphisms/first_phase',*tot)
print('resonance counts first three',[(n,res[n]) for n in sorted(res)[:3]])
