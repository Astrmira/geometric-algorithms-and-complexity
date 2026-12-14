"""Minimum-miss potentials and the two-flank gate. Python 3.10+, standard library."""
from itertools import product

for q in range(2,7):
    def P(z):return (z//2)*q+(z%2)*(q-1)
    n=0
    for old in product(range(5),repeat=q):
        switches=[1+min(old[:i]+old[i+1:])for i in range(q)]
        # max over all mark subsets of total potential change minus mark cost
        assert sum(max(P(min(x,y)),P(y)-q)-P(x)for x,y in zip(old,switches))<=0
        n+=1
    print('q, initial fibers, implicit masks:',q,n,n*(1<<q))

def gate(w,h):
    # Seven layers 0..6, j=3. Each flank has one internal digit.
    if h==3:return w[2]==0
    if not w[2]:return False
    return (w[0 if h<3 else 4]==0)==(h in (1,5))

for q in range(2,6):
    W=list(product(range(q),repeat=5))
    marked=sum(gate(w,h)for w in W for h in range(7))
    assert q*q*marked==(q+2*(q-1)*(2*q-1))*len(W)
    f={w:int(gate(w,0))for w in W}
    for h in range(1,6):
        g={}
        for w in W:
            t=min(1+f[w[:h-1]+(i,)+w[h:]]for i in range(q)if i!=w[h-1])
            g[w]=t if gate(w,h)else min(t,f[w])
        f=g
    minimum=min(f[w]+int(gate(w,6))for w in W)
    assert minimum>=3
    print('q, sites, marks, minimum misses:',q,7*len(W),marked,minimum)
