# Exact digit incidence and Voronoi hierarchy controls (standard library).
from fractions import Fraction as F
from itertools import product
from collections import Counter,defaultdict
from random import Random

def digit_counts(D): return Counter(a+b for a in D for b in D)
def pref_digits(D,k): return list(product(D,repeat=k))
def integer(word,b):
    t=0
    for a in word:t=t*b+a
    return t
pair_checks=0
for D,b,k in [((0,1),4,7),((0,1,2,5),12,3),((0,1,3,4),12,3),((0,2,5),12,4)]:
    counts=digit_counts(D)
    words=pref_digits(D,k)
    groups=defaultdict(list)
    for a,c in product(words,repeat=2):
        s=tuple(x+y for x,y in zip(a,c))
        assert integer(a,b)+integer(c,b)==integer(s,b)
        groups[s].append((a,c))
        pair_checks+=1
    starts=sorted(integer(s,b) for s in groups)
    assert len(starts)==len(set(starts))
    assert F(2*max(D),b-1)<1
    for s,pairs in groups.items():
        r=1
        for z in s:r*=counts[z]
        assert r==len(pairs)
        matching=[(a,c) for a,c in pairs if a<c]
        diagonal=sum(a==c for a,c in pairs)
        assert diagonal<=1 and 2*len(matching)+diagonal==r
        assert len(set(x for p in matching for x in p))==2*len(matching)

# Construct exact finite-prefix angle stocks (angles in turns).
# Delta=1/4 keeps the support and sums in a short interval.
rng=Random(126312)
covered=0
for D,b in [((0,1),4),((0,1,2,5),12),((0,1,3,4),12),((0,2,5),12)]:
    for n in [5,9,20,40,60]:
        depth=16
        words=set()
        while len(words)<n:
            words.add(tuple(rng.choice(D) for _ in range(depth)))
        words=sorted(words)
        angles=[F(integer(w,b),4*b**depth) for w in words]
        active=[]
        for k in range(depth+1):
            occ=Counter(w[:k] for w in words)
            active.append([w for w,c in occ.items() if c>=3])
        grid=set()
        for k,cells in enumerate(active):
            sums={tuple(x+y for x,y in zip(a,c)) for a,c in product(cells,repeat=2)}
            for s in sums:
                origin=F(integer(s,b),4*b**k)
                level=F(1,4*b**(k+1))
                lo=origin-level
                hi=origin+F(2*max(D),4*(b-1)*b**k)+level
                step=level/16
                while lo<=hi:
                    grid.add(lo%1)
                    lo+=step
        # Exact midpoint Voronoi arcs (real lifts, sum taken modulo 1).
        V=[]
        for i,t in enumerate(angles):
            prev=angles[i-1] if i else angles[-1]-1
            nxt=angles[i+1] if i<n-1 else angles[0]+1
            V.append(((prev+t)/2,(t+nxt)/2))
        for i in range(n):
            for j in range(i+1,n):
                if j==i+1 or (i==0 and j==n-1):continue
                lo=V[i][0]+V[j][0]
                hi=V[i][1]+V[j][1]
                assert any(lo<g+off<hi for g in grid for off in [-1,0,1,2])
                covered+=1

print("Exact ordered prefix representation checks:",pair_checks)
print("Exact hierarchy nonadjacent demands covered:",covered)
for D in [(0,1),(0,1,2,5),(0,1,3,4)]:
    r=sorted(digit_counts(D).values())
    m=len(D)
    lo,hi=1.,2.
    for _ in range(100):
        t=(lo+hi)/2
        if m**t>sum(v**(t/6) for v in r):hi=t
        else:lo=t
    print(D,"multiplicities",r,"alpha",format((lo+hi)/2,'.14f'))
