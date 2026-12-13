from fractions import Fraction as F
from itertools import product
from math import prod
import json

def capped():
    rv=[F(0),F(1,4),F(1,2),F(3,4),F(1),F(5,4),F(2),F(3)]
    tests=0
    for h in (2,3,4):
        for p in product(rv,repeat=h):
            if prod(p)>1:continue
            for s in rv[1:]:
                g=h*s if s<=1 else (h-1)*s+1/s**(h-1)
                assert sum(min(s,x) for x in p)<=g
                if s<=1:check=(s,)*h
                else:check=(s,)*(h-1)+(1/s**(h-1),)
                assert prod(check)<=1 and sum(min(s,x) for x in check)==g
                tests+=1
    return tests

def fixture():
    N=10000;m=375;p=26;r=400
    assert m*p<=N
    parts=lambda a:[(i,min(i+a,N)) for i in range(0,N,a)]
    L=[(a,b) for a,b in parts(m) if b-a==m]
    S=[(a,b) for a,b in parts(p) if b-a==p]
    # ≤25 marks leave an entire long block untouched and too many untouched full
    # short blocks for all of them to meet that particular long block.
    assert len(L)==26 and len(S)==384 and m+p>=r
    assert all(sum(a<d and c<b for c,d in S)<len(S)-25 for a,b in L)
    # The 26 middles hit every eligible query: even with two singleton
    # allowances a heavy query's long interval must have length ≥372.
    remain=r-p-2
    assert remain>max(m//2,m-1-m//2)
    assert N%m<remain
    return {'N':N,'threshold':r,'full_long_blocks':len(L),'full_short_blocks':len(S),
            'exact_tau_in_two_layer_fixture':26}
if __name__=='__main__':
    print(json.dumps({'capped_product_inequality_checks':capped(),'finite_fixture':fixture()},
                     sort_keys=True,indent=2))
