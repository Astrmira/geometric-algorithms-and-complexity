import sympy as S
from fractions import Fraction as Q
U,V,d,x,y,h=S.symbols('U V d x y h', positive=True)
s=(U+d**2/U)/2
t=(V-d**2/V)/2
p=(U-d**2/U)/2
q=(V+d**2/V)/2
w=d**4/(U*V)**2
def zero(f):assert S.cancel(f)==0
zero(s*s-p*p-d*d)
zero(q*q-t*t-d*d)
zero(4*(s*s-t*t)-(U*U-V*V)*(1-w)-4*d*d)
zero(4*(s*s+t*t)-(U*U+V*V)*(1+w))
zero(2*(s*t+p*q)-U*V*(1-w))
zero(2*(p*q-s*t)-d*d*(U/V-V/U))
zero(128*((1-(s*s-t*t)/2)**2-(1-s*s)*(1+t*t))-2*(U*U+V*V)**2*(1+w)**2)
print('seven positive-coordinate and quartic identities verified')
for f in [S.Integer(1),x-y,S.sqrt(x*y),S.sqrt((x-d*d)*(y+d*d)),S.sqrt((1-x)*(1+y))]:
    assert S.simplify(2*(x+y)*f.diff(x,y)-f.diff(x)-f.diff(y))==0
for f in [h,x*h-1/h,S.sqrt(x),S.sqrt(x-d*d)*S.sqrt(1+d*d*h*h),S.sqrt(1-x)*S.sqrt(1+h*h)]:
    assert S.simplify((1+x*h*h)*f.diff(x,h)-x*h*f.diff(x)-h*h*f.diff(h)/2+h*f/2)==0
print('ten PDE bases verified')
# At a two-sided zero normalize M=1, S within [99/101,101/99], small arm ≤1/100.
lo,hi=Q(99,101),Q(101,99)
err=(1+hi)/100
assert lo-Q(2,100)-err>Q(9,10) and hi+err<Q(11,10) and err<Q(4,100)
assert Q(1,1000)*3+Q(2,1000)*Q(3004,1000)<Q(1,100)
print('log-slope constants checked')
for a,b,c in [(-1,1,2),(-1,1,2**128),(-1,2**128,2**128+1)]:
    d2=Q(b-a,c-a)
    for X in [d2,(1+d2)/2,Q(1)]:
        for Y in [Q(0),d2,Q(1),Q(2**128)]:
            u=a-(c-a)*Y
            v=a+(c-a)*X
            assert abs((a-u)*(a-v))/(c-a)**2==X*Y
            assert abs((b-u)*(b-v))/(c-a)**2==(X-d2)*(Y+d2)
            assert abs((c-u)*(c-v))/(c-a)**2==(1-X)*(1+Y)
print('36 signed chambers through both degenerations verified')
