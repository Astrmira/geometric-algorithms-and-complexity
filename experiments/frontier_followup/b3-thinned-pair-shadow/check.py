from fractions import Fraction as F
from itertools import combinations, product
from math import prod
p=F(13,25)
f=(F(0),F(25,13),F(25,169),F(3925,2197))
# Use x'=(sigma-p); k x'_1 x'_2 x'_3 = sqrt(B) x_1 x_2 x_3.
k=1/p**3
counts=0
for n in range(3,10):
 for high in range(1,n+1):
  labels=[1]*high+[0]*(n-high)
  x=[F(z)-p for z in labels]
  Z=sum(f[sum(labels[i] for i in e)] for e in combinations(range(n),3))/len(list(combinations(range(n),3)))
  for i,j in combinations(range(n),2):
   direct=sum(f[labels[i]+labels[j]+labels[z]] for z in range(n) if z not in (i,j))/(n-2)/Z
   assert direct==(1+k*x[i]*x[j]*(sum(x)-x[i]-x[j])/(n-2))/Z
   counts+=1
coins=0
for h in [F(1,7),F(1,3),F(1,2),F(5,8)]:
 for ks in ((1,),(2,),(1,3),(2,3,4)):
  for bits in product([0,1],repeat=len(ks)):
   indep=prod((h if b else 1-h)**m for b,m in zip(bits,ks))
   shared=prod(h if b else 1-h for b in bits)
   assert shared/indep<=min(h,1-h)**-sum(m-1 for m in ks)
   coins+=1
shadow={(0,1),(1,2),(0,2)}
slots={(0,1,3),(1,2,4),(0,2,5)}
assert all(any(set(e)<set(t) for t in slots) for e in shadow)
assert (0,1,2) not in slots
qlo,qhi=F(361,1000),F(362,1000)
s=lambda h: 3*h*h-2*h**3
assert 4*s(qlo)<F(149,125)<4*s(qhi)
assert 4*F(708,1000)**3<F(71,50)<4*F(709,1000)**3
print(counts,'singleton pair identities;',coins,'shared coin checks; one private spurious triangle')
print('c=4 certified brackets: lower cutoff in (.361,.362); upper cutoff in (.708,.709)')
