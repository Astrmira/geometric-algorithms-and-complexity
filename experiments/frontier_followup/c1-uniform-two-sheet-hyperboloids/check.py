import sympy as S
from fractions import Fraction as Q
x,t,d,z,u,Y=S.symbols('x t d z u Y',positive=True)
for f in (d*t,d*x*t-1/(d*t),S.sqrt(x),S.sqrt(1-x)*S.sqrt(1+d*d*t*t),d*S.sqrt(1-d*d*x)*S.sqrt(1+t*t)):
    assert S.simplify((1+d*d*x*t*t)*f.diff(x,t)-d*d*x*t*f.diff(x)-d*d*t*t/2*f.diff(t)+d*d*t/2*f)==0
assert S.simplify(z+u*u/(S.sqrt(z*z+u*u)+z)-S.sqrt(z*z+u*u))==0
assert S.expand((1-d**2*x)*(1+d**2/Y**2)-(1+d**2*(Y**-2-x)/2)**2+d**4*(Y**-2+x)**2/4)==0
print('far PDE on all bases, reciprocal radical and neck cancellation exact')
n=0
for a,b,c in [(-10,-1,1),(-2,-1,10000),(-100001,-1,1),(-4,-3,2)]:
    B=b-a
    A=c-a
    h=Q(B,A)
    for X in (Q(0),Q(1,3),Q(1)):
        for y in (Q(0),Q(1,2),Q(1),1/h,Q(2**80)):
            U=a-y*B
            V=a+X*B
            assert abs((a-U)*(a-V))/B**2==X*y
            assert (b-U)*(b-V)/B**2==(1-X)*(1+y)
            assert (c-U)*(c-V)/A**2==(1-h*X)*(1+h*y)
            n+=1
print('signed-axis chambers including endpoints and far scale:',n)
