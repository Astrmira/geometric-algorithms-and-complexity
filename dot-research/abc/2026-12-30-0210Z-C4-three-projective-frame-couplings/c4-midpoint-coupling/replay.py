
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations as Cmb
import random,math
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
def const(x):return F(x),F(x)
def isign(A):
 if A[0]>0:return 1
 if A[1]<0:return -1
 return 0
def sg(x):return (x>0)-(x<0)
def Hinterval(m,p,q):return add(angle(p),angle(q),mul(angle(m),-2))
def poly(a,b,c,m):return m*((a+c-2-2*b*b)+(2*a*c-a-c)*m*m+2*b*(a-c)*m)
def imagprod(m,p,q):
 # Imaginary coefficient of (1+i p)(1+i q)(1-i m)^2.
 return (p+q)*(1-m*m)-2*m*(1-p*q)
# Independent non-reciprocal control: all maps are actual triangular GL.
a,b,c=F(4),F(1),F(1)
assert a*c-b*b==3
S=[]
for m in map(F,[-3,-1,F(-1,10)]):
 p=c*m+b;q=a*m-b
 assert p+q==5*m and isign(add(angle(p),angle(q),const(-1)))==sg(m)
 assert (p<m or q<m) # m<0, cannot both increase
 z=poly(a,b,c,m);assert z==imagprod(m,p,q);s=isign(Hinterval(m,p,q));assert s==sg(z)
 S.append(s)
assert S==[-1,1,-1]
print("non-reciprocal actual maps pass simple sum/side laws but folded H alternates",S)
rng=random.Random(20261230);checks=fold=trip=zero=side=0;near=0
for i in range(96):
 c=F(rng.randint(1,12),rng.randint(1,8));b=F(rng.randint(-15,15),rng.randint(1,12));a=(1+b*b)/c
 assert a*c-b*b==1 and a+c>=2
 A=a+c-2-2*b*b;B=2*b*(a-c)
 M={F(rng.randint(-120,120),rng.randint(1,40)) for _ in range(18)}|{F(0),F(-1),F(1)}
 M|={-1/m for m in list(M) if m}
 N=[]
 for m in sorted(M):
    p=c*m+b;q=a*m-b
    assert p+q==(a+c)*m
    Z=poly(a,b,c,m);assert Z==imagprod(m,p,q)==m*(A*(1-m*m)+B*m)
    u=add(angle(p),angle(q),const(-1))
    if m:assert isign(u)==sg(m)
    else:assert u[0]<=0<=u[1]
    assert not (m>0 and p<m and q<m) and not (m<0 and p>m and q>m)
    side+=1
    H=Hinterval(m,p,q)
    if Z:
       assert isign(H)==sg(Z);checks+=1
       if max(abs(H[0]),abs(H[1]))<F(1,1000):near+=1
    else:assert H[0]<=0<=H[1];zero+=1
    if m:
       assert poly(a,b,c,-1/m)==Z/(m**4)
       fold+=1
       N.append((m if m<0 else -1/m,sg(Z)))
 N.sort()
 for (x,j),(y,k),(z,l) in Cmb(N,3):
    if x<y<z:
       assert not (j==l and j*k<0)
       trip+=1
print("reciprocal rational metric banks",96,"strict H signs",checks,"near <1/1000",near,"H zeros",zero,"sum/side controls",side,"fold identities",fold,"folded triples",trip)

