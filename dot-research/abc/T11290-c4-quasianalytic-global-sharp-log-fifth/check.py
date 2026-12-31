from fractions import Fraction as F
from math import factorial
import random
rng=random.Random(19743)
# Exact signed-root even height jets: iterative D=(2r)^-1 d/dr
# agrees coefficientwise with ordinary derivative of polynomial in w=r².
A=0;B=0
for _ in range(1000):
    H=[F(rng.randint(-20,20),17) for j in range(10)]
    S={2*j:h for j,h in enumerate(H)}
    p=H[:]
    for k in range(10):
        assert S=={2*j:h for j,h in enumerate(p)}
        assert S.get(0,F(0))==p[0]
        if k==9:break
        nxt={}
        for e,c in S.items():
            if e:
                assert e%2==0 and e>=2
                nxt[e-2]=F(e,2)*c
        S=nxt
        p=[(j+1)*h for j,h in enumerate(p[1:])]
        B+=1
    A+=1
# Exact angular factor in polynomial surrogate: repeated division by z
# produces even H and nonzero finite height derivative at reflection.
C=0;D=0
for k in range(1,12):
    for j in range(1,10):
        H={(0,2*j):F(rng.choice([-1,1]),7),(1,2):F(3,13),(2,2*j+2):F(5,17)}
        J={(a+k,r):v for (a,r),v in H.items()}
        for i in range(k):
            assert all(a>=1 for a,r in J)
            J={(a-1,r):v for (a,r),v in J.items()}
            D+=1
        assert J==H and all(r%2==0 for a,r in H)
        H0={r:v for (a,r),v in H.items() if not a}
        assert min(H0)==2*j and H0[2*j]
        # height derivative of order j is nonzero.
        assert factorial(j)*H0[2*j]!=0
        C+=1
# Finite leading jet order survives smooth nonsingular coordinate map;
# finite polynomial controls of formal composition.
def mul(p,q,L):
    z=[F(0)]*(L+1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):
            if i+j<=L:z[i+j]+=a*b
    return z
def pw(q,k,L):
    p=[F(1)]+[F(0)]*L
    for i in range(k):p=mul(p,q,L)
    return p
E=0
for k in range(1,12):
    for _ in range(40):
        L=k+3
        a=F(rng.choice([-3,-2,-1,1,2,3]),7)
        c=F(rng.choice([-5,-1,1,5]),9)
        q=[F(0),a]+[F(rng.randint(-8,8),13) for i in range(L-1)]
        p=[F(0)]*k+[c]+[F(rng.randint(-8,8),11) for i in range(L-k)]
        v=[F(0)]*(L+1)
        for i,coef in enumerate(p):
            z=pw(q,i,L)
            for j,w in enumerate(z):v[j]+=coef*w
        assert all(x==0 for x in v[:k]) and v[k]==c*a**k!=0
        E+=1
# Explicit slowly growing logarithm-like integer weight ratios mu_k,
# exact monotonicity and dyadic reciprocal-sum lower ledger.
W=0
for m in range(1,17):
    lo,hi=2**m,2**(m+1)
    # mu_k=1+floor(log2(k+1)); no transcendental evaluations.
    vals=[(k+1).bit_length() for k in range(lo,hi)]
    assert all(vals[i]<=vals[i+1] for i in range(len(vals)-1))
    cap=m+2
    assert max(vals)<=cap
    # Every k<=2^(m+1), ratio<=m+2; whole block >=1/(2(m+2)).
    assert F(len(vals),hi*cap)==F(1,2*cap)
    W+=len(vals)
print("MATCH",A,B,C,D,E,W)
