"""Exact checks: layer thresholds, adaptive orientation, duplicate-safe colors."""
from fractions import Fraction as Q
from itertools import product
from random import Random

rnd=Random(145267)

def colors():
    tests=events=0
    for _ in range(50):
        xy=[(rnd.randrange(12),rnd.randrange(18)) for _ in range(40)]
        # The final site has both projections far from zero; near-zero
        # groups include repeated values and many distinct tiny gaps.
        xy += [(256,256)]
        for L,K in product(range(3,10),range(1,7)):
            data=[sorted(set(z)) for z in zip(*xy)]
            def close(i,x,z):
                return abs(x-z)*2**L <= data[i][-1]-data[i][0]
            groups=[set(),set()]
            tail=0
            for p in xy:
                for i in (0,1):
                    if sum(close(i,p[i],z) for z in data[i])<=K:
                        groups[i].add(p[i])
                        break
                else:
                    tail+=1
            events+=tail
            for i in (0,1):
                color={}
                for x in sorted(groups[i]):
                    forbid={c for z,c in color.items() if close(i,x,z)}
                    assert len(forbid) < K
                    color[x]=min(set(range(K))-forbid)
                for x,c in color.items():
                    for z,e in color.items():
                        assert x==z or c!=e or not close(i,x,z)
                tests+=1
    print("colored classes",tests,"tail memberships",events)


def allocation():
    # Choose weights with rational square roots after normalization.
    attempts=0
    sizes=[4,8,3,1]
    weights=[1,2,3,4]
    # sqrt(size*weight) = 2,4,3,2.
    z=[2,4,3,2]
    assert [u*u for u in z]==[m*w for m,w in zip(sizes,weights)]
    lam=[Q(u,sum(z)) for u in z]
    n=sum(sizes)
    for R in (2,3,4,9,16,19):
        a=[Q(R*m,n)/l for m,l in zip(sizes,lam)]
        assert sum(u*w for u,w in zip(a,weights))==Q(R*sum(z)**2,n)
        for q in product(*(range(m+1) for m in sizes)):
            if R*sum(q)>=n:
                assert any(R*v>=l*n for l,v in zip(lam,q))
                attempts+=1
    print("absolute threshold allocations",attempts)


if __name__=="__main__":
    assert __debug__
    colors()
    allocation()
