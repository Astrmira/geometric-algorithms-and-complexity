"""Reduced exact controls for the finite-entropy / precision bridge."""
from fractions import Fraction as Q
from itertools import combinations
from math import comb
from random import Random

rng = Random(2135)

def det(A):
    if len(A) == 1:
        return A[0][0]
    return sum((-1)**j * x * det([r[:j]+r[j+1:] for r in A[1:]])
               for j, x in enumerate(A[0]) if x)

def dot(a, b):
    return sum(x*y for x,y in zip(a,b))

def aff(p):
    return p+(1,)

def lift(p):
    return aff(p)+(dot(p,p),)

def gram(P):
    v = [tuple(x-y for x,y in zip(p,P[0])) for p in P[1:]]
    return det([[dot(a,b) for a in v] for b in v]) if v else 1

# Exact online rejection in dimension 3. First four scaled vertices are
# a right simplex. Next come a near duplicate, a point in a plane and
# two points respectively on and near its sphere.
eps = Q(1,512)
D = 1000003
roster = [(0,0,0),(1,0,0),(0,1,0),(0,0,1),(1/D,0,0),
          (0.5,0.5,0),(1,1,1),(1,1,1-1/D)]
roster = [tuple(Q(round(x*D),D) for x in p) for p in roster]
roster += [tuple(Q(rng.randrange(D),D) for _ in range(3)) for i in range(14)]
ok = []
reasons = []
for p in roster:
    reject = 'pass'
    for j in range(1,4):
        if any(gram(S+(p,)) <= eps**2 * gram(S)
               for S in combinations(ok,j)):
            reject = 'affine'
            break
    if reject == 'pass':
        for S in combinations(ok,4):
            A = det(list(map(aff,S)))
            power = det(list(map(lift,S+(p,))))/A
            if abs(power) <= eps:
                reject = 'sphere'
                break
    if reject == 'pass':
        ok.append(p)
    reasons.append(reject)
assert reasons[:8] == ['pass']*4+['affine']*2+['sphere']*2
assert len(ok) >= 6
D2 = 2**50
rounded = [tuple(Q(round(x*D2),D2) for x in p) for p in ok]
assert ok != rounded
signs = 0
for k, row in ((4,aff),(5,lift)):
    for I in combinations(range(len(ok)),k):
        before = det([row(ok[i]) for i in I])
        after = det([row(rounded[i]) for i in I])
        assert abs(before) >= eps**(k-1)
        assert before*after > 0
        signs += 1
print('online accepted, affine rejects, sphere rejects, preserved signs:',
      len(ok),reasons.count('affine'),reasons.count('sphere'),signs)

# Check exact rare-visit binomial improvement compared to the prescribed
# mask of m visits then N-m misses, and lower bound with (N/m)^m.
total = 0
for N in range(2,50):
    for m in range(1,N+1):
        for w in (Q(1,4), Q(1,32), Q(1,4096)):
            mask = w**m * (1-w)**(N-m)
            exact = comb(N,m)*mask
            assert exact >= (N*w/m)**m*(1-w)**N >= mask*(1-w)**m
            if m < N:
                assert exact > mask
            total += 1
print('exact binomial forcing comparisons:',total)

# Finite cover restriction control: a family of overlapping heavy
# intervals with an undersize and oversize trace. Enumerate all masks.
def bits(s):
    return sum(1<<x for x in s)
def tau(n, traces, allowed):
    return min(t.bit_count() for t in range(1<<n)
               if t|allowed == allowed and all(t & a for a in traces))
n, k = 11, 4
traces = [bits({(i+j)%n for j in range(k)}) for i in range(n)]
traces += [bits((1,2)),bits(range(7))]
H = [a for a in traces if a.bit_count()>=k]
base = tau(n,H,(1<<n)-1)
cuts = 0
for m in range(4,n+1):
    for I in combinations(range(n),m):
        S = bits(I)
        restricted = [a&S for a in traces if (a&S).bit_count()*2*n>=m*k]
        if all(a&S in restricted for a in H):
            assert tau(n,restricted,S)>=base
            cuts += 1
assert cuts>10
print('cover-preserving restrictions checked:',cuts)

# Reverse transfer: two disjoint copies of a triangle-edge roster,
# labels with 1 or 2 observations and arbitrary choice of 2 heavy
# copies. Check projection lower bound for all multiplicity patterns.
patterns = 0
for x in range(64):
    groups, i = [], 0
    for j in range(6):
        r = 1+((x>>j)&1)
        groups.append(bits(range(i,i+r)))
        i += r
    edges = [groups[a]|groups[b] for j in (0,3)
             for a,b in combinations(range(j,j+3),2)]
    assert min(a.bit_count() for a in edges)>=2
    assert tau(i,edges,(1<<i)-1)==4
    patterns += 1
print('disjoint projection multiplicity patterns:',patterns)
