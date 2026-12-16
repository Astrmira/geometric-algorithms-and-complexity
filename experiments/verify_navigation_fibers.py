"""从整数距离逐行求解最小强导航图，按投影统计每一个原图覆盖的原像数。"""
from collections import Counter
from functools import cache
from itertools import combinations
from math import prod

from verify_navigation_transfer import distances, points, remove_ties


def replace(n, edges, cycles):
    after, coordinates = [], []
    starts, available = [], []
    last = 2
    for v in range(n):
        starts.append(last)
        coordinates.append(last)
        if cycles:
            d = max(2, sum(v in e for e in edges))
            available.append(list(range(last, last+2*d, 2)))
            after.extend((i, i+1) for i in range(last, last+2*d-1))
            after.append((last, last+2*d-1))
            last += 2*d
        else:
            after.append((last, last+1))
            last += 2
    for a, b in edges:
        after.append((available[a].pop(), available[b].pop()) if cycles else (starts[a], starts[b]))
    return coordinates, last-1, sorted(after)


def minimize(rows, projection):
    # 只从可见的比较行递推。选取首个命中变量，排除其前面的所有变量以免重计。
    def reduce_family(family):
        keep = []
        for r in sorted(set(family), key=lambda x: (x.bit_count(), x)):
            if not any(t & r == t for t in keep):
                keep.append(r)
        return tuple(keep)

    @cache
    def solve(remaining):
        if not remaining:
            return 0, Counter({0: 1})
        best = 10**8
        totals = Counter()
        row = remaining[0]
        banned = 0
        while row:
            x = row & -row
            row -= x
            sub = [r & ~banned for r in remaining if not r & x]
            banned |= x
            if 0 in sub:
                continue
            value, counts = solve(reduce_family(sub))
            if value+1 < best:
                best = value+1
                totals.clear()
            if value+1 == best:
                chosen = projection.get(x, 0)
                for mask, count in counts.items():
                    totals[mask | chosen] += count
        return best, totals

    return solve(reduce_family(rows))


def check_graph(n, edges, cycles):
    coords, s, after = replace(n, edges, cycles)
    m = len(after)
    dist = distances(remove_ties(points(s, after)))
    ids = range(len(dist))
    pair = {e: 1 << k for k, e in enumerate(combinations(ids, 2))}
    proj = {pair[0, j]: 1 << k for k, j in enumerate(coords)}
    chosen, directed = [], []
    for i in ids:
        rows = []
        for j in ids:
            if i == j:
                continue
            row = sum(pair[min(i, t), max(i, t)] for t in ids if dist[t][j] < dist[i][j])
            rows.append(row)
        chosen.extend(rows)
        directed.append(minimize(rows, proj if not i else {}))
    optimum, table = minimize(chosen, proj)
    expected = Counter()
    for x in range(1 << n):
        if all((x >> u | x >> v) & 1 for u, v in edges):
            expected[x] = 1 if cycles else 2**(n-x.bit_count())
    h = sum(max(2, sum(v in e for e in edges)) for v in range(n)) if cycles else n
    c = sum(v-u == 1 for u, v in after)
    assert directed[0] == (h, expected)
    assert sum(x for x, _ in directed) == 2*s-1+3*m-c+h
    assert prod(sum(t.values()) for _, t in directed) > 0
    assert optimum == s+2*m-c+h
    assert table == {x: a*2**(m-c) for x, a in expected.items()}
    if cycles:
        assert max(sum(v in e for e in after) for v in range(2, s+1)) <= 3
    return sum(expected.values()), sum(table.values())


def main():
    count = source = undirected = 0
    for n in range(1, 5):
        possible = list(combinations(range(n), 2))
        for k in range(len(possible)+1):
            for edges in combinations(possible, k):
                for cycles in (True, False):
                    # 仅私叶构造在原图无边且全选边点时还会遇到顶点目标。
                    if not cycles and not edges:
                        continue
                    a, b = check_graph(n, edges, cycles)
                    count += 1
                    source += a
                    undirected += b
    print("已逐项核对私叶与偶圈构造，几何点集数、指定源最优选择数、无向最优解数", count, source, undirected)


if __name__ == "__main__":
    main()
