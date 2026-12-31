import math, functools
from fractions import Fraction as F

@functools.lru_cache(None)
def motion_convex_tangents(r):
    assert r>1
    def small(x):
        assert 0<=x<=F(1,2)
        lo=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(24))
        return lo,lo+x**49/49
    p,q=small(F(1,5));u,v=small(F(1,239))
    pl,ph=16*p-4*v,16*q-4*u
    assert F(314159,100000)<pl<ph<F(355,113)
    def atan(x):
        assert x>=0
        if x>1:
            lo,hi=atan(1/x);return pl/2-hi,ph/2-lo
        if x>F(1,2):
            lo,hi=small((1-x)/(1+x));return pl/4-hi,ph/4-lo
        return small(x)
    E=r+1/r;rows=[((r-1)/(r+1),F(0))]
    for t in (F(17,16),F(9,8),F(5,4),F(3,2),F(2),F(5,2),F(3),F(4),F(6),F(8),F(12),F(20),F(40)):
       A=(r-1)*t/(r+t*t);B=(r-1)*t/(1+r*t*t)
       assert 0<B<A and A*B<1
       m=(A+B)/(A-B)*(E-2*(1+A*A)*(1+B*B)/(1-A*B)**2)/(E+2)
       a,b=atan(A);c,d=atan(B)
       hi=max((1-m)*a,(1-m)*b)+max((-1-m)*c,(-1-m)*d)
       assert hi>0
       bound=F(math.ceil(10**7*hi/pl),10**7)
       rows.append((m,bound))
    Smax=F(math.ceil(10**7*2*atan((r-1)/(r+1))[1]/pl),10**7)
    return tuple(rows),Smax

# Independent rational evaluation of bounded-angle halfplanes.
def small(x):
    assert 0<=x<=F(1,2)
    z=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(35))
    return z-x**71/71,z
p0,p1=small(F(1,5));q0,q1=small(F(1,239));pl=16*p0-4*q1;ph=16*p1-4*q0
def atan(x):
    assert x>=0
    if x>1:
       a,b=atan(1/x);return pl/2-b,ph/2-a
    if x>F(1,2):
       a,b=small((1-x)/(1+x));return pl/4-b,ph/4-a
    return small(x)
def lin(u,a,v,b):return max(u*a[0],u*a[1])+max(v*b[0],v*b[1])
ctrl=0;algebra=0;D2=0
for R in [F(3,2),F(32016,10000),F(5),F(41,10)]:
 bank,H=motion_convex_tangents(R)
 for r in [R,1+(R-1)/2,1+(R-1)/10]:
    C=r+1/r
    for t in [F(0),F(1,1000),F(1,100),F(1,20),F(1,5),F(1,2),F(4,5),F(1),F(5,4),F(3,2),F(2),F(5,2),F(3),F(4),F(6),F(8),F(12),F(20),F(40),F(1000)]:
       A=(r-1)*t/(r+t*t);B=(r-1)*t/(1+r*t*t)
       assert (C)*A*B*(1-A*B)==A*A+B*B+2*A*A*B*B;algebra+=1
       a,b=atan(A),atan(B)
       assert lin(1,a,1,b)<=H*pl
       for m,z in bank:
          for sg in (-1,1):
             assert lin(sg-m,a,-sg-m,b)<=z*pl,(R,r,t,m,z)
             ctrl+=1
 # Independent exact rational checks of D'' numerator on its entire algebraic sign interval.
 C=R+1/R
 for i in range(1,31):
    x=2/C+(1-2/C)*F(i,31)
    f=(C*x+2/x)/(C+2)
    fp2=(1-x*x)*(2/x**2-C)**2/(C+2)**2
    fpp=(4/x**3-2/x-C*x)/(C+2)
    rhs=4*(x-1)**2*(x+1)**2*(C*C*x*x-C*x*x-2)/(x**5*(C+2)**3)
    assert fpp*(1-f*f)+f*fp2==rhs>0
    D2+=1

hcount=0
for R in [F(3,2),F(32016,10000),F(5),F(41,10)]:
 bank,H=motion_convex_tangents(R)
 for r in [R,1+(R-1)/2,1+(R-1)/10]:
    for t in [F(0),F(1,100),F(1,20),F(1,5),F(1,2),F(4,5),F(1),F(5,4),F(3,2),F(2),F(5,2),F(3),F(4),F(6),F(8),F(12),F(20),F(40),F(1000)]:
       A=(r-1)*t/(r+t*t);B=(r-1)*t/(1+r*t*t)
       a,b=atan(A),atan(B)
       for m,z in bank:
          if m>0:continue
          for u in (-1,1):
             for v in (-1,1):
                assert lin(u+v*m,a,-u+v*m,b)<=z*pl
                hcount+=1
print('universal signed convex-hull exact halfplanes',hcount)
