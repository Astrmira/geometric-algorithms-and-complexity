"""Finite controls for the probability and scale accounting; not asymptotic evidence."""
from itertools import product
from math import log,comb
count=0
for v in product(range(4), repeat=8):
    s=sum(v)
    if not s:continue
    # maximal dyadic density inequality at all integer levels
    peak=[max(sum(v[i//w*w:i//w*w+w])*8//w for w in (1,2,4,8)) for i in range(8)]
    for t in range(2,9):
        assert sum(x for x,h in zip(v,peak) if h>t*s)<=2*sum(x for x in v if 16*x>t*s)
        count+=1
for n in range(1,50):
    for k in range(n+1):
        assert comb(n,k)*k**k*(n-k)**(n-k)<=n**n
for T in [2000,4000,8000,16000,32000]:
    for p in [5,6,12]:
        for b in [1/T**.5,1,10,1000]:
            frac=min(.25,b/(8*p*(1+log(T))))
            assert frac*p*log(T)<=b/8
            assert 5*(T/1000+log(T/1000))<T
            assert T-1+log(frac)-log(64)-T/1000>log(2)
print(count,'maximal-grid controls; binomial type and scale checks passed')
