from fractions import Fraction as F
from math import comb
from itertools import product
s=F(1,2)
v=[F(1),s]
for n in range(1,65):v.append(((2*n+1)*s*v[-1]-n*v[-2])/(n+1))
def val2(x):
    if isinstance(x,F):return val2(x.numerator)-val2(x.denominator)
    return (abs(x)&-abs(x)).bit_length()-1
for l in range(1,65):
    terms=[(-1)**j*comb(l,j)*comb(2*l-2*j,l)*(l-2*j)*4**j for j in range((l-1)//2+1)]
    assert all(val2(x)>val2(terms[0]) for x in terms[1:])
    d=F(sum(terms),2**(2*l-1))
    assert d==l*(v[l-1]-s*v[l])/(1-s*s)
    c=(v[l-1]-v[l+1])/(2*(2*l+1))
    assert c==d*(1-s*s)/(2*l*(l+1)) and c
    B=-(1-v[l])**2/c-2*d+4*(1-v[l])
    if l<=6:print(l,v[l],d,c,B)
    if l==1: assert B==F(-4,3)
    if l==2: assert B==-12
# Explicit dense finite shell parameter: lattice on six cube faces with mesh 1/64,
# radially normalized. Every sphere direction scales to one on a face; Euclidean
# error ≤sqrt(2)/128 there. Normalizing multiplies error by ≤2, so δ ≤1/32.
delta=F(1,32)
assert (s-delta)**2>F(1,5) and (s+delta)**2<F(1,3)
print('finite face-grid integer K 6 and LP interval',4/(1+2*delta),4/(1-2*delta))
print('rational Legendre and 2-adic controls',64)
