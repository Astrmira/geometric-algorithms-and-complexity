#!/usr/bin/env python3
from fractions import Fraction as F
from math import gcd,isqrt
from itertools import product
from random import Random
rng=Random(20261231)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def norm(a):return dot(a,a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def floor(x):return x.numerator//x.denominator
def nr(x):return floor(x+F(1,2))
def intervals(z):
 z=sorted(set(x%1 for x in z));return list(zip(z,z[1:]+[1+z[0]]))
def bez(a,b):
 aa,bb=abs(a),abs(b);x0,y0,x1,y1=1,0,0,1
 while bb:
    q=aa//bb;aa,bb=bb,aa-q*bb;x0,x1=x1,x0-q*x1;y0,y1=y1,y0-q*y1
 assert aa==1
 return (x0 if a>=0 else -x0,y0 if b>=0 else -y0)
lam=F(3,4);mus=(F(1,7),F(3),None)
def gauge_ineq(N,T,K,p,b,mu):
    if mu is None:return (abs(N)/b)**p+p*lam*(abs(T)/(b*K))**p
    x=abs(T)/(b*K)
    return abs(N)/b+lam*x**p+mu*x**(p+1)
def query_min(P,v,w,h,l,c,T,K,p,mu):
    co=(1-T*T)/(1+T*T);si=2*T/(1+T*T);l2=l*l
    assert norm(v)==l2 and cross(v,w)==h
    def contains(b):
        lim=b*(abs(co)+2*K*abs(si))
        def row(q,k):
            pp=add(q,mul(k,w));d=sub(pp,c)
            y=cross(v,d)/l;x=dot(v,d)/l
            if abs(y)>lim:return None
            def fn(j):
                t=x+j*l;N=co*y-si*t;Tn=co*t+si*y
                return gauge_ineq(N,Tn,K,p,b,mu)
            def df(j):return fn(j+1)-fn(j)
            if df(0)>=0:
                low,high=-1,0
                while df(low)>=0:high=low;low*=2
            else:
                low,high=0,1
                while df(high)<0:low=high;high*=2
            while high-low>1:
                j=(low+high)//2
                if df(j)>=0:high=j
                else:low=j
            ans=fn(high);assert ans<=fn(high-1) and ans<=fn(high+1)
            return ans
        for q in P:
            k0=nr(cross(v,sub(c,q))/h)
            a=row(q,k0)
            if a is not None and a<=1:return True
            for sg in (-1,1):
                j=1
                while True:
                    a=row(q,k0+sg*j)
                    if a is None:break
                    if a<=1:return True
                    j+=1;assert j<100
        return False
    low,high=F(0),F(2)
    assert contains(high)
    for _ in range(72):
        b=(low+high)/2
        if contains(b):high=b
        else:low=b
    return low,high
def H(s,p):return (1-s)*s**p+s*(1-s)**p
def dphase(a,b):return abs(a-b-nr(a-b))
tot=0
for name,h,M,(i,j),l in [
    ('square1',F(1),[(F(0),F(0))],(1,0),F(1)),
    ('rectangle2',F(4,3),[(F(0),F(0)),(F(1,3),F(1,2))],(1,1),F(5,3))]:
    def phys(x,y):return (x,y*h)
    P=[phys(x,y) for x,y in M];v=phys(i,j);a,b=bez(i,j);w=phys(-b,a)
    lo,hi=max(intervals([cross(v,q)/h for q in P]),key=lambda z:z[1]-z[0]);g=hi-lo;mid=(lo+hi)/2
    a0=h*g/(2*l)
    assert a0==(F(1,2) if name=='square1' else F(1,3))
    def phase(z):
        vals=[]
        for q in P:
            k=z-cross(v,q)/h
            if k.denominator==1:vals.append(dot(v,add(q,mul(k,w)))/norm(v)%1)
        assert len(vals)==1
        return vals[0]
    phi=phase(hi);psi=phase(lo);e=(psi-phi)%1
    for p in (1,2,4):
        sh=max((e/2,(1+e)/2),key=lambda s:H(s,p))
        beta=(1-sh)**p-sh**p;B=beta*lam*(l/a0)**(p-1)
        target=p*lam*l**p*H(sh,p)
        c=add(mul(phi+sh,v),mul(h*mid/norm(v),(-v[1],v[0])))
        last=[]
        for K in (8,32,128):
            vals=[]
            for mu in mus:
                lo1,hi1=query_min(P,v,w,h,l,c,B/(2*K**p),K,p,mu)
                lo2=K**p*(lo1**p-a0**p);hi2=K**p*(hi1**p-a0**p)
                assert hi2-lo2<F(1,10**10)
                assert max(abs(lo2-target),abs(hi2-target))<F(100,K)
                if K==128:assert max(abs(lo2-target),abs(hi2-target))<F(1,5)
                vals.append(float((lo2+hi2)/2));tot+=1
            last=vals
        print(name,'p',p,'local target',target,'K128 true C1/C2/D coefficients',last,flush=True)
print('true original cap membership gauge minima',tot)
# Direct actual directed-row witness controls using rational rotations/centers
# and literal modified cap constraints, no substitution of an ellipse power.
def nr(x):return floor(x+F(1,2))
cnt=0
for m in (1,2):
    h=F(1) if m==1 else F(4,3)
    P=[(F(0),F(0))] if m==1 else [(F(0),F(0)),(F(1,3),F(2,3))]
    G=F(1) if m==1 else F(2,3);a=G/2
    Q=32;D=80
    for tt in [F(j,23) for j in range(-46,47)]:
        U=((1-tt*tt)/(1+tt*tt),2*tt/(1+tt*tt));eta=(U[0],U[1]/h);z=int(abs(eta[1])>abs(eta[0]));alpha=eta[1-z]/eta[z]
        for q in range(1,Q+1):
            p=nr(q*alpha)
            if abs(q*alpha-p)<=F(1,Q):break
        else:raise AssertionError
        k=gcd(p,q);p//=k;q//=k;i,j=(p,q) if z else (q,p);v=(F(i),j*h)
        if dot(v,U)<0:i,j=-i,-j;v=mul(-1,v)
        x,y=bez(i,j);w=(F(-y),x*h);l2=norm(v);assert cross(v,w)==h
        assert abs(cross(U,v))<a
        for c in [(F(0),F(0)),(F(1,2),h/2),(F(rng.randrange(1001),1000),h*F(rng.randrange(1001),1000))]:
            opts=[]
            for pp in P:
                k=nr(cross(v,sub(c,pp))/h);row=add(pp,mul(k,w))
                opts.append((cross(v,sub(row,c))**2/l2,row))
            d02,row=min(opts);a0=dot(v,sub(c,row))/l2;ds=cross(U,v);dn=cross(v,sub(row,c))*dot(U,v)/l2
            k=floor(a0) if ds*dn>=0 else -floor(-a0)
            d=sub(add(row,mul(k,v)),c);assert norm(d)<D*D and abs(cross(U,d))<=a
            N=cross(U,d);T=dot(U,d)
            for p in (1,2,4):
                K=1000*m
                # lambda_+=lambda+max(mu) on |x|<=1.
                br=a+4*D**p/(a**(p-1)*K**p)
                assert abs(T)/(br*K)<1
                assert all(gauge_ineq(N,T,K,p,br,mu)<1 for mu in mus)
                cnt+=1
print('literal true convex cap strict query hits across both modified bodies and comparison',cnt)
# Exact off-center shear singular ratio/area identities.
def sqrtbounds(x):
 W=10**35;lo=F(isqrt(x.numerator*W*W//x.denominator),W);return lo,lo+F(1,W)
for alpha in (F(1,2),F(1),F(2)):
 for K in (2,4,100,10000):
    tr=K*K*(1+alpha*alpha)+1;det=K*K
    a,b=sqrtbounds(tr*tr-4*det)
    efflo=(tr+a)/(2*K);effhi=(tr+b)/(2*K)
    assert efflo*efflo-tr/K*efflo+1<=0 and effhi*effhi-tr/K*effhi+1>=0
    assert abs(efflo/K-(1+alpha*alpha))<F(1,K*K)
print('actual off-center linear disk transforms exact singular ratio controls',12)
