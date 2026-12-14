from itertools import combinations,product
from fractions import Fraction as F
assert ((F(2,3)**7)+F(3,2))/2<1 and 2*F(2,3)**7<F(1,2)
nsteps=nrows=0
for d in [512,513,1024,8192]:
 D=(3*d+1)*d
 G=D//2
 s=d//2+1
 for i,j in product([0,2,3,4], repeat=2):
  nrows+=1
  assert sum(h!=i and d-h!=j for h in range(1,d))>=d-3
  for k in [i,j]:
   assert all(8*(a-int(k>0 and a>=k))>=a for a in range(1,d+1))
 for start in (1,d-1):
  h=start; g=G+s*h
  last=s
  for a,b in [(5,10),(20,25)]:
   for sig in (s+a,-(s+b),-(s+a+b)):
    assert abs(sig)-last>=5
    last=abs(sig)
    intercept=g-sig*h
    assert -D<=intercept<=3*D
    assert all(0<=intercept+sig*j<2*D for j in [1,d-1])
    h=d-h
    g=intercept+sig*h
    nsteps+=1
   assert g==G+s*h
# test every 3^8 ordered size sequence, and exact preimage-depth
# at sites and open gaps for reflected intervals on a half lattice
count=0
for sizes in product((1,2,3),repeat=8):
 ends=[0]
 for k in sizes:ends.append(ends[-1]+k)
 intervals=[(2*(ends[i]-1),2*ends[i+1]) for i in range(1,7)]
 for x in range(2*ends[-1]+1):
  assert sum(a<=x<=b for a,b in intervals)<=3
  count+=1
print('prefix rows',nrows,'signed bridge steps',nsteps,'enlargement-depth checks',count)
