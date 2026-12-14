from itertools import permutations,product
from math import factorial,prod,comb
# Uniform on ordered slots and independent across blocks, even with overlap
# between the prescribed target sets within a block.
for g in range(1,9):
    tests=0
    for s in range(g+1):
        images=[{j for j in range(g) if (3*j+2*i)%5<3} for i in range(s)]
        good=sum(all(p[i] in images[i] for i in range(s)) for p in permutations(range(g)))
        short=sum(all(p[i] in images[i] for i in range(s)) for p in permutations(range(g),s))
        assert good==short*factorial(g-s)
        assert short<=prod(map(len,images))
        falling=factorial(g)//factorial(g-s)
        assert falling**g>=factorial(g)**s
        tests+=1
    print('without replacement g, cardinalities',g,tests)
for d in range(3,9):
    for levels in [range(1,d),range(d+1),range(1,d,2)]:
        rows=[]
        for u,v in product(range(2**d),repeat=2):
            R=[(h,u>>(d-h),v>>h) for h in levels if ((u>>(d-h)|v>>h)&1)==0]
            rows.append(R)
        m=len({x for r in rows for x in r})
        assert m==sum(2**(d-1) if h in (0,d) else 2**(d-2) for h in levels)
        assert sum(map(len,rows))==m*2**d
        chosen=set()
        todo=[r for r in rows if len(r)>=max(1,d//8)]
        for r in todo:
            if chosen.isdisjoint(r):chosen.update(r)
        assert all(not chosen.isdisjoint(r) for r in todo)
        assert len(chosen)*2>=m
    print('three exchange schedules, depth',d)
# k=floor((A/16)min(t,beta*d)); test v inequality at extremal q
for d in [64,128,256,1024]:
    m=d*2**(d-2)
    for t in [16,d,d*d]:
        for invbeta in [1,2,8]:
            for invA in [1,2,16,64]:
                k=min(t,d//invbeta)//(16*invA)
                q=t*m*invbeta//d
                v=k*(m+q)
                assert 8*v*invA<=t*m and v<=m*q
    print('matching variable budgets',d)
