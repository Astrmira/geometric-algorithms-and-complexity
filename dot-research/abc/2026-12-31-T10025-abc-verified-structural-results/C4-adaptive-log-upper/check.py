from fractions import Fraction as F
from itertools import product,permutations,combinations
from math import prod,ceil,log2,log
import random
rng=random.Random(712177)
lists=0;banks=0;two_vertex=0
for n in (3,4):
    for trial in range(12):
        U=[(i,n+j) for i in range(n) for j in range(n)]
        G=[rng.sample(U,rng.randrange(3,min(7,len(U))+1)) for _ in range(3)]
        p=[F(rng.randrange(1,6),7) for _ in range(2*n)]
        lam=[sum(p[a]*p[b] for a,b in g) for g in G]
        orders=[rng.randrange(1,min(3,len(g))+1) for g in G]
        m=sum(orders); raw=F(0); only2=F(0)
        for groups in product(*(permutations(g,d) for g,d in zip(G,orders))):
            es=sum(groups,()); vs={v for e in es for v in e}
            w=prod((p[v] for v in vs),start=F(1))/prod((l**d for l,d in zip(lam,orders)),start=F(1))
            raw+=w
            adj={v:set() for v in vs}
            for a,b in es:adj[a].add(b);adj[b].add(a)
            if all(len(z)==1 for z in adj.values()):
                only2+=w;two_vertex+=1
            lists+=1
        bound=prod(((1+F(m,1)/l)**d for l,d in zip(lam,orders)),start=F(1))
        assert only2<=bound and raw>=only2
        banks+=1
codes=0;distance=0;averaging=0
for N in (5,12,25,60,120):
    K=ceil(32*log2(N+1))
    B=[tuple(rng.randrange(2) for _ in range(K)) for i in range(N)]
    for i,j in combinations(range(N),2):
        d=sum(a!=b for a,b in zip(B[i],B[j]))
        assert 4*d>=K
        distance+=1
        # Even if half of the guaranteed separated bits fail, average
        # across all K banks keeps a positive fractional incidence.
        good=d-(K//8)
        assert F(good,K)>=F(1,8)
        averaging+=1
    codes+=1
entropy=0
for trial in range(300):
    lam=[F(rng.randrange(1,101),rng.randrange(1,101)) for i in range(10)]
    nu=[F(rng.randrange(1,20),13) for i in lam]
    L=F(rng.randrange(3,100))
    I=sum(a*b for a,b in zip(lam,nu));V=sum(nu)
    a=sum(float(y*x)*log(2+float(L/x)) for x,y in zip(lam,nu))
    b=float(I)*log(2+float(L*V/I))
    assert a<=b+1e-10*max(1,b)
    for x in lam:
        # Exact second derivative sign of x log(2+L/x).
        assert -L*L/(x*(2*x+L)**2)<0
    entropy+=1
print("MATCH",banks,lists,two_vertex,codes,distance,averaging,entropy)
