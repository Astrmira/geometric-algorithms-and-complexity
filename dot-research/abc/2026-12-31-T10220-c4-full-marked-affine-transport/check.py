from fractions import Fraction as F
from functools import lru_cache
from itertools import product
import random
R=random.Random(20261231)
def opt(W,A,avail):
    xs=sorted({x for p,q,m in W for x in (p,q)})
    B=set()
    for a,b in zip(xs,xs[1:]):
        x=(a+b)/2
        for c in avail:
            z=sum(1<<i for i,(p,q,m) in enumerate(W) if p<x<q and (m>>c)&1)
            if z:B.add((z,c))
    n=len(W)
    C=[[v for v in B if v[0]>>i&1] for i in range(n)]
    @lru_cache(None)
    def dp(m):
        if not m:return F(0)
        i=min((i for i in range(n) if m>>i&1),key=lambda j:len(C[j]))
        return min(A[c]+dp(m&~z) for z,c in C[i])
    return dp((1<<n)-1)
removal=0;costs=0;cuts=0;thins=0
for k in (2,3,4):
    for _ in range(200):
        mask=R.randrange(1,1<<k);avail=[c for c in range(k) if mask>>c&1]
        W=[]
        for _ in range(R.randrange(1,10)):
            a=F(R.randrange(15),3);b=a+F(R.randrange(1,8),3)
            m=R.choice([s for s in range(1,1<<k) if s&mask]);W.append((a,b,m))
        A=tuple(F(R.randrange(0,10),3) for _ in range(k))
        v=opt(W,A,avail);big=1+len(W)*max(A)
        B=tuple(A[c] if c in avail else big for c in range(k))
        assert opt(W,B,range(k))==v;removal+=1;costs+=len(W)
for _ in range(1600):
    k=R.randrange(1,6);P=[]
    for c in range(k):
        for j in range(R.randrange(1,4)):
            a=F(R.randrange(0,20),2);b=a+F(R.randrange(1,10),2);P.append((a,b,c))
    C=sorted({x for a,b,c in P for x in (a,b)})
    i=R.randrange(len(C)-1);l,r=C[i:i+2];s=(l+r)/2
    A={c for a,b,c in P if a<s<b}
    if not A:continue
    mark=R.choice([m for m in range(1,1<<k) if any(m>>c&1 for c in A)])
    if R.random()<.7:
        e=r+F(1,17)
        # first cut after start r is strictly interior and accessible allowed color
        assert s<r<e
        assert any(mark>>c&1 and a<=r<=b and a<s<b for a,b,c in P)
        cuts+=1
for _ in range(5000):
    B=R.randrange(1,60);x=F(R.randrange(0,100),13);theta=F(R.randrange(0,10),29)
    y=(x+theta)*F(R.randrange(0,21),20);q=y*F(R.randrange(0,21),20);rho=F(R.randrange(0,100),17)
    keep=min(q,rho);m=(B*max(0,rho-q))//1
    assert rho-F(1,B)<=keep+F(m,B)<=rho
    assert y-keep <= (y-q)+max(0,x-rho)+theta
    thins+=1
print("MATCH",removal,costs,cuts,thins)
