from collections import Counter
import sys
count=Counter()
for line in sys.stdin:
    g=list(map(int,line.split()))
    m=sum(1<<i for i,row in enumerate(g) if row.bit_count()==4)
    u=m
    best=0
    while u:
        if all(not (u&row) for i,row in enumerate(g) if u>>i&1):
            best=max(best,u.bit_count())
        u=(u-1)&m
    assert best<=5
    count[m.bit_count(),best]+=1
assert sum(count.values())==15896
for k in sorted({k for k,b in count}):
    print(k,sum(v for (j,b),v in count.items() if j==k),max(b for j,b in count if j==k))
