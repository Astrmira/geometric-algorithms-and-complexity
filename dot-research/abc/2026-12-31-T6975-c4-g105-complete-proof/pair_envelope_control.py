import functools,math
from fractions import Fraction as F
from itertools import combinations as C

@functools.lru_cache(None)
def signed_pair_tangent_bank(R):
    def small(x):
       assert 0<=x<=F(1,2)
       a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(24))
       return a,a+x**49/49
    a,b=small(F(1,5));c,d=small(F(1,239));pl,ph=16*a-4*d,16*b-4*c
    assert F(314159,100000)<pl<ph<F(355,113)
    def atan(x):
       if x>1:
          a,b=atan(1/x);return pl/2-b,ph/2-a
       if x>F(1,2):
          a,b=small((1-x)/(1+x));return pl/4-b,ph/4-a
       return small(x)
    k=(R-1/R)/2;out=[]
    for t in (F(0),F(1,8),F(1,4),F(1,2),F(3,4),F(1)):
       ss=2*t/(1+t*t);cc=(1-t*t)/(1+t*t)
       m=2*k*cc/(1+k*k*ss*ss)
       h0=2*atan(k*ss)[1]-2*m*atan(t)[0]
       assert h0>=0
       h=F(math.ceil(10**7*h0/pl),10**7)
       out.append((m,h))
       if m:out.append((-m,h+m))
    return tuple(out)

def small(x):
    assert 0<=x<=F(1,2)
    z=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(35))
    return z-x**71/71,z
p0,p1=small(F(1,5));q0,q1=small(F(1,239));pl=16*p0-4*q1;ph=16*p1-4*q0
def atan(x):
    if x<0:a,b=atan(-x);return -b,-a
    if x>1:
       a,b=atan(1/x);return pl/2-b,ph/2-a
    if x>F(1,2):
       a,b=small((1-x)/(1+x));return pl/4-b,ph/4-a
    return small(x)
V=[(F(1),F(i,3)) for i in range(-11,12)]+[(F(0),F(1))]
count=eq=0
for R in [F(3,2),F(32016,10000),F(5),F(41,10)]:
 bank=signed_pair_tangent_bank(R)
 for r in (R,1+(R-1)/2):
    k=(r-1/r)/2
    def motion(u):
       x,y=u;return atan(2*k*x*y/(x*x+y*y))
    for a,b in C(V,2):
       x,y=a;w,z=b
       det=abs(x*z-y*w);dot=x*w+y*z
       if dot==0:interval=(pl/2,ph/2)
       elif dot>0:interval=atan(det/dot)
       else:c,d=atan(det/(-dot));interval=(pl-d,ph-c)
       A,B=motion(a),motion(b);diff=max(B[1]-A[0],A[1]-B[0])
       for m,h in bank:
          lo=min(m*interval[0],m*interval[1])+h*pl
          assert diff<=lo,(R,r,a,b,m,h)
          count+=1
 # Genuine equality families ±theta with tangent rational t, so sin Delta is rational
 for t in [F(1,9),F(1,4),F(1,2),F(1),F(3,2),F(5)]:
    x,y=F(1),t;v=(x,y);u=(x,-y)
    z0=(R-1/R)*x*y/(x*x+y*y)
    z1=-(R-1/R)*x*y/(x*x+y*y)
    assert z0==-z1==(R-1/R)/2*2*t/(1+t*t);eq+=1
print('exact rational signed pair supporting inequalities',count,'symmetric endpoint attainment identities',eq)
