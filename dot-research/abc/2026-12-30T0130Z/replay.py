from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
import random,json
R=random.Random(20261229); out=Counter()
def det(x,y,a,b,c):
    return (x[c]-x[a])*(y[b]-y[a])-(x[b]-x[a])*(y[c]-y[a])
def hull(x,y):
    h=[]
    for b in range(len(x)):
        while len(h)>=2 and det(x,y,h[-2],h[-1],b)>=0: h.pop()
        h.append(b)
    return h
for n in range(3,31):
 for z in range(5):
    x=sorted(R.sample(range(-100,101),n))
    beta=[R.randrange(-20000,20001) for _ in x]
    gamma=[R.randrange(-1000,1001) for _ in x]
    ts=sorted(set([F(a) for a in range(-20,21)]+[F(R.randrange(-500,501),R.randrange(1,20)) for _ in range(30)]))
    heights=[[b*b*t*t+q*t+r for b,q,r in zip(x,beta,gamma)] for t in ts]
    active=[]; occ={}
    for i,y in enumerate(heights):
        h=hull(x,y); active.append(set(h))
        for a,c in zip(h,h[1:]):
            assert all(det(x,y,a,b,c)>=0 for b in range(a+1,c))
            # Strict exposed edges: no other collinear contacts on extended line.
            if any(det(x,y,a,b,c)==0 for b in range(a+1,c)): continue
            if any(det(x,y,a,b,c)==0 for b in range(n) if b not in (a,c)): continue
            occ.setdefault((a,c),[]).append(i)
        out['literal_hull_times']+=1
    for (a,c),l in occ.items():
        for j in range(l[0]+1,l[-1]):
            for b in range(a+1,c):
                assert det(x,heights[j],a,b,c)>0
                assert b not in active[j]
                out['strict_intermediate_residuals']+=1
        if l[-1]>l[0]: out['repeated_exposure_spans']+=1
    for ((a,c),l),((b,d),r) in combinations(occ.items(),2):
        if a<b<c<d or b<a<d<c:
            assert max(l[0],r[0])>min(l[-1],r[-1])
            out['crossing_interval_checks']+=1
    out['exact_banks']+=1
    out['distinct_exposed_chords']+=len(occ)

def path(bits):
    return list(zip([i for i in range(5) if bits[i]], [i for i in range(5) if bits[i]][1:]))
for p in (F(1,8),F(3,16),F(1,5),F(1,4)):
    mass=F(0); total=F(0)
    for bits in product((0,1),repeat=9):
        rows=[bits[i:i+3] for i in (0,3,6)]
        paths=[path((1,)+r+(1,)) for r in rows]
        forbidden=(1,3) in paths[0] and (1,3) in paths[2] and rows[1][1]
        event=rows[0]==(1,0,1) and rows[2]==(1,0,1) and rows[1][1]
        assert forbidden==event
        w=p**sum(bits)*(1-p)**(9-sum(bits))
        if event: mass+=w
        total+=w
        out['literal_bernoulli_atoms']+=1
    assert total==1 and mass==p**5*(1-p)**2
    out['exact_probabilities']+=1
print(json.dumps(out,indent=2,sort_keys=True))
