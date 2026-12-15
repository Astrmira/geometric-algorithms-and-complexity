"""Exact small controls for the A3 mixed-object argument. Stdlib only."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product
from random import Random

rho = F(39, 10)
types = dict(U=(1, 1, 2), C=(2, 3, 3), F=(3, 3, 5),
             G=(4, 4, 6), P=(5, 5, 8))
alpha = 2 - 1 / rho
ratio = 6 * alpha / (5 + alpha)
assert ratio == F(408, 263) < F(14, 9) < F(68, 43)
assert 2 + F(21, 20) * 4 <= 2 * rho
assert 6 * (1 + 4 * max(s for w, q, s in types.values())) == 198
print("residual factor", alpha, "global", ratio)

def objective(a):
    w, q, _ = types[a]
    return q, -int(a in "FGP"), w

for typ in "CFGP":
    w, q, s = types[typ]
    k = 4 * s
    # q private comparator objects (never a C) must improve lexicographically.
    for block in product("UFGP", repeat=q):
        benefit = tuple(map(sum, zip(*(objective(a) for a in block))))
        assert benefit > objective(typ)
    peak = max(k+p+F(q-p, 10)+F(a, 20)+int(q>=4)*F(d, 10)
               for p in range(q) for a in range(k-p+1)
               for d in range(k-p-a+1))
    assert peak <= 2*rho*w
    print(typ, "B", peak, "ceiling", 2*rho*w)
# Eq. (7) per degree <= 2 right G: score gains after reserving p_i.
for n in [1, 2]:
    for neighbors in product(types, repeat=n):
        costs = [types[t][1] for t in neighbors]
        if sum(costs) < 4:  # immediately improving
            continue
        credit = 0
        for j, t in enumerate(neighbors):
            if t == "U":
                continue
            if n == 1:
                credit += 4-1
                continue
            other = costs[1-j]
            if other <= 3:
                credit += 4-other
            if neighbors[1-j] != "U" and costs[j] >= 4:
                credit += 1
        assert credit >= 2
print("five-arm credits and private tie checks passed")

def slack_graphs():
    # Every labelled simple graph on five vertices, three row/excess choices
    # per site, and every maximal matching in the 4,1,2 class.
    vertices = range(5)
    pairs = list(combinations(vertices, 2))
    checks = 0
    for mask in range(1 << len(pairs)):
        adj = [set() for _ in vertices]
        for j, (a, b) in enumerate(pairs):
            if mask >> j & 1:
                adj[a].add(b)
                adj[b].add(a)
        h = list(map(len, adj))
        for state in product(((4, 1), (3, 1), (4, 2)), repeat=5):
            B = sum(10*r-29*sig-5*h[i] for i, (r, sig) in enumerate(state))
            S = {i for i in vertices if state[i] == (4, 1) and h[i] == 2}
            base = sum(11*(state[i]==(4,1) and h[i]==0)
                       + 10*((state[i]==(4,1) and h[i]==1)
                            or (state[i]==(3,1) and h[i]==0)) for i in vertices)
            E = [(i,j) for i in S for j in S & adj[i] if i<j]
            for k in range(len(S)//2+1):
                for matching in combinations(E, k):
                    covered = {v for e in matching for v in e}
                    if len(covered) != 2*k or any(i not in covered and j not in covered
                                                  for i,j in E):
                        continue
                    assert B <= base+10*k
                    checks += 1
    return checks
print("slack graph / row / maximal matching cases", slack_graphs())

def site_problem(P):
    n = len(P)
    indices = range(n)
    edges = list(combinations(indices, 2))
    d = [[sum((a-b)**2 for a,b in zip(u, v)) for v in P] for u in P]
    near = [min(x for x in row if x) for row in d]
    mandatory = {e for e in edges if d[e[0]][e[1]] in (near[e[0]], near[e[1]])}
    a = [[sum(1<<t for t in indices if d[j][t] < d[i][t]) for j in indices]
         for i in indices]
    missing = [((1<<n)-1) ^ (1<<i) for i in indices]
    for i,j in mandatory:
        missing[i] &= ~a[i][j]
        missing[j] &= ~a[j][i]

    @lru_cache(None)
    def cover(i, need):
        if not need:
            return ()
        t = need & -need
        return min(((j,) + cover(i, need & ~a[i][j])
                    for j in indices if a[i][j] & t), key=lambda x: (len(x), x))

    r = [len(cover(i, missing[i])) for i in indices]
    assert max(r) <= 4
    extra = set(edges)-mandatory
    # Exact minimum residual undirected graph via all pair columns.
    masks = [((a[i][j] & missing[i]) << (i*n)) |
             ((a[j][i] & missing[j]) << (j*n)) for i,j in sorted(extra)]

    @lru_cache(None)
    def opt(need):
        if not need:
            return 0
        t = need & -need
        return 1+min(opt(need&~x) for x in masks if x&t)
    R = opt(sum(missing[i] << (i*n) for i in indices))

    def legal(E, centers):
        row = [0]*n
        left = missing.copy()
        for i,j in E:
            row[i] += 1
            row[j] += 1
            left[i] &= ~a[i][j]
            left[j] &= ~a[j][i]
        return all(row[i]+len(cover(i,left[i])) <= r[i]+(i in centers)
                   for i in indices)

    def edge(i,j):
        return (i,j) if i<j else (j,i)
    pool = []
    def offer(kind, edges, centers=()):
        E, Z = frozenset(edges), frozenset(centers)
        V = frozenset(x for e in E for x in e)
        if E <= extra and legal(E,Z):
            assert len(E)-len(Z) == types[kind][0]
            pool.append((kind,E,V,Z))

    for e in sorted(extra):
        offer("U", [e])
    for i in indices:
        incident = sorted(e for e in extra if i in e)
        for k, kind in ((2,"C"), (4,"F"), (5,"G")):
            if k > r[i]+int(k>2):
                continue
            for star in combinations(incident, k):
                offer(kind, star, (i,) if k>2 else ())
    for i,j in sorted(extra):
        if min(r[i],r[j])<3:
            continue
        # Leaves may coincide across centers.
        def sets(v):
            return [S for S in combinations([edge(v,x) for x in indices
                          if x not in (i,j) and edge(v,x) in extra],3)
                    if legal(S+((i,j),),(i,j))]
        for A,B in product(sets(i),sets(j)):
            offer("P", A+B+((i,j),), (i,j))

    # Global lexicographic maximum by enumerating legal collections.
    # On these tiny cases the search can replace the entire output at once.
    assert 2*n <= 198
    def search(start, E, V, Z):
        best = (0,0,0)
        for pos in range(start, len(pool)):
            t, e, v, z = pool[pos]
            if E&e or V&z or Z&v or not legal(E|e,Z|z):
                continue
            tail = search(pos+1,E|e,V|v,Z|z)
            best = max(best, tuple(x+y for x,y in zip(tail,objective(t))))
        return best

    score, paid, W = search(0,set(),set(),set())
    slack = 2*R-sum(r)
    assert R <= rho*(slack+W)
    assert R <= sum(r)-W
    return len(mandatory), R, sum(r), score, W, "".join(sorted(set(t for t,*_ in pool)))

# The two star fixtures reuse the sites from the preceding A3 checks.
A=[(0,0),(93,0),(30,1001),(33,1001),(-860,507),(-855,507),
   (-857,-505),(-857,-512),(26,-992),(40,-998)]
B=A+[(-1863,-525),(-1858,-618),(-857,-508),(-1397,363),(-1397,358),
     (-2412,309),(-2419,309),(-2856,-601),(-2861,-615)]
rng=Random(1835)
cases=[A,B,[(0,0),(3,0),(0,3),(3,3)]]
cases += [rng.sample(list(product(range(11),repeat=2)),n)
          for n in range(5,10) for _ in range(20)]
seen=set()
print("geometry: n M R sum_r score W available")
for i,P in enumerate(cases):
    ans=site_problem(P)
    if i<=2 or set(ans[-1])-seen:
        print(len(P), *ans[:-1], ans[-1] or "-")
    seen.update(ans[-1])
print("exact site problems",len(cases),"available types","".join(sorted(seen)))
assert set("UCFGP") == seen

