"""精确枚举简单多胞体裁剪的顶点、随机放松的每种次序和五维截面的权重。"""

from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import comb, factorial
from random import Random


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def inverse(a):
    """返回整数矩阵的有理逆。"""
    m = len(a)
    z = [list(map(Q, row))+[Q(i == j) for j in range(m)] for i, row in enumerate(a)]
    for j in range(m):
        i = next((k for k in range(j, m) if z[k][j]), None)
        if i is None:
            return None
        z[i], z[j] = z[j], z[i]
        p = z[j][j]
        z[j] = [u/p for u in z[j]]
        for k in range(m):
            if k != j and z[k][j]:
                z[k] = [u-z[k][j]*v for u, v in zip(z[k], z[j])]
    return [row[m:] for row in z]


def all_vertices(d, cuts):
    """专门在正负一立方体上枚举，先选紧的新约束，再定自由坐标。"""
    table = {}
    for count in range(min(d, len(cuts))+1):
        for rows in combinations(range(len(cuts)), count):
            for free in combinations(range(d), count):
                fixed = tuple(i for i in range(d) if i not in free)
                inv = inverse([[cuts[r][0][j] for j in free] for r in rows])
                if inv is None:
                    continue
                for signs in product((-1, 1), repeat=d-count):
                    x = [0]*d
                    for j, u in zip(fixed, signs):
                        x[j] = u
                    rhs = [cuts[r][1]-dot(cuts[r][0], x) for r in rows]
                    for j, row in zip(free, inv):
                        x[j] = dot(row, rhs)
                    if any(abs(x[j]) > 1 for j in free):
                        continue
                    assert all(abs(x[j]) < 1 for j in free)
                    vals = [dot(n, x)-b for n, b in cuts]
                    assert tuple(i for i, u in enumerate(vals) if not u) == rows
                    key = tuple(x)
                    assert key not in table
                    pos = sum(1 << i for i, u in enumerate(vals) if u > 0)
                    tight = sum(1 << i for i in rows)
                    labels = tuple(2*i+(x[i] == 1) for i in fixed)
                    table[key] = (pos, tight, labels+tuple(2*d+r for r in rows))
    return table


def check_order(d, ncuts, rng):
    scale = 1000003**ncuts
    cuts = []
    for i in range(ncuts):
        w = tuple(rng.randrange(-8, 9) for _ in range(d))
        cuts.append((tuple(x*scale for x in w), rng.randrange(1, 8)*scale+1000003**i))
    table = all_vertices(d, cuts)
    a = d//2
    base = [x for x, (_, tight, _) in table.items() if not tight]
    assert len(base) == 2**d
    masks = range(1 << ncuts)
    states = {u: [x for x, (p, t, _) in table.items() if not (p & u or t & ~u)]
              for u in masks}
    assert len(states[0]) == len(base)
    gains = {}
    pairs = origins = mixed = 0
    for mask in masks:
        n = mask.bit_count()
        for i in range(ncuts):
            flag = 1 << i
            if not mask & flag:
                continue
            after = mask ^ flag
            # 正侧按全部符号直接读出，不用顶点增量来生成。
            piece = [x for x, (p, t, _) in table.items()
                     if not (t & ~mask or p & after) and (p | t) & flag]
            wall = sum(bool(table[x][1] & flag) for x in states[mask])
            assert len(piece) == len(states[after])-len(states[mask])+2*wall
            gains[mask, i] = (len(piece), wall)
            cap = sum(bool(table[x][0] & flag) for x in base)
            faces = {u for x in piece for u in combinations(table[x][2], a)}
            assert len(piece) <= 2*len(faces)
            counts = [sum(sum(j >= 2*d for j in u) == k for u in faces)
                      for k in range(a+1)]
            assert counts[0] <= comb(d, a)*cap
            for k in range(1, a+1):
                assert counts[k] <= comb(n, k)*comb(d, a-k)*2**(a-k)
            if d == 5:
                assert len(piece) <= 20*cap+2*n*(2*d)+n*(n-1)
            origins += counts[0]
            mixed += sum(counts[1:])
            pairs += 1
    # 对每条有限直线，独立计算整个区间和每只开新增侧是否命中。
    hits = {}
    for _ in range(60):
        y = tuple(Q(rng.randrange(-7, 8), 8) for _ in range(d))
        z = tuple(rng.randrange(1, 10) for _ in range(d))

        def interval(s, flipped=-1):
            lo = max((-1-b)/c for b, c in zip(y, z))
            hi = min((1-b)/c for b, c in zip(y, z))
            for i, (u, k) in enumerate(cuts):
                if s >> i & 1:
                    sign = -1 if i == flipped else 1
                    b, c = sign*(k-dot(u, y)), sign*dot(u, z)
                    if not c:
                        if b <= 0:
                            return None
                    elif c > 0:
                        hi = min(hi, b/c)
                    else:
                        lo = max(lo, b/c)
            return (lo, hi) if lo < hi else None

        clipped = [interval(s) for s in masks]
        for mask, i in gains:
            entered = interval(mask, i) is not None
            assert entered == (clipped[mask] != clipped[mask ^ (1 << i)])
            hits[mask, i] = hits.get((mask, i), 0)+entered
    total = 0
    for order in permutations(range(ncuts)):
        size = boundary = 0
        mask = (1 << ncuts)-1
        for i in order:
            v, b = gains[mask, i]
            size += v
            boundary += b
            mask ^= 1 << i
        assert size == len(base)-len(states[(1 << ncuts)-1])+2*boundary
        total += size
    harmonic = sum(Q(1, i+1) for i in range(ncuts))
    assert Q(total, factorial(ncuts)) <= len(base)+2*d*max(map(len, states.values()))*harmonic
    assert origins and mixed and sum(hits.values())
    print("维数、候选顶点、删面步、次序、直线检验、确有命中", d, len(table), pairs,
          factorial(ncuts), 60*pairs, sum(hits.values()))


def weighted_planes(rng):
    """五维立方体中取二维坐标截面，在三个固定坐标上复算凸组合。"""
    d = 5
    cases = []
    for axes in combinations(range(d), 2):
        fixed = [i for i in range(d) if i not in axes]
        for _ in range(6):
            z = tuple(rng.randrange(1, 12) for _ in fixed)
            corners = []
            reps = set()
            for signs in product((0, 12), repeat=2):
                u = [0]*d
                for j, y in zip(axes, signs):
                    u[j] = y
                for j, y in zip(fixed, z):
                    u[j] = y
                corners.append(tuple(u))
                # 每个截面顶点按坐标排序分成至多四个原顶点的凸组合。
                weighted = [tuple(12*int(x >= m) for x in u) for m in range(1, 13)]
                vv = set(weighted)
                assert len(vv) <= 4
                assert tuple(sum(v[j] for v in weighted)//12 for j in range(d)) == tuple(u)
                reps.update(vv)
            cases.append((rng.randrange(1, 101), corners, sorted(reps)))
    nu = {}
    for weight, _, pts in cases:
        for p in pts:
            nu[p] = nu.get(p, 0)+Q(weight, len(pts))
    assert sum(nu.values()) == sum(w for w, _, _ in cases)
    misses = real = 0
    for _ in range(1200):
        n = tuple(rng.randrange(-6, 7) for _ in range(d))
        b = max(dot(n, x) for x in rng.sample(sorted(nu), 10))
        amount = sum(w for w, u, _ in cases if any(dot(n, p) > b for p in u))
        mass = sum(v for p, v in nu.items() if dot(n, p) > b)
        assert amount <= max(len(s) for _, _, s in cases)*mass
        misses += not mass
        real += bool(amount)
    assert misses and real
    print("加权平面、严格正侧为空、有真实平面进入", len(cases), misses, real)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    rng = Random(11831189)
    for dim, count in ((4, 5), (5, 6), (6, 5), (7, 4)):
        check_order(dim, count, rng)
    weighted_planes(rng)
    print("通过。有限核对不替代一般证明。")
