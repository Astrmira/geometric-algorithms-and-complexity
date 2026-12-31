from fractions import Fraction as F
from itertools import combinations,product
import random
R=random.Random(20261231)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,s):return tuple(s*x for x in a)
def bil(u,v):return u[0]*v[0],u[0]*v[1]+u[1]*v[0],u[1]*v[1]
def pencil(A,kind):
    a,b=A
    P=bil(a,a);Q=bil(a,b);R=bil(b,b)
    if kind==0:return sub(P,R),scale(Q,2)
    if kind==1:return scale(Q,-1),R
    return R,P
def sq(Q,u):return dot(Q,bil(u,u))
def grad(X,Q):
    u,v=X
    n=sub(scale(u,dot(Q,v)),scale(v,dot(Q,u)))
    return n[0]-n[2],n[1]
banks=[]
for _ in range(90):
    a=(F(R.randrange(-5,6)),F(R.randrange(-5,6)));b=(F(R.randrange(-5,6)),F(R.randrange(-5,6)))
    if not det(a,b):continue
    for kind in range(3):
        X=pencil((a,b),kind);C=cross(*X);assert any(C)
        D=C[0]*C[2]-C[1]**2
        if kind==0:
            assert D>0 and sq(C,a)==sq(C,b) and dot(C,bil(a,b))==0
        elif kind==1:
            assert D==0 and sq(C,b)==0 and sq(C,a)!=0
        else:
            assert D<0 and sq(C,a)==sq(C,b)==0
        banks.append((X,C,kind))
checks=0;collinear=0;same=0
for _ in range(12000):
    (X,C,_),(Y,D,_)=R.sample(banks,2)
    A=F(R.randrange(1,20),20);B=F(R.randrange(-7,8),20)
    Q=(A,B,1-A)
    if A*(1-A)<=B*B:continue
    if not any(dot(Q,u) for u in X) or not any(dot(Q,u) for u in Y):continue
    g=grad(X,Q);h=grad(Y,Q);assert any(g) and any(h)
    c=cross(C,D)
    assert (det(g,h)==0)==(dot(c,Q)==0)
    checks+=1
    if not any(c):same+=1
    elif dot(c,Q)==0:collinear+=1
# Force intersections on center-connecting lines when convex mix normalizes SPD
forced=0
for (X,C,kind),(Y,D,kind2) in combinations(banks,2):
    if kind!=0 or kind2!=0 or not any(cross(C,D)):continue
    Q=tuple((x/(C[0]+C[2])+y/(D[0]+D[2]))/2 for x,y in zip(C,D))
    assert Q[0]*Q[2]>Q[1]**2
    assert any(grad(X,Q)) and any(grad(Y,Q)) and det(grad(X,Q),grad(Y,Q))==0
    forced+=1
print("MATCH",len(banks),checks,collinear,same,forced)
