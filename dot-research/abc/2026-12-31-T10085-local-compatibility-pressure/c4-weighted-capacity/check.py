from fractions import Fraction as F
from functools import lru_cache
from itertools import product
import random
def bank(W,k):
    n=len(W);xs=sorted({x for a,b,m in W for x in (a,b)})
    C=set()
    for a,b in zip(xs,xs[1:]):
        x=(a+b)/2
        for c in range(k):
            z=sum(1<<i for i,(u,v,m) in enumerate(W) if u<x<v and m>>c&1)
            if z:C.add((z,c))
    return [[(z,c) for z,c in C if z>>i&1] for i in range(n)]
def frontier(W,k):
    B=bank(W,k);n=len(W);zero=(0,)*k
    @lru_cache(None)
    def dp(m):
        if not m:return (zero,)
        i=min((i for i in range(n) if m>>i&1),key=lambda i:len(B[i]))
        V=set()
        for z,c in B[i]:
            for x in dp(m&~z):
                y=list(x);y[c]+=1;V.add(tuple(y))
        return tuple(x for x in V if not any(y!=x and all(a<=b for a,b in zip(y,x)) for y in V))
    return dp((1<<n)-1)
def opt(W,k,A):
    B=bank(W,k);n=len(W)
    @lru_cache(None)
    def D(m):
        if not m:return F(0)
        i=min((i for i in range(n) if m>>i&1),key=lambda i:len(B[i]))
        return min(A[c]+D(m&~z) for z,c in B[i])
    return D((1<<n)-1)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
R=random.Random(20261231)
banks=0;weights=0;cuts=0;mono=0
for k in (2,3):
    for _ in range(350):
        W=[]
        for i in range(R.randrange(1,10)):
            a=F(R.randrange(-15,15),7);b=a+F(R.randrange(1,10),7);m=R.randrange(1,1<<k);W.append((a,b,m))
        P=frontier(W,k);assert P and all(sum(x)<=len(W) for x in P);banks+=1
        # Avoid cut hitting an endpoint; rational offset.
        c=F(1,101);left=[w for w in W if w[1]<=c];right=[w for w in W if w[0]>=c]
        for A in [tuple(F(R.randrange(0,9),R.randrange(1,6)) for _ in range(k)) for _ in range(6)]:
            v=opt(W,k,A);assert min(dot(A,x) for x in P)==v;weights+=1
            l=opt(left,k,A)+opt(right,k,A);assert l<=v<=l+sum(A);cuts+=1
            a=F(R.randrange(-15,15),7);b=a+F(R.randrange(1,10),7);m=R.randrange(1,1<<k)
            q=opt(W+[(a,b,m)],k,A);assert v<=q<=v+min(A[j] for j in range(k) if m>>j&1);mono+=1
print("MATCH",banks,weights,cuts,mono)
