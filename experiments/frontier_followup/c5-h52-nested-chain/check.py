from collections import Counter
from itertools import combinations, permutations
import sys

summary=Counter()
edges=Counter()
widths=Counter()
for line in sys.stdin:
    e,h,m,z,*row=map(int,line.split())
    a=row[:6]
    d=row[6:]
    vertices=range(6)
    full=[a[i].bit_count()+d[i] for i in vertices]
    kind=min(full)
    assert kind in (5,6)
    assert min(full)>=5 and max(full)<=8
    def counts(order):
        mask=0
        t=26
        for i in order:
            t+=d[i]+(a[i]&mask).bit_count()
            mask|=1<<i
            yield t
    target=(29,33,37,47-kind,52-kind,52)
    n=0
    for i,j in combinations(vertices,2):
        if d[i]+d[j]+((a[i]>>j)&1)!=7:
            continue
        n+=1
        floor=min(full[k] for k in vertices if k not in (i,j))
        assert floor in (5,6) and max(full[k] for k in vertices if k not in (i,j))<=7
        actual=(29,33,37,47-floor,52-floor,52)
        assert actual<=target
        edges[floor]+=1
        options=permutations(set(vertices)-{i,j})
        assert max(tuple(counts((i,j)+q)) for q in options)==actual
    assert n==m and n>0
    summary[kind]+=1
    assert max(tuple(counts(p)) for p in permutations(vertices))==target
    widths[(h,m)]+=1
assert summary=={5:36,6:6} and edges=={5:130,6:24}
for k in sorted(summary):
    print("floor",k,"profiles",summary[k],"pairs",edges[k])
for pair,n in sorted(widths.items()):
    print("heavy",*pair,n)
