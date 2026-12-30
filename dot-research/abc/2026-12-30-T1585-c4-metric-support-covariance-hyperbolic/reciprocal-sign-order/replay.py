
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



import random,itertools
sg=lambda x:(x>0)-(x<0)
def add(*A):return sum(a for a,b in A),sum(b for a,b in A)
def mul(A,k):return (A[0]*k,A[1]*k) if k>=0 else (A[1]*k,A[0]*k)
def isig(A):return 1 if A[0]>0 else -1 if A[1]<0 else 0
rng=random.Random(498)
pair=order=zero=0
for _ in range(100):
    c=F(rng.randrange(1,120),rng.randrange(1,120));b=F(rng.randrange(-100,101),rng.randrange(1,100));a=(1+b*b)/c
    M=sorted(set(F(rng.randrange(-100,101),rng.randrange(1,100)) for _ in range(25)) | {F(0),F(1),F(-1)})
    P=[c*m+b for m in M];Q=[a*m-b for m in M]
    for i,j in itertools.combinations_with_replacement(range(len(M)),2):
        t=sg(M[i]+M[j])
        for A,B in [(P[i]+P[j],Q[i]+Q[j]),(P[i]+Q[j],P[j]+Q[i])]:
            assert A+B==(a+c)*(M[i]+M[j]);assert not (t and sg(A)==sg(B)==-t);pair+=1
            zero+=(not t)
        if i<j:
            A=P[j]+Q[i];B=P[i]+Q[j]
            assert A-B==(c-a)*(M[j]-M[i])
            if A*B<0:assert sg(A)==sg(c-a);order+=1
# Exact one-direction condition / two-direction failure for independent triangular maps.
M=[F(-1),F(11,10)];P=[2*m-F(1,5) for m in M];Q=[F(4,5)*m-F(1,5) for m in M]
for m,p,q in zip(M,P,Q):
    assert sg(p+q)==sg(m)
    assert sg(m)*(p-m)>=0 or sg(m)*(q-m)>=0
assert sum(M)>0>sum(P) and sum(Q)<0
print('actual reciprocal pair sign controls',pair,'zero midpoint sums',zero,'strict crossed orientation controls',order)
print('independence stock',M,P,Q,'pair sums',sum(M),sum(P),sum(Q))

# Rational actual stretches, exact atan intervals.
ratios=raw=unresolved=0
W=[(1,8),(1,4),(1,2),(2,3),(1,1),(3,2),(2,1),(4,1),(8,1),(7,5),(5,7)]
for r in [F(1),F(101,100),F(5,4),F(3,2),F(2),F(8101,2500),F(10),F(100)]:
    T=sorted(set(F(rng.randrange(1,160),rng.randrange(1,160)) for _ in range(45))|{F(1,1000),F(1),F(1000)})
    D=[]
    for t in T:
        U=add(angle(r*t),mul(angle(t),-1))
        V=add(angle(t/r),mul(angle(t),-1))
        D.append((U,V))
        if r>1:assert isig(U)==1 and isig(V)==-1
    if r>1:
        for i,j in itertools.combinations(range(len(T)),2):
            U,V=D[i];A,B=D[j]
            # K_i > K_j means U_i*(-V_j) > U_j*(-V_i).
            assert U[0]*(-B[1])>A[1]*(-V[0]);ratios+=1
    for l,n in W:
        signs=[isig(add(mul(U,l),mul(V,n))) for U,V in D]
        for i,j in itertools.combinations(range(len(T)),2):
            # Positive quadrant increases t; negative quadrant increases from -infty to 0.
            # Oddness reverses signs and reverses the endpoint order, so both are checked.
            for a,b in [(signs[i],signs[j]),(-signs[j],-signs[i])]:
                assert not(a==-1 and b==1);raw+=1
                unresolved+=not(a and b)
print('exact strictly descending positive ratios',ratios,'raw arc weighted sign controls',raw,'including non-strict/zero interval controls',unresolved)
