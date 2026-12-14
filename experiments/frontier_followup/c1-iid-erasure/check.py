from itertools import combinations
from math import log2
checks=0
for n in range(2,7):
 for h in range(1,n+1):
  b=(h+1)//2
  traces=[sum(1<<i for i in t) for m in range(h,n+1) for t in combinations(range(n),m)]
  for net in range(1<<n):
   for order in (traces,traces[::-1]):
    union=j=0
    for t in order:
     if t&net: continue
     x=t&~union
     if x.bit_count()>=b:
      for _ in range(b):
       union|=x&-x
       x&=x-1
      j+=1
    assert union.bit_count()==b*j and not union&net
    assert all(net&t or (union&t).bit_count()*2>=h for t in traces)
    checks+=1
assert (32*2+64*2)*16==3072
for d in [2**i for i in range(64,513,4)]:
 s=int(log2(d)/4)
 assert d>10**6*2**s*s*log2(d)
print('greedy controls',checks,'column budget 3072; entropy controls 113')
