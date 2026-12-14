import sympy as s
from itertools import product
x,y,a,b,c,d,R,T,h=s.symbols('x y a b c d R T h')
F=x*x+y*y+x*x*y*y-2*a*x-2*b*y-2*c*x*y+d
D=(1+y*y)*(y*y-2*b*y+d)-(a+c*y)**2
assert s.expand((1+y*y)*F-((1+y*y)*x-a-c*y)**2-D)==0
for q in [-1,1]:
    sub={a:q*b,c:q*(h-1),d:b*b+h*h}
    assert s.expand(D.subs(sub)-(y*y-b*y+h)**2)==0
    assert s.expand(F.subs(sub)-(x+q*y-q*b)**2-(x*y-q*h)**2)==0
X=(R*T-1/(R*T))/2
Y=(R/T-T/R)/2
f=F.subs({x:X,y:Y})
P=s.Poly(s.expand(R**4*T**4*f),R,T)
assert P.degree(R)==P.degree(T)==8
def ds(p):return R*s.diff(p,R)/2
def dt(p):return T*s.diff(p,T)/2
u=(R**2*T**2-1)/(R**2*T**2+1)
v=(R**2-T**2)/(R**2+T**2)
ps=(u+v)/4
pt=(u-v)/4
assert s.cancel(ds(dt(f))-pt*ds(f)-ps*dt(f))==0
assert s.cancel(ps*pt-dt(ps)-3*(u*u-v*v)/16)==0
assert 8*3**8<2**32 and 1028//2>1+8*64
print('double contact SOS x 2; characteristic bidegree',P.degree_list(),'; PDE and gauge identities exact; root/packing margins strict')
