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

stocks.append(('rectangle2',F(0),F(4,3),[(F(0),F(0)),(F(1,3),F(1,2))],F(4,9)))
def floor(x):return x.numerator//x.denominator
def insq(z):
 z=sorted(set(x%1 for x in z))
 return list(zip(z,z[1:]+[z[0]+1]))
def ge_sqrt(a2,eps,b2):
    # sqrt(a2)+eps >= sqrt(b2), exact with no radical rounding.
    x=b2-a2-eps*eps
    return x<=0 or x*x<=4*a2*eps*eps

def ge_threshold(num,u2,G2,eps):
    x=num*num/u2-G2/4-eps*eps
    return x>=0 and x*x>=G2*eps*eps
Wsqrt=10**60
def sbound(x):
    lo=F(isqrt(x.numerator*Wsqrt*Wsqrt//x.denominator),Wsqrt)
    return lo,lo+F(1,Wsqrt)
def pow34(x):
    a,b=sbound(x**3)
    return sbound(a)[0],sbound(b)[1]
tot=[0]*8
for name,s,h,M,G2_hint in stocks:
    m=len(M)
    if m>15:continue
    def phys(i,j):return (i+j*s,j*h)
    P=[phys(x,y) for x,y in M]
    DD=[(i,j) for i,j in product(range(-2*m,2*m+1),repeat=2) if gcd(i,j)==1 and (j>0 or (j==0 and i>0)) and norm(phys(i,j))<=m*m]
    G2=max(h*h*gap([i*y-j*x for x,y in M])**2/norm(phys(i,j)) for i,j in DD)
    if G2_hint is not None:assert G2==G2_hint
    Q=1024*m;L=22*Q;D0=50000*m;K=10**12*m**4;eta=F(1,12*m*L)
    assert F(10*D0,K)<F(1,12*m)
    assert F(D0*D0,K*K)<eta/2
    Dwin=(4*D0+144)/eta+36
    def approx(U):
        z=(U[0]-s*U[1]/h,U[1]/h);k=int(abs(z[1])>abs(z[0]));p,q=cf(z[1-k]/z[k],Q)
        i,j=(p,q) if k else (q,p);v=phys(i,j)
        if dot(v,U)<0:i,j=-i,-j;v=mul(-1,v)
        a,b=bez(i,j);w=phys(-b,a)
        assert cross(v,w)==h and cross(U,v)**2/norm(U)<G2/256
        return v,w
    def val(U,d,K):return abs(cross(U,d))+abs(dot(U,d))/K
    def full(c,U,v,w,K):
        l2=norm(v);u2=norm(U);ct=dot(v,U);st=cross(v,U)
        assert ct>0 and ct*ct+st*st==l2*u2
        def row(p,k):
            pp=add(p,mul(k,w));d=sub(pp,c);x=dot(v,d)/l2;y=cross(v,d)/l2
            roots=[-st*y/ct-x]
            if st:roots.append(ct*y/st-x)
            opts=[]
            for z in roots:
                for j in (floor(z),floor(z)+1):
                    site=add(pp,mul(j,v));d=sub(site,c);e=val(U,d,K)
                    assert e==abs(ct*y-st*(x+j))+abs(ct*(x+j)+st*y)/K
                    opts.append((e,site))
            return min(opts), abs(u2*l2*y)/max(abs(ct),K*abs(st))
        centers=[nr(cross(v,sub(c,p))/h) for p in P]
        best,point=min(row(p,k)[0] for p,k in zip(P,centers));nrows=len(P);nout=0
        for p,k0 in zip(P,centers):
            for sg in (-1,1):
                j=1
                while True:
                    (power,point1),lb=row(p,k0+sg*j)
                    assert lb<=power
                    if lb>best:nout+=1;break
                    if power<best:best=power;point=point1
                    j+=1;nrows+=1
                    assert j<100
        return best,point,nrows,nout
    def test(c,U,need=False):
        v,w=approx(U);l2=norm(v);u2=norm(U);opts=[]
        for p in P:
            pp=add(p,mul(nr(cross(v,sub(c,p))/h),w))
            d=sub(pp,c);opts.append((cross(v,d)**2/l2,pp))
        d02,pp=min(opts);q=dot(v,sub(c,pp))/l2
        dn=cross(v,sub(pp,c))*dot(U,v)/l2;st=cross(U,v)
        sg=1 if dn*st<0 else -1
        near=-floor(-q) if sg==1 else floor(q)
        point0=add(pp,mul(near,v));point1=add(pp,mul(near+sg,v))
        ds=[sub(point,c) for point in (point0,point1)]
        assert dot(v,ds[0])**2/l2<=l2 and l2<=dot(v,ds[1])**2/l2<=4*l2
        assert all(norm(z)<D0*D0 for z in ds)
        vals=[val(U,z,K) for z in ds]
        # Exact p=3/2 real-power interval upper using near sign-directed row.
        z=ds[0];smallK=4932*m*m;N2=cross(U,z)**2/u2;T2=dot(U,z)**2/u2
        assert N2<=G2/4
        plo=pow34(G2/4)[0]+pow34(F(D0*D0,smallK*smallK))[0]
        phi=pow34(N2)[1]+pow34(T2/F(smallK*smallK))[1]
        assert phi<plo
        tot[6]+=1;tot[0]+=1
        if not ge_threshold(min(vals),u2,G2,F(1,6*m*K)):
            assert not need
            tot[1]+=1;return
        assert d02>G2/16
        sin2=st*st/(u2*l2)
        assert sin2<=F(D0*D0,K*K)
        assert K*K*sin2<=(1-eta)**2
        aa=F(D0,K)
        diff=G2/4-d02-aa*aa
        assert diff<=0 or diff*diff<=4*aa*aa*d02
        best,point,nrows,nout=full(c,U,v,w,K)
        assert best<=min(vals) and norm(sub(point,c))<Dwin*Dwin
        if need:assert ge_threshold(best,u2,G2,F(1,6*m*K))
        tot[2]+=1;tot[3]+=nrows;tot[4]+=nout;tot[5]+=ge_threshold(best,u2,G2,F(1,6*m*K))
    for angle in [F(j,29) for j in range(-29,30)]+[F(rng.randrange(-10001,10001),rng.randrange(30,10000)) for _ in range(25)]:
        U=(1-angle*angle,2*angle);c=phys(F(rng.randrange(1001),1000),F(rng.randrange(1001),1000));test(c,U)
    for i,j in DD:
        v=phys(i,j);l2=norm(v);x,y=bez(i,j);w=phys(-y,x)
        for lo,hi in insq([cross(v,p)/h for p in P]):
            g=hi-lo
            if h*h*g*g/l2!=G2:continue
            mid=(hi+lo)/2;ph=[]
            for zz in (lo,hi):
                for p in P:
                    k=zz-cross(v,p)/h
                    if k.denominator==1:ph.append(dot(v,add(p,mul(k,w)))/l2)
            a,b=max(insq(ph),key=lambda z:z[1]-z[0]);phase=(a+b)/2
            c=add(mul(phase,v),mul(h*mid/l2,(-v[1],v[0])))
            for bs in (0,F(1,4),-F(1,4),F(3,4),-F(3,4),F(99,100),-F(99,100)):
                T=F(bs,2*K);co=(1-T*T)/(1+T*T);si=2*T/(1+T*T)
                U=add(mul(co,v),mul(si,(-v[1],v[0])));test(c,U,need=(bs==0));tot[7]+=1
    print(name,'m',m,'cumulative true diamond threshold',tot[2],flush=True)
print('totals true directed p1 queries / below threshold / threshold full min / true rows / outsider lower / actually above threshold / exact p3/2 inequalities / critical tilt tests',*tot)
