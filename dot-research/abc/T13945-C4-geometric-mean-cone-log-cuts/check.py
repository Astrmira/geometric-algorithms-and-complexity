
from fractions import Fraction as F
from itertools import combinations,product
from math import prod
import random
r=random.Random(33172)
ct={'cones':0,'rows':0,'samples':0,'exact_assertions':0,'unbounded':0}
for d in range(2,8):
 for trial in range(36):
  H=[tuple(r.randrange(0,8)for _ in range(d))for _ in range(r.randrange(2,10))];H=[x for x in H if any(x)]
  if not H:continue
  A=tuple(r.randrange(0,4)for _ in range(d))
  if not any(A):continue
  B=[tuple(r.randrange(0,5)for _ in range(d))for _ in range(r.randrange(2,7))];p=[r.randrange(1,7)for _ in B];q=sum(p)
  def dot(a,b):return sum(x*y for x,y in zip(a,b))
  def value(x):return F(dot(A,x)**q,prod(dot(b,x)**w for b,w in zip(B,p)))
  active=[h for h in H if dot(A,h)]
  if not active:continue
  ct['cones']+=1
  if any(not dot(b,h)for b in B for h in active):
   # If positive physical base exists, the support-failure limit must diverge.
   x=tuple(sum(h[j]for h in H)for j in range(d))
   if dot(A,x)>0 and all(dot(b,x)>0 for b in B):
    h=next(h for h in active if any(not dot(b,h)for b in B))
    y=lambda t:tuple(a+t*b for a,b in zip(x,h))
    assert value(y(10**6))>value(y(10));ct['unbounded']+=1;ct['exact_assertions']+=1
   continue
  M=max(value(h)for h in active);ct['rows']+=1
  for _ in range(80):
   t=[r.randrange(0,7)for _ in H];x=tuple(sum(a*h[j]for a,h in zip(t,H))for j in range(d))
   if not dot(A,x)or any(not dot(b,x)for b in B):continue
   assert value(x)<=M;ct['samples']+=1;ct['exact_assertions']+=1
  assert any(value(h)==M for h in active);ct['exact_assertions']+=1
# Three-way gain over any pair supports.
H=[(4,1,1),(1,4,1),(1,1,4)]
for i,j in combinations(range(3),2):
 assert any(h[i]==h[j]==1 for h in H);ct['exact_assertions']+=1
 assert all(h[i]>=1 and h[j]>=1 for h in H)
assert max(F(6**3,prod(h))for h in H)==54 and 216>54;ct['exact_assertions']+=2
print('MIXED GEOMETRIC MEAN EXACT MATCH',ct)
