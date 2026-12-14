"""Exact integer checks of the two geometric cases and tree accounting."""
from itertools import product
from random import Random
from collections import Counter
rng=Random(62)
cases=Counter()
for d in (2,3,4):
    for trial in range(2000):
        s=rng.randint(1,10)
        X=[sorted({rng.randrange(s+1),*(rng.randrange(-500,501) for _ in range(18))}) for _ in range(d)]
        y=[rng.choice([x for x in axis if 0<=x<=s]) for axis in X]
        c=[rng.randrange(a,900) for a in y]
        v=[max(x for x in axis if x<=b) for axis,b in zip(X,c)]
        lists=[]
        for axis in X:
            a=[x for x in axis if 0<=x<=s]
            b=[x for x in axis if -d*s<=x<=(d+1)*s]
            z=[x for x in axis if x>=(d+1)*s]
            w=[x for x in axis if x<=-d*s]
            lists.append([min(a),max(a),min(b),max(b)]+z[:1]+w[-1:])
        chosen=[min(axis,key=lambda x:abs(b-x)) for axis,b in zip(lists,c)]
        for phi in (lambda x:x,lambda x:x*x,lambda x:x**7,lambda x:x+max(0,x-15)**3):
            val=lambda r:sum(phi(abs(a-b)) for a,b in zip(r,c))
            if max(v)>=(d+1)*s:
                assert val(chosen)<val(y)
                cases['large']+=1
            else:
                assert 4*(val(chosen)-val(v))<=phi(4*d*(2*d+1)*s)
                cases['small']+=1
print('integer checks',dict(cases))
for trial in range(64):
    weights={x:rng.randrange(1,1000) for x in product(*[rng.sample(range(64),9) for _ in range(3)])}
    qsum=Counter()
    for x,w in weights.items():
        for i in range(7):
            qsum[i,tuple(v>>i for v in x)]+=w
    threshold=rng.randrange(1000,20000)
    marked=set()
    covered=Counter()
    for i,q in sorted(qsum):
        if qsum[i,q]-covered[i,q]>=threshold:
            marked.add((i,q))
            covered[i,q]=qsum[i,q]
        covered[i+1,tuple(v//2 for v in q)]+=covered[i,q]
    assert threshold*len(marked)<=sum(weights.values())
    assert all(0<=w-covered[key]<threshold for key,w in qsum.items())
print("PASS: 64 weighted trees, 729 product sites each")
