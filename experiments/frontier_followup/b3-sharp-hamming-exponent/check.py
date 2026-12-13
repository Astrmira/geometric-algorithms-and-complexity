from fractions import Fraction as F
from itertools import combinations,product
from math import comb
import json
f=(F(0),F(25,13),F(25,169),F(3925,2197))
def lik(y,edges):
    out=F(1)
    for e in edges: out*=f[sum(y[i] for i in e)]
    return out
controls=0
for W in range(1,8):
    # Test vertices [0,W) low, [W,2W) high; three known outside labels (1,1,0).
    truth=(0,)*W+(1,)*W+(1,1,0)
    edges=[]
    for i in range(W):
        edges += [(i,2*W,2*W+1)]*(1+i%3)   # mark 2: low assignment has low likelihood
        edges += [(W+i,2*W+1,2*W+2)]*(1+i%2) # mark 1: high assignment has low likelihood
    baseline=lik(truth,edges)
    normalizer=sum(lik(tuple(int(i in S) for i in range(2*W))+(1,1,0),edges)
                   for S in map(set,combinations(range(2*W),W)))
    assert baseline/normalizer <= F(1,2**W)
    for mask in product((0,1),repeat=W):
        y=tuple(mask)+tuple(1-x for x in mask)+(1,1,0)
        expected=F(1)
        for i,bit in enumerate(mask):
            if bit: expected*=F(157,13)**(1+i%3)*13**(1+i%2)
        assert sum(y)==sum(truth)
        assert lik(y,edges)/baseline==expected>=1
        controls+=1
print(json.dumps(dict(swap_subsets=controls, full_same_count_posterior_support=sum(comb(2*x,x) for x in range(1,8))),sort_keys=True))
