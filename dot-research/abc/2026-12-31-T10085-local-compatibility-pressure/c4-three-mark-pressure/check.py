from fractions import Fraction as F
from itertools import combinations
from functools import lru_cache
import random
def packing(W):
    cur=None;out=[]
    for a,b,m in sorted(W,key=lambda w:(w[1],w[0])):
        if cur is None or a>=cur:out.append((a,b,m));cur=b
    return out
def exact(W):
    n=len(W)
    if not n:return 0
    xs=sorted({x for a,b,m in W for x in (a,b)})
    cand=set()
    for u,v in zip(xs,xs[1:]):
        x=(u+v)/2
        for c in (1,2):
            k=sum(1<<i for i,(a,b,m) in enumerate(W) if a<x<b and m&c)
            if k:cand.add(k)
    banks=[[k for k in cand if k>>i&1] for i in range(n)]
    @lru_cache(None)
    def dp(k):
        if not k:return 0
        i=min((i for i in range(n) if k>>i&1),key=lambda i:len(banks[i]))
        return 1+min(dp(k&~a) for a in banks[i])
    return dp((1<<n)-1)
def lp(W):
    constraints=[]
    for bits in range(1,8):
        T=[m for i,m in enumerate((1,2,3)) if bits>>i&1]
        mask=0
        for t in T:mask|=t
        p=len(packing([w for w in W if w[2] in T]))
        constraints.append((mask,p))
    return min(r+b for r in range(len(W)+1) for b in range(len(W)+1) if all((r if m&1 else 0)+(b if m&2 else 0)>=p for m,p in constraints))
def gapbound(W):
    A=packing([w for w in W if w[2]==1]);B=packing([w for w in W if w[2]==2])
    C=[w for w in W if w[2]==3 and all(w[1]<=q[0] or q[1]<=w[0] for q in A+B)]
    return len(A)+len(B)+len(packing(C))
assert (F(1,4)-F(1,5))/F(1,4)==F(1,5)
motifs=0;randoms=0;gapstrict=0
for shift in range(-10,11):
    for j in range(4):
        W=[(F(shift),F(shift+3),1),(F(shift)+F(j,8),F(shift+4),2),(F(shift+5),F(shift+7),3)]
        assert lp(W)==2 and gapbound(W)==3 and exact(W)==3;motifs+=1
R=random.Random(20261231)
for i in range(1500):
    W=[]
    for _ in range(R.randrange(1,12)):
        a=F(R.randrange(16),2);b=a+F(R.randrange(1,8),2);m=R.randrange(1,4);W.append((a,b,m))
    q=exact(W);l=lp(W);g=gapbound(W)
    assert l<=q and g<=q
    if g>l:gapstrict+=1
    randoms+=1
print("MATCH",motifs,randoms,gapstrict)
