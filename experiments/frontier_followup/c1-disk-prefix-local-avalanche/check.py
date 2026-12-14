"""Exhaustive small interval and symmetric-difference arithmetic controls."""
from itertools import product
from math import ceil
cases=0
for n in range(1,24):
    for k in range(1,n+1):
        scales=[k]
        while scales[-1]<n:scales.append(2*scales[-1])
        for a in range(1,n+1):
            i=max([x for x in scales if x<=a] or [k])
            for b in range(a,n+1):
                j=min(x for x in scales if x>=b)
                assert i<=j and j*a<=4*b*i
                for u in range(1,n+1):
                    v=((u+i-1)//i)*i
                    assert v-i-j<=u-b and v>=u
                    assert v-u<=a or v-u<k
                    cases+=1
checks=0
for numerator in range(1,250):
    for denom in (1,2,4,8,16,32):
        # alpha k=numerator/denom. Use worst integral hit count and discrepancy.
        hits=ceil(numerator/denom)
        errors=(numerator-1)//(8*denom)
        first=ceil(numerator/(2*denom))
        assert hits-errors>=first and 4*errors<=first
        checks+=1
print("PASS: time window alignments",cases,"prefix repair thresholds",checks)
