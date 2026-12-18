"""核对笔记 544–549 的抛物线距离、前缀删边与排列计数。

三部分彼此独立。抽象有序图不声称都有弦实现。
"""

from collections import Counter, defaultdict
from itertools import combinations, product
from random import Random

from verify_inner_zone_layers import instance, verify


def ordered_graph(n, edges, stats):
    # 顶点为整数，白时刻的编号 g 表示 g 与 g+1 之间。
    pending = {(a, b): g for a, b, g in edges}
    part = {}
    accepted = []
    rejected = []
    parent = {}
    for s in range(n):
        starts = [a for a, b in pending if b == s]
        merged = {s}
        for a in starts:
            old = part[a]
            assert merged.isdisjoint(old)
            m = max(old)
            assert m <= pending.pop((a, s)) and m not in parent
            merged.update(old)
            parent[m] = s
            accepted.append((a, s))
        for t in merged:
            part[t] = merged
        for (u, v), g in list(pending.items()):
            if u <= s and g < max(part[u]):
                assert g < s < v
                rejected.append((u, v, g, s))
                del pending[u, v]
    assert not pending and len(accepted)+len(rejected) == len(edges)
    # 不复用分支表，直接沿逐步接受的无向边找首次越过时刻。
    for u, v, g, target in rejected:
        component = {u}
        for t in range(v):
            while True:
                size = len(component)
                for a, b in accepted:
                    if b <= t and (a in component or b in component):
                        component.update((a, b))
                if len(component) == size:
                    break
            if max(component) > g:
                break
        assert t == target
        m = u
        while parent[m] <= g:
            m = parent[m]
        assert parent[m] == target and m <= g
        r, = (x for x, y in accepted if y == target and x in component_before(accepted, u, target))
        assert r < u
        stats["首个失效"] += 1
    stats["接纳边"] += len(accepted)


def component_before(edges, u, target):
    out = {u}
    while True:
        size = len(out)
        for x, y in edges:
            if y < target and (x in out or y in out):
                out.update((x, y))
        if size == len(out):
            return out


def prefix_checks(stats):
    n = 5
    pairs = list(combinations(range(n), 2))
    for active in range(1 << len(pairs)):
        kept = [e for bit, e in enumerate(pairs) if active >> bit & 1]
        choices = [[g for g in range(a, b)
                    if all(x < a or y > b or (a, b) == (x, y) or y <= g or x > g
                           for x, y in kept)] for a, b in kept]
        for gates in product(*choices):
            ordered_graph(n, [(x, y, g) for (x, y), g in zip(kept, gates)], stats)
            stats["有序图及指定时刻"] += 1
    assert stats["首个失效"] > 0


def chord_checks(layers, cols, gap, stats):
    # 利用 532 的稀疏多项式，按参数优先级逐个取充分大的值。
    # 指定的出现不要求在未筛选的整张上链表中相继。
    assert gap >= 16 and gap % 4 == 0
    local = Counter()
    verify(layers, cols, gap, local)
    data, events = instance(layers, cols, gap)
    contacts = sorted((e for e in events if e.r != 0), key=lambda e: e.t)
    for lev in range(layers):
        contacts.append(next(e for e in events if e.layer == lev and e.r == 0))
    times = [e.t for e in sorted(contacts, key=lambda e: e.t)]
    assert all(t < u for t, u in zip(times, times[1:]))
    start = [max(a for a, b in data if a < t < b) for t in times]
    length = [t-a for a, t in zip(start, times)]
    use = defaultdict(dict)
    for e in events:
        use[e.j][e.r] = next(i for i, t in enumerate(times) if not (e.t-t).sign())
    edges = []
    for records in use.values():
        for off in (-gap, 0):
            u = records[off]
            v = records[off+gap]
            g = records[off+gap-4]
            delta = start[v]-times[u]
            assert length[u]*100 < times[g]-times[u]
            assert (times[g]-times[u])*100 < delta
            assert delta*90 < length[v]
            assert times[u] < times[g] < times[v]
            edges.append((u, v, g))
            stats["真实弦跨距"] += 1
    ends = {x for a, b, _ in edges for x in (a, b)}
    reach = {a: {a} for a in ends}
    for a, b, _ in sorted(edges, reverse=True):
        reach[a].update(reach[b])
    for a, b, g in edges:
        assert g not in ends
        for c, d, _ in edges:
            if a <= c and d <= b and (a, b) != (c, d):
                assert d < g or c > g
        for x in ends:
            if a in reach[x]:
                assert all(y < g or y >= b for y in reach[x])
    for x in ends:
        for y, z in combinations(sorted(reach[x]), 2):
            assert times[y] < start[z]
            assert (times[y]-times[x])*3200 < times[z]-times[x]
            stats["有向后代对"] += 1
    stats["真实弦严格比较"] += local["严格上下比较"]


def avoids(rows, n):
    # 用逐行前缀最大、后缀最小检查 4231，中间两点须在开区间内严格递增。
    m = len(rows)
    lower = [n]*m
    lo = n
    for i in reversed(range(m)):
        lower[i] = lo
        lo = min(lo, min(rows[i], default=n))
    hi = -1
    for i, row in enumerate(rows):
        for j in range(i+1, m):
            left = min((x for x in row if x > lower[j]), default=n)
            if any(left < y < hi for y in rows[j]):
                return False
        hi = max(hi, max(row, default=-1))
    return True


def check_matrix(rows, n, stats):
    m = len(rows)
    assert avoids(rows, n)
    assert sum(map(len, rows)) <= 15*(m+n)
    while m > 1 or n > 1:
        blocks = defaultdict(list)
        for i, row in enumerate(rows):
            for j in row:
                blocks[i//2, j//2].append((i, j))
        m, n = (m+1)//2, (n+1)//2
        coarse = [set() for _ in range(m)]
        border = core = 0
        for (i, j), items in blocks.items():
            coarse[i].add(j)
            if (any(r < i and c > j for r, c in blocks)
                    and any(r > i and c < j for r, c in blocks)):
                core += len(items)-1
            else:
                border += len(items)-1
        assert border <= 6*(m+n-1) and core <= m+n
        stats["内部额外项"] += core
        stats["压缩轮次"] += 1
        assert avoids(coarse, n)
        rows = coarse
    stats["无指定排列矩阵"] += 1


def matrix_checks(stats):
    # 四阶方阵只有一个可能的四行四列选择，直接按位判断。
    forbidden = sum(1 << (4*i+j) for i, j in enumerate((3, 1, 2, 0)))
    for bits in range(1 << 16):
        rows = [{j for j in range(4) if bits >> (4*i+j) & 1} for i in range(4)]
        assert avoids(rows, 4) == (bits & forbidden != forbidden)
        if bits & forbidden != forbidden:
            check_matrix(rows, 4, stats)
    rng = Random(549)
    for _ in range(144):
        m = rng.randrange(5, 17)
        n = rng.randrange(5, 20)
        rows = [set() for _ in range(m)]
        cells = list(product(range(m), range(n)))
        rng.shuffle(cells)
        for i, j in cells:
            rows[i].add(j)
            if not avoids(rows, n):
                rows[i].remove(j)
        check_matrix(rows, n, stats)
    assert stats["内部额外项"] > 0


if __name__ == "__main__":
    counts = Counter()
    prefix_checks(counts)
    chord_checks(2, 3, 16, counts)
    chord_checks(1, 4, 28, counts)
    matrix_checks(counts)
    print("弦的距离、前缀森林及排列计数核对通过", dict(counts))
