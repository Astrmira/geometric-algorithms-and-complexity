from fractions import Fraction as F
from itertools import combinations, product, permutations
import random
rng=random.Random(21456)

pairs=0
for M in range(3,32):
  for g in range(1,min(M-2,5)+1):
    for _ in range(60):
      a=sorted(rng.sample(range(10*M),M))
      b=sorted(rng.sample(range(10*M),M))
      controlled=[j for j in range(1,M-1)
                  if max(a[j-1],b[j-1])<min(a[j+1],b[j+1])]
      if all(set(controlled)&set(range(j,j+g)) for j in range(1,M-1-g+1)):
        assert all(abs(sum(x<=t for x in a)-sum(x<=t for x in b))<=g+1
                   for t in set(a+b))
      pairs+=1

controls=0
for M in (24,36,48,120):
  ref=list(range(M))
  a=ref[M//3]; b=ref[(2*M+2)//3-1]; D=M//12
  for p in range(D+1):
    for q in range(D+1-p):
      row=tuple(range(-p,0))+tuple(range(M-p-q))+tuple(range(M,M+q))
      assert len(row)==M and row[0]<a<b<row[-1]
      assert any(a<y<=b for y in row)
      for cz in (-15,0,30,90,500):
        far=max((cz-a)**2,(cz-b)**2)
        axial=max((cz-row[0])**2,(cz-row[-1])**2)
        assert axial>=far
        assert all((cz-y)**2<=far for y in row if a<=y<=b)
        controls+=1

# Small exact random-radius / exact random-permutation padded partition.
xy=[0,1,2,4,6,13]
A={0,1,2}
D=16
lo,hi=F(D,4),F(D,2)
cuts=sorted({lo,hi}|{F(abs(x-y)) for x in xy for y in xy if lo<abs(x-y)<hi})
prob=F(0)
for left,right in zip(cuts,cuts[1:]):
  r=(left+right)/2
  splits=0
  for perm in permutations(xy):
    ass={x:next(c for c in perm if abs(c-x)<=r) for x in xy}
    splits+=len({ass[x] for x in A})>1
  prob+=(right-left)/(hi-lo)*F(splits,720)
assert prob==F(1,10)
assert prob<=F(1,2)
print(pairs,'finite CDF controls;',controls,'fixed window projection controls; exact partition split',prob)
