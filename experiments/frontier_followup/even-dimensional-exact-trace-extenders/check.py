from fractions import Fraction as F
from itertools import combinations
for k in range(2,7):
    n=2*k+2
    for A in combinations(range(n),k+1):
        a=[F(1 if i in A else -1) for i in range(n)]
        avg=sum(a[:2])/2
        hi=next(i for i in range(2,n) if a[i]>0)
        lo=next(i for i in range(2,n) if a[i]<0)
        delta=(n-2)*avg-sum(a[2:])
        a[hi if delta>=0 else lo]+=delta
        assert sum(a[2:])/(n-2)==avg
        assert all((q>0)==(i in A) for i,q in enumerate(a))
        assert 1+avg/2>0
    print(f'd={2*k}: all balanced sign vectors admit affine scores; one extender')
