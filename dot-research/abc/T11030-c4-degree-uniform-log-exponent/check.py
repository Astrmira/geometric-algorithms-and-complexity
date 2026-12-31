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

# P for rationally parameterized nonelliptic oval:
# P(x,y)=y^2 - U(1+eps U)^2, U=1-x^2/4, deg 6.
def gradP(g,eps):
    x,y=g;U=1-x*x/4
    return (x*(1+eps*U)*(1+3*eps*U)/2,2*y)
def N_and_R(p,q,eps):
    P=gamma(p,eps);Q=gamma(q,eps)
    d=(Q[0]-P[0],Q[1]-P[1]);n=rot(d)
    tp=rot(gradP(P,eps));tq=rot(gradP(Q,eps))
    ap,bp=dot(tp,d),dot(tp,n)
    aq,bq=dot(tq,d),dot(tq,n)
    s_num=ap*bq+aq*bp
    s_den=bp*bq
    R=s_den*dot(d,d)
    N=(s_num*d[0]*d[0]+s_den*2*d[0]*n[0],
       s_num*d[0]*d[1]+s_den*(d[0]*n[1]+n[0]*d[1]),
       s_num*d[1]*d[1]+s_den*2*d[1]*n[1])
    return N,R,tp,tq
D=0;Z=0;X=0;K=0
xs=[F(i,9) for i in range(-10,11)]
for eps in [F(0),F(1,100),F(1,20)]:
    for p in xs:
        for q in xs:
            if p==q:continue
            pp=J(p,1);qq=J(q,0,1)
            A,s,d,n=coeff(pp,qq,eps)
            N,R,Tp,Tq=N_and_R(pp,qq,eps)
            for a,b in zip(A,N):
                z=b/R
                assert (a.x,a.dx,a.dy)==(z.x,z.dx,z.dy)
            # Scale raw parameter derivatives to the polynomial vector field W.
            p_der=tangent(p,eps);q_der=tangent(q,eps)
            p_i=0 if p_der[0] else 1;q_i=0 if q_der[0] else 1
            alpha=Tp[p_i].x/p_der[p_i];beta=Tq[q_i].x/q_der[q_i]
            assert all(a.x==alpha*b for a,b in zip(Tp,p_der))
            assert all(a.x==beta*b for a,b in zip(Tq,q_der))
            A0=tuple(a.x for a in A);A1=tuple(alpha*a.dx for a in A);A2=tuple(beta*a.dy for a in A)
            N0=tuple(a.x for a in N);N1=tuple(alpha*a.dx for a in N);N2=tuple(beta*a.dy for a in N)
            left=det3(N0,N1,N2)
            right=R.x**3*det3(A0,A1,A2)
            assert left==right
            D+=1
            if not eps:
                assert left==0
                Z+=1
            elif left:
                X+=1
# Degree/order/power exponents throughout the explicit ledger.
for d in range(2,1001):
    kd=8*d+2
    assert kd==(2*d+2)+3*d+3*d
    order=4*d*kd
    k=24*d*kd
    assert F(k,order)==6
    zeta=[2,3,10,13,13]  # a,m,R,r_big,r_anchor
    assert zeta[1]==1+zeta[0] and zeta[2]==1+3*zeta[1] and zeta[3]==zeta[1]+zeta[2]
    helper_z,helper_d=13,1
    time_z,time_d=1+2*13+3,7
    transverse_z,transverse_d=0,6
    integral_z=helper_z+time_z+transverse_z
    integral_d=helper_d+time_d+transverse_d
    assert (integral_z,integral_d)==(43,14)
    area_z,area_d=integral_z+3,integral_d
    lamlo_z,lamlo_d=integral_z,integral_d+36
    lamhi_z,lamhi_d=3,6
    main_z=area_z+lamhi_z+2*13
    main_d=area_d+lamhi_d+14
    assert (area_z,area_d)==(46,14)
    assert (lamlo_z,lamlo_d)==(43,50)
    assert (main_z,main_d)==(75,34)
    assert 4*(main_z*k+main_d)<=60000*(d+1)**2
    K+=1
print("MATCH",D,Z,X,K)
