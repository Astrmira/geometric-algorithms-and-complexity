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

r=1/sqrt3
def av(x):return max(x,-x)
def ff(x):return float(x.a)+sqrt(3)*float(x.b)
def intervals(z):
    z=sorted(set(torus(x) for x in z))
    return list(zip(z,z[1:]+[z[0]+1]))
def phases(P,v,w,z,h):
    ans=[]
    for p in P:
        k=z-cross(v,p)/h
        if k==afloor(k):
            pp=add(p,mul(k,w))
            assert cross(v,pp)/h==z
            ans.append(torus(dot2(v,pp)/n2(v)))
    assert ans
    return sorted(set(ans))
def mindist(x,S):
    return min(av(x-p-nr(x-p)) for p in S)

def H(s,p):return (1-s)*s**p+s*(1-s)**p
def coeff(l,d,p):return F(3**(p-1),p)*l**p*max(H((1+d/l)/2,p),H(d/(2*l),p))
def opt(p):
    a,b,c=[coeff(F(l),F(d),p) for l,d in [(1,F(1,3)),(F(4,3),F(2,3)),(F(5,3),F(1,3))]]
    v=(27*a+20*b+25*c)/72
    hh=F(25,9)*(c+F(4,5)*b-F(9,5)*a);xx=2*(b-a)-hh/2
    assert a+hh/8==b-hh/8-xx/2==c-F(7,200)*hh+2*xx/5==v
    return v,hh,xx
bank={1:(F(7,12),F(10,9),-F(4,9)),2:(F(11,18),F(20,9),-F(7,9)),3:(F(35,36),F(130,27),-F(40,27)),4:(F(8785,4608),F(6265,576),-F(3493,1152)),5:(F(6703,1152),F(1817,48),-F(18577,1440)),6:(F(34025,1728),F(60235,432),-F(93149,1728))}
for p,ans in bank.items():assert opt(p)==ans
assert H(F(1,6),4)==F(35,432)>H(F(2,3),4)==F(2,27)
print('exact optimized m2 coefficients, shifts, p4 angular alignment switch',bank)
ct=0
for p in range(1,7):
  for e in (F(0),F(1,7),F(1,5),F(1,3),F(1,2)):
    target=max(H((1+e)/2,p),H(e/2,p))
    def loc(x,be):
        return (min(abs(k-x)**p-be*(k-x) for k in range(-3,4))+min(abs(k+e-x)**p+be*(k+e-x) for k in range(-3,4)))/2
    for z in ((1+e)/2,e/2):
        be=(1-z)**p-z**p
        assert loc(z,be)==H(z,p)
    for s in [F(i,12) for i in range(13)]:
        be=(1-s)**p-s**p
        for x in [F(i,17) for i in range(18)]+[s,(e+1-s)%1]:
            assert loc(x,be)<=target
            ct+=1
print('exact singleton local phase and alignment grid controls',ct)
def fullpow(P,v,w,h,c,T,K,p):
    l2=n2(v);co=(1-T*T)/(1+T*T);si=2*T/(1+T*T)
    def row(q,k):
        pp=add(q,mul(k,w));d=sub(pp,c);x=dot2(v,d);y=cross(v,d)
        def fn(j):
            xx=x+j*l2
            return av(co*y-si*xx)**p+av(co*xx+si*y)**p/(K**p)
        def df(j):return fn(j+1)-fn(j)
        if df(0)>=0:
            high=0;low=-1
            while df(low)>=0:high=low;low*=2
        else:
            low=0;high=1
            while df(high)<0:low=high;high*=2
        while high-low>1:
            k=(low+high)//2
            if df(k)>=0:high=k
            else:low=k
        a=fn(high)
        assert a<=fn(high-1) and a<=fn(high+1)
        lb=(av(y)/(av(co)+K*av(si)))**p
        assert lb<=a
        return a,lb
    centers=[nr(cross(v,sub(c,q))/h) for q in P]
    best=min(row(q,k)[0] for q,k in zip(P,centers));rows=len(P);outs=0
    for q,k0 in zip(P,centers):
        for sg in (-1,1):
            j=1
            while True:
                val,lb=row(q,k0+sg*j)
                if lb>best:outs+=1;break
                best=min(best,val);j+=1;rows+=1
                assert j<100
    return best,l2,rows,outs
def irt(a,n):
    if n==1:return a
    L,H=0,1<<((a.bit_length()+n-1)//n+1)
    while H-L>1:
        m=(L+H)//2
        if m**n<=a:L=m
        else:H=m
    return L
def rad2_bounds(num,l2,p):
    if p==1:return num*num/l2,num*num/l2
    assert num.b==l2.b==0 and p%2==0
    n=p//2;W=10**70
    z=F(irt(num.a.numerator*W**n//num.a.denominator,n),W)
    return A(z)/l2,A(z+F(1,W))/l2
tot=[0]*4
for p in (1,2,4,6):
    target,HH,XX=opt(p);out=[]
    for K in (16,64,128,512):
        h=A(F(4,3)+HH/K**p);x=A(F(1,3)+XX/K**p);y=A(F(1,2));v0=(A(1),A(0));w0=(A(0),h)
        assert h>1 and 0<x<1
        P=[(A(0),A(0)),phys(v0,w0,(x,y))]
        vals=[]
        for i,j in ((1,0),(0,1),(1,1),(-1,1)):
            v=lin(v0,w0,i,j);l2=n2(v);aa,bb=bez(i,j);w=lin(v0,w0,-bb,aa)
            ints=intervals([cross(v,z)/h for z in P])
            if j:ints=[max(ints,key=lambda z:z[1]-z[0])]
            for lo,hi in ints:
                g=hi-lo;Pp=phases(P,v,w,hi,h);Pm=phases(P,v,w,lo,h)
                assert len(Pp)==len(Pm)==1
                e=torus(Pm[0]-Pp[0])
                sh=max((e/2,(1+e)/2),key=lambda s:H(s,p))
                bet=(1-sh)**p-sh**p
                B=bet*(2*l2/(h*g))**(p-1)/p
                phase=Pp[0]+sh
                c=add(mul(phase,v),mul(h*(hi+lo)/(2*l2),(-v[1],v[0])))
                true,l2,rows,nout=fullpow(P,v,w,h,c,B/(2*K**p),K,p)
                lo2,hi2=rad2_bounds(true,l2,p)
                a=K**p*(2*lo2/h-F(1,6));b=K**p*(2*hi2/h-F(1,6))
                vals.append((a,b));tot[0]+=1;tot[1]+=rows;tot[2]+=nout
        assert len(vals)==5
        L,Hh=max(a for a,b in vals),max(b for a,b in vals)
        # The interval is about actual chosen physical query maxima, not a
        # claimed finite-K global optimization.
        assert Hh-L<F(1,10**20)
        tol=F(100 if p<=2 else 10000000,K**p)
        assert av(L-target)<tol and av(Hh-target)<tol
        if K==512:assert av(L-target)<F(1,100)
        out.append(ff(L));tot[3]+=1
    print('optimized m2 p',p,'target',target,'actual query max',[round(v,10) for v in out],flush=True)
# Explicit real p1 triangular three-motif optimization.
h=sqrt3/2;G=(sqrt3-1)/2;c3=sqrt3/2-F(3,4)
tar=(5*sqrt3-6)/4;d=(3-sqrt3)/6;Pprim=3*(sqrt3-1)/4;Psec=sqrt3/2
assert (sqrt3*Pprim+Psec)/(1+sqrt3)==tar
assert d==F(2,3)*(Psec-Pprim)
for K in (16,64,128,512):
    v0=(A(1),A(0));w0=(A(F(1,2)),h)
    P=[phys(v0,w0,z) for z in [(A(0),A(0)),(1-r+d/K,2*r-1-2*d/K),(r-d/K,r-d/K)]]
    vals=[]
    for idx,(i,j) in enumerate([(1,0),(0,1),(-1,1),(1,1),(-1,2),(-2,1)]):
        v=lin(v0,w0,i,j);l2=n2(v);a,b=bez(i,j);w=lin(v0,w0,-b,a)
        ints=intervals([cross(v,q)/h for q in P])
        if idx<3:ints=sorted(ints,key=lambda z:z[1]-z[0])[-2:]
        else:ints=[max(ints,key=lambda z:z[1]-z[0])]
        for lo,hi in ints:
            Pp=phases(P,v,w,hi,h);Pm=phases(P,v,w,lo,h)
            if idx<3:
                assert len(Pp)==len(Pm)==1
                e=torus(Pm[0]-Pp[0]);s=max((e/2,(1+e)/2),key=lambda s:H(s,1))
                phase=Pp[0]+s;B=1-2*s;aw=A(0)
            else:
                two=Pp if len(Pp)>1 else Pm
                a,b=max(intervals(two),key=lambda z:z[1]-z[0]);phase=(a+b)/2
                B=A(0);aw=(mindist(phase,Pp)-mindist(phase,Pm))/2
            c=add(mul(phase,v),mul(h*(hi+lo)/(2*l2)+aw/K,(-v[1],v[0])))
            true,l2,rows,nout=fullpow(P,v,w,h,c,B/(2*K),K,1)
            r2=true*true/l2;delta=K*(3*r2/h-c3);vals.append(delta)
            assert av(delta-tar)<F(100,K)
            tot[0]+=1;tot[1]+=rows;tot[2]+=nout
    print('optimized m3 p1 K',K,'true query max',ff(max(vals)),'target',ff(tar),flush=True)
    assert len(vals)==9
    if K==512:assert av(max(vals)-tar)<F(1,100)
print('totals actual p queries / exact row minima / excluded tail rows / m2 max controls',*tot)
