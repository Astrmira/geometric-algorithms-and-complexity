from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations
import random
def masks(i,p,q):
    if i==0:return 1 if (p<0 or q>0) else 3
    if i==1:return 2
    return 3
def windows(P):
    out=[]
    for i,U in enumerate(P):
        T=sorted(U)
        for a,b in combinations(range(1,len(T)-1),2):
            if b-a<=1:continue
            p,q=T[a],T[b]
            lo=(T[a-1]+p+T[b-1]+q)/2
            hi=(T[a+1]+p+T[b+1]+q)/2
            dep={(i,T[j]) for j in (a-1,a,a+1,b-1,b,b+1)}
            out.append((lo,hi,masks(i,p,q),dep))
    return out
def opt(W,A):
    n=len(W)
    xs=sorted({x for a,b,*_ in W for x in (a,b)})
    C=set()
    for a,b in zip(xs,xs[1:]):
        x=(a+b)/2
        for c in range(len(A)):
            z=sum(1<<i for i,(u,v,m,d) in enumerate(W) if u<x<v and m>>c&1)
            if z:C.add((z,c))
    B=[[p for p in C if p[0]>>i&1] for i in range(n)]
    @lru_cache(None)
    def D(m):
        if not m:return F(0)
        i=min((i for i in range(n) if m>>i&1),key=lambda i:len(B[i]))
        return min(A[c]+D(m&~z) for z,c in B[i])
    return D((1<<n)-1)
cuts=[F(-10),F(-101,101),F(1,101),F(103,101),F(10)]
def contained(W):
    p=[]
    for l,r in zip(cuts,cuts[1:]):
        p.extend([w for w in W if l<=w[0]<w[1]<=r])
    return p
def Z(P,A):
    W=windows(P)
    return sum(opt([w for w in W if l<=w[0]<w[1]<=r],A) for l,r in zip(cuts,cuts[1:]))
R=random.Random(20261231)
banks=0;deletes=0;sumloss=0;block=0;inserts=0
for v in range(350):
    P=[sorted(F(j,9) for j in R.sample(range(-18,19),R.randrange(4,8))) for _ in range(3)]
    A=(F(R.randrange(0,8),3),F(R.randrange(0,8),5));a=max(A)
    W=windows(P);C=contained(W);old=Z(P,A);full=opt(W,A)
    assert old<=full<=old+(len(cuts)-2)*sum(A);block+=1
    dtotal=F(0);afftotal=0;n=sum(map(len,P))
    for i,U in enumerate(P):
        for p in U:
            Q=[list(V) for V in P];Q[i].remove(p)
            diff=old-Z(Q,A);affected=sum((i,p) in w[3] for w in C)
            assert 0<=diff<=a*affected and affected<=3*n
            dtotal+=diff;afftotal+=affected;deletes+=1
    assert afftotal<=6*len(C) and dtotal<=6*a*len(C);sumloss+=1
    i=R.randrange(len(P));j=F(R.randrange(-17,18)*2+1,18)
    if j not in P[i]:
        Q=[list(U) for U in P];Q[i].append(j);assert Z(Q,A)>=old;inserts+=1
    banks+=1
print("MATCH",banks,deletes,sumloss,block,inserts)
