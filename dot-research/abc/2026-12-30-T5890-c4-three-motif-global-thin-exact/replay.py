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

from math import gcd,floor,sqrt
from itertools import product,permutations
from random import Random
rng=Random(20261230);sqrt3=A(0,1);h0=sqrt3/2;H=6*sqrt3-9;cstar=H/12;r=1/sqrt3;t=1-r
assert H*H<2 and 187**2<3*108**2
assert cstar==3*h0*t*t/4 and (3+sqrt3)*t==2 and 1-sqrt3*t==3*t-1
assert (2+sqrt3+1)*t==2
assert 1/(t*t)<7 and t<F(1,2)
assert H*H/9+F(1,36)<F(1,4)
assert t<F(3,7) and F(23,12)<2
def afloor(x):
 x=A(x);j=floor(float(x.a)+sqrt(3)*float(x.b))
 while x<j:j-=1
 while x>=j+1:j+=1
 return j
def mod(x):return x-afloor(x)
def agap(vals):
 z=sorted(set(mod(x) for x in vals))
 return max([b-a for a,b in zip(z,z[1:])]+[1+z[0]-z[-1]])
def fgap(vals):
 z=sorted(set(x%1 for x in vals))
 return max([b-a for a,b in zip(z,z[1:])]+[1+z[0]-z[-1]])
W=10**15
def ru(q):
    return F(isqrt(q.numerator*W*W//q.denominator)+1,W)
shape=0;cbtot=[0,0,0,0];prim=0
for iy,ix in product(range(87,140),range(51)):
    h=F(iy,100);u=F(ix,100)
    if A(h)>H or h*h+u*u<1:continue
    B2=h*h+u*u;C2=h*h+(1-u)**2;D2=h*h+(1+u)**2
    a2=H/(9*h)
    assert B2*a2<F(1,4)
    assert a2*(ru(C2)+1+2*ru(B2))**2<4
    assert a2*(ru(D2)+ru(C2)+2)**2<4
    shape+=1
print('exact reduced rational scalar shapes',shape,'and exact critical endpoint')
for inds in permutations(range(3)):
    X,Y,Z=[tuple(1-2*t if i==j else t for i in range(3)) for j in inds]
    M=[(A(0),A(0)),(X[0],Y[0]),(X[0]+X[1],Y[0]+Y[1])]
    assert len(set(M))==3
    assert all(X[i]+Y[i]+Z[i]==1 for i in range(3))
    for l in ((1,0),(0,1),(-1,1)):
        assert agap([l[0]*y-l[1]*x for x,y in M])==t
    for l in ((1,1),(-1,2),(-2,1)):
        assert agap([l[0]*y-l[1]*x for x,y in M])==sqrt3*t
    G2=h0*h0*t*t
    for i,j in product(range(-6,7),repeat=2):
        if gcd(i,j)!=1:continue
        l2=i*i+i*j+j*j
        g=agap([i*y-j*x for x,y in M])
        assert h0*h0*g*g/l2<=G2
        if l2 in (1,3):assert h0*h0*g*g/l2==G2
        prim+=1
    assert 3*G2/(4*h0)==cstar
print('actual three-site equality Latin motifs',6,'signed primitive controls',prim)
# Construct real rational stocks, then analyze physical projections; no
# hypothetical independent gap vectors substituted for site positions.
stocks=[(F(0),F(1)),(F(1,4),F(1)),(F(2,5),F(19,20)),(F(1,2),F(9,10)),(F(1,2),F(5,4)),(F(1,7),F(13,10))]
for u,h in stocks:
    assert u*u+h*h>=1
    Dlist=[(i,j,(i+j*u)**2+(j*h)**2) for i,j in product(range(-6,7),repeat=2) if gcd(i,j)==1 and (i+j*u)**2+(j*h)**2<=9]
    n=73
    for rep in range(500):
        # Random gap triples, then reject only when small cycle condition fails.
        i,j=sorted(rng.sample(range(1,n),2));x=[F(i,n),F(j-i,n),F(n-j,n)]
        k,l=sorted(rng.sample(range(1,n),2));y=[F(k,n),F(l-k,n),F(n-l,n)]
        same=rep%2==0
        M=[(F(0),F(0)),(x[0],(y[0] if same else -y[0])%1),(x[0]+x[1],((y[0]+y[1]) if same else -(y[0]+y[1]))%1)]
        G2=max(h*h*fgap([i0*b-j0*a for a,b in M])**2/l2 for i0,j0,l2 in Dlist)
        assert G2>=h*h/9
        assert A(3*G2/(4*h))>cstar
        cbtot[0]+=1;cbtot[1]+=len(Dlist)
        if max(x+y)>=F(1,2):continue
        diff=[a-b for a,b in zip(x,y)];diam=max(abs(d) for d in diff)
        a=[F(0),diff[0],diff[0]+diff[1]]
        assert max(a)-min(a)==diam and diam<F(1,2)
        actual=fgap([a0-b0 if same else a0+b0 for a0,b0 in M])
        assert actual>=1-diam
        if same:
            z=[1-a-b for a,b in zip(x,y)]
            assert min(z)>0 and sum(z)==1 and max(z)==fgap([a0+b0 for a0,b0 in M])
            assert all(a-b<=max(x)+2*max(y)-1 and b-a<=max(y)*2+max(z)-1 for a,b in zip(x,y))
            cbtot[2]+=1
        else:
            assert all(a-b<=max(x)+2*max(y)-1 and b-a<=max(y)+2*max(x)-1 for a,b in zip(x,y))
            cbtot[3]+=1
print('actual rational nontriangular motifs / true primitive projection tests / same-order gap tests / opposite-order gap tests',*cbtot)
