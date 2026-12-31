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
tot=[0]*7
for name,s,h,M,G2_hint in stocks:
    m=len(M);assert h*h+s*s>=1 and h*h>=F(3,4) and 0<=s<=F(1,2)
    if m>15:continue
    def phys(i,j):return (i+j*s,j*h)
    P=[phys(x,y) for x,y in M]
    DD=[(i,j) for i,j in product(range(-2*m,2*m+1),repeat=2) if gcd(i,j)==1 and (j>0 or j==0 and i>0) and norm(phys(i,j))<=m*m]
    G2=max(h*h*gap([i*y-j*x for x,y in M])**2/norm(phys(i,j)) for i,j in DD)
    if G2_hint is not None:assert G2==G2_hint
    assert h*h/(m*m)<=G2<=h*h
    Q=1024*m;D0=50000*m;A=4*m*D0*D0;Dm=1024*A;K=10*A;W=3*Dm+5
    assert F(21*21,Q*Q)<G2/256 and F(D0*D0,K*K)<3*G2/16
    assert K>=10**11*m**3 and D0*D0<=A and (22*Q*2)**2+h*h/4<D0*D0
    def approx(U):
        eta=(U[0]-s*U[1]/h,U[1]/h);z=int(abs(eta[1])>abs(eta[0]))
        p,q=cf(eta[1-z]/eta[z],Q);i,j=(p,q) if z else (q,p)
        v=phys(i,j)
        if dot(v,U)<0:i,j=-i,-j;v=mul(-1,v)
        x,y=bez(i,j);w=phys(-y,x)
        assert cross(v,w)==h and 1<=norm(v)<(22*Q)**2
        assert cross(U,v)**2/norm(U)<G2/256
        return v,w
    def pwr(U,d):
        return (cross(U,d)**2+dot(U,d)**2/F(K*K))/norm(U)
    def full_min(c,U,v,w):
        # Exact minimization in each actual row; continuous tangent bound
        # excludes all the remaining rows beyond a monotone normal tail.
        l2=norm(v);un2=norm(U)
        ct=dot(U,v);st=cross(v,U)
        # true components relative to U, unnormalized; use
        # displacement=v*tau+perp(v)*yy and divide powers by |U|^2.
        a=(st*st+ct*ct/F(K*K))/un2
        b=ct*st*(F(1,K*K)-1)/un2
        c0=(ct*ct+st*st/F(K*K))/un2
        assert a*c0-b*b==l2*l2/F(K*K)
        def row(p,k):
            pp=add(p,mul(k,w));d=sub(pp,c)
            tau=dot(v,d)/l2;y=cross(v,d)/l2
            j=nr(-tau-b*y/a);p1=add(pp,mul(j,v))
            actual=pwr(U,sub(p1,c))
            assert actual==a*(tau+j)**2+2*b*(tau+j)*y+c0*y*y
            return actual,p1,y
        centers=[nr(cross(v,sub(c,p))/h) for p in P]
        best,point=min((row(p,k)[:2] for p,k in zip(P,centers)))
        rows=len(P);outs=0
        for p,kk in zip(P,centers):
            for sign in (-1,1):
                j=1
                while True:
                    power,point1,y=row(p,kk+sign*j)
                    lb=(c0-b*b/a)*y*y
                    if lb>best:outs+=1;break
                    if power<best:best,point=power,point1
                    rows+=1;j+=1
                    assert j<200
        return best,point,rows,outs
    def directed(c,U):
        v,w=approx(U);l2=norm(v)
        opts=[]
        for p in P:
            k=nr(cross(v,sub(c,p))/h);pp=add(p,mul(k,w));d=sub(pp,c)
            opts.append((cross(v,d)**2/l2,pp))
        d02,pp=min(opts)
        a=dot(v,sub(c,pp))/l2
        dn=cross(v,sub(pp,c))*dot(U,v)/l2;ds=cross(U,v)
        k=floor(a)-1 if dn*ds>=0 else -floor(-a)+1
        d=sub(add(pp,mul(k,v)),c)
        assert l2<=dot(v,d)**2/l2<=4*l2 and norm(d)<D0*D0
        dtheta=dot(v,d)*ds/l2
        assert dn*dtheta<=0 and cross(U,d)==dn+dtheta
        power=pwr(U,d);assert power<=G2/4+F(D0*D0,K*K)
        tot[0]+=1
        if power<G2/4:
            tot[1]+=1;return None
        # The directed witness gives the necessary angle/row localization
        # whether or not the true query reaches the worst baseline.
        assert d02>G2/16
        aa=F(A,K*K)
        assert ge_sqrt(d02,aa,G2/4)
        assert cross(U,v)**2/(norm(U)*l2)<=aa*aa
        best,point,rows,outs=full_min(c,U,v,w)
        assert best<=power
        reald=sub(point,c);assert norm(reald)<Dm*Dm
        # Confirm exact winner belongs to index window.
        ok=False
        for p in P:
            dd=sub(point,p);j=dd[1]/h;i=dd[0]-s*j
            if i.denominator==1 and j.denominator==1 and abs(i)<=W and abs(j)<=W:ok=True
        assert ok
        tot[2]+=1;tot[3]+=rows;tot[4]+=outs
        if best>=G2/4:tot[5]+=1
        return best
    for angle in [F(j,29) for j in range(-29,30)]+[F(rng.randrange(-10001,10001),rng.randrange(30,10000)) for _ in range(25)]:
        U=(1-angle*angle,2*angle)
        c=phys(F(rng.randrange(1001),1000),F(rng.randrange(1001),1000))
        directed(c,U)
    # True maximal gap midlines, several scaled tangential shifts and angle
    # deviations, including queries built to have true power above baseline.
    for i,j in DD:
        v=phys(i,j);l2=norm(v);x,y=bez(i,j);w=phys(-y,x)
        for lo,hi in insq([cross(v,p)/h for p in P]):
            g=hi-lo
            if h*h*g*g/l2!=G2:continue
            mid=(lo+hi)/2
            Mph=[]
            for zz in (lo,hi):
                phase=[]
                for p in P:
                    k=zz-cross(v,p)/h
                    if k.denominator==1:phase.append(dot(v,add(p,mul(k,w)))/l2)
                assert phase;Mph.append(phase)
            # Choose a truly empty tangential phase among all boundary rows.
            a,b=max(insq(Mph[0]+Mph[1]),key=lambda q:q[1]-q[0]);phase=(a+b)/2
            for angle_shift in (0,F(1,7),-F(1,7)):
                T=F(angle_shift,2*K*K);co=(1-T*T)/(1+T*T);si=2*T/(1+T*T)
                U=add(mul(co,v),mul(si,(-v[1],v[0])))
                c=add(mul(phase,v),mul(h*mid/l2,(-v[1],v[0])))
                out=directed(c,U);assert out is not None
                if angle_shift==0:assert out>G2/4
                tot[6]+=1
    print(name,'m',m,'G2',G2,'K',K,'cumulative threshold controls',tot[2])
print('totals sign-directed real queries / below window threshold / threshold full minima / actual rows / continuous tail exclusions / truly above baseline / critical perturbations',*tot)
# Finite windows do NOT suffice for every low-value query.
for J in (1,2,4,8,16,32,64):
    v=(F(2*J+3),F(2));c=(F(1,2),F(0));l2=norm(v);K=l2
    point=(F(J+2),F(1));d=sub(point,c)
    assert cross(v,d)==0 and dot(v,d)**2/l2/(K*K)==l2/(4*K*K)<1/l2
    for x,y in product(range(-J,J+1),repeat=2):
        assert cross(v,sub((F(x),F(y)),c))**2/l2>=1/l2
print('independent true low-query finite-window counterexamples',7)
