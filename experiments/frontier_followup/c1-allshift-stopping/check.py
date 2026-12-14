from math import ceil,log2
from fractions import Fraction as F
n=costs=0
for M in range(2,129):
 H=1+ceil(log2(M))
 for j in range(M):
  cells=[]
  for u in range(H):
   end=min(M-1,j+2**(u+1)-1)
   for i in range(j+2**u,end+1):
    assert 0<=end-i<=i-j
    n+=1;cells.append(i)
  assert cells==list(range(j+1,M))
 for w in [F(1,99),F(1),F(100,3)]:
  for J in [1,3,23]:
   t=0
   for l in range(-30,34):
    r=F(2)**l;B=r/(8*J*H)
    if B<=M*w:t+=r*min(1,w/B)
   assert t<=8*J*H*w*(3+ceil(log2(M)))
   costs+=1
print('disjoint ranges',n,'dyadic controls',costs)
