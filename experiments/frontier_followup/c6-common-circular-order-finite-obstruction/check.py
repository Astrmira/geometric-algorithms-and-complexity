from itertools import permutations
from pathlib import Path
def orders(d):
    if d==9:
        for z in permutations(range(1,9)):
            if z[0]<z[-1]: yield (0,)+z
        return
    for w in range(8192):
        def key(y):
            v=0
            for j in range(4):
                node=2**j+(y%(2**j))
                bit=(y>>j)&1
                if node>=3: bit^=(w>>(node-3))&1
                v=2*v+bit
            return v
        yield tuple(sorted(range(16),key=key))
def panels(d,file):
    for line in Path(__file__).with_name(file).read_text().splitlines():
        a=list(map(int,line.split()))
        assert len(a)==12 and all(0<=x<d for x in a)
        p=[]
        for x in range(d):
            z=tuple((i+x*j)%d for i,j in zip(a[::2],a[1::2]))
            if len(set(z))==6:p.append(z)
        yield p
def arcs(order):
    m=(1<<63)|1
    for k in range(6):
        z=0
        for t in range(5):
            z |= 1<<order[(k+t)%6]
            m |= 1<<z
    return m
lookup={t:arcs(t) for t in permutations(range(6))}
full=(1<<64)-1
def wins(rank,p):
    mask=0
    for z in p:
        mask |= lookup[tuple(sorted(range(6),key=lambda l:rank[z[l]]))]
    return mask==full
for d,file,n in [(9,'nine.txt',20160),(16,'binary.txt',8192)]:
    roster=set(orders(d));assert len(roster)==n
    pool=[tuple(order.index(i) for i in range(d)) for order in roster]
    for it,p in enumerate(panels(d,file),1):
        pool=[r for r in pool if not wins(r,p)]
    print(d,'orders',n,'panels',it,'survivors',len(pool))
    assert not pool
