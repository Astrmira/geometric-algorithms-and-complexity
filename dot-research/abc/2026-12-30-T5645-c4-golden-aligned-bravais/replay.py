#!/usr/bin/env python3
from fractions import Fraction as F
from functools import total_ordering
@total_ordering
class A:
    def __init__(self,a=0,b=0):
        if isinstance(a,A):
            assert b==0; self.a=a.a;self.b=a.b
        else:self.a=F(a);self.b=F(b)
    def __hash__(x):return hash((x.a,x.b))
    def __repr__(x):return '(%s,%s)'%(x.a,x.b)
    def __add__(x,y):
        y=A(y);return A(x.a+y.a,x.b+y.b)
    __radd__=__add__
    def __neg__(x):return A(-x.a,-x.b)
    def __sub__(x,y):return x+-A(y)
    def __rsub__(x,y):return A(y)+-x
    def __mul__(x,y):
        y=A(y);return A(x.a*y.a+5*x.b*y.b,x.a*y.b+x.b*y.a)
    __rmul__=__mul__
    def inv(x):
        d=x.a*x.a-5*x.b*x.b;assert d
        return A(x.a/d,-x.b/d)
    def __truediv__(x,y):return x*A(y).inv()
    def __rtruediv__(x,y):return A(y)*x.inv()
    def __pow__(x,n):
        if n<0:return x.inv()**(-n)
        r=A(1)
        for _ in range(n):r*=x
        return r
    def sign(x):
        a,b=x.a,x.b
        if not b:return (a>0)-(a<0)
        if not a:return (b>0)-(b<0)
        if a>0 and b>0:return 1
        if a<0 and b<0:return -1
        return ((a*a>5*b*b)-(a*a<5*b*b))*(1 if a>0 else -1)
    def __eq__(x,y):
        y=A(y);return x.a==y.a and x.b==y.b
    def __lt__(x,y):return (x-A(y)).sign()<0
phi=A(F(1,2),F(1,2));sqrt5=A(0,1)
assert phi*phi==phi+1 and 1/phi==phi-1
def mm(X,Y):return tuple(tuple(sum(X[i][h]*Y[h][j] for h in range(2)) for j in range(2)) for i in range(2))
def trans(X):return tuple(zip(*X))
def det(X):return X[0][0]*X[1][1]-X[0][1]*X[1][0]
def dot(G,v,w):return v[0]*(G[0][0]*w[0]+G[0][1]*w[1])+v[1]*(G[1][0]*w[0]+G[1][1]*w[1])
def norm(G,v):return dot(G,v,v)
def clip(P,G,w):
    n=norm(G,w); H=[n-2*dot(G,p,w) for p in P];out=[]
    for p,q,v,z in zip(P,P[1:]+P[:1],H,H[1:]+H[:1]):
        if v>=0:out.append(p)
        if (v<0<z) or (z<0<v):
            t=v/(v-z);out.append(tuple(a+(b-a)*t for a,b in zip(p,q)))
    return out
def radius(G):
    Tr=G[0][0]+G[1][1];d=det(G);assert d>0
    B=1
    while B*B<2*Tr*Tr/d:B+=1
    B+=1
    L=A(B+1);P=[(-L,-L),(L,-L),(L,L),(-L,L)]
    V=[(i,j) for i in range(-B,B+1) for j in range(-B,B+1) if (i,j)!=(0,0) and norm(G,(i,j))<=2*Tr]
    V.sort(key=lambda w:norm(G,w))
    for w in V:
        P=clip(P,G,w);assert P
    R=max(norm(G,p) for p in P)
    assert R<=Tr/2 and all(2*dot(G,p,w)<=norm(G,w) for p in P for w in V)
    # All omitted lattice cuts cannot matter by norm bound and Cauchy-Schwarz.
    return R,len(P),len(V)
def Ggold(x):
    a=x/phi+phi/x;b=phi*x+1/(phi*x);d=x-1/x
    return ((a,d),(d,b))
C=((A(0),A(1)),(A(1),A(1)));Ci=((A(-1),A(1)),(A(1),A(0)))
assert mm(C,Ci)==((1,0),(0,1))
tot=[0]*5
for x in [A(1), A(F(6,5)), A(F(3,2)),phi,A(F(7,4)),A(2),A(F(5,2)),phi**2]:
    assert 1<=x<=phi**2
    G=Ggold(x);aa=G[0][0];bb=G[1][1];d=G[0][1]
    assert det(G)==5 and 0<=d<=aa and d<=bb
    p=aa*bb*(aa+bb-2*d)/20
    assert p==(x*x+x**(-2)+3)*(x/phi**3+phi**3/x)/20
    assert p<=sqrt5/2
    if x==1 or x==phi**2:assert p==sqrt5/2
    else:assert p<sqrt5/2
    for j in [-2,-1,0,1,2]:
        Y=Ggold(x*phi**(2*j))
        assert mm(trans(C),mm(Y,C))==Ggold(x*phi**(2*(j+1)))
        r,nv,nc=radius(Y);assert r==p
        tot[0]+=1;tot[1]+=nv;tot[2]+=nc
    print('golden period x',x,'actual R²',p,'five periods exact')
# Exact square orientation next deformed rectangle; test rational and golden q.
for q in list(map(A,map(F,['1/5','1/3','1/2','3/5','61/100','618/1000','619/1000','2/3','3/4','9/10'])))+[1/phi]:
    assert 0<q<1
    E2=(1+q)/(q*(1-q))
    # Gram multiplied by positive E (thus det scaled by E²).
    a=(E2+q*q)/(1+q*q);b=(q*q*E2+1)/(1+q*q);d=q*(E2-1)/(1+q*q)
    G=((a,d),(d,b))
    assert det(G)==E2 and d==b and a>=b
    V=((A(0),A(1)),(A(1),A(-1)))
    B=mm(trans(V),mm(G,V))
    assert B==((b,0),(0,a-b)) and b*(a-b)==E2
    R,nv,nc=radius(G)
    assert R==a/4
    assert 4*R*R>=E2
    if q==1/phi:
        assert 4*R*R==E2 and b*b==E2 and q*q+q==1
    else:
        assert 4*R*R>E2 and b*b!=E2
    assert q**4+q**3+q-1==(q*q+1)*(q*q+q-1)
    tot[3]+=1;tot[4]+=nc
    print('next actual rectangle q',q,'scaled radius excess square certificate',4*R*R-E2)
print('totals true golden Voronoi/vertices/cuts/actual next rectangles/cuts',*tot)
