from fractions import Fraction as F
from itertools import product,combinations,permutations
from math import prod
import random
def ff(x,d):return prod(range(x-d+1,x+1)) if x>=d else 0
rng=random.Random(173820)
banks=0;states=0;tuples=0;lists=0;caps=0
for n in (2,3,4):
    for trial in range(4):
        universe=[(i,n+j) for i in range(n) for j in range(n)]
        graphs=[]
        for k in range(3):
            G=rng.sample(universe,min(len(universe),rng.randrange(3,6)))
            graphs.append(G)
        ps=[F(rng.randrange(1,6),7) for _ in range(2*n)]
        lam=[sum(ps[a]*ps[b] for a,b in G) for G in graphs]
        nu=[F(rng.randrange(1,5),17) for G in graphs]
        d=2
        rows=[list(permutations(G,d)) for G in graphs]
        for r in (2,3):
            # Discrete integrated weight exact L^r by all activation states.
            brute=F(0); eb=F(0); trunc=F(0)
            for bits in product((0,1),repeat=2*n):
                prob=prod((ps[i] if b else 1-ps[i] for i,b in enumerate(bits)),start=F(1))
                Ds=[sum(bits[u]*bits[v] for u,v in G) for G in graphs]
                W=sum(nu[k]*ff(Ds[k],d)/lam[k]**(d-1) for k in range(len(graphs)))
                brute+=prob*W**r
                B=sum(Ds); L=3
                eb+=prob*B;trunc+=prob*min(L,B)**r
                states+=1
            assert trunc<=L**(r-1)*eb;caps+=1
            exact=F(0)
            for shape_tuple in product(range(len(graphs)),repeat=r):
                raw=F(0)
                for selected in product(*(rows[k] for k in shape_tuple)):
                    verts={v for group in selected for e in group for v in e}
                    raw+=prod((ps[v] for v in verts),start=F(1))
                    lists+=1
                exact+=raw*prod((nu[k]/lam[k]**(d-1) for k in shape_tuple),start=F(1))
                tuples+=1
            assert brute==exact
            banks+=1
print("MATCH",banks,states,tuples,lists,caps)
