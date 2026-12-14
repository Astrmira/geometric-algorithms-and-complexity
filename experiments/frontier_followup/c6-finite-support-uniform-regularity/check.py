from fractions import Fraction as F
from itertools import product
for c in range(2,6):
    for B in (1,2):
        M=2*B+1
        for r in product(range(-B,B+1), repeat=c):
            encoded=sum(x*M**j for j,x in enumerate(r))
            assert (encoded==0)==(not any(r))
            assert abs(F(encoded,M**(c-1)))<=sum(abs(v) for v in r)
        delta=F(1,2)
        assert sum([delta*M**F(1-c), *(F(0) for _ in range(c-1))])==delta/F(M**(c-1))
        assert F(1,M**(c-1))<1
print("Exact radix residual injections and fixed-separation collapse on eight finite grids")
