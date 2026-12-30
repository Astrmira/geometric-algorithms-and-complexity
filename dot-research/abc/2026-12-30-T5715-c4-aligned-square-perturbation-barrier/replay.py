#!/usr/bin/env python3
from fractions import Fraction as F
from random import Random
from itertools import product
rng=Random(20261230)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def orient(a,b,c):return cross(sub(b,a),sub(c,a))
def norm(v):return v[0]**2+v[1]**2
def nG(x,v):return x*v[0]*v[0]+v[1]*v[1]
def area(P):return sum(cross(p,q) for p,q in zip(P,P[1:]+P[:1]))/2
def solve_power(a,b,c):
    d=cross(a,b);assert d>0
    u=cross(c,b)/d;v=cross(a,c)/d
    A=c[0]**2-u*a[0]**2-v*b[0]**2
    B=c[1]**2-u*a[1]**2-v*b[1]**2
    assert A
    return A,B
def center(x,a,b):
    # Solve the actual scaled metric circle through 0,a,b.
    m00=2*x*a[0]; m01=2*a[1];m10=2*x*b[0];m11=2*b[1]
    d=m00*m11-m01*m10;assert d>0
    U=nG(x,a); V=nG(x,b)
    O=((U*m11-m01*V)/d,(m00*V-U*m10)/d)
    return O,nG(x,O)
r=F(21,20);lo=r**(-4);hi=r**4
assert lo<1<hi
counts=[0]*7
for co,si in [(F(3,5),F(4,5)),(F(5,13),F(12,13)),(F(20,29),F(21,29)),(F(8,17),F(15,17))]:
 assert co*co+si*si==1 and 2*co*si>=F(1,2)
 for stock in range(5):
    N=5
    W={(i,j):(F(rng.randint(-3,3),5000),F(rng.randint(-3,3),5000)) for i,j in product(range(N),repeat=2)}
    assert all(norm(w)<F(1,10**6) for w in W.values())
    def p(i,j):
        return add((i*co-j*si,i*si+j*co),W[i%N,j%N])
    ars=[];roots=set();largest=None;min_gap=None
    for i,j in product(range(N),repeat=2):
        P=[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)]
        assert all(orient(P[k],P[(k+1)%4],P[(k+2)%4])>0 for k in range(4))
        a,b,c=sub(P[1],P[0]),sub(P[3],P[0]),sub(P[2],P[0])
        A,B=solve_power(a,b,c)
        assert (A*lo+B)*(A*hi+B)<0
        x=-B/A;assert lo<x<hi;roots.add(x)
        O,R2=center(x,a,b)
        assert all(nG(x,sub(v,O))==R2 for v in [(F(0),F(0)),a,b,c])
        assert R2*R2<x # radius < 1 in normalized metric
        ar=area(P);assert ar>0 and 4*R2*R2>=x*ar*ar
        for ii,jj in product(range(i-3,i+5),range(j-3,j+5)):
            if ii in (i,i+1) and jj in (j,j+1):continue
            v=sub(p(ii,jj),P[0]);gap=nG(x,sub(v,O))-R2
            assert gap>0
            min_gap=gap if min_gap is None else min(min_gap,gap)
            counts[1]+=1
        ars.append(ar)
        if largest is None or ar>largest[0]:largest=(ar,x,R2)
        counts[0]+=1;counts[3]+=4
    assert sum(ars)==N*N
    assert len(roots)>1
    counts[2]+=len(roots);counts[4]+=1
    ar,x,R2=largest;assert ar>=1
    # Scale just past sqrt2: this actual perturbation stock then has density <1/2,
    # and an actually empty ellipse at a certified metric parameter.
    a=F(99,70);assert a*a>2
    assert a**4*R2*R2>x
    counts[5]+=1
    if len(roots)==N*N:counts[6]+=1
    print('stock',co,si,stock,'actual cells',N*N,'distinct cyclic parameters',len(roots),
          'min-gap positive',min_gap>0,'period area',sum(ars),'density-below-half empty yes')
print('totals true cyclic cells/other-site powers/distinct roots/cyclic-corner checks/period areas/explicit strict empty queries/all-distinct stocks',*counts)
