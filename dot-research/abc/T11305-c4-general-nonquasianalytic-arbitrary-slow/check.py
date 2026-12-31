from fractions import Fraction as F
from math import factorial, comb
from collections import defaultdict
import random
rng=random.Random(17623)
def conv(p,q,L=5):
    z=[F(0)]*(L+1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):
            if i+j<=L:z[i+j]+=a*b
    return z
def solve(A,b):
    n=len(A);A=[list(row)+[x] for row,x in zip(A,b)]
    for k in range(n):
        i=next(i for i in range(k,n) if A[i][k])
        A[k],A[i]=A[i],A[k];v=A[k][k];A[k]=[x/v for x in A[k]]
        for i in range(n):
            if i!=k:
                z=A[i][k];A[i]=[a-z*t for a,t in zip(A[i],A[k])]
    return [A[i][-1] for i in range(n)]
def det(A):
    n=len(A);A=[r[:] for r in A];d=F(1)
    for k in range(n):
        i=next((i for i in range(k,n) if A[i][k]),None)
        if i is None:return F(0)
        if i!=k:A[k],A[i]=A[i],A[k];d=-d
        v=A[k][k];d*=v
        for i in range(k+1,n):
            z=A[i][k]/v
            for j in range(k+1,n):A[i][j]-=z*A[k][j]
            A[i][k]=0
    return d
def W(y):
    X=[F(0),F(1),F(0),F(0),F(0),F(0)]
    one=[F(1),F(0),F(0),F(0),F(0),F(0)]
    cols=[one,X,conv(X,X),y,conv(X,y),conv(y,y)]
    return det([[factorial(i)*col[i] for col in cols] for i in range(6)])
target=[F(0),F(0),F(1),F(0),F(0),F(1)]
assert W(target) and abs(W(target))==__import__('math').prod(factorial(i) for i in range(6))
# For arbitrary positive profile value, profile higher jets, arbitrarily
# small amplitude and affine interval coordinate, coefficient-to-jet
# map invertible. Solve exactly to reach target nonzero W, proving the
# coefficient polynomial not identically zero in these finite controls.
A=0;B=0
for _ in range(650):
    phi=[F(rng.randint(1,10),17)]+[F(rng.randint(-5,5),13) for i in range(5)]
    t0=F(rng.randint(1,9),10);ell=F(1,2**rng.randint(1,9))
    amp=F(1,10**rng.randint(1,30))
    g=[F(rng.randint(-8,8),19) for i in range(6)]
    cols=[]
    for k in range(6):
        poly=[F(comb(k,j))*t0**(k-j)/ell**j if j<=k else F(0) for j in range(6)]
        cols.append([amp*v for v in conv(phi,poly)])
    mat=[[col[i] for col in cols] for i in range(6)]
    detA=det(mat);assert detA==amp**6*phi[0]**6*ell**(-15)
    assert detA>0
    c=solve(mat,[a-b for a,b in zip(target,g)])
    out=[g[i]+sum(mat[i][k]*c[k] for k in range(6)) for i in range(6)]
    assert out==target and W(out)!=0
    A+=1
    # A rational nonzero quadratic jet cannot annihilate this matrix.
    for q in [[F(rng.randint(-2,2),7) for i in range(6)] for _ in range(3)]:
        if not any(q):continue
        X=[F(0),F(1),F(0),F(0),F(0),F(0)]
        one=[F(1),F(0),F(0),F(0),F(0),F(0)]
        funcs=[one,X,conv(X,X),out,conv(X,out),conv(out,out)]
        jet=[sum(q[j]*funcs[j][i] for j in range(6)) for i in range(6)]
        assert any(jet);B+=1
# Exact rational alternative slow ramps A(r)=1+sum clip((r-R)/(2R),0,1)
# (nonoverlapping [R,3R]); r/A monotonic from explicit linear formula.
R=[F(5**j) for j in range(1,7)]
def slow(r):return 1+sum(min(F(1),max(F(0),(r-x)/(2*x))) for x in R)
W=0;lastA=F(1);lastnu=F(1)
xs=sorted({F(1)}|{x+d for x in R for d in [F(-1),F(0),F(1),x,2*x,3*x]}|{F(i) for i in range(1,3000)})
for x in xs:
    if x<1:continue
    a=slow(x);nu=x/a
    assert a>=lastA and nu>=lastnu and 1<=nu<=x
    lastA=a;lastnu=nu;W+=1
# Uniform scale headroom example M_k=(k!)², N_k=k!: compute exact finite
# maxima B(ell) from consecutive term ratios and uniform seminorm check.
H=0
for j in range(1,9):
    x=2**j;ell=F(1,x)
    # max of x^m/m! occurs at m=x-1,x.
    Bmax=F(x**x,factorial(x));amp=1/Bmax
    for m in range(3*x+1):
        val=F(x**m,factorial(m))
        assert amp*val<=1
        H+=1
# Signed interval-derivative convolution TV bound ledger exact, retaining
# one extra fixed density factor in each derivative.
T=0;V=0
D={F(0):F(1)};tvbound=F(1)
for k in range(1,13):
    a=F(1,k*k)
    nxt=defaultdict(F)
    for x,w in D.items():
        nxt[x-a/2]+=w/a;nxt[x+a/2]-=w/a
    D={x:w for x,w in nxt.items() if w}
    tvbound*=F(2,a)
    assert sum(map(abs,D.values()),F(0))<=tvbound
    assert sum(D.values(),F(0))==0
    assert tvbound==2**k*factorial(k)**2
    T+=1;V+=len(D)
print("MATCH",A,B,W,H,T,V)
