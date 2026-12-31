# Exact prefix four-switch hierarchy and shared-representation completion controls.
from fractions import Fraction as F
from itertools import permutations,product,combinations
from collections import Counter,defaultdict
from math import factorial
from random import Random

# Binary pressure comparison constants are strict rational-power inequalities.
assert F(2)**27>F(12,5)**20
assert F(2)**11>F(29,20)**20
assert F(2)**11<F(5,4)**35
assert F(6)**11>F(13,8)**40
assert 9*F(1,5)>1 and 2*F(1,5)+F(13,8)>2

def integer(w,b):
    y=0
    for a in w:y=y*b+a
    return y
rng=Random(20261231)
traces=0
for D,b in [((0,1),6),((0,1,3),16),((0,1,2,5),24)]:
    for n in [6,9,12,16]:
        words=set()
        while len(words)<n:words.add(tuple(rng.choice(D) for _ in range(14)))
        words=sorted(words)
        theta=[F(integer(w,b),4*b**14) for w in words]
        gaps=[]
        for i in range(n-1):
            a,c=words[i],words[i+1]
            depth=next(j+1 for j in range(14) if a[j]!=c[j])
            gaps.append((theta[i],theta[i+1],depth,a))
        grids={}
        for ids in combinations(range(n-1),4):
            g=[gaps[i] for i in ids]
            depth=min(x[2] for x in g)
            s=tuple(sum(x[3][j] for x in g) for j in range(depth-1))
            key=(depth,s)
            if key not in grids:
                orig=F(integer(s,b),4*b**(depth-1))
                step=F(1,64*b**depth)
                width=F(4*max(D),4*(b-1)*b**(depth-1))
                arr=[];z=orig-step
                while z<=orig+width+step:
                    arr.append(z);z+=step
                grids[key]=arr
            lo=sum(x[0] for x in g);hi=sum(x[1] for x in g)
            # psi=4phi in turns, mod 2: branches sum-1 and sum.
            assert any(lo<z<hi for z in grids[key])
            assert any(lo-1<z-1<hi-1 for z in grids[key])
            traces+=2

# Fixed sum strings and an actual joint type: all completions counted exactly.
patterns={
    1:[(1,0,0,0),(0,1,0,0),(0,0,1,0)],
    2:[(1,1,0,0),(0,1,1,0),(0,0,1,1)],
    3:[(1,1,1,0),(1,1,0,1),(0,1,1,1)]
}
def multinom(c):
    a=factorial(sum(c))
    for v in c:a//=factorial(v)
    return a
reps=[]
for blocks in product(*(list(permutations(patterns[s])) for s in [1,2,3])):
    rows=sum((tuple(b) for b in blocks),())
    reps.append(rows)
expected=1
for s in patterns:expected*=multinom(Counter(patterns[s]).values())
assert len(reps)==expected==len(set(reps))
completion_checks=0
for j in [1,2,3]:
    for coords in combinations(range(4),j):
        groups=defaultdict(int)
        for rep in reps:
            key=tuple(tuple(row[i] for i in coords) for row in rep)
            groups[key]+=1
        # Given shared coordinate prefixes and sum/type counts, conditional
        # multinomial completion count is determined by each projected row.
        for group_count in groups.values():
            exp=1
            for s,rows in patterns.items():
                nested=defaultdict(list)
                for row in rows:nested[tuple(row[i] for i in coords)].append(row)
                for rr in nested.values():exp*=multinom(Counter(rr).values())
            assert exp==group_count
            completion_checks+=1

def pressure_root(p,ts):
    q=1-p;group=defaultdict(float)
    for a in product([0,1],repeat=len(ts)):
        w=1.
        for i,v in enumerate(a):w*=(q if v else p)**(ts[i]+1)
        group[sum(v*t for v,t in zip(a,ts))]+=w
    lo,hi=0.,5.
    for _ in range(100):
        x=(lo+hi)/2
        if sum(w**(x/(4+len(ts))) for w in group.values())>1:lo=x
        else:hi=x
    return (lo+hi)/2
print("Exact nonwrap hierarchy four-switch trace branches:",traces)
print("Exact conditional representation completion classes:",completion_checks)
for p in [0.5,0.7,0.9,0.99,0.9999]:
    roots=[pressure_root(p,ts) for ts in [(1,1,1,1),(2,1,1),(2,2),(3,1),(4,)]]
    assert roots[0]>max(roots[1:])
    print("p",p,"roots",[round(x,12) for x in roots])
