"""Finite controls for the deterministic part; standard Python, no simulation of tails."""
from collections import Counter, defaultdict
from itertools import permutations
from random import Random

assert __debug__
stats = Counter()


def prefixes(order):
    out = [0]
    for i in order:
        out.append(out[-1] | 1 << i)
    return out


def disk_masks(points):
    # Integer centers, all thresholds at these centers, strictly between squared distances.
    out = set()
    for x in range(-5, 6):
        for y in range(-5, 6):
            dist = [(x-a)**2+(y-b)**2 for a,b in points]
            for d in set(dist):
                out.add(sum(1<<i for i,t in enumerate(dist) if t<=d))
    return sorted(out)


def exact_Z(X, H, family, k):
    # All unions, using the minimum number of generators for each.
    cost = {0:0}
    for f in family:
        a = f & X
        for b,j in list(cost.items()):
            cost[a|b] = min(cost.get(a|b, 999), j+1)
    return max(v.bit_count() for v,j in cost.items()
               if k*j <= 2*v.bit_count() and 12*(v&H).bit_count() <= v.bit_count())


def verify(P, family, k, deleted, exact=None):
    m = len(P)-1
    used = 0
    while m >= k:
        X = P[m]
        H = P[m//2] ^ P[m//4]
        assert 6*H.bit_count() >= m and not (H & used)
        used |= H
        bad = [a for a in family if 128*(a & H & ~deleted).bit_count() < k]
        U, j = 0, 0
        for a in bad:
            if 2*(a & X & ~U).bit_count() >= k:
                U |= a & X
                j += 1
        u = U.bit_count()
        d = (H & deleted).bit_count()
        assert j*k <= 2*u and 64*((U&H).bit_count()-d) <= u
        if u >= 16*d:
            assert 12*(U&H).bit_count() <= u
        if exact is not None:
            assert u <= exact[m,k]+16*d
        for a in bad:
            if (a & X & ~deleted).bit_count() < k:
                continue
            # Check earliest eligible cutoff; repair hit count is nondecreasing after it.
            lo, hi = m//2+1, m
            while lo < hi:
                mid = (lo+hi)//2
                if (a & P[mid] & ~deleted).bit_count() >= k:
                    hi = mid
                else:
                    lo = mid+1
            assert 2*(a & P[lo] & ~deleted & U).bit_count() >= k
            stats['repair'] += 1
            stats['strict_prefix'] += lo<m
            stats['partial_loss'] += (a & P[lo] & ~deleted & ~U)!=0
        stats['steps'] += 1
        stats['nonempty_unions'] += u>0
        stats['multi_generator'] += j>=2
        stats['charged_to_deletions'] += 12*(U&H).bit_count()>u
        m //= 2
    stats['cases'] += 1


def exhaustive():
    family = disk_masks([(-3,0),(-1,2),(1,-3),(0,0),(2,1),(3,4)])
    print('base disk traces',len(family))
    # Condition on the revealed chain of unordered prefix sets. Within each
    # conditioning class every fixed-size slab subset must occur equally often.
    laws = defaultdict(Counter)
    cache = {}
    for order in permutations(range(6)):
        P = prefixes(order)
        chain, Z = [], {}
        for m in (6,3):
            X,H = P[m], P[m//2]^P[m//4]
            chain.append(X)
            laws[tuple(chain)][H] += 1
            for k in range(2,m+1):
                key = X,H,k
                if key not in cache:
                    cache[key] = exact_Z(X,H,family,k)
                Z[m,k] = cache[key]
        for k in range(2,7):
            for mask in range(64):
                verify(P,family,k,mask,Z)
    from math import comb
    for chain, cnt in laws.items():
        m = chain[-1].bit_count()
        assert len(cnt)==comb(m,m//2-m//4) and len(set(cnt.values()))==1
    print('conditional laws',len(laws),'exact union problems',len(cache))
    print('exhaustive',dict(sorted(stats.items())))
    assert all(stats[t]>0 for t in ('repair','strict_prefix','partial_loss',
                                   'multi_generator','charged_to_deletions'))


def growing():
    # Nonzero permitted slab survivors: choose late-loaded prefixes of an
    # interval family and erase some early hits deliberately.
    stats.clear()
    rng = Random(20261214)
    n = 1024
    family = sorted({((1<<min(n-a,b))-1)<<a for a in range(0,n,37)
                     for b in (65,129,192,257,401,767)})
    for rep in range(30):
        order = list(range(n))
        if rep%3:
            rng.shuffle(order)
        P = prefixes(order)
        for k in (129,191,256,301):
            for survivors in (0,1,2,32,128):
                deleted = P[512]^P[survivors]
                # Leave one survivor per slab at the relevant levels.
                if survivors==1:
                    for i in (129,257):
                        deleted &= ~(1<<order[i])
                verify(P,family,k,deleted)
    print('larger',dict(sorted(stats.items())))
    assert stats['repair'] and stats['charged_to_deletions']


if __name__ == '__main__':
    exhaustive()
    growing()
