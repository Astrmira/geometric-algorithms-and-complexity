"""枚举外推码交叠，核验带尾标签的计数和三槽熵等式。"""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product
from random import Random


def stars(edges):
    """边写作原词、移后词及标签。"""
    left, right = defaultdict(set), defaultdict(set)
    for w, b, j in edges:
        left[w].add(j)
        right[b].add(j)
    return left, right


def single():
    total = 0
    for size, labels in [(5, (0, 1, 3)), (6, (0, 1, 2)), (7, (0, 2, 3))]:
        for chosen in product(range(-1, len(labels)), repeat=size):
            edges = [((f-labels[j]) % size, (f-2*labels[j]) % size, j)
                     for f, j in enumerate(chosen) if j >= 0]
            a, c = stars(edges)
            seen = set()
            for w, b, j in edges:
                for i in a[w] & c[b]:
                    code = ((b+labels[i]) % size, j)
                    assert code not in seen and code[0] in a
                    seen.add(code)
            lhs = sum(len(s)**2 for s in a.values())+sum(len(s)**2 for s in c.values())
            assert lhs <= len(labels)*len(edges)+len(seen)
            assert len(seen) <= len(labels)*len(a)
            total += 1
    print("单层外推码逐表枚举通过，含空表共", total, "张。")


def tails():
    rng = Random(28113)
    count = 0
    for _ in range(120):
        m, k, n = rng.randrange(2, 8), rng.randrange(2, 6), rng.randrange(4, 14)
        x = [rng.randrange(n) for _ in range(m)]
        y = [rng.randrange(n) for _ in range(k)]
        pairs = [(w, (w-x[i]-y[s]) % n, i, s)
                 for w, i, s in product(range(n), range(m), range(k)) if rng.randrange(3)]
        weight = {e: rng.randrange(1, 13) for e in pairs}
        left, right, label, marginal = (Counter() for _ in range(4))
        total = sum(weight.values())
        freq = Counter()
        for (w, b, j, s), a in weight.items():
            left[w] += a
            right[b] += a
            label[j, s] += a
            marginal[j] += a
            freq[(2*w-b) % n] += a
        good = set()
        factor = rng.randrange(2, 10)
        for (w, b, j, s), a in weight.items():
            if freq[(2*w-b) % n] > factor*a:
                continue
            if all(z*label[j, s] <= factor*a*total and a*total <= factor*z*label[j, s]
                   for z in (left[w], right[b])):
                good.add((w, b, j, s))
        a, c = stars((w, b, j) for w, b, j, s in good)
        preimages = defaultdict(dict)
        prob = Q(0)
        for w, b, j, h in sorted(good):
            for i in a[w] & c[b]:
                s = min(s for s in range(k) if (w, (w-x[i]-y[s]) % n, i, s) in good)
                t = min(t for t in range(k) if ((b+x[i]+y[t]) % n, b, i, t) in good)
                u = (b+x[i]+y[t]) % n
                f = (u+x[j]+y[h]+y[s]-y[t]) % n
                assert f == (w+x[i]+y[s]) % n
                witnesses = preimages[u, j, h, s, t]
                assert (w, i, s) not in witnesses
                witnesses[w, i, s] = (w, b, j, h, i)
                assert len(witnesses) <= factor
                assert weight[w, b, j, h]*total <= factor**3*left[u]*label[j, h]
                prob += Q(weight[w, b, j, h]*marginal[i], total**2)
                count += 1
        assert prob <= Q(max(marginal.values()), total)*factor**4*k*k
    print("带尾标签、非均匀权重及有歧义外推码的交叠核对", count, "次。")


def entropy_identity():
    """按每个概率对数的系数逐一核对，允许缺边及多重条件。"""
    rng = Random(4013)
    checked = 0
    for _ in range(80):
        data = [(v, rng.randrange(1, 13)) for v in product(range(3), repeat=6)
                if rng.randrange(10) == 0]
        mass = sum(z for v, z in data)
        values = {}
        j = (0, 1, 2)
        w = (3, 4, 5)
        b = (6, 7, 8)
        extended = [(v+tuple(v[i+3]-v[i] for i in j), z) for v, z in data]

        def add(mult, *cols):
            counts = Counter()
            for v, z in extended:
                counts[tuple(v[i] for i in cols)] += z
            for u in counts.values():
                values[u] = values.get(u, 0)-mult*u
            values[mass] = values.get(mass, 0)+mult*mass

        for r in (Q(1, 3), Q(9, 25)):
            l = 1-r
            values.clear()
            add(1-2*r, *j)
            add(-1, *w, *j)
            for i in j:
                others = tuple(k for k in j if k != i)
                add(r, w[i], *others)
                add(l, b[i])
                add(-r, w[i])
                add(-l, b[i])
                add(1, w[i], i)
                add(-1, i)
                add(-l, w[i], i)
                add(-r, w[i], *others)
                add(-r, w[i], i)
                add(r, w[i])
                add(r, w[i], *j)
            add(l, *j, *w)
            # 条件于全部标签的原词总相关。
            for i in j:
                add(-r, w[i], *j)
            add(r, *j, *w)
            add(2*r, *j)
            # 等式右侧有标签总相关的负项。
            for i in j:
                add(1, i)
            add(-1, *j)
            assert all(v == 0 for v in values.values()), values
            # 直接分解为条件互信息、投影余量和给定全部标签的总相关。
            values.clear()
            add(1-2*r, *j)
            add(-1, *w, *j)
            for i in j:
                others = tuple(k for k in j if k != i)
                add(r, w[i], *others)
                add(l, b[i])
                add(-r, *others)
                add(-1, w[i], *j)
                add(-r, w[i], *others)
                add(r, *others)
                add(r, w[i], *j)
                add(-r, *j)
                add(-l, b[i])
                add(l, b[i], *j)
                add(-l, *j)
            add(2*r, *j)
            add(1, *j, *w)
            add(2, *j)
            assert all(v == 0 for v in values.values()), values
            checked += 1
    print("三槽权重的熵分解逐对数系数核对", checked, "次。")


if __name__ == "__main__":
    single()
    tails()
    entropy_identity()
