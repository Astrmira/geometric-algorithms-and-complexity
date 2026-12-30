
from fractions import Fraction as F
from functools import lru_cache
import math
@lru_cache(None)
def a_small(x):
    assert 0<=x<=F(1,2)
    lo=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(24))
    return lo,lo+x**49/49
_sp_a,_sp_b=a_small(F(1,5));_sp_c,_sp_d=a_small(F(1,239));_SP_D=10**28
P0=F(((16*_sp_a-4*_sp_d)*_SP_D).__floor__(),_SP_D);P1=F(((16*_sp_b-4*_sp_c)*_SP_D).__ceil__(),_SP_D)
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

@lru_cache(None)
def mixed_support(R,l,n):
 R,l,n=F(R),F(l),F(n);assert R>1 and l>=n>=0 and l>0
 def P(t):
    u=t*t
    return -R*(l-n*R)*u*u+(-n-l)*(R**3-1)*u+R*(l*R-n)
 lo=F(0);hi=F(1)
 assert P(lo)>0 and P(hi)<0
 for _ in range(72):
    z=(lo+hi)/2
    if P(z)>0:lo=z
    else:hi=z
 assert P(lo)>=0 and P(hi)<=0
 H=l*(atan(R*hi)[1]-atan(lo)[0])-n*(atan(lo)[0]-atan(hi/R)[1])
 H/=P0
 return F(math.ceil(10**6*H),10**6)

if __name__=='__main__':
 import random
 rng=random.Random(493);ct=0
 def add(*A):return sum(a for a,b in A),sum(b for a,b in A)
 def mul(A,k):return (A[0]*k,A[1]*k) if k>=0 else (A[1]*k,A[0]*k)
 W=[(1,0),(1,1),(2,1),(3,1),(4,1),(8,1),(3,2),(4,3)]
 for R in map(F,["3/2","2","33167/10000","8101/2500","7","100"]):
    print("R",R,[(l,n,str(mixed_support(R,l,n))) for l,n in W])
    for i in range(60):
       b=1+(R-1)*F(rng.randrange(1001),1000);t=F(rng.randrange(-150,151),rng.randrange(1,100))
       U=add(angle(b*t),mul(angle(t),-1));V=add(angle(t/b),mul(angle(t),-1))
       for l,n in W:
          H=mixed_support(R,l,n)
          for A in (add(mul(U,l),mul(V,n)),add(mul(U,n),mul(V,l))):
             assert max(abs(A[0]),abs(A[1]))<=H
             ct+=1
 print("exact mixed close sign support comparisons",ct)

