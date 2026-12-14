"""Reduced integer checks of the combinatorial and geometric certificates."""
from collections import Counter
from itertools import permutations, product
from random import Random

assert __debug__
rng = Random(413)
counts = Counter()
pop = int.bit_count


def mask(seq):
    return sum(1 << i for i in seq)


def controls(order, survivor, family, k, levels):
    # Compressed unions; q_i use illustrative smaller-level parameters.
    n = len(order)
    rank = {p: i for i, p in enumerate(order)}
    qlist = [max(1, k // (8 * 2**i)) for i in range(len(levels))]
    assert 2*sum(qlist[:-1])+qlist[-1] <= k//2 or max(qlist) == 1
    retained = {}
    for B, q in zip(levels, qlist):
        X, U = [], []
        J, old = 0, 0
        for b in range(B):
            Z = survivor & mask(p for p in order if rank[p]*B//n == b)
            u = 0
            for r in family:
                if pop(r & old) <= k and pop(r & Z & ~u) >= q:
                    u |= r
                    J += 1
            X.append(Z & u if B > 1 else Z)
            U.append(u)
            old |= Z
        retained[B] = X
        if B == 1:
            continue
        x = sum(map(pop, X))
        L = 1 + (2*k+q-1)//q
        charge = sum(pop(X[a] & U[b]) for b in range(B) for a in range(b))
        assert J*q <= x and charge <= J*k
        good = 0
        for i in order:
            mem = [b for b, u in enumerate(U) if (u >> i) & 1]
            if rank[i]*B//n in mem[-L:]:
                good += (survivor >> i) & 1
        assert 2*good >= x
        counts['charged incidences'] += charge
        counts['compressed levels'] += 1
    # Verify the actual subtrace certificates without finding a minimum net.
    for r in family:
        hits = [p for p in order if (r & survivor) >> p & 1][:k]
        if len(hits) < k:
            continue
        p = hits[-1]
        covered = False
        for B, C, q in zip(levels, levels[1:], qlist):
            b, c = rank[p]*B//n, rank[p]*C//n
            H = mask(i for i in hits if rank[i]*B//n == b and rank[i]*C//n < c)
            X = retained[B][b]
            assert pop(H & ~X) < q
            counts['outside labels'] += pop(H & ~X)
            if pop(H & X) >= q:
                covered = True
                counts['complete child hits'] += 1
                break
        if not covered:
            B = levels[-1]
            X = retained[B][rank[p]*B//n]
            assert 2*pop(X & mask(hits)) >= k
            counts['terminal hits'] += 1
    counts['order-mask-k checks'] += 1


def upper():
    # Exhaustive small incidence systems are not required to be generic.
    family = [mask(range(a,b)) for a in range(5) for b in range(a+1,6)]
    for order in permutations(range(5)):
        for M in range(1,32):
            for k in range(1,pop(M)+1):
                controls(order,M,family,k,[1,2,4])
    for _ in range(90):
        order = rng.sample(range(160),160)
        M = mask(rng.sample(order,125))
        family = [mask(i for i in order if rng.randrange(100)<den)
                  for den in range(5,99)]
        controls(order,M,family,rng.randrange(33,96),[1,2,4,8,16])
    assert counts['outside labels'] and counts['charged incidences']


def lower(d):
    Q = 2**d
    rows = [(i,j,l,l+2**i-1) for i in range(d+1)
            for j in range(0,2**i,2) for l in range(0,Q,2**(i+1))]
    assert len(rows) == Q*(d+3)//4
    # Rational static disks, with negative right endpoints replaced by ranks.
    B = 64**(Q+2)
    C = B**(d+1)
    unit = C*C*64**Q
    def pos(w,t):
        return sum(((w>>(t-1-j))&1)*B**(d-j) for j in range(t))
    slots = []
    for i,j,l,r in rows:
        # Include failed labels by asking for 2 clones from 2Q attempts.
        slots.append([rng.randrange(Q) for _ in range(2*Q)])
    success = mask(z for z,(_,_,l,_) in enumerate(rows) if slots[z].count(l)>=2)
    cells = []
    for s,y in product(range(Q),repeat=2):
        R = 0
        for z,(i,j,l,r) in enumerate(rows):
            h = B**(d-i)
            x = 4*h*h*64**r
            dy = (pos(j,i)-h-pos(y,d))*(unit//C)
            power = 2*64**(Q-s)*x*unit-x*x-dy*dy
            assert power and (power>0) == (y>>(d-i)==j and s<=r)
            original = l<=s<=r and y>>(d-i)==j
            clone_hits = (power>0)*sum(a<=s for a in [a for a in slots[z] if a==l][:2])
            if (success>>z)&1:
                assert clone_hits == 2*original
            if original:
                R |= 1<<z
            counts['strict disk signs'] += 1
        cells.append(R)
    # Exhaustive all mark sets through 12 labels, via disjoint unions of cells.
    attainable = {0}
    for _ in range(Q//2):
        attainable = {u|v for u in attainable for v in cells if not u&v}
    assert len(attainable) == 2**len(rows)
    counts['all marked subsets'] += len(attainable)
    counts['slot-filter omissions'] += len(rows)-pop(success)


upper()
for d in (1,2,3):
    lower(d)
assert counts['slot-filter omissions']
for key in sorted(counts):
    print(key, counts[key])
