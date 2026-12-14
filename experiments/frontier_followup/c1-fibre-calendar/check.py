"""Finite exact checks only. Run with Python 3, assertions enabled."""
from collections import Counter
from itertools import product

counts = Counter()

# Two nontrivial independent blocks (mix, identity) and one spectator.
blocks = (tuple(product(range(3), range(3))),
          tuple(product(range(2), range(3))),
          ((0,), (1,)))
lists = (blocks[0][1::2], blocks[1][1:], blocks[2])


def output(i, p):
    if i == 2:
        return p
    x, y = p
    return ((x + y + 1) % (3-i), y)


def flatten(h):
    return sum(h, ())


def forward(h):
    return flatten(tuple(output(i,p) for i,p in enumerate(h)))


def encode(a, z):
    # In 1/C, return the exponent of w and the sparse polynomial T.
    e, x, y = 1, 1, {}
    for i, (u, v, size) in enumerate(zip(a, z, (3,3,2,3,2), strict=True)):
        x += 3**u * e
        if i in (0, 2):
            if v:
                y[e] = v
        else:
            y[3*3**v*e] = 1
        e *= 16*3**(size-1)
    return 4*x, y


def inside(site, query):
    # Positive is inside. Multiply 1-distance^2 by
    # 256(1+u^2)(1+y^2)(1+s^2) where u=w(a)/16.
    x, y = site
    a, s = query
    lead = Counter()
    lead[a+x] += 64
    lead[2*x] -= 256
    for e in sorted(y.keys() | s.keys()):
        if y.get(e,0) != s.get(e,0):
            lead[2*(a+e)] -= 8*(y.get(e,0)-s.get(e,0))**2
            break
    assert lead[min(lead)] != 0
    return lead[min(lead)] > 0


sites = {h: encode(flatten(h),forward(h)) for h in product(*blocks)}
retained = set(product(*lists))
assert len({forward(h) for h in sites}) == len(sites)
for i in (0,1):
    for outer in product(*(l if j!=i else (None,) for j,l in enumerate(lists))):
        for p, t in product(blocks[i], range(3)):
            start = outer[:i]+(p,)+outer[i+1:]
            z = list(forward(start))
            z[2*i+1] = t
            query = encode(flatten(start),z)
            counts['paths'] += 1
            for h, site in sites.items():
                expected = (h[:i]+h[i+1:] == outer[:i]+outer[i+1:]
                            and output(i,p)[0] == output(i,h[i])[0]
                            and p[1] < h[i][1] <= t)
                assert inside(site,query) == expected
                counts['strict_signs'] += 1
                if h in retained and expected:
                    counts['retained_hits'] += 1
                    if start not in retained:
                        counts['from_empty_start'] += 1
assert counts['from_empty_start'] > 0

# Exhaust all selected and marked subsets of [3]^2, including overlap.
# State bits 1,2 encode selected, marked, respectively.
grid = tuple(product(range(3),repeat=2))
paths = set()
for (a,b), (r,s) in product(grid,repeat=2):
    hit = {(z,b) for z in range(a+1,r+1)} | {(r,z) for z in range(b+1,s+1)}
    paths.add(sum(1 << grid.index(p) for p in hit))
n, H, d = len(grid), 3, 2
for marks in range(1 << n):
    t = marks.bit_count()
    unblocked = [p for p in paths if not p & marks]
    for selected in range(1,1 << n):
        l = selected.bit_count()
        # First k at which these marks suffice.
        k = 1+max((p & selected).bit_count() for p in unblocked)
        assert t*(2*d+4*(k-1)) >= d*l-(d+4*(k-1))*(n//H)
        counts['mark_mask_pairs'] += 1
        counts['with_external_mark'] += bool(marks & ~selected)

# Reduced bank schedule: 1,2,4,8,...; P=4, first usable bank 4.
P, m, N = 4, 2, 12
for start in range(65):
    full = []
    for bank in (4,8,16,32,64,128):
        for left in range(bank-1,2*bank-1,P):
            if start <= left and left+P <= start+N:
                full.extend(sum(1 << (j-start) for j in fibre)
                            for fibre in ((left,left+2),(left+1,left+3)))
    assert sum(a.bit_count() for a in full) == sum(full).bit_count()
    lost = N-len(full)*m
    assert lost <= 3+2*(P-1)
    for mask in range(1,1 << N):
        M = mask.bit_count()
        sizes = [(i & mask).bit_count() for i in full]
        keep = [l for l in sizes if 4*N*l >= m*M]
        assert 4*sum(keep) >= 3*M-4*lost
        counts['windows_with_masks'] += 1
print(dict(counts))
