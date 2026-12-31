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

def floor(x):return x.numerator//x.denominator
tot=[0,0,0,0,0,0,0]
for name,s,h,M,G2_hint in stocks:
    m=len(M);assert h*h+s*s>=1 and 0<=s<=F(1,2) and h*h>=F(3,4)
    def phys(i,j):return (i+j*s,j*h)
    def projection(i,j):return gap([i*y-j*x for x,y in M])
    def witness(c,v,w,u,n):
        uc=cross(v,c)/h; opts=[]
        for p0 in P:
            row=nr(uc-cross(v,p0)/h)
            pp=add(p0,mul(row,w))
            dn=cross(v,sub(pp,c))**2/norm(v)
            opts.append((dn,pp))
        d02,pp=min(opts)
        assert d02<=G2/4
        a=dot(sub(c,pp),v)/norm(v)
        d0=cross(v,sub(pp,c))*dot(u,v)/norm(v)
        sign=dot(n,v)*d0
        k=floor(a) if sign>=0 else -floor(-a)
        p=add(pp,mul(k,v));d=sub(p,c)
        ang=dot(v,d)*dot(n,v)/norm(v)
        assert abs(dot(v,d))<=norm(v) and d0*ang<=0
        assert d0*d0<=G2/4 and ang*ang<=G2/4 and dot(n,d)==d0+ang
        assert dot(n,d)**2<=G2/4
        return p
    rangeD=range(-2*m,2*m+1)
    DD=[(i,j) for i,j in product(rangeD,repeat=2) if gcd(i,j)==1 and norm(phys(i,j))<=m*m]
    G2,imax,jmax=max((h*h*projection(i,j)**2/norm(phys(i,j)),i,j) for i,j in DD)
    assert G2>=h*h/(m*m)
    if G2_hint is not None:assert G2==G2_hint
    assert m*m*G2/(4*h)<4 and G2<F(256,m*m) and h<16
    tot[0]+=len(DD)
    P=[phys(x,y) for x,y in M];Q=68*m;D=1233*m
    dirs={F(j,17) for j in range(-34,35)}|{F(rng.randrange(-10**7,10**7),rng.randrange(10**6,10**7)) for _ in range(40)}
    ct=0;qmax=0;nonzero=0
    for t in dirs:
        u=((1-t*t)/(1+t*t),2*t/(1+t*t));n=(-u[1],u[0])
        eta=(u[0]-s*u[1]/h,u[1]/h);k=int(abs(eta[1])>abs(eta[0]))
        p,q=cf(eta[1-k]/eta[k],Q)
        i,j=(p,q) if k else (q,p);v=phys(i,j)
        if dot(v,u)<0:i,j=-i,-j;v=mul(-1,v)
        x,y=bez(i,j);w=phys(-y,x)
        assert cross(v,w)==h and 1<=norm(v)<(18*Q)**2
        assert cross(u,v)**2<F(17**2,Q*Q)<G2/4
        qmax=max(qmax,q);tot[1]+=1
        for c in [(F(0),F(0)),phys(F(1,2),F(1,2)),phys(F(rng.randrange(1001),1000),F(rng.randrange(1001),1000))]:
            point=witness(c,v,w,u,n);d=sub(point,c)
            assert norm(d)<D*D
            if dot(n,d)!=0 and dot(n,v)!=0:nonzero+=1
            for K in (1,m,2*m*m,100*m*m):
                b2=G2/4+F(D*D,K*K)
                power=dot(n,d)**2+dot(u,d)**2/(K*K)
                assert power<b2
                assert m*m*b2/h-m*m*G2/(4*h)<=2*1233**2*F(m**4,K*K)
                ct+=1
    tot[2]+=ct;tot[3]+=nonzero
    # Exact lower physical query in a largest projection gap.
    v=phys(imax,jmax);x,y=bez(imax,jmax);w=phys(-y,x)
    assert cross(v,w)==h
    def intervals(z):
        z=sorted(set(x%1 for x in z))
        return list(zip(z,z[1:]+[z[0]+1]))
    lo,hi=max(intervals([cross(v,p)/h for p in P]),key=lambda z:z[1]-z[0])
    g=hi-lo;mid=(hi+lo)/2
    assert h*h*g*g/norm(v)==G2
    rows=[]
    for p in P:
        a=cross(v,p)/h
        opt=nr(mid-a)
        rr=[add(p,mul(k,w)) for k in range(opt-2,opt+3) if abs(a+k-mid)<=(g+1)/2]
        assert len(rr)<=3
        assert all(abs(cross(v,pp)/h-mid)>=g/2 for pp in rr)
        rows.extend(rr)
    assert len(rows)<=3*m
    lo1,hi1=max(intervals([dot(v,p)/norm(v) for p in rows]),key=lambda z:z[1]-z[0])
    assert hi1-lo1>=F(1,3*m)
    phase=(hi1+lo1)/2
    c=add(mul(phase,v),mul(h*mid/norm(v),(-v[1],v[0])))
    assert cross(v,c)/h==mid and dot(v,c)/norm(v)==phase
    K=max(1,m);bound=G2/4+norm(v)/F(36*m*m*K*K)
    for pp in rows:
        d=sub(add(pp,mul(nr(dot(v,sub(c,pp))/norm(v)),v)),c)
        power=cross(v,d)**2/norm(v)+dot(v,d)**2/(norm(v)*K*K)
        assert power>=bound
        tot[4]+=1
    assert h*h*(g+1)**2/(4*norm(v))>=bound
    tot[5]+=1;tot[6]+=1
    print(name,'m',m,'G2',G2,'max Q used',qmax,'strict powers',ct,'sign nonzero',nonzero,'lower nearby rows',len(rows),'true lower K',K)
print('total primitive / real angular dirs / strict powers / sign directed nonzero / lower actual rows / lower outsider / lower actual queries:',*tot)
