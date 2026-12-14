"""Small exact controls for the description-budget construction."""
from itertools import combinations, product
from fractions import Fraction as F
from math import comb

def projection():
    trials = wrapped = 0
    for p,D,m in [(1,3,2),(2,2,2),(2,3,4),(0,4,4)]:
        cycle = 1 << (p+D)
        for x in range(cycle):
            for offsets in combinations(range(12),5):
                visits = [(x+i)%cycle for i in offsets]
                assert len(set(visits)) == len(visits)
                keys = [(v%(1<<p), (v>>p)//m) for v in visits]
                assert len(set(keys))*m <= 1+max(offsets)+2*m*(1<<p)
                for key in set(keys):
                    assert keys.count(key) <= m
                wrapped += x+max(offsets)>=cycle
                trials += 1
    print("sparse projections",trials,"wraps",wrapped)

def supports():
    families = list(combinations(range(12),4))
    # Enumerate all translates meeting index 15, not just full intervals.
    occurrences = [tuple(15-y+i for i in f) for f in families for y in f]
    assert len(occurrences)==4*len(families)
    assert all(15 in o for o in occurrences)
    assert len(set(occurrences))<=len(occurrences)
    print("incident translated supports",len(set(occurrences)), "before dedup",len(occurrences))

def lines():
    # Exact law of two mixing lines with a fixed-size uniform roster.
    trials=0
    for size in range(2,21):
        for w in range(1,2*size):
            p=F(w,2*size)
            z=comb(2*size,w)*p**w*(1-p)**(2*size-w)
            assert z>=F(1,2*size+1)
            mass=0
            for a in range(max(0,w-size),min(w,size)+1):
                b=w-a
                target=F(comb(size,a)*comb(size,b),comb(2*size,w))
                mass+=target
                for cap in (4*p,F(1,2)):
                    bound=F(1)
                    for l in (a,b):
                        if l>size*cap:
                            bound*=(3*size*p/l)**l
                    assert target*z<=bound
                    trials+=1
            assert mass==1
    print("two-cap conditional count checks",trials)

def amplification():
    # Independent failure with heterogeneous roster masses.
    for masses in product(range(1,5),repeat=4):
        probs=[F(1,2**w) for w in masses]
        for threshold in range(1,sum(masses)+1):
            tail=0
            for bits in product(range(2),repeat=4):
                if sum(b*w for b,w in zip(bits,masses))>=threshold:
                    prob=1
                    for b,p in zip(bits,probs):
                        prob*=p if b else 1-p
                    tail+=prob
            assert tail<=F(16,2**threshold)
    print("weighted independent rosters",4**4)

if __name__=='__main__':
    projection()
    supports()
    lines()
    amplification()
