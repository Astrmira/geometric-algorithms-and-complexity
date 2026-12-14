from fractions import Fraction as F
from itertools import product

n=0
for d2,drop,inside,r2 in product(range(9),range(1,7),range(1,7),range(9)):
  q=F(drop*d2,drop+inside)
  assert (r2 > q) == (r2>0 and F(r2,drop) > max(0,F(d2-r2,inside)))
  n+=1
m=0
for L in range(2,7):
  ints=[(a,b) for a in range(L-1) for b in range(a,min(a+3,L-1))]
  for mask in range(1<<len(ints)):
    fam=[I for j,I in enumerate(ints) if mask>>j&1]
    cuts=[]
    cov=[]
    for a,b in sorted(fam,key=lambda e:e[1]):
      if not cuts or cuts[-1]<a:
        cuts.append(b)
        cov.append((a,b))
    assert all(any(a<=z<=b for z in cuts) for a,b in fam)
    assert all(b<c for (a,b),(c,d) in zip(cov,cov[1:]))
    alts=cov[::2]
    assert all(b+1<c for (a,b),(c,d) in zip(alts,alts[1:]))
    if cand := [
      i.bit_count() for i in range(1<<(L-1))
      if all(any(i>>j&1 for j in range(a,b+1)) for a,b in fam)
    ]:
      assert len(cuts)==min(cand)
    m+=1
print(n,'exact payment thresholds;',m,'disjoint-span and paid-run controls')
