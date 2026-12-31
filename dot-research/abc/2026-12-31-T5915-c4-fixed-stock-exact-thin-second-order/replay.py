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
stocks=[
 ('square1',A(0),A(1),[(A(0),A(0))]),
 ('rectangle2',A(0),A(F(4,3)),[(A(0),A(0)),(A(F(1,3)),A(F(1,2)))]),
 ('triangular3',A(F(1,2)),sqrt3/2,[(A(0),A(0)),(1-r,2*r-1),(r,r)]),
 ('rectangle4',A(0),A(F(3,2)),[(A(x),A(y)) for x,y in [(0,0),(F(7,10),F(3,4)),(F(3,8),F(1,2)),(F(7,10),F(1,4))]]),
 ('rational7',A(F(409278,10**6)),A(F(913831,10**6)),[(A(F(x,10**6)),A(F(y,10**6))) for x,y in [(0,0),(676898,341284),(599604,843908),(142155,673289),(458297,171036),(287060,871565),(835584,504154)]])
]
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
def verify_min(P,v,w,h,c,T,K):
    l2=n2(v);C=(1-T*T)/(1+T*T);S=2*T/(1+T*T)
    at=S*S+C*C/(K*K);bt=S*C*(F(1,K*K)-1);ct=C*C+S*S/(K*K)
    assert at>0 and at*ct-bt*bt==F(1,K*K)
    def row_params(p,k):
        pp=add(p,mul(k,w));d=sub(pp,c)
        return dot2(v,d)/l2,cross(v,d)/l2
    def test(p,k):
        x,y=row_params(p,k);j=nr(-x-bt*y/at);xx=x+j
        z=l2*(at*xx*xx+2*bt*xx*y+ct*y*y)
        assert z==l2*((C*y-S*xx)**2+(C*xx+S*y)**2/(K*K))
        assert at*xx*xx+2*bt*xx*y+ct*y*y<=min(at*(xx-1)**2+2*bt*(xx-1)*y+ct*y*y,at*(xx+1)**2+2*bt*(xx+1)*y+ct*y*y)
        return z
    centers=[nr(cross(v,sub(c,p))/h) for p in P]
    best=min(test(p,k) for p,k in zip(P,centers));nrows=len(P);outside=0
    for p,k0 in zip(P,centers):
        for direction in (-1,1):
            j=1
            while True:
                k=k0+direction*j
                x,y=row_params(p,k)
                lb=l2*y*y/(at*K*K)
                if lb>best:
                    outside+=1;break
                best=min(best,test(p,k));j+=1;nrows+=1
                assert j<100
    return best,nrows,outside
tot=[0]*7
for name,s,h,M in stocks:
    m=len(M);v0=(A(1),A(0));w0=(s,h);P=[phys(v0,w0,p) for p in M]
    dirs=[(i,j) for i,j in product(range(-2*m,2*m+1),repeat=2) if gcd(i,j)==1 and (j>0 or (j==0 and i>0)) and n2(lin(v0,w0,i,j))<=m*m]
    G2=max(h*h*gap([i*y-j*x for x,y in M])**2/n2(lin(v0,w0,i,j)) for i,j in dirs)
    assert G2>=h*h/(m*m);tot[0]+=len(dirs)
    coeff=[];errmax=A(0)
    for i,j in dirs:
        v=lin(v0,w0,i,j);l2=n2(v);x,y=bez(i,j);w=lin(v0,w0,-y,x)
        assert cross(v,w)==h
        for lo,hi in intervals([cross(v,p)/h for p in P]):
            g=hi-lo
            if h*h*g*g/l2!=G2:continue
            mid=(hi+lo)/2;Pp=phases(P,v,w,hi,h);Pm=phases(P,v,w,lo,h)
            # Check every corner and construct the exact scaled local parameters
            # of the best corner for this actual physical maximal strip gap.
            options=[]
            for a,b in intervals(Pp):
                fp=b-a;mp=torus((a+b)/2)
                for d,e in intervals(Pm):
                    fm=e-d;mm=torus((d+e)/2)
                    diff=mp-mm-nr(mp-mm);mp1=mm+diff
                    val=l2*((fp*fp+fm*fm)/8-diff*diff/4)
                    assert mindist(mp1,Pp)==fp/2 and mindist(mm,Pm)==fm/2
                    options.append((val,(mp1+mm)/2,diff,fp,fm))
                    tot[2]+=1
            val,xphase,diff,fp,fm=max(options)
            assert val>0
            aw=l2*(fp*fp-fm*fm)/(8*h*g) # a/l
            b=l2*diff/(h*g)
            assert l2*fp*fp/4-h*g*aw==l2*fm*fm/4+h*g*aw
            coeff.append((val,i,j,lo,hi))
            tot[1]+=1
            errors=[]
            for K in (8,32,128,512):
                c=add(mul(xphase,v),mul(h*mid/l2+aw/(K*K),(-v[1],v[0])))
                T=b/(2*K*K)
                true,nrows,nout=verify_min(P,v,w,h,c,T,K)
                delta=K*K*(true-G2/4);err=av(delta-val)
                assert err*K*K<100
                errors.append(err);errmax=max(errmax,err)
                tot[3]+=1;tot[4]+=nrows;tot[5]+=nout
            # It is a convergence check, not an exact finite-K upper certificate.
            assert errors[-1]<F(1,10000);tot[6]+=1
    vmax=max(v[0] for v in coeff)
    if name=='square1':assert G2==1 and vmax==F(1,4)
    if name=='rectangle2':
        assert G2==F(4,9) and vmax==F(2,3)
        vals={(i,j):c for c,i,j,_,_ in coeff}
        assert vals=={(1,0):F(2,9),(0,1):F(1,3),(1,1):F(2,3),(-1,1):F(2,3)}
        assert m*vmax/h==1
    print(name,'G2',G2,'max actual strip gaps',len(coeff),'exact Lambda',vmax,'max error K>=8',ff(errmax),flush=True)
print('totals primitive directions / true maximum gaps / exact corner controls / actual finite ellipse minima / exact nearby rows / omitted-tail tests / convergence controls',*tot)
