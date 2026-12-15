"""Exact finite controls for the localized dual rectangle integral (stdlib)."""
from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import product
from random import Random

rng = Random(15122355)
cnt = Counter()
X = 7


def hits(rs, x, y):
    return sum(1 << i for i, a, b, c, d in rs if a <= x <= b and c <= y <= d)


def mass(mask, weights):
    return sum(w for i, w in enumerate(weights) if (mask >> i) & 1)


@lru_cache(None)
def opt(edges):
    """Exact minimum hit mask on nonempty edges; branch on one shortest edge."""
    if not edges:
        return 0
    e = min(edges, key=int.bit_count)
    assert e
    best = None
    while e:
        p = e & -e
        e -= p
        t = p | opt(tuple(a for a in edges if not a & p))
        if best is None or t.bit_count() < best.bit_count():
            best = t
    return best


def family(rs, ys, w):
    masks = {hits(rs, x, y) for x in range(X) for y in ys}
    return sorted((mass(p, w), p) for p in masks if p)


def heavy(fam, mul, s):
    return tuple(p for k, p in fam if mul * k >= s)


def clip(rows, rs, w, s0):
    ep = [0] * rows
    for i, a, b, c, d in rs:
        ep[c] += w[i]
        ep[d] += w[i]
    blocks = []
    lo = 0
    while lo < rows:
        hi, z = lo, ep[lo]
        while hi + 1 < rows and 2 * (z + ep[hi + 1]) <= s0:
            hi += 1
            z += ep[hi]
        blocks.append((lo, hi, z))
        lo = hi + 1
    assert all(2*(l[2]+r[2]) > s0 for l, r in zip(blocks, blocks[1:]))
    assert s0 * (len(blocks)-1) <= 8*sum(w)
    out = []
    for i, a, b, c, d in rs:
        yy = [k for k, (u, v, z) in enumerate(blocks) if c <= u and v <= d]
        if yy:
            assert yy == list(range(yy[0], yy[-1]+1))
            out.append((i, a, b, yy[0], yy[-1]))
    for k, (u, v, z) in enumerate(blocks):
        for x in range(X):
            p = hits(out, x, k)
            for y in range(u, v+1):
                q = hits(rs, x, y)
                assert p & ~q == 0 and 2*mass(q ^ p, w) <= s0
                cnt["clipped grid positions"] += 1
                cnt["positions losing weight"] += bool(q ^ p)
    return len(blocks), out


def sweep(group, size, sign, w, mul, s):
    taken = charged = 0
    for y in (range(size) if sign == 1 else reversed(range(size))):
        for x in range(X):
            h = hits(group, x, y)
            if h & taken or mul*mass(h, w) < s:
                continue
            assert not (h & charged)
            charged |= h
            active = [z for z in group if (h >> z[0]) & 1]
            taken |= 1 << min(active, key=lambda z:z[1])[0]
            taken |= 1 << max(active, key=lambda z:z[2])[0]
            cnt["sweep charges"] += 1
    assert s*taken.bit_count() <= 2*mul*mass(charged, w)
    return taken


def check_tree(m, rs, w, B, G):
    L = max(1, (m-1).bit_length())
    D, F = (L+B-1)//B, 1 << B
    W = sum(w[i] for i, *_ in rs)
    mid, ends = defaultdict(list), defaultdict(list)
    for i, a, b, c, d in rs:
        # First distinct children are given by the top different base-F digit.
        j = max(0, ((c ^ d).bit_length()-1)//B)
        size = F**j
        l, r = c//size, d//size
        node = l//F
        assert 0 <= j < D and node == r//F
        if l == r:
            assert c == d and j == 0
            mid[j,node].append((i,a,b,l%F,l%F))
        else:
            ends[j,l,1].append((i,a,b,c%size,size-1))
            ends[j,r,-1].append((i,a,b,0,d%size))
            if l+1 < r:
                mid[j,node].append((i,a,b,l%F+1,r%F-1))
    for x, y in product(range(X), range(m)):
        mask = 0
        for j in range(D):
            q, t = divmod(y, F**j)
            parts = [hits(mid.get((j,q//F), []),x,q%F)]
            parts += [hits(ends.get((j,q,k), []),x,t) for k in (1,-1)]
            for p in parts:
                assert not mask & p
                mask |= p
        assert hits(rs,x,y) == mask
        cnt["exact row-path decompositions"] += 1
    A = family(rs, range(m), w)
    C = [family(t,range(F),w) for t in mid.values()]
    H = {k:family(t,range(F**k[0]),w) for k,t in ends.items()}
    delta = middle_bill = 0
    edge_bill = 0
    for s in G:
        # Clip costs half the threshold: use 4D and 8D as multipliers.
        taken = 0
        for (j,q,sign), group in ends.items():
            p = sweep(group, F**j, sign, w, 8*D, s)
            assert all(h & p for h in heavy(H[j,q,sign],8*D,s))
            taken |= p
        assert taken.bit_count()*s <= 32*D*W
        before = taken.bit_count()
        edge_bill += before
        for f in C:
            u = opt(heavy(f,4*D,s))
            middle_bill += u.bit_count()
            taken |= u
        edges = heavy(A,2,s)
        assert all(taken & e for e in edges)
        cost = opt(edges).bit_count()
        assert cost <= taken.bit_count()
        delta += max(0,cost-before)
        cnt["positive demand beyond edge payment"] += cost > before
        cnt["heavy threshold cover checks"] += 1
    # Independently check integrated local contribution at the scale factor.
    J = sum(opt(heavy(f,1,s)).bit_count() for f in C for s in range(1,W+1))
    assert delta <= middle_bill <= 4*D*J
    h = sum(Fraction(1,s) for s in G)
    assert edge_bill <= 32*D*W*h
    assert J <= 128*W*B*B.bit_length()**2
    cnt["localized sum controls"] += 1


def upper():
    for rows in [1,2,3,4,7,8,9,16,17,32,33,51,65]:
        for trial in range(9):
            n = 11
            w = [1 if trial%3 == 0 else rng.randint(1,6) for _ in range(n)]
            rs = [(i,*sorted(rng.choices(range(X),k=2)),
                     *sorted(rng.choices(range(rows),k=2))) for i in range(n)]
            s0 = [1,2,3,5,7,10][trial%6]
            m, clipped = clip(rows,rs,w,s0)
            f = family(rs,range(rows),w)
            g = family(clipped,range(m),w)
            G = []
            for s in range(s0,sum(w)+1):
                e = heavy(f,1,s)
                p = opt(heavy(g,2,s))
                assert all(p & a for a in e)
                k = opt(e).bit_count()
                assert k <= p.bit_count()
                if k*s*4 >= sum(w) or rng.randrange(4) == 0:
                    G.append(s)
            for B in (1,2,4):
                check_tree(m,clipped,w,B,G)
            opt.cache_clear()


def lower(d):
    Q = 1 << d
    labels = [(i,u,v) for i in range(d+1)
              for u in range(0,Q >> i,2) for v in range(0,1 << i,2)]
    idx = {key:j for j,key in enumerate(labels)}
    M = len(labels)
    assert M == Q*(d+3)//4
    # Independent cell-incidence computation, not from the marking routine.
    cells = {(x,y):sum(1 << t for t,(i,u,v) in enumerate(labels)
                       if x >> i == u and y >> (d-i) == v)
             for x,y in product(range(Q),repeat=2)}
    marks = range(1 << M) if d <= 3 else [rng.getrandbits(M) for _ in range(150)]
    for S in marks:
        def marked(i,u,v):
            selected = S >> idx[i,u & ~1,v & ~1] & 1
            return (u ^ v) & 1 == selected
        starts = [x for x in range(Q) if marked(0,x,0)]
        assert len(starts) == Q//2
        seen = 0
        for x in starts:
            y = 0
            for i in range(1,d+1):
                nxt = [j for j in [2*y,2*y+1] if marked(i,x>>i,j)]
                assert len(nxt) == 1
                y = nxt[0]
            p = cells[x,y]
            assert not p & (S | seen)
            seen |= p
        assert S | seen == (1 << M)-1
        cnt["exhaustive routed selections" if d<=3 else "sampled routed selections"] += 1


upper()
assert cnt["positive demand beyond edge payment"] > 0
for d in range(1,7):
    lower(d)
for key in sorted(cnt):
    print(key,cnt[key])
