from fractions import Fraction as F
from itertools import permutations
import random
# First-order two-coordinate exact automatic differentiation.
class J:
    def __init__(self,x,dx=0,dy=0):
        self.x=F(x);self.dx=F(dx);self.dy=F(dy)
    @staticmethod
    def asj(x):return x if isinstance(x,J) else J(x)
    def __add__(self,b):
        b=J.asj(b);return J(self.x+b.x,self.dx+b.dx,self.dy+b.dy)
    __radd__=__add__
    def __neg__(self):return J(-self.x,-self.dx,-self.dy)
    def __sub__(self,b):return self+-J.asj(b)
    def __rsub__(self,b):return J.asj(b)+-self
    def __mul__(self,b):
        b=J.asj(b);return J(self.x*b.x,self.dx*b.x+self.x*b.dx,self.dy*b.x+self.x*b.dy)
    __rmul__=__mul__
    def __truediv__(self,b):
        b=J.asj(b);return J(self.x/b.x,(self.dx*b.x-self.x*b.dx)/(b.x*b.x),(self.dy*b.x-self.x*b.dy)/(b.x*b.x))
    def __rtruediv__(self,b):return J.asj(b)/self
    def __pow__(self,k):
        if k==0:return J(1)
        assert k>0
        return self*(self**(k-1))
def gamma(t,eps):
    C=(1-t*t)/(1+t*t);S=2*t/(1+t*t)
    return (2*C,S+eps*S**3)
def tangent(t,eps):
    # derivative in rational half-angle coordinate; scale irrelevant to s
    Cprime=-4*t/(1+t*t)**2
    Sprime=2*(1-t*t)/(1+t*t)**2
    S=2*t/(1+t*t)
    return (2*Cprime,Sprime*(1+3*eps*S*S))
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def rot(a):return (-a[1],a[0])
def det3(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def traceip(a,b):return a[0]*b[0]+2*a[1]*b[1]+a[2]*b[2]
def Mdet(a):return a[0]*a[2]-a[1]*a[1]
# L in coordinates xx,xy,yy with unnormalized rational chords.
def coeff(p,q,eps):
    g=gamma(p,eps);gg=gamma(q,eps)
    d=(gg[0]-g[0],gg[1]-g[1]);n=rot(d)
    tp=tangent(p,eps);tq=tangent(q,eps)
    ss=dot(tp,d)/dot(tp,n)+dot(tq,d)/dot(tq,n)
    l=dot(d,d)
    L=((ss*d[0]*d[0]+2*d[0]*n[0])/l,(ss*d[0]*d[1]+d[0]*n[1]+n[0]*d[1])/l,(ss*d[1]*d[1]+2*d[1]*n[1])/l)
    return L,ss,d,n

# Exact rank-one normal derivative identity, with Q kept fixed at the base
# pair; use rational chord frame without square roots.
P=0;Q=0;Z=0
xs=[F(i,13) for i in range(-12,13)]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
for eps in [F(0),F(1,100),F(1,20)]:
    for p in xs:
        for q in xs:
            if p==q:continue
            A,S,d,n=coeff(J(p,1),J(q,0,1),eps)
            dd=tuple(a.x for a in d);nn=tuple(a.x for a in n);z=dot(dd,dd)
            Q0=(nn[0]**2/z,nn[0]*nn[1]/z,nn[1]**2/z)
            assert Q0[0]+Q0[2]==1 and Mdet(Q0)==0
            assert traceip(Q0,tuple(a.x for a in A))==0
            tp=tangent(p,eps);tq=tangent(q,eps)
            thp=-cross(dd,tp)/z;thq=cross(dd,tq)/z
            fp=traceip(Q0,tuple(a.dx for a in A));fq=traceip(Q0,tuple(a.dy for a in A))
            assert fp==2*thp and fq==2*thq and fp and fq
            P+=1
# Fixed-order model projective chart s=y^k, verify exact grid small-ball
# counts with rho>h. Raising to integer k avoids fractional arithmetic.
B=0;N=0
for k in range(1,11):
    for M in [64,128,256]:
        ys=[F(i,M) for i in range(-M,M+1)]
        vals=[y**k for y in ys]
        for rho in [F(1,8),F(1,16),F(1,32)]:
            theta_count=2*int(M*rho)+1
            for e in range(-M,M+1,7):
                v=F(e,M)**k
                y_count=sum(abs(s-v)<=rho for s in vals)
                total=theta_count*y_count
                # Constants deliberately loose, uniform for this toy model.
                assert total**k<=F(64**k*M**(2*k))*rho**(k+1)
                B+=1;N+=total
        sigma=1-F(1,2*(k+1))
        assert F(1,2)<sigma<1
        assert sigma*(1+F(1,k))==1+F(1,2*k)
        assert F(3,2)-sigma<=F(3,4)
# Finite-order one-dimensional model sublevel intervals, grid count.
C=0
for m in range(1,11):
    for M in [64,128,256]:
        for threshold in [F(1,8),F(1,16),F(1,32)]:
            cnt=sum(abs(F(i,M)**m)<=threshold for i in range(-M,M+1))
            assert cnt**m<=F((4*M)**m)*threshold
            C+=1
print("MATCH",P,B,N,C)
