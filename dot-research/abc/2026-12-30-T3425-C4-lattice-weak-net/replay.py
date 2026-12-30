from fractions import Fraction as Q
from math import floor,isqrt,gcd
from itertools import product
import random

def add(p,q):return tuple(x+y for x,y in zip(p,q))
def sub(p,q):return tuple(x-y for x,y in zip(p,q))
def sc(a,p):return tuple(a*x for x in p)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def det(p,q):return p[0]*q[1]-p[1]*q[0]
def nearest(x):return floor(x+Q(1,2))
def coordinates(z,u,v):
    D=det(u,v);return Q(det(z,v),D),Q(det(u,z),D)
def modhit(p,u,v,L,W,q):
    if W>L:u,v,L,W=v,u,W,L
    assert abs(det(u,v))==1 and q<=L*W//4 or q==1
    k=q.bit_length()-1
    l=min(L.bit_length()-1,k)
    w=k-l
    q1,q2=2**l,2**w
    assert q1>=q2 and q1<=L and q2<=W and q1*q2==q
    a=0 if u[0]%2 else 1;b=1-a
    assert u[a]%2
    inv=pow(u[a],-1,q1) if q1>1 else 0
    # i = -(p_a+j v_a)/u_a mod q1. Reduce its expression mod q2.
    i0=-p[a]*inv;i1=-v[a]*inv
    h0=p[b]+u[b]*i0;h1=v[b]+u[b]*i1
    j=(-h0*pow(h1,-1,q2))%q2 if q2>1 else 0
    i=(i0+i1*j)%q1
    assert i<L and j<W
    z=add(p,add(sc(i,u),sc(j,v)))
    assert z[a]%q1==0 and z[b]%q2==0
    return z,q1,q2

def geometry(n,c,a,b,U,kind):
    V=(-U[1],U[0])
    def inner(p,q):return dot(p,U)*dot(q,U)/(a*a)+dot(p,V)*dot(q,V)/(b*b)
    def norm(p):return inner(p,p)
    def inside(p):
        x,y=dot(sub(p,c),U),dot(sub(p,c),V)
        if kind=="ellipse":return (x/a)**2+(y/b)**2<=1
        return abs(x)<=a and abs(y)<=b
    u,v=(1,0),(0,1);iters=0
    while True:
        iters+=1
        if norm(v)<norm(u):u,v=v,u
        v=sub(v,sc(nearest(inner(u,v)/norm(u)),u))
        if norm(v)>=norm(u):break
    assert abs(det(u,v))==1 and abs(inner(v,u))<=norm(u)/2 and norm(u)<=norm(v)
    points=[]
    # all test bodies are within this box; the conservative radius a+b is used.
    assert all(a+b < x < n-(a+b) for x in c)
    for x,y in product(range(1,n+1),repeat=2):
        if inside((x,y)):points.append((x,y))
    s=len(points)
    assert s>=1
    if norm(v)>Q(1,16):
        rows={}
        for z in points:
            i,j=coordinates(z,u,v);assert i.denominator==j.denominator==1
            rows.setdefault(j,[]).append(i)
        assert len(rows)<=25
        j,I=max(rows.items(),key=lambda kv:len(kv[1]));I=sorted(I)
        assert I==list(range(int(I[0]),int(I[-1])+1))
        p=add(sc(int(I[0]),u),sc(int(j),v));L,W=len(I),1;branch="line"
    else:
        i,j=coordinates(c,u,v);p=add(sc(nearest(i),u),sc(nearest(j),v))
        ns=[1/(16*norm(z)) for z in (u,v)];L,W=[isqrt(x.numerator//x.denominator)+1 for x in ns];branch="box"
    assert L*W*512>=s
    corners=[add(p,add(sc(i,u),sc(j,v))) for i,j in product((0,L-1),(0,W-1))]
    assert all(inside(z) for z in corners)
    q=2**max(0,(s//2048).bit_length()-1)
    if q==1:z=p;q1=q2=1
    else:z,q1,q2=modhit(p,u,v,L,W,q)
    assert inside(z) and 1<=z[0]<=n and 1<=z[1]<=n
    assert q1*q2==q
    print(kind,n,"axes",a,b,"orientation",U,"points",s,"basis iterations",iters,"branch",branch,"progression",L,W,"dyadic",q1,q2,"hit",z)

for n,c,a,b,U,kind in (
 (220,(Q(110),Q(110)),Q(54),Q(35),(Q(3,5),Q(4,5)),"ellipse"),
 (220,(Q(110),Q(110)),Q(55),Q(32),(Q(5,13),Q(12,13)),"rectangle"),
 (120,(Q(60),Q(60)),Q(45),Q(1,12),(Q(3,5),Q(4,5)),"ellipse"),
 (120,(Q(60),Q(60)),Q(44),Q(1,30),(Q(5,13),Q(12,13)),"rectangle"),
 (100,(Q(50)+Q(1,5),Q(50)+Q(1,7)),Q(30),Q(3,2),(Q(20,29),Q(21,29)),"ellipse"),
 (160,(Q(80),Q(80)),Q(65),Q(2,3),(Q(7,25),Q(24,25)),"rectangle")):
    geometry(n,c,a,b,U,kind)

rng=random.Random(19843);count=0
for _ in range(5000):
    u,v=(1,0),(0,1)
    for j in range(8):
        v=add(v,sc(rng.randint(-9,9),u));u,v=v,u
    L=rng.randint(1,3000);W=rng.randint(1,3000)
    q=2**max(0,(L*W//4).bit_length()-1)
    p=(rng.randint(-9999,9999),rng.randint(-9999,9999))
    z,q1,q2=modhit(p,u,v,L,W,q)
    i,j=coordinates(sub(z,p),u,v)
    assert i.denominator==j.denominator==1 and 0<=i<L and 0<=j<W
    count+=1
print("independent actual unimodular dyadic modular-hit controls",count)
print("PASS: rational ellipse/box lattice extraction, actual hit, modular universal net.")

def solve_nested(A,p,qs):
    n=len(qs)
    if n==0:return [],[]
    q=qs[0]
    if q==1:
        assert all(x==1 for x in qs);return [0]*n,list(range(n))
    pivot=next(r for r in range(n) if A[r][0]%2)
    rest=[r for r in range(n) if r!=pivot]
    inv=pow(A[pivot][0],-1,q)
    B=[[A[r][j]-A[r][0]*inv*A[pivot][j] for j in range(1,n)] for r in rest]
    h=[p[r]-A[r][0]*inv*p[pivot] for r in rest]
    x,rows=solve_nested(B,h,qs[1:])
    x0=(-inv*(p[pivot]+sum(A[pivot][j+1]*x[j] for j in range(n-1))))%q
    return [x0]+x,[pivot]+[rest[r] for r in rows]

for d in range(2,8):
    checks=0
    for _ in range(500):
        U=[[int(i==j) for i in range(d)] for j in range(d)] # columns
        for __ in range(3*d):
            i,j=rng.sample(range(d),2);m=rng.randint(-13,13)
            U[i]=[x+m*y for x,y in zip(U[i],U[j])]
            if rng.randrange(2):U[i],U[j]=U[j],U[i]
        L=sorted((rng.randrange(1,500) for i in range(d)),reverse=True)
        prod=1
        for x in L:prod*=x
        k=max(0,(prod//(2**d)).bit_length()-1)
        rem=k;qs=[]
        for x in L:
            l=min(rem,x.bit_length()-1);qs.append(2**l);rem-=l
        assert rem==0 and qs==sorted(qs,reverse=True)
        p=[rng.randrange(-10**6,10**6) for i in range(d)]
        A=[list(row) for row in zip(*U)]
        I,rows=solve_nested(A,p,qs)
        z=[p[r]+sum(A[r][j]*I[j] for j in range(d)) for r in range(d)]
        assert len(set(rows))==d and all(0<=I[j]<L[j] for j in range(d))
        assert all(z[rows[j]]%qs[j]==0 for j in range(d))
        checks+=1
    print("dimension",d,"nested dyadic odd-pivot controls",checks)
print("PASS: general-dimensional exact nested-modulus elimination.")
