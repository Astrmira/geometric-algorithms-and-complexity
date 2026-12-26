"""第 1649–1651 篇的整数核验。用逐列实际质量合并纵块，直接计算闭矩形深度。"""

from collections import Counter, defaultdict
from itertools import permutations, product
from random import Random


def layer(h, j, n):
    """由同格层的闭区间决定链、中心和整层的允许范围。"""
    r = 1 << ((j - h + 1).bit_length() - 1)
    k = ((h + r - 1) // r) * r
    a, c = max(1, k - r + 1), min(n, k + 2 * r - 2)
    assert a <= h <= k <= j <= c
    return (r, k // r % 4), (k, a, c)


def interval_count(n):
    chains = defaultdict(set)
    for h in range(1, n + 1):
        for j in range(h, n + 1):
            group, item = layer(h, j, n)
            chains[group].add(item)
    count = Counter()
    for (r, _), items in chains.items():
        ordered = sorted(items)
        count[r] += len(ordered)
        assert all(i[2] < j[1] for i, j in zip(ordered, ordered[1:]))
    assert all(v <= n // r for r, v in count.items())
    assert sum(count.values()) <= 2 * n
    return n * (n + 1) // 2


def grid(n, size, weights, beta, rng, nested):
    """每个横向间隙单独选分离时刻。每列纵块只能由自己的父列继承。"""
    time = [0] + [rng.randint(1, n) for _ in range(size - 1)]
    if nested:
        time = [0] + [n - x // 2 for x in range(1, size)]
    xx = [[max(t for t in range(x + 1) if time[t] <= i)
           for x in range(size)] for i in range(n + 1)]
    yy = [{0: list(range(size))}]
    for i in range(1, n + 1):
        rows = {}
        for col in set(xx[i - 1]):
            before = yy[-1][xx[max(0, i - 2)][col]]
            mass = Counter()
            for (x, y), w in weights.items():
                if xx[i - 1][x] == col:
                    mass[before[y]] += w
            start = used = 0
            code = {}
            for y in sorted(set(before)):
                assert mass[y] <= beta
                if used + mass[y] > beta:
                    assert used
                    start = y
                    used = 0
                code[y] = start
                used += mass[y]
            rows[col] = [code[v] for v in before]
        yy.append(rows)
        bounds = sum(len(set(v)) - 1 for v in rows.values())
        assert beta * bounds <= 2 * sum(weights.values())
        totals = Counter()
        for (x, y), w in weights.items():
            col = xx[i - 1][x]
            totals[col, rows[col][y]] += w
        assert max(totals.values()) <= beta
    return xx, yy


def depth(size, edges):
    """直接按闭区间累加整数，不使用证明中的移动或增量公式。"""
    values = [[0] * size for _ in range(size)]
    for (x, y), (u, v), w in edges:
        assert x <= u and y <= v
        for i in range(x, u + 1):
            for j in range(y, v + 1):
                values[i][j] += w
    return values


def peak(values):
    return max(map(max, values))


def probe(values, target):
    x, y = target
    return max(values[v][y] for v in range(x + 1))


def test_table(perm, rng, count, nested=False):
    size = 2 * len(perm)
    n = rng.randint(6, 19)
    targets = [(2 * i + 1, 2 * y + 1) for i, y in enumerate(perm)]
    weights = {z: rng.randint(1, 8) for z in targets}
    beta = max(weights.values()) + rng.randint(0, len(perm))
    if nested:
        # 每步分离最右列。最小纵块在剩余列内恰好每次吞入一个终点。
        n = len(perm)
        weights = {z: 1 for z in targets}
        beta = 1
    xx, yy = grid(n, size, weights, beta, rng, nested)

    def vertical(k, x):
        return yy[k][xx[max(0, k - 1)][x]]

    def cell(k, target):
        x, y = target
        return xx[k - 1][x], vertical(k, x)[y]

    original = []
    chains = defaultdict(lambda: defaultdict(list))
    missing = 0
    for z in targets:
        x, y = z
        for _ in range(rng.randrange(2, 9)):
            p = rng.randrange(x), rng.randrange(y)
            if nested:
                p = (0, 0)
            w = rng.randint(1, weights[z])
            original.append((p, z, w))
            t = next(i for i, cuts in enumerate(xx) if cuts[p[0]] != cuts[x])
            together = [i for i in range(1, n + 1) if cell(i, p) == cell(i, z)]
            if not together:
                missing += w
                assert vertical(t, x)[p[1]] != vertical(t, x)[y]
                count["移除边"] += 1
                continue
            h, j = together[0], together[-1]
            assert j == t and together == list(range(h, j + 1))
            group, item = layer(h, j, n)
            chains[group][item].append((p, z, w))
            count["保留边"] += 1
    raw = depth(size, original)
    branch = max(len({xx[i][x] for x in range(size) if xx[i - 1][x] == c})
                 for i in range(1, n + 1) for c in set(xx[i - 1]))
    assert missing * beta <= 2 * n * branch * sum(weights.values()) * peak(raw)
    count["非统一纵分块"] += sum(len({tuple(line) for line in rows.values()}) > 1
                                    for rows in yy[1:])
    prices = {z: max(1, probe(raw, z)) << rng.randint(0, 9) for z in targets}
    if nested:
        assert len(chains) == 4 and all(r == 1 for r, _ in chains)
    for group in chains.values():
        if len(group) > 1:
            count["多层链"] += 1
        earlier = defaultdict(list)
        costs = Counter()
        for item in sorted(group):
            newly = defaultdict(set)
            exceptional = defaultdict(list)
            for p, z, w in group[item]:
                assert all(u[0] > z[0] and u[1] < z[1] for u in earlier[p])
                label = prices[z].bit_length() - 1
                if earlier[p]:
                    v = min(earlier[p], key=lambda a: prices[a])
                    if label >= prices[v].bit_length() + 1:
                        exceptional[label].append(((p[0], v[1]), z, w))
                        count["越档边"] += 1
                        continue
                newly[p].add(label)
            for label, edges in exceptional.items():
                assert 2 * peak(depth(size, edges)) <= 1 << label
            for p, labels in newly.items():
                costs[p] += len(labels)
            for p, z, _ in group[item]:
                earlier[p].append(z)
        assert max(costs.values(), default=0) <= 2 * len(group) + max(prices.values()).bit_length()
        last = [[0] * size for _ in range(size)]
        prev = {z: 0 for z in targets}
        over = {z: 0 for z in targets}
        for (k, a, c), edges in sorted(group.items(), reverse=True):
            moved = {}
            current = []
            for (x, y), z, w in edges:
                col, row = xx[c], vertical(a - 1, x)
                u = next(i for i in range(x + 1, size) if col[i] != col[x])
                v = next(i for i in range(y + 1, size) if row[i] != row[y])
                assert moved.setdefault((x, y), (u, v)) == (u, v)
                assert cell(k, (u, v)) == cell(k, z)
                current.append(((u, v), z, w))
            values = depth(size, current)
            full = [[last[x][y] + values[x][y] for y in range(size)] for x in range(size)]
            band = [[max(last[v][y] for v in range(xx[k - 1][x], x + 1))
                     for y in range(size)] for x in range(size)]
            for x, y in product(range(size), repeat=2):
                assert full[x][y] <= raw[x][y]
                if x > xx[k - 1][x]:
                    assert band[x - 1][y] <= band[x][y]
                if y > vertical(k, x)[y]:
                    assert band[x][y - 1] >= band[x][y]
            new = {}
            by = defaultdict(list)
            for z in targets:
                x, y = z
                new[z] = max(full[v][y] for v in range(xx[k - 1][x], x + 1))
                assert prev[z] <= band[x][y] <= new[z]
                over[z] += new[z] - prev[z]
                assert over[z] <= probe(raw, z)
                by[cell(k, z)].append(z)
            for bucket in by.values():
                for u, v in product(bucket, repeat=2):
                    i = min((u, v), key=lambda z: z[0])
                    j = min((u, v), key=lambda z: z[1])
                    assert values[i[0]][j[1]] <= new[j] - prev[i]
                    count["双探针"] += 1
                    if i != j and prev[i] and values[i[0]][j[1]]:
                        count["增量相交"] += 1
            last, prev = full, new
    count["测试表"] += 1


def main():
    rng = Random(1650)
    count = Counter()
    for n in range(1, 201):
        count["整数区间"] += interval_count(n)
    for perm in permutations(range(6)):
        test_table(perm, rng, count)
    for _ in range(140):
        n = rng.randint(9, 21)
        test_table(rng.sample(range(n), n), rng, count)
    for n in range(8, 24):
        test_table(list(reversed(range(n))), rng, count, True)
    for field in ["双探针", "移除边", "非统一纵分块", "多层链", "越档边", "增量相交"]:
        assert count[field] > 0, field
    print("逐列合并与价格扫描核验通过。")
    for key, value in sorted(count.items()):
        print(f"{key}共 {value:,} 项。")


if __name__ == "__main__":
    main()
