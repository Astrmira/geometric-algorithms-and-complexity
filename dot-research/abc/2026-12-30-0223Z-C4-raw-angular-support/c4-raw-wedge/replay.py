
from fractions import Fraction as F
from functools import lru_cache
import random
@lru_cache(None)
def a_small(x):
    assert 0<=x<=F(1,2)
    lo=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(24))
    return lo,lo+x**49/49
a,b=a_small(F(1,5));c,d=a_small(F(1,239));D0=10**28
P0=F(((16*a-4*d)*D0).__floor__(),D0);P1=F(((16*b-4*c)*D0).__ceil__(),D0)
@lru_cache(None)
def atan(x):
    if x>1:
        a,b=atan(1/x);return P0/2-b,P1/2-a
    if x>F(1,2):
        a,b=atan((1-x)/(1+x));return P0/4-b,P1/4-a
    return a_small(x)
def angle(m):
    if m<0:a,b=angle(-m);return 1-b,1-a
    a,b=atan(m);return F(1,2)+a/P1,F(1,2)+b/P0


def add(*A):return sum(a for a,b in A),sum(b for a,b in A)
def mul(A,k):return (A[0]*k,A[1]*k) if k>=0 else (A[1]*k,A[0]*k)
def sg(x):return (x>0)-(x<0)
def isign(A):
 if A[0]>0:return 1
 if A[1]<0:return -1
 return 0
rng=random.Random(20261230);ct=zero=sharp=0
for j in range(120):
 b=F(rng.randint(1,30),rng.randint(1,15));b=max(b,1/b)
 if j%9==0:b=F(1)
 R=b+F(1,100000)
 M=[F(0),F(1,10**8),F(10**8),F(-1,10**8),F(-10**8)]
 M += [F(rng.randint(-200,200),rng.randint(1,50)) for _ in range(24)]
 for m in M:
    U=add(angle(b*m),mul(angle(m),-1))
    V=add(angle(m/b),mul(angle(m),-1))
    if m==0 or b==1:
       assert U[0]<=0<=U[1] and V[0]<=0<=V[1];zero+=1;continue
    s=sg(m);assert isign(U)==s and isign(V)==-s
    x=abs((b-1)*m/(1+b*m*m));y=abs((b-1)*m/(b+m*m))
    assert F(1,b)<=x/y<=b
    A=mul(add(U,mul(V,R)),s);B=mul(add(mul(V,-1),mul(U,-R)),s)
    assert A[1]<0 and B[1]<0
    if abs(m)==F(1,10**8):assert abs(x/y-b)<F(1,10**12);sharp+=1
    if abs(m)==F(10**8):assert abs(x/y-1/b)<F(1,10**12);sharp+=1
    ct+=1
print("reciprocal rational diagonal banks",120,"strict wedge checks",ct,"exact zero cases",zero,"sharp small/large tangent limits",sharp)
# Nonreciprocal actual diagonal maps can raw-displace in same direction.
m=F(1,2);U=add(angle(2*m),mul(angle(m),-1));V=add(angle(3*m),mul(angle(m),-1))
assert U[0]>0 and V[0]>0
print("independent nonreciprocal diagonal maps have strictly same-sign raw displacement")

