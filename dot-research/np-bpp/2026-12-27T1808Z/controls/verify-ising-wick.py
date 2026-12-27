"""Exact rational semiseparable cyclic Ising even-spin Pfaffian Wick identity check."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import product,combinations
import json
rho=F(2,3)
# edge transfer T_{s,t}=1+rho*s*t; uniform cyclic law.
def test(n):
    words=list(product([-1,1],repeat=n))
    weights=[prod([1+rho*w[i]*w[(i+1)%n] for i in range(n)]) for w in words]
    Z=sum(weights)
    def mean(S):return sum(wt*prod([w[i] for i in S]) for wt,w in zip(weights,words))/Z
    pairs=[[F(0) for j in range(n)] for i in range(n)]
    Q=rho**n
    for i in range(n):
        for j in range(i+1,n):
            pairs[i][j]=(rho**(j-i)+rho**(n-j+i))/(1+Q)
            assert pairs[i][j]==mean([i,j])
    @lru_cache(None)
    def pf(S):
        if not S:return F(1)
        return sum((-1)**(j+1)*pairs[S[0]][S[j]]*pf(S[1:j]+S[j+1:]) for j in range(1,len(S)))
    checked=0
    for k in range(0,n+1,2):
        for S in combinations(range(n),k):
            assert pf(S)==mean(S)
            checked+=1
    return dict(n=n,rho=str(rho),exact_even_subsets=checked,partition_normalized=str(Z/2**n))
def prod(v):
    r=F(1)
    for x in v:r*=x
    return r
for n in [3,5,6,8]:print(json.dumps(test(n)))
