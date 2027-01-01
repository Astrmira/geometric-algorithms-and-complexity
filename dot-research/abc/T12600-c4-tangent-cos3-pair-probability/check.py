from fractions import Fraction as F
from functools import lru_cache
from math import factorial
import sys,time
M=10**12;Q=4096
def atan_bounds(q,n):
    x=F(1,q);a=F(0);xpow=x
    for k in range(n):
        a+=(-1)**k*xpow/(2*k+1);xpow*=x*x
    rem=xpow/(2*n+1)
    return (a,a+rem) if n%2==0 else (a-rem,a)
a,b=atan_bounds(5,38);c,d=atan_bounds(239,12)
piL=16*a-4*d;piU=16*b-4*c
P=10**22
lo_pi=F(piL*P//1,P);hi_pi=F(-((-piU*P)//1),P)
assert F(31415926535897932384626,P)<piU and hi_pi-lo_pi<=F(1,10**20)
def fl(x):return x.numerator//x.denominator
def ce(x):return -fl(-x)
def cosbound(x):
    a=F(1);t=F(1)
    for j in range(1,21):
        t*= -x*x/F((2*j-1)*(2*j));a+=t
    # j=20 positive; next term negative, alternating tail decreasing.
    rem=abs(t*x*x/F(41*42))
    return a-rem,a
@lru_cache(None)
def cospi(r):
    r=r%2
    if r>1:r=2-r
    # cos monotone on [0,pi]. Bounds may go tiny beyond pi at r=1;
    # special exact endpoints.
    if r==0:return F(1),F(1)
    if r==1:return F(-1),F(-1)
    if r==F(1,2):return F(0),F(0)
    l,_=cosbound(hi_pi*r);_,u=cosbound(lo_pi*r)
    return max(F(-1),l),min(F(1),u)
CL=[];CU=[]
for j in range(Q+1):
    l,u=cospi(F(j,2*Q));l=max(0,l);u=max(0,u)
    CL.append(fl(M*l*l));CU.append(ce(M*u*u))
assert all(CL[i]>=CL[i+1] and CU[i]>=CU[i+1] for i in range(Q))
def qlow(T,R): # t² upper, r² lower
    if R<=0 or T*M>=R:return 0
    z=T*M*M
    lo=0;hi=Q+1
    while lo+1<hi:
      k=(lo+hi)//2
      if CL[k]*R>=z:lo=k
      else:hi=k
    return lo
def qhigh(T,R): # t² lower, r² upper
    if R<=0 or T*M>=R:return 0
    if T<=0:return Q
    z=T*M*M
    lo=-1;hi=Q
    while lo+1<hi:
      k=(lo+hi)//2
      if CU[k]*R<=z:hi=k
      else:lo=k
    return hi
def run(N):
    assert (2*Q)%N==0 and N%4==0
    U=2*Q; fac=U//N
    A=[];C=[];T=[]
    for i in range(N+1):
      l,u=cospi(F(i,2*N));A.append((fl(2*M*l),ce(2*M*u)))
      l,u=cospi(F(i,N));C.append((fl(M*(1-u)),ce(M*(1-l))))
      l,u=cospi(F(4*i,N));T.append((fl(M*(1-u)/2),ce(M*(1-l)/2)))
    # h1/h2 symmetric. Precompute bounds for endpoint pairs.
    H=[]
    for i in range(N):
      al,au=A[i+1][0],A[i][1]
      for j in range(i,N):
        bl,bu=A[j+1][0],A[j][1]
        dl,du=al-bu,au-bl
        sqL=0 if dl<=0<=du else min(dl*dl,du*du)
        sqU=max(dl*dl,du*du)
        H.append((sqL,sqU,2*al*bl,2*au*bu,1 if i==j else 2))
    low=high=0
    for k in range(N):
      cL,cU=C[k][0],C[k+1][1]
      tL=min(T[k][0],T[k+1][0]);tU=max(T[k][1],T[k+1][1])
      dL=min(min(k,N-k),min(k+1,N-k-1))*fac
      dU=max(min(k,N-k),min(k+1,N-k-1))*fac
      for sqL,sqU,abL,abU,sym in H:
        rL=sqL+(abL*cL)//M
        rU=sqU+(abU*cU+M-1)//M
        lo=max(0,qlow(tU,rL)-dU)
        hi=max(0,qhigh(tL,rU)-dL)
        assert lo<=hi
        low+=sym*lo;high+=sym*hi
    den=U*N**3
    print("BOUND",N,low,high,den,float(F(low,den)),float(F(high,den)),flush=True)
for N in [16,32,64,128,256]:
    run(N)
