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

from sympy import symbols, Rational as S, diff, simplify
u0,h0,x0,y0=symbols('u h x y');Z=symbols('U H X Y')
base={u0:0,h0:S(4,3),x0:S(1,3),y0:S(1,2)}
C=[h0*y0**2/2,h0*(1-y0)**2/2,h0*(1-x0)**2/(2*(u0*u0+h0*h0)),h0*(1+x0-y0)**2/(2*((1+u0)**2+h0*h0)),h0*(x0+y0)**2/(2*((1-u0)**2+h0*h0))]
expect=[Z[1]/8+2*Z[3]/3,Z[1]/8-2*Z[3]/3,-Z[1]/8-Z[2]/2,-7*Z[1]/200+2*Z[2]/5-3*Z[0]/25-2*Z[3]/5,-7*Z[1]/200+2*Z[2]/5+3*Z[0]/25+2*Z[3]/5]
for f,e in zip(C,expect):
    assert f.subs(base)==S(1,6)
    got=sum(diff(f,x).subs(base)*z for x,z in zip((u0,h0,x0,y0),Z))
    assert simplify(got-e)==0
a=S(1,3)+Z[1]/8;b=S(1,2)-Z[1]/8-Z[2]/2;d=1-7*Z[1]/200+2*Z[2]/5
assert simplify((27*a+20*b+25*d)/72)==S(11,18)
assert all(f.subs(dict(zip(Z,[0,S(20,9),-S(7,9),0])))==S(11,18) for f in (a,b,d))
print('exact symbolic physical strip derivatives and positive minimax coefficients checked')
def dforms(U,H,X,Y):
    return [F(1,3)+H/8+2*Y/3,F(1,3)+H/8-2*Y/3,F(1,2)-H/8-X/2,1-7*H/200+2*X/5-3*U/25-2*Y/5,1-7*H/200+2*X/5+3*U/25+2*Y/5]
controls=[
 ('optimized',(0,F(20,9),-F(7,9),0)),
 ('fixed',(0,0,0,0)),
 ('tilt_motif',(F(1,2),F(3,2),-F(1,4),F(1,4))),
 ('lower_h',(F(1,4),-F(1,2),-F(1,2),-F(1,4))),
 ('opposite_shift',(F(1,3),F(3,2),F(1,2),-F(1,4)))
]
tot=[0]*5
for name,par in controls:
    U,H,X,Y=map(F,par)
    predicted=A(max(dforms(U,H,X,Y)))
    if name=='optimized':assert predicted==F(11,18)
    if name=='fixed':assert predicted==1
    out=[]
    for K in (16,64,128,512):
        s=A(U/(K*K));h=A(F(4,3)+H/(K*K));x=A(F(1,3)+X/(K*K));y=A(F(1,2)+Y/(K*K))
        assert 0<=s<=F(1,2) and s*s+h*h>1 and 0<x<1 and 0<y<1
        v0=(A(1),A(0));w0=(s,h);P=[(A(0),A(0)),phys(v0,w0,(x,y))]
        Qvalues=[]
        for i,j in ((1,0),(0,1),(1,1),(-1,1)):
            v=lin(v0,w0,i,j);l2=n2(v);a,b=bez(i,j);w=lin(v0,w0,-b,a);assert cross(v,w)==h
            ints=intervals([cross(v,p)/h for p in P])
            assert len(ints)==2
            if j:ints=[max(ints,key=lambda ab:ab[1]-ab[0])]
            for lo,hi in ints:
                mid=(hi+lo)/2;g=hi-lo
                Pp=phases(P,v,w,hi,h);Pm=phases(P,v,w,lo,h)
                assert len(Pp)==len(Pm)==1
                pp=Pp[0]+F(1,2);mm=Pm[0]+F(1,2);dif=pp-mm-nr(pp-mm);pp=mm+dif
                aw=A(0) # both phase gaps equal whole l
                B=l2*dif/(h*g);xphase=(pp+mm)/2
                c=add(mul(xphase,v),mul(h*mid/l2+aw/(K*K),(-v[1],v[0])))
                T=B/(2*K*K);true,nrows,nout=verify_min(P,v,w,h,c,T,K)
                delta=K*K*(2*true/h-F(1,6))
                Qvalues.append(delta)
                tot[0]+=1;tot[1]+=nrows;tot[2]+=nout
                # Also independently compare actual strip first-order expansion.
                if j==0:
                    # v gap either y or 1-y
                    DS=H/8+(2*Y/3 if g==y else -2*Y/3)
                    if y==F(1,2):assert Y==0
                    lam=F(1,3)
                elif i==0:DS=-H/8-X/2;lam=F(1,2)
                elif i==1:DS=-7*H/200+2*X/5-3*U/25-2*Y/5;lam=1
                else:DS=-7*H/200+2*X/5+3*U/25+2*Y/5;lam=1
                assert av(K*K*(h*g*g/(2*l2)-F(1,6))-DS)*K*K<100
                assert av(delta-(DS+lam))*K*K<100
                tot[3]+=1
        assert len(Qvalues)==5
        err=av(max(Qvalues)-predicted)
        assert err*K*K<100
        if K==512:assert err<F(1,1000)
        out.append(ff(max(Qvalues)));tot[4]+=1
    print(name,'target',predicted,'exact physical query max coefficients at K=16,64,128,512',[round(v,10) for v in out],flush=True)
print('totals actual periodic queries / tested physical rows / continuous outsider exclusions / strip+power perturbation checks / balanced-max controls',*tot)
