from math import gcd
from itertools import product
from collections import Counter

def paths(S):
    word = list(range(S))
    yield word
    for j in word:
        k = (j + S//2) % S
        yield word[:k]+[j]+word[k:]+word*S

for S in (4,6,8,16,24):
    W=list(paths(S))
    weights=[S]+[1]*S
    assert gcd(len(W[0]),len(W[1]))==1
    totals=Counter()
    for w,weight in zip(W,weights):
        for a in w: totals[a]+=weight
        for y in W: assert w[-1]!=y[0]
        assert all(a!=b for a,b in zip(w,w[1:]))
    assert len(set(totals.values()))==1
    # backward reachability for each possible countdown to eligibility
    a,b=map(len,W[:2])
    reachable=[True]
    run=1
    while run<b:
        i=len(reachable)
        reachable.append(any(i>=r and reachable[i-r] for r in (a,b)))
        run=run+1 if reachable[-1] else 0
        assert i<=a*b+b
    assert all(reachable[-1-r] for r in range(b))
    print('S',S,'synchronization length',len(reachable)-1)
n=0
for S in (4,6):
    for x,y in product(paths(S),repeat=2):
        w=x+y
        for i in range(len(w)):
            h=[0]*S
            for v,j in enumerate(w[i:],1):
                h[j]+=1
                assert (min(h)+2)*(S+1)>=v
                assert (max(h)-4)*S*S<=v*(S+1)
                n+=1
print('excursion interval counts',n)
n=0
for d in range(2,8):
    S=2**d
    rev=[int(format(j,'0%db'%d)[::-1],2) for j in range(S)]
    for a in range(S):
        for b in range(a+1,S+1):
            labels=set(rev[a:b])
            q=1
            while not any(set(range(j,S,q))<=labels for j in range(q)):
                q*=2
                assert q<=S
            assert 4*S>=q*(b-a)
            n+=1
print('residue intervals',n)
