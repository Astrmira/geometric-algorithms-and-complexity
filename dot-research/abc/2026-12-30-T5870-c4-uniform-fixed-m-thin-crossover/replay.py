#!/usr/bin/env python3
from fractions import Fraction as F
from math import gcd,isqrt
from random import Random
from itertools import product
rng=Random(20261230)
def dot(x,y):return x[0]*y[0]+x[1]*y[1]
def cross(x,y):return x[0]*y[1]-x[1]*y[0]
def norm(x):return dot(x,x)
def mul(t,x):return (t*x[0],t*x[1])
def add(x,y):return (x[0]+y[0],x[1]+y[1])
def sub(x,y):return (x[0]-y[0],x[1]-y[1])
def nr(x):return (x+F(1,2)).numerator//(x+F(1,2)).denominator
def bez(a,b):
    aa,bb=abs(a),abs(b)
    x0,y0,x1,y1=1,0,0,1
    while bb:
        q=aa//bb;aa,bb=bb,aa-q*bb;x0,x1=x1,x0-q*x1;y0,y1=y1,y0-q*y1
    assert aa==1
    return (x0 if a>=0 else -x0,y0 if b>=0 else -y0)

def gap(z):
    z=sorted(set(x%1 for x in z))
    return max([b-a for a,b in zip(z,z[1:])]+[1+z[0]-z[-1]])
def cf(alpha,Q):
    neg=alpha<0
    u,v=abs(alpha.numerator),alpha.denominator
    p0,p1,q0,q1=0,1,1,0
    while v:
        k=u//v
        p,q=k*p1+p0,k*q1+q0
        if q>Q:break
        p0,p1,q0,q1=p1,p,q1,q
        u,v=v,u%v
    if neg:p1=-p1
    assert 1<=q1<=Q and abs(p1)<=q1 and abs(q1*alpha-p1)<=F(1,Q)
    assert gcd(p1,q1)==1
    return p1,q1
stocks=[]
for n in (1,2,4,8,16,32):
    M=[(F(j,n),F(0)) for j in range(n)]+[(F(0),F(j,n)) for j in range(1,n)]
    stocks.append(('square%d'%n,F(0),F(1),M,F(1,n*n)))
stocks.append(('rational7',F(409278,10**6),F(913831,10**6),[(F(x,10**6),F(y,10**6)) for x,y in [(0,0),(676898,341284),(599604,843908),(142155,673289),(458297,171036),(287060,871565),(835584,504154)]],None))
tot=[0,0,0,0,0];W=10**12
for name,s,h,M,G2_hint in stocks:
    m=len(M);assert h*h+s*s>=1 and 0<=s<=F(1,2) and h*h>=F(3,4)
    def phys(i,j):return (i+j*s,j*h)
    def projection(i,j):return gap([i*y-j*x for x,y in M])
    def witness(c,v,w):
        uc=cross(v,c)/h; opts=[]
        for p0 in P:
            u1=cross(v,p0)/h
            row=nr(uc-u1)
            pp=add(p0,mul(row,w))
            tang=nr(dot(sub(c,pp),v)/norm(v))
            p=add(pp,mul(tang,v));d=sub(p,c)
            opts.append((cross(v,d)**2/norm(v),norm(d),p))
        dn,dr,p=min(opts)
        assert dn<=G2/4 and dot(v,sub(p,c))**2/norm(v)<=norm(v)/4
        return p
    rangeD=range(-2*m,2*m+1)
    DD=[(i,j) for i,j in product(rangeD,repeat=2) if gcd(i,j)==1 and norm(phys(i,j))<=m*m]
    G2=max(h*h*projection(i,j)**2/norm(phys(i,j)) for i,j in DD)
    # Every omitted direction has l>m and hence width <= h/m <= G.
    assert G2>=h*h/(m*m)
    if G2_hint is not None:assert G2==G2_hint
    assert m*m*G2/(4*h)<4 and G2<F(256,m*m) and h<16
    tot[0]+=len(DD)
    Ghi=F(isqrt(G2.numerator*W*W//G2.denominator)+1,W)
    assert Ghi*Ghi>G2 and (Ghi-F(1,W))**2<=G2
    P=[phys(x,y) for x,y in M]
    ct=0;qmax=0;maxpower=0
    dirs={F(j,17) for j in range(-34,35)}|{F(rng.randrange(-10**7,10**7),rng.randrange(10**6,10**7)) for _ in range(40)}
    for L in (1,2,4):
        K=24000*m*m*L**3;eps=F(1,m*L*L);Q=460*m*L*L
        assert K*K*eps**3==24000**2*m and K*K*eps**3>11986**2*m
        assert F(1,W)<eps/100
        b=Ghi/2+eps;r=Ghi/2+eps/2
        assert b*b-r*r>eps/(4*m)
        assert K*K*(b*b-r*r)>(13*Q)**2
        assert 0<=m*b*b/h-m*G2/(4*h)<34*eps
        tot[1]+=1
        for t in dirs:
            u=((1-t*t)/(1+t*t),2*t/(1+t*t));n=(-u[1],u[0])
            eta=(u[0]-s*u[1]/h,u[1]/h);k=int(abs(eta[1])>abs(eta[0]))
            p,q=cf(eta[1-k]/eta[k],Q)
            i,j=(p,q) if k else (q,p);v=phys(i,j)
            if dot(v,u)<0:i,j=-i,-j;v=mul(-1,v)
            x,y=bez(i,j);w=phys(-y,x)
            assert cross(v,w)==h and 1<=norm(v)<(18*Q)**2
            assert cross(u,v)**2<F(17**2,Q*Q)
            qmax=max(qmax,q);tot[2]+=1
            if q>1000:tot[3]+=1
            for c in [(F(0),F(0)),phys(F(1,2),F(1,2)),phys(F(rng.randrange(1001),1000),F(rng.randrange(1001),1000))]:
                point=witness(c,v,w);d=sub(point,c);err=dot(n,d)**2
                power=err/b**2+dot(u,d)**2/(K*b)**2
                assert norm(d)<(13*Q)**2 and err<r*r and power<1
                maxpower=max(maxpower,power);ct+=1
    tot[4]+=ct
    print(name,'motif',m,'exact G^2',G2,'primitive bank',len(DD),'witnesses',ct,'max denominator',qmax,'max actual power <',float(maxpower))
print('totals primitive controls / parameter-density bounds / direction controls / denominator >1000 / strict open ellipse witnesses:',*tot)
