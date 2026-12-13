"""核对笔记 136 的路径与环公式、分批递归和两种切分。全程只用整数。"""

from collections import Counter
from functools import cache
from itertools import combinations


def bits(mask):
    while mask:
        b = mask & -mask
        yield b.bit_length() - 1
        mask ^= b


def subsets(mask):
    d = mask
    while True:
        yield d
        if not d:
            return
        d = (d - 1) & mask


def graph(n, edges):
    adj = [0] * n
    for u, v in edges:
        assert u != v and not (adj[u] >> v) & 1
        adj[u] |= 1 << v
        adj[v] |= 1 << u
    return adj


def neighbors(adj, mask):
    result = 0
    for i in bits(mask):
        result |= adj[i]
    return result


def degree_two_alpha(adj, mask):
    """对每个连通分量分别处理孤立点、路径和环。"""
    value = 0
    original = mask
    while mask:
        todo = mask & -mask
        size = 0
        cycle = True
        while todo:
            b = todo & -todo
            v = b.bit_length() - 1
            todo ^= b
            mask ^= b
            degree = (adj[v] & original).bit_count()
            assert degree <= 2
            cycle &= degree == 2
            size += 1
            todo |= adj[v] & mask
        value += size // 2 if cycle else (size + 1) // 2
    return value


def optimum_rows(adj, independent, batch, completions=None):
    """返回每个后续选择下，前半批所有能达到最大值的选择。"""
    remainder = independent ^ batch
    h = ((1 << len(adj)) - 1) ^ independent
    assert not (batch & ~independent)
    assert not (neighbors(adj, independent) & independent)
    assert neighbors(adj, independent) == h
    trivial = not (neighbors(adj, h) & h)
    choices = [(d, neighbors(adj, d)) for d in subsets(batch)]
    for e in subsets(remainder) if completions is None else completions:
        assert not (e & ~remainder)
        rest = h & ~neighbors(adj, e)
        best = -1
        row = set()
        for d, forced in choices:
            left = rest & ~forced
            value = d.bit_count() + (left.bit_count() if trivial else degree_two_alpha(adj, left))
            if value > best:
                row.clear()
                best = value
            if value == best:
                row.add(d)
        yield e, best, frozenset(row)


def exact_representatives(rows):
    """精确求解有限表的最小命中集，只在小图上调用。"""
    @cache
    def solve(pending):
        if not pending:
            return ()
        first = min(pending, key=lambda r: (len(r), sorted(r)))
        return min(((d,) + solve(frozenset(r for r in pending if d not in r))
                    for d in sorted(first)), key=len)
    return solve(frozenset(rows))


def check_all_small():
    graphs = splits = 0
    for n in range(1, 6):
        pairs = tuple(combinations(range(n), 2))
        full = (1 << n) - 1
        for code in range(1 << len(pairs)):
            adj = graph(n, [pairs[i] for i in bits(code)])
            if any(ns.bit_count() > 3 for ns in adj):
                continue
            graphs += 1
            # 直接列出所有独立集，作为不依赖路径公式的对照。
            independent = [x for x in subsets(full) if not x & neighbors(adj, x)]
            alpha = {mask: max(x.bit_count() for x in independent if not x & ~mask)
                     for mask in subsets(full)}
            for i in independent:
                if i | neighbors(adj, i) != full:
                    continue
                h = full ^ i
                for x in subsets(h):
                    assert degree_two_alpha(adj, x) == alpha[x]
                for a in subsets(i):
                    if a.bit_count() != (i.bit_count() + 1) // 2:
                        continue
                    splits += 1
                    table = list(optimum_rows(adj, i, a))
                    reps = exact_representatives(row for _, _, row in table)
                    assert all(row.intersection(reps) for _, _, row in table)
                    assert max(e.bit_count() + value for e, value, _ in table) == alpha[full]
                    # 仅保留代表，核验子问题和费用偏移。
                    answer = min(a.bit_count() - d.bit_count() + neighbors(adj, d).bit_count()
                                 + rest.bit_count() - alpha[rest]
                                 for d in reps for rest in [full & ~(a | neighbors(adj, d))])
                    assert answer == n - alpha[full]
    print(f"通过 {graphs} 张一至五顶点的标号简单图，共 {splits} 种极大独立集与半批切分。")


def formula_graph(clauses):
    """按笔记 135 的出现位置建图。先放真、假两个状态，再放各子句三角形。"""
    assert all(len(clause) == 3 for clause in clauses)
    literals = [item for clause in clauses for item in clause]
    base = 2 * len(literals)
    occurrences = {}
    edges = []
    for i, literal in enumerate(literals):
        assert literal != 0
        occurrences.setdefault(abs(literal), []).extend([2*i, 2*i+1])
        edges.append((base+i, 2*i+int(literal > 0)))
    for chain in occurrences.values():
        edges.extend(zip(chain, chain[1:]))
        if len(chain) > 2:
            edges.append((chain[-1], chain[0]))
    for j in range(base, base+len(literals), 3):
        edges.extend(combinations(range(j, j+3), 2))
    return graph(3 * len(literals), edges)


def split_profile(adj):
    """穷举小图的全部合法切分。返回最优值、代表数分布和一份最小代表见证。"""
    n = len(adj)
    assert n and all(x.bit_count() <= 3 for x in adj)
    full = (1 << n) - 1
    counts = Counter()
    witness = None
    optima = set()
    for i in range(1, full+1):
        if neighbors(adj, i) != full ^ i:
            continue
        for a in subsets(i):
            if a.bit_count() != (i.bit_count()+1) // 2:
                continue
            table = list(optimum_rows(adj, i, a))
            reps = exact_representatives(row for _, _, row in table)
            assert all(row.intersection(reps) for _, _, row in table)
            common = set.intersection(*(set(row) for _, _, row in table))
            assert bool(common) == (len(reps) == 1)
            optima.add(n - max(e.bit_count()+value for e, value, _ in table))
            counts[len(reps)] += 1
            if witness is None or len(reps) < len(witness[2]):
                witness = (i, a, reps)
    assert len(optima) == 1 and witness is not None
    return optima.pop(), dict(sorted(counts.items())), witness


def check_profiles():
    petersen = graph(10, [(i, (i+1) % 5) for i in range(5)]
                     + [(5+i, 5+(i+2) % 5) for i in range(5)]
                     + [(i, i+5) for i in range(5)])
    examples = [
        ("三棱柱图", graph(6, [(0, 1), (1, 2), (0, 2), (3, 4), (4, 5),
                               (3, 5), (0, 3), (1, 4), (2, 5)]), 4, {1: 12}),
        ("Petersen 图", petersen, 6, {2: 30, 3: 30}),
        ("两句可满足公式", formula_graph([(1, 2, 3), (-1, -2, -3)]),
         10, {1: 54, 2: 1164, 3: 384, 4: 984, 5: 144, 6: 210, 7: 30}),
        ("两句矛盾公式", formula_graph([(1, 1, 1), (-1, -1, -1)]),
         11, {1: 3274, 2: 1454, 3: 22}),
    ]
    for name, adj, expected, profile in examples:
        optimum, counts, (_, _, reps) = split_profile(adj)
        assert (optimum, counts) == (expected, profile)
        assert len(reps) == min(counts)
        print(f"{name}的最小覆盖数为 {optimum}，最少代表数为 {len(reps)}，"
              f"切分总数为 {sum(counts.values())}，按代表数统计为 {counts}。")


def check_cycle(k):
    """每组含三个左顶点和三个右顶点。奇偶编号从零开始。"""
    assert k >= 2 and k % 2 == 0
    edges = []
    for i in range(k):
        a, b, c = 3*i, 3*i+1, 3*i+2
        for j in range(3):
            v = 3*k + 3*i + j
            edges.extend([(a, v), (b, v), (c if j < 2 else 3*((i+1) % k)+2, v)])
    adj = graph(6*k, edges)
    assert all(x.bit_count() == 3 for x in adj)
    seen = 1
    while (more := neighbors(adj, seen) & ~seen):
        seen |= more
    assert seen.bit_count() == len(adj)
    independent = (1 << (3*k)) - 1
    split = sum(1 << (3*i) for i in range(k)) | sum(1 << (3*i+2) for i in range(1, k, 2))
    variable = sum(1 << (3*i+1) for i in range(0, k, 2))
    together = (1 << (3*(k//2))) - 1
    assert split.bit_count() == together.bit_count() == 3*k//2
    rows = list(optimum_rows(adj, independent, split, subsets(variable)))
    assert len(rows) == 1 << (k//2)
    assert all(all(d & (variable >> 1) == e >> 1 for d in row) for e, _, row in rows)
    assert all(x[2].isdisjoint(y[2]) for x, y in combinations(rows, 2))
    blocks = list(optimum_rows(adj, independent, together))
    signatures = {}
    for e, _, row in blocks:
        key = ((e >> (3*(k//2)+2)) & 1, bool(e & (3 << (3*(k-1)))))
        if key not in signatures:
            signatures[key] = min(row)
        assert signatures[key] in row
    assert len(signatures) <= 4
    print(f"{6*k} 顶点连通三正则图通过。交错切分至少需 {len(rows)} 个代表，"
          f"连续切分的证书使用 {len(set(signatures.values()))} 个代表。")


if __name__ == "__main__":
    check_all_small()
    check_profiles()
    for length in (2, 4, 6):
        check_cycle(length)
