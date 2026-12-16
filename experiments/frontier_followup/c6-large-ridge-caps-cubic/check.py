"""Exact counting audit for the large-q cubic local coefficient."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations


def edge(a, b):
    return tuple(sorted((a, b)))


def cycle_edges(f):
    return tuple(edge(a, b) for a, b in zip(f, f[1:] + f[:1]))


def make(q, rings, pad=0):
    assert rings >= 3
    vert = lambda i, j: 6 * j + i % 6
    cap0, cap1 = 6 * rings, 6 * rings + 1
    core = set(range(cap1 + 1))
    fs = []
    for j in range(rings - 1):
        for i in range(6):
            fs.append((vert(i, j), vert(i+1, j), vert(i+1, j+1)))
            fs.append((vert(i, j), vert(i+1, j+1), vert(i, j+1)))
    for i in range(6):
        fs.append((cap0, vert(i, 0), vert(i+1, 0)))
        fs.append((cap1, vert(i, rings-1), vert(i+1, rings-1)))
    assert len(fs) == 2 * len(core) - 4
    ends = defaultdict(list)
    for j, f in enumerate(fs):
        for e in cycle_edges(f):
            ends[e].append(j)
    assert all(len(l) == 2 for l in ends.values())
    b, r = divmod(q-12, 12)
    assert b >= 1
    augmented = {}
    for j in range(rings):
        for i in (0, 2, 4):
            e = edge(vert(i, j), vert(i+1, j))
            f = next((ii for ii in ends[e]
                      if any(6*(j+1) <= x < 6*(j+2)
                             and x not in (cap0, cap1) for x in fs[ii])), ends[e][0])
            augmented[f, e] = r
    allfaces = set(fs)
    new = len(core)

    def insert(f):
        nonlocal new
        allfaces.remove(f)
        a, b, c = f
        out = ((a, b, new), (b, c, new), (c, a, new))
        new += 1
        allfaces.update(out)
        return out

    saved = fs[-1]
    root_set, tips = set(), set()
    for i, f in enumerate(fs):
        if pad and f == saved:
            continue
        root_set.add(new)
        path_fs = insert(f)
        for inner in path_fs:
            choose = edge(*inner[:2])
            for j in range(b + augmented.get((i, choose), 0)):
                if j + 1 == b + augmented.get((i, choose), 0):
                    tips.add(new)
                inner = insert(inner)[0]
    if pad:
        f = saved
        for _ in range(pad):
            f = insert(f)[1]
    return allfaces, core, root_set, tips


def forest_data(vertices, edges):
    pa = {v: v for v in vertices}
    c = len(pa)

    def root(v):
        while pa[v] != v:
            v = pa[v]
        return v

    for a, b in edges:
        aa, bb = root(a), root(b)
        if aa != bb:
            pa[aa] = bb
            c -= 1
    return c, len(edges) - len(vertices) + c


def inspect(q, fs, core=None, roots=None, tips=None):
    ed = Counter(e for f in fs for e in cycle_edges(f))
    assert set(ed.values()) == {2}
    deg = Counter(x for e in ed for x in e)
    inc = defaultdict(list)
    for fi, f in enumerate(fs):
        for a in f:
            inc[a].append(fi)
    v, e, k = len(deg), len(ed), len(fs)
    assert v - e + k == 2 and min(deg.values()) >= 3
    assert max(deg.values()) <= q and all(len(inc[x]) == d for x, d in deg.items())
    E = 3*v-e-6
    assert E == sum(len(f)-3 for f in fs)
    wpairs = {tuple(sorted(e)) for fi in inc.values() for e in combinations(fi, 2)}
    W = sum(d*(d-2) for d in deg.values()) // 2
    assert W == len(wpairs)
    U = {x for x in deg if deg[x] >= 7}
    L = set(deg) - U
    h, l = len(U), len(L)
    LP = [e for e in ed if set(e) <= L]
    c, D3 = forest_data(L, LP)
    D1, D2 = 3*h-6-sum(set(e) <= U for e in ed), 2*h-4-c
    assert min(D1, D2, D3) >= 0
    bad = Counter(f[i] for f in fs for i in range(len(f))
                  if f[i] in L and f[i-1] in L and f[(i+1) % len(f)] in L)
    assert sum(bad.values()) <= 3*D3+E
    high_adj = Counter(a if a in L else b for a,b in ed if (a in L) != (b in L))
    B, X = 0, 0
    for x in L:
        d, w = deg[x], high_adj[x]
        assert (d-4)*(d-2) <= (d-4)+6*max(0,w-2)+3*bad[x]
        B += Fraction((d-4)*(d-2), 2)
        X += max(0,w-2)
    assert X <= 2*h-4
    assert B <= 5*h-10+Fraction(D1+D2,2)+5*D3+E
    A, C = Fraction(q,2)+4+Fraction(9,q-6), Fraction(q+9,2)
    F = lambda d: (Fraction(d+4,2)-A)*(d-2)+4*A-16
    assert max(F(d) for d in range(7,q+1)) == -5
    S_U, S_L = (sum(deg[x]-2 for x in s) for s in (U,L))
    assert 8*h-(S_U-S_L) == 20+2*(D1+D2+D3)
    assert sum(deg[x]-4 for x in L) == -c+D1+D3-E
    assert W <= A*(k-2)+E-(10*A-30)
    assert W <= C*(k-2)-E-6
    if roots is not None:
        assert U == core and all(deg[x] == 6 for x in roots)
        assert all(deg[x] == 3 for x in tips)
        assert all(deg[x] == 4 for x in L-roots-tips)
        assert W == sum(deg[x]*(deg[x]-2) for x in U)//2 + 4*l + len(roots)//2
    return k, W


def coarsen(orig, roots):
    fs = set(orig)
    by_edge = defaultdict(list)
    for f in fs:
        for e in cycle_edges(f):
            by_edge[e].append(f)
    used, count = set(), 0
    for (x,y), (f,g) in sorted(by_edge.items()):
        if x not in roots and y not in roots:
            continue
        a, = set(f)-{x,y}
        b, = set(g)-{x,y}
        if a == b or f in used or g in used:
            continue
        used.update((f,g))
        fs.difference_update((f,g))
        fs.add((a,x,b,y))
        count += 1
        if count == 1:
            break
    assert count == 1
    return fs


all_caps = 0
for q in range(24,81):
    seq = []
    for rings in (3,5,7):
        fs, core, roots, tips = make(q,rings)
        k,W = inspect(q,fs,core,roots,tips)
        seq.append((k,W))
    A = Fraction(q,2)+4+Fraction(9,q-6)
    assert all(Fraction(W1-W0,k1-k0) == A
               for (k0,W0),(k1,W1) in zip(seq,seq[1:]))
    assert all(k1-k0 == 12*(q-6) for (k0,_),(k1,_) in zip(seq,seq[1:]))
    all_caps += 1

print(f"{all_caps} caps q=24..80, 3 sizes each; exact constant errors and k slopes")
for q in (24,25,26,31,48,80):
    f,core,roots,tips = make(q,5)
    ks, W = inspect(q,coarsen(f, roots))
    f0, *rest = make(q,5,pad=1)
    f1, *_ = make(q,5,pad=73)
    k0,_ = inspect(q,f0)
    k1,_ = inspect(q,f1)
    assert k1-k0 == 144
    print(f"q={q:2}: slope={Fraction(q,2)+4+Fraction(9,q-6)}, "
          f"one missing dual diagonal verified at k={ks}, 72 cap steps audited")
