from random import Random
from collections import defaultdict
rng=Random(1372)
n=counter=0
for d in range(1,10):
 for m in range(d+1):
  for _ in range(40):
   P=list(range(d))
   rng.shuffle(P)
   u=sum(j>=m for j in P[:m])
   for i in range(m+1):
    r=len(set(range(m-i))|set(P[:i]))
    h=m+u-r
    for p in range(d+1):
     dr=sum(abs(j-(m-1-k))>p for k,j in enumerate(P[:m]))
     assert h<=2*(dr+p)
     n+=1
   rank=rng.randrange(0,d+1)
   updates=[(rng.randrange(2**d),rng.randrange(2**d)) for _ in range(rank)]
   T=[]
   for s in range(2**d):
    x=format(s,'0%db'%d)
    t=int(x[:m][::-1]+x[m:],2)
    for a,b in updates:
     if (s&a).bit_count()%2:t^=b
    T.append((x,format(t,'0%db'%d)))
   for i in range(m+1):
    groups=defaultdict(set)
    for s,t in T:groups[s[:m-i],t[:i]].add((s[:m],t[:m]))
    assert max(map(len,groups.values()))<=2**(2*rank)
    counter+=len(groups)
print("PASS displacement tests and observed-prefix fibers:",n,counter)
