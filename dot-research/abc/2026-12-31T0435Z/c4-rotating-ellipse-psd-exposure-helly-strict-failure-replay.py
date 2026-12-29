from fractions import Fraction as F
from itertools import combinations
from math import isqrt
from random import Random

def mat(a,b):return ((a,b),(b,-a))
I=((F(1),F(0)),(F(0),F(1)))
AV=[mat(F(1),F(0)),mat(F(-3,5),F(4,5)),mat(F(-3,5),F(-4,5))]
def msum(A,B,a=1,b=1):return tuple(tuple(a*x+b*y for x,y in zip(row,srow)) for row,srow in zip(A,B))
def trprod(A,B):return sum(A[i][j]*B[j][i] for i in range(2) for j in range(2))
def det(A):return A[0][0]*A[1][1]-A[0][1]*A[1][0]
def mv(A,x):return tuple(sum(a*b for a,b in zip(row,x)) for row in A)
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def norm(Q,x):return dot(x,mv(Q,x))
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def mul(x,t):return tuple(a*t for a in x)
Q=[I]+[msum(I,A,F(19,20),F(9,10)) for A in AV]
for A,q in zip(AV,Q[1:]):
    assert det(A)==-1 and msum(A,A,F(1,2),F(1,2))==A
    assert det(q)==F(37,400) and q[0][0]+q[1][1]==F(19,10)
    assert q[0][0]>0
M=[msum(I,I,F(1,4),F(1,4))]+[msum(I,A,F(10,37),F(10,37)) for A in AV]
for i,m in enumerate(M):
    assert det(m)>=0 and m[0][0]>=0 and m[1][1]>=0
    for j,q in enumerate(Q):assert trprod(q,m)==1 if i==j else trprod(q,m)<1
# Strictly positive definite exposure, not merely rank one.
for i,m in enumerate(M):
    m=msum(m,I,1,F(1,1000));m=msum(m,I,1/trprod(Q[i],m),0)
    assert det(m)>0 and m[0][0]>0
    assert all(trprod(q,m)==1 if i==j else trprod(q,m)<1 for j,q in enumerate(Q))
V=[(A[0][0],A[0][1]) for A in AV]
# triangle convex halfspaces, each contains exact disk radius 4/9.
walls=[((F(1),F(2)),F(1)),((F(1),F(-2)),F(1)),((F(-1),F(0)),F(3,5))]
for n,b in walls:
    assert all(dot(n,v)<=b for v in V)
    assert sum(dot(n,v)==b for v in V)==2
    assert F(4,9)**2*dot(n,n)<b*b
assert F(27,20)>F(4,3) and F(4,1)/F(27,20)/3==F(80,81)<1
direction_checks=0
for x in range(-64,65):
    for y in range(-64,65):
        if not(x or y):continue
        p=(F(x),F(y))
        assert max(norm(q,p) for q in Q[1:])>=F(27,20)*dot(p,p)
        direction_checks+=1
# Construct actual flat triangle groups on metrics' isolated large eigenvectors.
root=lambda a,K:F(isqrt((a.numerator<<(2*K))//a.denominator),1<<K)
def triple(Q,e,h,K=144):
    perp=(-e[1],e[0])
    assert dot(e,mv(Q,perp))==0
    z=mul(e,root(1/norm(Q,e),K)); w=mul(perp,root(1/norm(Q,perp),K))
    tr=lambda x,y:add(mul(z,x),mul(w,y))
    L=1-h*h/64;d=h*h/(4*L);y=h/4+d*d/(2*h)
    bc=y/h;ba=(1-d*bc/L)/2;bb=1-ba-bc
    bary=(ba,bb,bc); assert min(bary)>0
    P=[tr(-L,0),tr(L,0),tr(L-d,h)]
    C=[tr(h*h,0),tr(-d/2,h/2),tr(0,0)]
    mean=tuple(sum(a*p[k] for a,p in zip(bary,P)) for k in range(2))
    M=sum(a*norm(Q,sub(p,mean)) for a,p in zip(bary,P))
    assert M>1
    return P,C
E=[(F(1),F(0)),(F(1),F(2)),(F(1),F(-2))]
for i,(e,q) in enumerate(zip(E,Q[1:])):
    assert norm(q,e)==F(37,20)*dot(e,e)
    assert all(norm(r,e)<norm(q,e) for j,r in enumerate(Q) if j!=i+1)
for pow in range(4,30):
    h=F(1,2**pow)
    T=[triple(q,e,h) for q,e in zip(Q[1:],E)]
    P=sum((a for a,b in T),[]);C=sum((b for a,b in T),[])
    if all(norm(Q[1+i//3],sub(p,C[i]))<1 for i in range(9) for j,p in enumerate(P) if j!=i):break
else:raise AssertionError
assert len(set(P))==9
def solve2(a,b,c,d,x,y):
    D=a*d-b*c;assert D
    return ((d*x-b*y)/D,(a*y-c*x)/D)
# Independent exact circumcenter, support barycentric weights, actual radius.
def circle(T,Q,P):
    a,b,c=T;D=sub(b,a);E=sub(c,a);r=mv(Q,D);s=mv(Q,E)
    R=F(1,2)*(norm(Q,b)-norm(Q,a));S=F(1,2)*(norm(Q,c)-norm(Q,a))
    o=solve2(*r,*s,R,S)
    wb,wc=solve2(D[0],E[0],D[1],E[1],*sub(o,a));wa=1-wb-wc
    assert min(wa,wb,wc)>0
    k=norm(Q,sub(a,o));assert k>1
    assert all(norm(Q,sub(x,o))==k for x in T)
    assert all(norm(Q,sub(x,o))<=k for x in P)
    return k
for j,(q,(T,C0)) in enumerate(zip(Q[1:],T)):
    circle(T,q,P)
print("strict PSD exposures",16,"positive definite perturbation exposures",16)
print("rational inradius walls",3,"integer direction lower bounds",direction_checks)
print("true nine-point lower subpalette, h=2^-",pow,"strict deletion signs",72,"exact MEB obstructions",3)
print("PASS: covariance exposure strict failure, uniform Helly=9 not 12")
