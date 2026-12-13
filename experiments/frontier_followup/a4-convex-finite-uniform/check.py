from math import comb
from fractions import Fraction as F
for m in range(1,14):
 n=28*m;j=6*m-2
 assert 2*j<=n-4
 assert comb(n,2)-3*(j+1)*(n-j-2)==4*m*(13-m)
 assert comb(n,2)-3*(j+2)*(n-j-3)==4*m*(1-m)
 print(n,F(3*(22*m-1),n) if m<13 else 'equality/no strict count')
assert F(3*21,28)==F(9,4) and F(3*(22*12-1),28*12)==F(263,112)
