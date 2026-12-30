
from fractions import Fraction as F
from functools import lru_cache
import math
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


@lru_cache(None)
def support(R,l,m):
 R,l,m=F(R),F(l),F(m);assert R>1 and l>=0 and m>=0 and l+m>0
 def P(t):
    u=t*t
    return -R*(l+m*R)*u*u+(m-l)*(R**3-1)*u+R*(l*R+m)
 lo=F(0);hi=F(1)
 while P(hi)>0:hi*=2
 for _ in range(72):
    z=(lo+hi)/2
    if P(z)>0:lo=z
    else:hi=z
 assert P(lo)>=0 and P(hi)<=0
 H=l*(atan(R*hi)[1]-atan(lo)[0])+m*(atan(hi)[1]-atan(lo/R)[0])
 H/=P0
 return F(math.ceil(10**6*H),10**6)

if __name__=='__main__':
 import random
 rng=random.Random(20261230);checks=0;Rset=[F(3,2),F(2),F(10,3),F(7),F(100),F(8101,2500)]
 W=[(1,0),(0,1),(1,1),(1,2),(2,1),(1,4),(4,1),(1,8),(8,1),(2,3),(3,2)]
 def add(*A):return sum(a for a,b in A),sum(b for a,b in A)
 def mul(A,k):return (A[0]*k,A[1]*k) if k>=0 else (A[1]*k,A[0]*k)
 for R in Rset:
    print("R",R,"supports",[(l,m,str(support(R,l,m))) for l,m in W],flush=True)
    for j in range(60):
       b=1+(R-1)*F(rng.randrange(1001),1000)
       t=F(rng.randrange(-300,301),rng.randrange(1,200))
       if j%7==0:t=F(10**7)*(-1 if j%2 else 1)
       U=add(angle(b*t),mul(angle(t),-1));V=add(angle(t/b),mul(angle(t),-1))
       for l,m in W:
          A=add(mul(U,l),mul(V,-m));H=support(R,l,m)
          assert max(abs(A[0]),abs(A[1]))<=H
          checks+=1
 print("exact rational angular support comparisons",checks)

