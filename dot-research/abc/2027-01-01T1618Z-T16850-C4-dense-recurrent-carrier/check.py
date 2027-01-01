#!/usr/bin/env python3
"""Rational outward-rounded checks of two recurrent-carrier strict tables."""
from fractions import Fraction as F
from math import factorial, pi, sin, exp, floor
import random
S=10**50
def ceilq(a,b): return -((-a)//b)
class I:
    def __init__(self,lo,hi):
        self.lo,self.hi=lo,hi
        assert lo<=hi
    @staticmethod
    def of(x):
        x=F(x); a=x.numerator*S; b=x.denominator
        return I(a//b,ceilq(a,b))
    def __add__(self,o):
        if not isinstance(o,I): o=I.of(o)
        return I(self.lo+o.lo,self.hi+o.hi)
    __radd__=__add__
    def __neg__(self): return I(-self.hi,-self.lo)
    def __sub__(self,o): return self+-o if isinstance(o,I) else self+I.of(-o)
    def __mul__(self,o):
        if not isinstance(o,I): o=I.of(o)
        p=[self.lo*o.lo,self.lo*o.hi,self.hi*o.lo,self.hi*o.hi]
        return I(min(p)//S,ceilq(max(p),S))
    __rmul__=__mul__
    def __truediv__(self,k):
        assert isinstance(k,int) and k>0
        return I(self.lo//k,ceilq(self.hi,k))
    def sg(self): return 1 if self.lo>0 else -1 if self.hi<0 else 0
def atan_bounds(q,n):
    s=sum(((-1)**k*F(1,(2*k+1)*q**(2*k+1)) for k in range(n)),F(0))
    t=s+(-1)**n*F(1,(2*n+1)*q**(2*n+1))
    return min(s,t),max(s,t)
l,h=atan_bounds(5,90); ll,hh=atan_bounds(239,45)
PI=I(I.of(16*l-4*hh).lo,I.of(16*h-4*ll).hi)
assert PI.hi-PI.lo<=2
def exact_sin(phase):
    k=round(float(phase)/(2*pi))
    r=I.of(phase)-PI*(2*k)
    assert -4*S<=r.lo<=r.hi<=4*S
    z=r; t=r; rr=r*r
    for j in range(1,41):
        t=-(t*rr)/((2*j)*(2*j+1)); z=z+t
    err=I.of(F(4**83,factorial(83))).hi
    return I(z.lo-err,z.hi+err)
def exact_exp(x):
    assert 0<=x<4
    x=I.of(x); t=I.of(1); z=t
    for j in range(1,66):
        t=t*x/j; z=z+t
    err=I.of(2*F(4**66,factorial(66))).hi
    return I(z.lo,z.hi+err)
def add(a,b): return [x+y for x,y in zip(a,b)]
def mul(a,b): return [sum((a[j]*b[k-j] for j in range(k+1)),F(0)) for k in range(4)]
def div(a,b):
    q=[]
    for k in range(4):
        q.append((a[k]-sum((q[j]*b[k-j] for j in range(k)),F(0)))/b[0])
    return q
def jets(t,mode):
    one=[F(1),F(0),F(0),F(0)]
    u=[t,F(1),F(0),F(0)]
    u2=mul(u,u)
    if mode=="circle":
        x=div(add(add(one,[2*z for z in u]),[-z for z in u2]),add(one,u2))
        y=div(add(add(one,[-2*z for z in u]),[-z for z in u2]),add(one,u2))
        return [mul(x,x),x,y,one]
    x=add(one,u); y=[-z for z in mul(x,x)]
    return [mul(y,y),x,y,one]
def solve(B,target):
    A=[[B[j][i] for j in range(4)]+[target[i]] for i in range(4)]
    for j in range(4):
        i=next(i for i in range(j,4) if A[i][j])
        A[i],A[j]=A[j],A[i]; b=A[j][j]; A[j]=[v/b for v in A[j]]
        for i in range(4):
            if i!=j:
                b=A[i][j]; A[i]=[v-b*w for v,w in zip(A[i],A[j])]
    return [row[4] for row in A]
def evaluate(p,x): return sum(v*x**j for j,v in enumerate(p))
def actual_xy(t,mode):
    if mode=="circle":
        return (1+2*t-t*t)/(1+t*t),(1-2*t-t*t)/(1+t*t)
    return 1+t,-(1+t)**2
def choose(t0,h,x,y):
    tp=float(t0+h*x); k=round(tp**(-6)/(2*pi)); center=2*pi*k
    a,b=center-pi/2,center+pi/2
    for _ in range(38):
        z=(a+b)/2; t=z**(-1/6)
        val=exp(float(1/t0**2)-1/t**2)*sin(z)
        if val<float(y): a=z
        else: b=z
    t=F(((a+b)/2)**(-1/6))
    assert t0<t<t0+h
    f=exact_exp(1/t0**2-1/t**2)*exact_sin(1/t**6)
    assert (f-I.of(y)).lo>=-S//10**5 and (f-I.of(y)).hi<=S//10**5
    return t,f
def main():
    rng=random.Random(261231)
    counts=dict(banks=0,rows=0,columns=0,strict_signs=0,anchors=0,positive_quadratics=0)
    for n0 in (10,12,16,20):
      t0=F(1,n0); h=t0**4; A=I(0,I.of(F(1,2**(n0*n0))).hi)
      for rep in range(8):
        X=[F(i+1,10) for i in range(8)]
        origY=[F(rng.randrange(-25,26),160) for _ in X]
        origP=[]
        while len(origP)<12:
            p=[F(rng.randrange(-20,21),120)]+[F(rng.randrange(-6,7),80) for _ in range(3)]
            if min(abs(y-evaluate(p,x)) for x,y in zip(X,origY))>F(1,200):
                origP.append(p)
        for mode in ("circle","parabola"):
            Y=[y if mode=="circle" else y-F(1,8)*x**3 for x,y in zip(X,origY)]
            P=[p[:] for p in origP]
            if mode=="parabola":
                for p in P: p[3]-=F(1,8)
                assert all(p[3]<0 for p in P)
            samples=[choose(t0,h,x,y) for x,y in zip(X,Y)]
            B=jets(t0,mode)
            for p,original in zip(P,origP):
                factor=2*actual_xy(t0,mode)[1] if mode=="circle" else 1
                c=solve(B,[-factor*p[k]/h**k for k in range(4)])
                if mode=="circle":
                    assert (I.of(1)+A*c[0]).sg()==1
                    assert (I.of(-2)+A*c[3]).sg()==-1
                else:
                    assert c[0]>0
                    # Q(1,-2)<0, ensuring the positive-definite quadratic
                    # has true nonempty interior.
                    assert (I.of(-1)+A*(4*c[0]+c[1]-2*c[2]+c[3])).sg()==-1
                counts["anchors"]+=1; counts["positive_quadratics"]+=1
                for x,y,(t,f) in zip(X,origY,samples):
                    xx,yy=actual_xy(t,mode)
                    if mode=="circle":
                        pol=c[0]*xx**2+c[1]*xx+c[2]*yy+c[3]
                        q=I.of(pol)+(I.of(2*yy)+A*c[2])*f+A*f*f
                    else:
                        pol=c[0]*yy**2+c[1]*xx+c[2]*yy+c[3]
                        q=I.of(pol)+(I.of(1)+A*(2*c[0]*yy+c[2]))*f+A*A*c[0]*f*f
                    assert q.sg()==(1 if y>evaluate(original,x) else -1),(n0,rep,mode,p,x,y,q.lo,q.hi)
                    counts["strict_signs"]+=1
            counts["banks"]+=1; counts["rows"]+=len(X); counts["columns"]+=len(P)
    print("recurrent-carrier-interval MATCH")
    for k,v in counts.items(): print(k,v)
if __name__=="__main__": main()
