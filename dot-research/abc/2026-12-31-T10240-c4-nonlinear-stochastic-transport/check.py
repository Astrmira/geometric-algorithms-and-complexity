from fractions import Fraction as F
from itertools import product
import random
R=random.Random(20261231)
def L(x,a,B,c):
    return c+sum(u*v for u,v in zip(a,x))+sum(B[i][j]*x[i]*x[j] for i in range(len(x)) for j in range(len(x)))
def grad(x,a,B):
    return tuple(a[i]+2*sum(B[i][j]*x[j] for j in range(len(x))) for i in range(len(x)))
taylor=0;jac=0;strip=0;kern=0
for d in (2,3,4):
    for _ in range(600):
        a=[F(R.randrange(-10,11),7) for _ in range(d)]
        B=[[F(0) for j in range(d)] for i in range(d)]
        for i in range(d):
            for j in range(i,d):B[i][j]=B[j][i]=F(R.randrange(-3,4),5)
        x=[F(R.randrange(-10,11),7) for _ in range(d)];y=[F(R.randrange(-10,11),11) for _ in range(d)]
        z=[F(R.randrange(-6,7),10) for _ in range(d)];sc=F(1,5);e=F(R.randrange(1,10),1000)
        v=[y[i]-x[i]+sc*z[i] for i in range(d)];xp=[x[i]+e*v[i] for i in range(d)]
        g=grad(x,a,B);q=sum(B[i][j]*v[i]*v[j] for i in range(d) for j in range(d))
        assert (L(xp,a,B,F(0))-L(x,a,B,F(0)))/e==sum(g[i]*v[i] for i in range(d))+e*q;taylor+=1
        gp=grad(xp,a,B)
        assert all(sc*gp[i]-sc*g[i]==2*sc*e*sum(B[i][j]*v[j] for j in range(d)) for i in range(d));jac+=d
for _ in range(5000):
    x=F(R.randrange(5,21),10);b=F(R.randrange(-10,20),10);c=b+F(R.randrange(1,8),7)
    length=max(F(0),min(F(1),c/x)-max(F(0),b/x))
    assert length<=2*(c-b);strip+=1
    y=F(R.randrange(-10,11),10)
    # (x+y^2,y) strip fiber length for x in [0,1]
    length=max(F(0),min(F(1),c-y*y)-max(F(0),b-y*y))
    assert length<=c-b;strip+=1
# exact L1 translation/scale bound for elementary uniform kernels (finite-bank illustration)
for _ in range(2500):
    l=F(R.randrange(-5,6),7);s=F(R.randrange(1,10),9);m=F(R.randrange(-5,6),7);t=F(R.randrange(1,10),9)
    A=[l,l+s];B=[m,m+t]
    over=max(F(0),min(A[1],B[1])-max(A[0],B[0]))
    L1=2-2*over/max(s,t)
    assert 0<=L1<=2 and L1<=2*(abs(l-m)+abs(s-t))/min(s,t)
    kern+=1
print("MATCH",taylor,jac,strip,kern)
