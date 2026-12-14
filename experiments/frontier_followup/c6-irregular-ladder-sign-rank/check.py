"""Arithmetic checks for the four-column test and local piece complexity."""
from fractions import Fraction as F
from math import comb
from itertools import product
A=(19,-4,2,13,-19,9)
B=(-5,-17,-10,-13,3,10)
X=(F(-21,4),F(-319,120),F(-81,920),F(123,104))
u,w=F(1,11),F(5,7)
H=275
U=[H*(a-(6+8*u/w)*b) for a,b in zip(A,B)]
V=[H*8*b/w for b in B]
assert all(z.denominator==1 for z in U+V)
masks=set()
for x in X:
    t=u+w*(x+6)/8
    v=[a+t*b for a,b in zip(U,V)]
    assert v==[H*(a+x*b) for a,b in zip(A,B)]
    order=sorted(range(6),key=v.__getitem__)
    assert len(set(v))==6
    for i in range(6):
        for j in range(i,6):
            a=(v[order[i-1]]+v[order[i]])/2 if i else v[order[i]]-1
            b=(v[order[j]]+v[order[j+1]])/2 if j<5 else v[order[j]]+1
            for sign in (-1,1):
                mask=0
                for k,p in enumerate(v):
                    want=sign*(p-a)*(p-b)
                    mask|=int(want>0)<<k
                    for e in range(2,17,2):
                        c=[comb(e,h)*(-p)**(e-h) for h in range(e+1)]
                        assert sign*(a*b*c[e]+(a+b)*c[e-1]/e+c[e-2]/comb(e,2))==want
                masks.add(mask)
assert masks==set(range(64))
print('64 sign masks, shifted powers through 16')
# Independent denominators may change sign even between successive labels.
n=5
den=[lambda y,r=r:2*y-2*r-1 for r in range(n)]
def clear(y):
    vals=[f(y) for f in den]
    mul=1
    for v in vals:mul*=v*v
    return sum(F(mul*(j+y),v) for j,v in enumerate(vals))
row=[clear(y) for y in range(25)]
for _ in range(2*n+1):row=[b-a for a,b in zip(row,row[1:])]
assert not any(row)
print('five unrelated rational basis profiles clear to degree <= 10')
# Dimensionless exponents (q=M^a, B=M^(1-a), g=M^b, P=M^c)
done=0
for a,b,c in product(range(20),repeat=3):
    if a==0 or b+c>=20:continue
    n=F(min(a,20-c)+max(0,b-(20-a)),2)
    r0=max(0,b-n);r1=min(20-a,20-c-n)
    assert n>0 and r1>r0
    done+=1
print(done,'power-law tests for interior dyadic range')
