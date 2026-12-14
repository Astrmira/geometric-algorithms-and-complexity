from fractions import Fraction as F
from itertools import product,permutations
from random import Random
R=Random(9463)
def minima(A,menus):
    n=len(A[0]); m=len(A); scores=[]
    for opts in product(*menus):
        ds=tuple(v for D,c in opts for v in D)
        if len(ds)!=len(set(ds)):continue
        ps=sum(c for D,c in opts)
        available=sorted(set(range(n))-set(ds))
        assert len(available)==m
        for ass in permutations(available):
            cs=[A[i][c] for i,c in enumerate(ass)]
            if None not in cs:scores.append(ps+sum(cs))
    return sorted(scores)
for q in range(68):
    n=8;p=3;m=n-p
    A=[[F(R.randrange(1,10**110),R.randrange(1,1001)) if i>=m-(1+q%3)
        else F(R.randrange(4)) for _ in range(n)] for i in range(m)]
    for i in range(m):
        for t in range(n):
            if R.randrange(5)==0:A[i][t]=None
    # Last two columns behave like dummies; only newly lifted options use them.
    menu=[[(tuple(sorted(R.sample(range(n-2),s))),F(R.randrange(100),R.randrange(1,20)))
           for _ in range(3)] for s in (1,2)]
    h=1+q%3
    lifted=[ [((j,),c) for j,c in enumerate(row) if c is not None] for row in A[-h:] ]
    assert minima(A,menu)==minima(A[:-h],menu+lifted)
print("exact full priced matching multiset equivalences with 110-digit rows:",68)

# Fixed positive numerators independently specialized; exact sparse polys as exponents.
for q in range(120):
    u,v,w,a,b,c=[F(R.randrange(1,51),R.randrange(1,30)) for _ in range(6)]
    M=10**90+q
    d00={0:-a/u};d01={0:v*a/(u*w),M:-c/w}
    d10={0:-b/u};d11={0:v*b/(u*w)}
    s={}
    for x,y,sign in [(d00,d11,1),(d01,d10,-1)]:
        for i,j in product(x,y):s[i+j]=s.get(i+j,F(0))+sign*x[i]*y[j]
    assert s[0]==0 and s[M]==-b*c/(u*w)
    assert min(i for i in s if s[i])==M
print("exact identical-monomial tropical cancellation controls:",120)
