
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations as Cmb,permutations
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
def const(x):return F(x),F(x)
def sgn(A):
 if A[0]>0:return 1
 if A[1]<0:return -1
 return 0
def sg(x):return (x>0)-(x<0)
def overlap(A,B):return max(A[0],B[0])<=min(A[1],B[1])
rng=random.Random(20261230);strict=zero=half=side=hc=shift=0;near=0
for bank in range(80):
 L=F(rng.randint(1,18),rng.randint(1,12));t=F(rng.randint(-20,20),rng.randint(1,13))
 M={F(rng.randint(-60,60),rng.randint(1,30)) for _ in range(14)}|{t,F(0)}
 M|={-1/m for m in list(M) if m}
 # Source shifts: s_+=1+theta0_cut-f_+(theta0_cut), analogously for minus.
 T=angle(t);P=angle(L*t);Q=angle(t/L)
 sP=add(const(1),T,mul(P,-1));sQ=add(const(1),T,mul(Q,-1))
 z=add(const(F(1,2)),sP,mul(sQ,-1))
 b=t*(1/L-L)/(1+t*t);Z=angle(b)
 assert overlap(z,Z);shift+=1
 order=sorted(M,key=lambda m:(m<t,m));pos={m:i for i,m in enumerate(order)}
 A={}
 for m in order:
    k=int(m<t)
    A[m]=[add(angle(m),mul(T,-1),const(k)),add(angle(L*m),mul(P,-1),const(k)),add(angle(m/L),mul(Q,-1),const(k))]
 for i,j in permutations(order,2):
    k=int(pos[i]>pos[j]);u,v,w=[add(A[j][f],mul(A[i][f],-1),const(k)) for f in (0,1,2)]
    U=add(u,const(-F(1,2)));V=add(A[j][1],mul(A[i][2],-1),const(k),mul(z,-1))
    # Exact sign of original positive wrapped arc minus halfperiod.
    # In increasing absolute slope order, dot=1+i*j>0 means arc<half.
    # Reverse absolute order uses complementary arc.
    true=-sg(1+i*j)*(1 if i<j else -1)
    # common cut wrap restores the same directed projective arc independent of cut.
    if true:
       assert sgn(U)==sgn(V)==true
       strict+=1
       if max(abs(V[0]),abs(V[1]))<F(1,1000):near+=1
       W=add(v,w,const(-1));assert sgn(W)==true;half+=1
       # both-shift law: cannot both move toward opposite half side
       dv=add(v,mul(u,-1));dw=add(w,mul(u,-1))
       assert not (sgn(dv)==sgn(dw)==-true);side+=1
    else:
       assert U[0]<=0<=U[1] and V[0]<=0<=V[1]
       zero+=1
       H1=add(A[i][1],A[i][2],mul(A[i][0],-2));H2=add(A[j][1],A[j][2],mul(A[j][0],-2))
       assert overlap(H1,H2);hc+=1
print("reciprocal diagonal metric stocks",80,"shift controls",shift,"strict arc-z signs",strict,"near <1/1000",near,"exact orthogonal zeros",zero,"arc half/side laws",half,side,"H half-period identities",hc)
# Two actual endpoint maps with nonreciprocal metric coefficients.
# m_+=m+1, m_-=4m-1.  For directed arc -.8->.8 the required z is
# strictly above lower, but for reverse arc it must be strictly below upper.
a=F(-4,5);b=F(4,5)
u=add(angle(b),mul(angle(a),-1))
lower=add(angle(b+1),mul(angle(4*a-1),-1))
upper=add(angle(a+1),mul(angle(4*b-1),-1),const(1))
assert u[1]<F(1,2) and lower[0]>upper[1]
print("nonreciprocal linear maps: disjoint required z interval with strict gap > 0.06",lower[0]-upper[1]>F(3,50))

