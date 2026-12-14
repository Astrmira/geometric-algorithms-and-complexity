"""Exact checks of constants, stopping, and the full adaptive sample."""
from fractions import Fraction as F
from collections import Counter
from math import isqrt
k=F(1,2)
q=next(j for j in range(1,100) if 8*64<=k*k*4**j)
assert q==6 and 4/(64/k)<(1-F(1,16)-F(1,8))*k
# Exhaust short adapted stopping games. Countedness depends on earlier pairs;
# skipped indices may also be counted. A lower bit zero starts the bad event.
from functools import lru_cache
for skip in range(1,5):
    @lru_cache(None)
    def paths(n,history,rem):
        if not n:return Counter({0:1})
        active=history!=1
        out=Counter()
        for pair in range(4):
            if rem and pair==0 and rem==1:continue
            # rem=-j means a previous attempt already failed, still skip j.
            if rem:
                left=(rem-1 if rem>0 and pair==0 else 1-abs(rem))
            elif active:
                left=skip if pair%2==0 else -skip
            else:left=0
            for cnt,num in paths(n-1,pair,left).items():
                out[cnt+int(active and n>skip)]+=num
        return out
    for n in range(skip+1,48):
        v=paths(n,0,0)
        for m in range(n+1):
            assert F(sum(num for cnt,num in v.items() if cnt>=m),4**n)<=(1-F(1,2*4**skip))**((m+skip)//(skip+1))
# Verify exact first 9 levels, including both adaptive branches at levels 4,9.
sites=[(0,0,0)]
for i in range(1,10):
    new=[]
    for x,y,z in sites:
        for a,b in [(0,0),(0,1),(1,0),(1,1)]:
            u,v,w=(a,b,0) if i not in (4,9) else ((0,a,b) if x%2 else (a,0,b))
            new.append((2*x+u,2*y+v,2*z+w))
    sites=new
    assert len(set(sites))==4**i
X,Y,Z=map(set,zip(*sites))
assert len(Y)==512 and len([x for x in X if x<64])>=2**(9-3-isqrt(9))
assert (64,32,0) in sites and not any(x<64 and y==32 and z==0 for x,y,z in sites)
assert not any(x==z==0 and 32<=y<64 for x,y,z in sites)
for i in range(10):
    occ=Counter((x>>i,y>>i,z>>i) for x,y,z in sites)
    assert set(occ.values())=={4**i}
# Largest square-free interval ending no later than H, ignoring square 1.
last=maximum=0
for H in range(1,100001):
    if H>=4 and isqrt(H)**2==H:last=H
    maximum=max(maximum,H-last)
    assert maximum<2*isqrt(H)+5
print('PASS: kappa=1/2 q=6; adapted stopping recurrences through depth 47; all',len(sites),'depth-9 labels; crowding zero, both long holes; gap bound through 100000')
