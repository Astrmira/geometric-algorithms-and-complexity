#!/usr/bin/env python3
from math import isqrt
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
        y=A(y);return A(x.a*y.a+3*x.b*y.b,x.a*y.b+x.b*y.a)
    __rmul__=__mul__
    def inv(x):
        d=x.a*x.a-3*x.b*x.b;assert d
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
        return ((a*a>3*b*b)-(a*a<3*b*b))*(1 if a>0 else -1)
    def __eq__(x,y):
        y=A(y);return x.a==y.a and x.b==y.b
    def __lt__(x,y):return (x-A(y)).sign()<0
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
from math import gcd,floor,sqrt
from random import Random
from itertools import product
rng=Random(20261230);sqrt3=A(0,1)
def afloor(x):
 x=A(x);j=floor(float(x.a)+sqrt(3)*float(x.b))
 while x<j:j-=1
 while x>=j+1:j+=1
 return j
def nr(x):return afloor(x+F(1,2))
def torus(x):return x-afloor(x)
def add(v,w):return tuple(a+b for a,b in zip(v,w))
def sub(v,w):return tuple(a-b for a,b in zip(v,w))
def mul(t,v):return tuple(t*a for a in v)
def dot2(v,w):return sum(a*b for a,b in zip(v,w))
def cross(v,w):return v[0]*w[1]-v[1]*w[0]
def n2(v):return dot2(v,v)
def lin(v,w,i,j):return add(mul(i,v),mul(j,w))
def gap(vals):
 z=sorted(set(torus(x) for x in vals))
 return max([b-a for a,b in zip(z,z[1:])]+[1+z[0]-z[-1]])
def bez(a,b):
 aa,bb=abs(a),abs(b);x0,y0,x1,y1=1,0,0,1
 while bb:
  q=aa//bb;aa,bb=bb,aa-q*bb;x0,x1=x1,x0-q*x1;y0,y1=y1,y0-q*y1
 assert aa==1
 return (x0 if a>=0 else -x0,y0 if b>=0 else -y0)
def phys(v,w,u):return lin(v,w,u[0],u[1])
from math import isqrt
r=1/sqrt3
stocks=[
 ('triangular3',A(F(1,2)),sqrt3/2,[(A(0),A(0)),(1-r,2*r-1),(r,r)]),
 ('rational6',A(F(771,10000)),A(F(13357,10000)),[(A(F(x,10000)),A(F(y,10000))) for x,y in [(0,0),(7755,6648),(5524,1677),(4893,5031),(2245,3354),(4387,8325)]]),
 ('rational7',A(F(409278,10**6)),A(F(913831,10**6)),[(A(F(x,10**6)),A(F(y,10**6))) for x,y in [(0,0),(676898,341284),(599604,843908),(142155,673289),(458297,171036),(287060,871565),(835584,504154)]])
]
def prime(q):return q>=2 and all(q%d for d in range(2,isqrt(q)+1))
def dproj(d,M):return gap([d[0]*y-d[1]*x for x,y in M])
tot=[0]*7
for name,u,h,M in stocks:
    m=len(M);assert len(set(M))==m and A(0)<=u<=F(1,2) and h*h+u*u>=1
    def l2(d):return (d[0]+d[1]*u)**2+(d[1]*h)**2
    DD=[(i,j) for i,j in product(range(-2*m,2*m+1),repeat=2) if gcd(i,j)==1 and l2((i,j))<=m*m]
    vals=[(h*h*dproj(d,M)**2/l2(d),d) for d in DD]
    G2,dmax=max(vals);assert G2>=h*h/(m*m)
    cost=m*m*G2/(4*h)
    if m==6:assert cost==F(24235061013,71601556000)
    elif m==7:assert cost==F(1550979479803223799,4736158311380000000)
    else:assert cost==3*(sqrt3/2-F(3,4))
    crit=[d for d in DD if l2(d)*G2<=h*h]
    assert dmax in crit
    H=max(abs(d[0]) for d in crit)+1
    vv=[(H+j,1) for j in range(1,m+1)]
    assert abs(cross(vv[0],vv[1]))==1
    detmax=max(abs(cross(d,v)) for d in crit for v in vv)
    assert all(cross(d,v)!=0 for d in crit for v in vv)
    tot[0]+=len(DD)
    print('actual base',name,'m',m,'max G²',G2,'m*c',cost,'critical directions',len(crit),'cycle det ceiling',detmax)
    primes=[q for q in range(max(2,detmax+1),max(2,detmax+1)+200) if prime(q)][:2]
    for n in primes:
        assert len(primes)==2 and all(cross(d,v)%n!=0 for d in crit for v in vv)
        P=[(torus((p[0]+i*v[0])/n),torus((p[1]+i*v[1])/n)) for p,v in zip(M,vv) for i in range(n)]
        assert len(set(P))==m*n
        for d in crit:
            assert dproj(d,P)==dproj(d,M)/n
            assert h*h*dproj(d,P)**2/l2(d)<=G2/(n*n)
            tot[1]+=1
        assert h*h*dproj(dmax,P)**2/l2(dmax)==G2/(n*n)
        long=[(vv[0][0]+n,1),(vv[1][0]+n,1)]
        for it in range(50):
            i,j=rng.randrange(-3*n,3*n+1),rng.randrange(-3*n,3*n+1)
            if gcd(i,j)==1 and l2((i,j))*G2>h*h:long.append((i,j))
        for d in long:
            assert gcd(*d)==1 and l2(d)*G2>h*h
            assert any(cross(d,v)%n!=0 for v in vv[:2])
            assert dproj(d,P)<=F(1,n)
            assert h*h*dproj(d,P)**2/l2(d)<G2/(n*n)
            if any(cross(d,v)%n==0 for v in vv):tot[6]+=1
            tot[2]+=1
        tot[3]+=len(P);tot[4]+=1;tot[5]+=1
        print('lift prime',n,'true distinct motif',len(P),'exact max equality',G2/(n*n),'long control count',len(long))
print('totals base finite directions/critical equality tests/long checks/lift residues/lifts/max equalities/long degenerate-cycle controls',*tot)
