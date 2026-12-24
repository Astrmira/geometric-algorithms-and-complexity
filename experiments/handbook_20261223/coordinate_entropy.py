"""复核矩形的多层复制、分布限制和同时门槛障碍。"""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from random import Random


def depth(edges):
    """横向扫过所有闭矩形，纵坐标按端点排序。"""
    levels = sorted({a[1] for p, z, _ in edges for a in (p, z)})
    ids = {y: i for i, y in enumerate(levels)}
    events = defaultdict(list)
    for p, z, w in edges:
        x, t = sorted((p[0], z[0]))
        y, b = sorted((ids[p[1]], ids[z[1]]))
        events[x, 0].append((y, b, w))
        events[t, 1].append((y, b, -w))
    best = 0
    delta = [0] * (len(ids) + 1)
    for key in sorted(events):
        for y, b, w in events[key]:
            delta[y] += w
            delta[b + 1] -= w
        value = 0
        for add in delta:
            value += add
            best = max(best, value)
        assert value == 0
    assert not any(delta)
    return best


def copies():
    rng = Random(1451)
    groups = edges = checks = retired = 0
    for turns, n, m in product((2, 3, 5), (2, 3, 4, 6), (5, 14, 31, 71)):
        # 每组有两份等长点表，保留坐标平局。
        sites = [(rng.randrange(3), rng.randrange(4)) for _ in range(2*n)]
        order = sorted(range(2*n), key=lambda i: sites[i][1])
        sample = [(i, j, rng.randrange(1, 5)) for i in range(n)
                  for j in range(n, 2*n) if rng.randrange(4)]
        if not sample:
            sample = [(0, n, 1)]
        local = [(sites[i], sites[j], w) for i, j, w in sample]
        top = depth(local)
        words = [()] * (2*n*m)
        active = set(range(len(words)))
        pairs = {}
        counts = []
        for level in range(turns):
            clusters = defaultdict(list)
            for a in sorted(active):
                clusters[words[a]].append(a)
            size = 0
            for part in clusters.values():
                r = len(part) % (2*n)
                if r:
                    active.difference_update(part[-r:])
                    retired += r
                for first in range(0, len(part)-r, 2*n):
                    size += 1
                    ids = [None] * (2*n)
                    for j, entry in enumerate(order):
                        a = part[first+j]
                        ids[entry] = a
                        words[a] += ((sites[entry][0], int(entry >= n)),)
                    for i, j, w in sample:
                        a, b = ids[i], ids[j]
                        assert words[a][:-1] == words[b][:-1]
                        assert words[a][-1] != words[b][-1]
                        assert (a, b) not in pairs and (b, a) not in pairs
                        pairs[a, b] = level, w
            assert size * 2*n == len(active)
            counts.append(size)
        groups += sum(counts)
        assert len(pairs) == sum(counts) * len(sample)
        ranks = {w: j for j, w in enumerate(sorted(set(words)))}
        tables = [[] for _ in counts]
        for (a, b), (level, w) in pairs.items():
            assert words[a][:level] == words[b][:level]
            assert words[a][level] != words[b][level]
            tables[level].append(((ranks[words[a]], a), (ranks[words[b]], b), w))
        for t, table in enumerate(tables):
            assert depth(table) <= top
            assert sum(w for _, _, w in table) == counts[t] * sum(w for _, _, w in sample)
            checks += 1
        assert depth(sum(tables, [])) <= turns * top
        edges += len(pairs)
    assert retired > 0
    print("前缀复制的整组、首次分离点对、逐层闭矩形深度、零头", groups, edges, checks, retired)


def products():
    tests = 0
    for ps, qs in product(((1, 2, 3, 1), (5, 1, 1, 1), (2, 1, 2, 2)), repeat=2):
        ys = (3, 1, 2, 4)
        p = [Fraction(w, sum(ps)) for w in ps]
        q = [Fraction(w, sum(qs)) for w in qs]
        r = [Fraction(w, sum(ys)) for w in ys]
        for i, a, k in product(range(4), range(4), range(1, 32)):
            delta = Fraction(k, 32)
            total = bound = 0
            for t in range(i, 4):
                limit = 2*delta/(p[i] + sum(q[i:t+1]))
                bound += q[t]*limit
                for b in range(a, 4):
                    area = (sum(p[i:t+1])+sum(q[i:t+1])) * sum(r[a:b+1])/2
                    if area < delta:
                        assert sum(r[a:b+1]) < limit
                        total += q[t]*r[b]
            assert total <= bound
            tests += 1
    print("乘积测度小矩形的前缀质量比较", tests)


def orders():
    tests = 0
    for n in range(3, 16):
        for step in range(1, min(n, 6)):
            sites = [(j//2, (j*step) % n) for j in range(n)]
            for k in range(1, n + 1):
                parts = [sites[i:i+k] for i in range(0, n-k+1, k)]
                mins = [(min(a for a, _ in g), min(b for _, b in g)) for g in parts]
                for a, b in product(range(n//2+1), range(n)):
                    live = [a <= i and b <= j for i, j in sites]
                    runs = sum(g and (i == 0 or not live[i-1]) for i, g in enumerate(live))
                    missed = sum(g and not any(a <= x <= sites[i][0] and b <= y <= sites[i][1]
                                               for x, y in mins) for i, g in enumerate(live))
                    assert missed <= 2*k*runs
                    tests += 1
    print("连续分组的拐角标记及象限分段", tests)


def obstruction():
    rows = pairs = 0
    for length in range(2, 11):
        n = 2**length
        denom = (length+1)*sum(4**l for l in range(1, length+1))
        masses = Counter()
        deg = []
        edges = []
        for l in range(1, length+1):
            m = 2**l
            for a in range(0, n, n//m):
                b = a + n//m
                masses[a] += Fraction(m, denom) + Fraction(1, 4*l**3*m)
                site = (2*a, 2*(n-b))
                for j in range(a, b):
                    point = (2*j+1, 2*n-2*j-1)
                    assert site[0] <= point[0] and site[1] <= point[1]
                    # 边权同时放大到分母与网格数的乘积。
                    edges.append((site, point, m))
                deg.append((a, l, b-a))
        masses[0] += 1 - sum(masses.values())
        assert sum(masses.values()) == 1 and masses[0] > 0
        for a, l, size in deg:
            assert size * 2**l == n and masses[a] * 2**(7*l-1) >= 1
        high = depth(edges)
        assert n <= high <= 8*n
        rows += len(deg)
        pairs += len(edges)
    print("下降直线上的有效行、乘积边和全部闭边界深度核对", rows, pairs)


if __name__ == "__main__":
    copies()
    products()
    orders()
    obstruction()
