"""Exact finite algebra/coverage controls; not computational full split closure."""
from collections import Counter
from fractions import Fraction
from itertools import combinations,product
from random import Random
import json

r=Random(0x25434)
stats=Counter()
def sets(n):
    for q in range(1<<n):yield {i for i in range(n) if (q>>i)&1}
def grouped(c,t):
    def rec(j,remain,p):
        if j==len(c):
            if not remain:yield p
            return
        for y in range(max(0,remain-sum(c[j+1:])),min(c[j],remain)+1):
            yield from rec(j+1,remain-y,p+(y,))
    return rec(0,t,())
for _ in range(1024):
    n=r.randrange(2,8)
    C=[set(r.sample(range(n),r.randrange(1,n+1))) for k in range(r.randrange(1,12))]
    w=[r.randrange(6) for i in range(n)]
    opt=min(sum(w[i] for i in S) for S in sets(n) if all(C0&S for C0 in C))
    if not opt:stats['zero_optimal_controls']+=1;continue
    K=r.randrange(1,opt+1)
    v=[min(wi,K) for wi in w]
    W=sum(v);q=W+1-K
    assert min(sum(v[i] for i in S) for S in sets(n) if all(C0&S for C0 in C))>=K
    for cnt in grouped(v,q):
        S={i for i in range(n) if cnt[i]==0}
        assert sum(v[i] for i in S)<=K-1
        H=next(C0 for C0 in C if not C0&S)
        assert all(cnt[i]>=1 for i in H)
        stats['grouped_initial_slot_certificates']+=1
    frac=[Fraction(r.randrange(1001),1000) for i in range(n)]
    for j in range(q,W+1):
        cur=j;g=0
        for i in sorted(range(n),key=lambda i:frac[i]):
            take=min(v[i],cur);cur-=take;g+=take*frac[i]
        assert cur==0 and g==min(sum(c*fi for c,fi in zip(cnt,frac)) for cnt in grouped(v,j))
        stats['compressed_minimum_checks']+=1
        if j<W:
            for cnt in grouped(v,j+1):
                coeff=[Fraction(0) for x in range(n)]
                for h,c0 in enumerate(cnt):
                    if not c0:continue
                    for i,c in enumerate(cnt):coeff[i]+=Fraction(c0*(c-(h==i)),j)
                assert coeff==list(cnt)
                rhs=Fraction((j+1)*(j-q+1),j)
                assert j-q+1<rhs<=j-q+2
                stats['collapsed_cg_row_checks']+=1
    stats['positive_target_cover_controls']+=1

# Independent exact syndrome check: enumerate assignments and odd dependencies.
for _ in range(512):
    n,m=r.randrange(3,8),r.randrange(1,10)
    A=[sum(1<<v for v in r.sample(range(n),3)) for i in range(m)]
    b=[r.randrange(2) for i in range(m)]
    w=[r.randrange(11) for i in range(m)]
    rows=[]
    for S in sets(m):
        v=y=0
        for i in S:v^=A[i]; y^=b[i]
        if v==0 and y:rows.append(S)
    h=min(sum(w[i] for i in S) for S in sets(m) if all(C&S for C in rows))
    best=min(sum(w[i] for i in range(m) if ((A[i]&x).bit_count()&1)!=b[i]) for x in range(1<<n))
    assert h==best
    stats['exact_weighted_xor_hitting_equivalences']+=1

# Illustrative heavy-tail parameter arithmetic: cost can skyrocket on F
# without entering either factor in the protected state's objective or rank.
for m in (1000,4096,10000,100000):
    s=m//4;d=s+1-s//2;free=m-s//2
    for K in (32,64,100,m//10):
        a=Fraction(K,2*free);B=2*((a.denominator+a.numerator-1)//a.numerator)
        R=max(0,min((s//2)//5,(d-1/a)//(B+5)))
        if R:
            assert 5*R<=s//2 and a*(d-(B+5)*R)>=1 and a*free==Fraction(K,2)
        stats['heavy_tail_parameter_checks']+=1
print(json.dumps(dict(stats),indent=2,sort_keys=True))
