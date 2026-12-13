from fractions import Fraction as F
from itertools import product
from math import prod
p=F(13,25);f=[F(0),F(25,13),F(25,169),F(3925,2197)]
M=[(0,1,2,3),(0,2,1,3),(0,3,1,2)]
for c in (0,1):
 assert sum((p if a else 1-p)*(p if b else 1-p)*f[c+a+b] for a,b in product(range(2),repeat=2))==1
 for a,b,d,e in M:
  assert sum(prod(p if q else 1-p for q in x)*f[c+x[a]+x[b]]*f[c+x[d]+x[e]] for x in product(range(2),repeat=4))==1
def ff(n,k):return prod(range(n-k+1,n+1))
for n in [53,1000,1000000]:
 for b in range(1,5):
  prob=F(ff(n,5*b),ff(n,3)**(2*b))
  assert 0<prob*n**b<=1
  if n>1000:assert prob*n**b>F(999,1000)
print('6 conditional star matching weight normalizations; 12 exact tuple-count ratios')
