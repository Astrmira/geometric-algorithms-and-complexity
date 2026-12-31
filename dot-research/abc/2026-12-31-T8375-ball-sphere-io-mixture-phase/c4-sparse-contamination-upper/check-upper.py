# Exact rational hybrid upper: use the same physical angular-grid spectrum.
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20261231)
checks_b=checks_i=banks=0
# circle points (x,y) from rational stereographic parameter
def circ(t):
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
for e in range(5,11):
    h=F(1,2**e)
    for t in [h,F(1,10),F(1,3),F(3,4),F(1)]:
        half,yy=2*t/(1+t*t),(1-t*t)/(1+t*t)
        L=2*half
        if L<h:continue
        c=2*yy
        # p=(-half,yy), q=(half,yy); use physical chord coordinates.
        for v in [-h/128,-h/256,F(0),h/256,h/128]:
            # same ratio h^-2, normalize d=1
            a=(h*h+v*v)/(1+h*h*v*v)
            u=(h*h-1)*v/(1+h*h*v*v)
            assert a-u*u>0 and a<2*h*h
            assert (a+1)**2/(a-u*u)==(1+h*h)**2/h**2
            def Fpoly(X,Y):
                R=X*(X-L)+Y*Y+c*Y
                return a*R+(1-a)*Y*Y+2*u*(X-L)*Y
            assert Fpoly(0,0)==0 and Fpoly(L,0)==0
            for tt in [F(i,37) for i in range(-80,81)]:
                p,q=circ(tt);X,Y=p+half,q-yy
                if Y==0:continue
                R=X*(X-L)+Y*Y+c*Y
                assert R==0
                adverse=2*u*(X-L)*Y<0
                if adverse and X*X+Y*Y<h*h/100:continue
                assert Fpoly(X,Y)>0
                checks_b+=1
            for j in range(50):
                x,y=F(rng.randint(-19,19),20),F(rng.randint(-19,19),20)
                if x*x+y*y>=1:continue
                X,Y=x+half,y-yy
                if abs(Y)<16*h:continue
                assert Fpoly(X,Y)>0
                checks_i+=1
            banks+=1
print("Rational boundary pivot/inner-clearance shape banks:",banks)
print("Strict boundary outsider checks:",checks_b,"strict disk outsider checks:",checks_i)
for i in range(1,100):
    gamma=F(i,100);a=max(F(6,5),(4-gamma)/3)
    assert all(x<=a for x in [2-a,6-4*a,F(1),4-gamma-2*a,5-gamma-3*a])
print("Exact expectation upper exponent arithmetic gamma=.01..99")
