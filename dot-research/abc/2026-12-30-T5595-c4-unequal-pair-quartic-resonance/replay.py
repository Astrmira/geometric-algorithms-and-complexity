#!/usr/bin/env python3
from fractions import Fraction as F
from math import isqrt
import sympy as sy
# Independent symbolic finite coefficients, without any fitted constants.
u,p,D,H,C,S=sy.symbols('u p D H C S', real=True)
e=sy.symbols('e', real=True)
t=u+p**2*u**3/2-e*D*p**2*u**4/(2*H)
lhs=D*(1+u**2/2+u**4/24)+e*H*(u+u**3/6)
rhs=D*(1+t**2/2+t**4/24)+e*H*(t+t**3/6)*(1-p**2*u**2/2+p**4*u**4/24)
rem=sy.Poly(sy.expand(rhs-lhs).subs(e**2,1),u)
assert all(sy.simplify(rem.nth(i))==0 for i in range(5))
s=sy.exp(u)
Pp=(s*s+3)**2/(16*s);Pm=(3*s*s+1)**2/(16*s**3)
assert sy.series(Pp,u,0,5).removeO()==1+3*u**2/4+u**3/4+u**4/4
assert sy.series(Pm,u,0,5).removeO()==1+3*u**2/4-u**3/4+u**4/4
phi=1+3*t*t/4+t**3*(C-3*S*p*u)/4+t**4/4
coef=sy.expand(phi).coeff(u,4)
assert sy.expand(coef-(sy.Rational(1,4)+3*p*p/4-3*S*p/4))==0
assert sy.simplify(sy.diff(coef,p).subs(p,S/2))==0
assert sy.simplify(coef.subs(p,S/2)-(sy.Rational(1,4)-3*S*S/16))==0
print('symbolic trace through fourth order, radial expansions, optimum quadratic coefficient: exact')

# Certified rational intervals, outward round each arithmetic operation to avoid
# exponential fraction growth, square-root enclosures by integer isqrt.
Z=10**70
def low(x):return F(x.numerator*Z//x.denominator,Z)
def high(x):return -low(-x)
class I:
    def __init__(self,a,b=None):
        a=F(a);b=a if b is None else F(b)
        self.a=low(a);self.b=high(b);assert self.a<=self.b
    @staticmethod
    def of(x):return x if isinstance(x,I) else I(x)
    def __add__(x,y):
        y=I.of(y);return I(x.a+y.a,x.b+y.b)
    __radd__=__add__
    def __neg__(x):return I(-x.b,-x.a)
    def __sub__(x,y):return x+-I.of(y)
    def __rsub__(x,y):return I.of(y)+-x
    def __mul__(x,y):
        y=I.of(y);v=[x.a*y.a,x.a*y.b,x.b*y.a,x.b*y.b];return I(min(v),max(v))
    __rmul__=__mul__
    def inv(x):
        assert x.a*x.b>0
        return I(1/x.b,1/x.a)
    def __truediv__(x,y):return x*I.of(y).inv()
    def __rtruediv__(x,y):return I.of(y)*x.inv()
    def __pow__(x,n):
        assert isinstance(n,int)
        if n<0:return x.inv()**(-n)
        out=I(1)
        for i in range(n):out=out*x
        return out
    def sqrt(x):
        assert x.a>=0
        a=isqrt(x.a.numerator*Z*Z//x.a.denominator)
        b=isqrt(x.b.numerator*Z*Z//x.b.denominator)
        return I(F(a,Z),F(b+1,Z))
    def absmax(x):return max(abs(x.a),abs(x.b))
    def mid(x):return (x.a+x.b)/2
def phi_rad(s,C):
    return ((1+C)*(s*s+3)**2/s+(1-C)*(3*s*s+1)**2/s**3)/32
max_err=F(0);max_gain_err=F(0);strict=0;equal=0;cnt=0
for n in [1,2,3,4,5,10,20]:
    D=I(1+F(2*n*n,3));H=(D*D-1).sqrt();L=D+H
    den=I(n*n+3)*I(n*n+3).sqrt()
    CL=I(n*(n*n-9))/den
    SL=3*I(3).sqrt()*(n*n-1)/den
    assert (CL*CL+SL*SL-1).absmax()<F(1,10**60)
    for e in [1,-1]:
        C=e*CL;S=e*SL
        for h in map(F,['1/100','1/1000','1/10000']):
            q=S*h/2;cp=(1-q*q)/(1+q*q);sp=2*q/(1+q*q)
            assert (cp*cp+sp*sp-1).absmax()<F(1,10**60)
            newC=C*(4*cp**3-3*cp)-S*(3*sp-4*sp**3)
            target=L*I((1+h)**(2*e))
            T=(target+1/target)/2
            a=D+e*H*cp;b=D-e*H*cp
            disc=T*T-a*b;z=(T+e*disc.sqrt())/a
            assert z.a>1
            assert ((a*z+b/z)/2-T).absmax()<F(1,10**55)
            trial=phi_rad(z,newC)
            align=phi_rad(I((1+h)**2),C)
            gain=(align-trial)/h**4
            predicted=3*S*S
            err=(gain-predicted).absmax()/h
            assert err<100
            max_gain_err=max(max_gain_err,err)
            if n!=1:
                assert gain.a>0;strict+=1
            else:
                assert gain.absmax()<F(1,10**48);equal+=1
            normalized=(trial-1-3*h*h-(2*C-3)*h**3)/h**4
            expected=F(15,4)-3*C+3*C*C
            er=(normalized-expected).absmax()/h
            assert er<100;max_err=max(max_err,er)
            cnt+=1
        print('actual shear',n,'side',e,'C approx',format(float(C.mid()),'.9f'),
              'quartic coeff',format(float((1+3*C*C).mid()),'.9f'),
              'gain/h^4 at h=1e-4',format(float(gain.mid()),'.9f'))
print('actual algebraic controls',cnt,'strict improvements',strict,'symmetry equalities',equal,
      'rigorous normalized errors <',int(max_err)+1,int(max_gain_err)+1)
