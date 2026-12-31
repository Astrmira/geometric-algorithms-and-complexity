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
tot=[0,0,0,0,0,0,0,0,0]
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
                for p in (2,4,6):
                    bp=(G2/4)**(p//2)+F(D**p,K**p)
                    power=dot(n,d)**p+dot(u,d)**p/(K**p)
                    assert power<bp
                    ct+=1
            Krect=4932*m*m
            assert dot(n,d)**2<=G2/4 and dot(u,d)**2<Krect*Krect*G2/4
            tot[7]+=1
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
    K=max(1,m);l2=norm(v)
    for p in (2,4,6):
        bound=(G2/4)**(p//2)+(l2/F(36*m*m*K*K))**(p//2)
        for pp in rows:
            d=sub(add(pp,mul(nr(dot(v,sub(c,pp))/l2),v)),c)
            power=(cross(v,d)**2/l2)**(p//2)+(dot(v,d)**2/(l2*K*K))**(p//2)
            assert power>=bound
            tot[4]+=1
        assert (h*h*(g+1)**2/(4*l2))**(p//2)>=bound
        tot[5]+=1;tot[6]+=1
    # Exact full actual stock minimum for a maximum strip midline query,
    # using a tangent phase hole among all boundary rows and orientation v.
    boundaries=[p for p in rows if cross(v,sub(p,c))**2/l2==G2/4]
    assert boundaries
    lo2,hi2=max(intervals([dot(v,p)/l2 for p in boundaries]),key=lambda z:z[1]-z[0])
    phase2=(lo2+hi2)/2
    center=add(mul(phase2,v),mul(h*mid/l2,(-v[1],v[0])))
    Lphase2=l2*(hi2-lo2)**2/4
    assert Lphase2>0
    for p in (2,4,6):
        for K1 in (16,64,256):
            cand=(G2/4)**(p//2)+Lphase2**(p//2)/K1**p
            best=None
            for pp in P:
                k0=nr(cross(v,sub(center,pp))/h)
                def test(k):
                    row=add(pp,mul(k,w));site=add(row,mul(nr(dot(v,sub(center,row))/l2),v));d=sub(site,center)
                    normal=(cross(v,d)**2/l2)**(p//2)
                    val=normal+(dot(v,d)**2/l2)**(p//2)/K1**p
                    return normal,val
                _,val=test(k0);best=val if best is None else min(best,val)
                for sg in (-1,1):
                    j=1
                    while True:
                        nrm,val=test(k0+sg*j)
                        if nrm>best:break
                        best=min(best,val);j+=1;assert j<100
            assert best==cand and K1**p*(best-(G2/4)**(p//2))==Lphase2**(p//2)
            tot[8]+=1
    print(name,'m',m,'G2',G2,'max Q used',qmax,'strict superellipse powers',ct,'sign nonzero',nonzero,'lower nearby rows',len(rows),'true lower K',K)
print('total primitive / real angular dirs / strict p powers / sign directed nonzero / lower actual row powers / lower outsider / lower queries / true rectangle checks / exact full p-minima:',*tot)
