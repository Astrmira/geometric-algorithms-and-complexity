from itertools import product,combinations
from math import comb
from fractions import Fraction as Q
ncheck=[0]*5
for n in range(2,11):
 for a,b,c in product(range(n+1),repeat=3):
  p=sum(Q(comb(a,i)*comb(n-a,b-i)*comb(n-i,c),comb(n,b)*comb(n,c)) for i in range(min(a,b)+1))
  assert p <= (1-Q(a*b*c,n**3))**n
  ncheck[0]+=1
for k in range(4,47):
 for h in range(1,k//2+1):
  w=k-h
  color=(w+h-1)//h
  assert color*h>=w
  for start in range(7*k):
   g=(start+h-1)//h*h
   assert start<=g and g+w<=start+k
   ncheck[1]+=1
for vals in product(range(6),repeat=5):
 a=sorted(vals,reverse=True)
 for l in range(1,8):
  assert l*sum(a[::l])<=l*a[0]+sum(a)
  ncheck[2]+=1
for d,b,k in product(range(2,10),range(4,50),range(2,32)):
 n=b*k
 m=(n-d*k-k-1)//(k+1)
 if m>=0:
  assert n-m-d*k>=k*(m+1)
  ncheck[3]+=1
# Tiny unrestricted order menus; adversarially enumerate two orders up to relabeling.
from itertools import permutations
for perm in permutations(range(6)):
 def intervals(order):
  return {sum(1<<x for x in order[i:j]) for i in range(7) for j in range(i,7)}
 traces={a|b for a in intervals(range(6)) for b in intervals(perm) if (a|b).bit_count()>=4}
 nets=[m for m in range(64) if all(m&t for t in traces)]
 assert min(m.bit_count() for m in nets)>=1
 for m in range(64):
  if all(m&(1<<o[i]|1<<o[i+1]) for o in (range(6),perm) for i in range(5)):
   assert m in nets
 ncheck[4]+=1
print('PASS intersection / grid / grouping / gap / menus', *ncheck)
