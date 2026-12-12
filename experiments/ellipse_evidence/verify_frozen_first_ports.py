"""逐项核对冻结块表的树区间公式，并检查树路径优先级的选点算法。"""

from dataclasses import dataclass
from itertools import combinations
from random import Random


@dataclass
class Table:
    ports: list
    rows: list
    count: int


def frozen_blocks(depth, width):
    """同时记录递归产生的真实成员和每枚行的两段端口区间。"""
    if depth == 1:
        return Table([list(range(width)), list(range(width))], [], width)
    if width == 1:
        return Table([[0], [0]], [({0}, (0, 1), (0, 2)) for _ in range(depth - 1)], 1)

    inner = frozen_blocks(depth, width - 1)
    size = len(inner.ports)
    outer = frozen_blocks(depth - 1, size)
    total = size * len(outer.ports)
    ports = []
    rows = [(members, (size * a, size * b), (size * c, size * d))
            for members, (a, b), (c, d) in outer.rows]
    used = set()
    offset = outer.count
    for j, incident in enumerate(outer.ports):
        start = size * j
        first = set(incident) - used
        rows.append((first, (start, start + size), (0, total)))
        for members, (a, b), (c, d) in inner.rows:
            rows.append(({offset + e for e in members}, (a + start, b + start),
                         (c + start, d + start)))
        for local, e in zip(inner.ports, incident, strict=True):
            letters = [offset + x for x in local]
            ports.append(letters + [e] if e in first else [e] + letters)
        offset += inner.count
        used.update(incident)
    return Table(ports, rows, offset)


def check_table(depth, width):
    table = frozen_blocks(depth, width)
    ends = [[] for _ in range(table.count)]
    for i, port in enumerate(table.ports):
        assert len(port) == width and len(set(port)) == width
        for e in port:
            ends[e].append(i)
    degrees = [0] * table.count
    used_pairs = set()
    intervals = set()
    for members, (a, b), (c, d) in table.rows:
        assert c <= a < b <= d and (a, b) != (c, d)
        intervals.update([(a, b), (c, d)])
        accepted = {e for e, (s, t) in enumerate(ends) if a <= s < b <= t < d}
        assert members == accepted
        for e in members:
            degrees[e] += 1
        for pair in combinations(sorted(members), 2):
            assert pair not in used_pairs
            used_pairs.add(pair)
    assert all(degree == depth - 1 for degree in degrees)
    assert all(not (a < c < b < d or c < a < d < b)
               for (a, b), (c, d) in combinations(intervals, 2))
    return table.count * len(table.rows)


def ancestors(u, parent):
    result = [u]
    while parent[u] is not None:
        u = parent[u]
        result.append(u)
    return result


def path(u, v, parent):
    left = ancestors(u, parent)
    right = ancestors(v, parent)
    common = next(x for x in right if x in left)
    return left[:left.index(common)] + [common] + right[:right.index(common)][::-1]


def select_net(parent, marks, k):
    groups = [[] for _ in parent]
    for i, (u, _) in enumerate(marks):
        groups[u].append(i)
    mass = [len(group) for group in groups]
    cuts = set()
    for u in reversed(range(len(parent))):
        if 2 * mass[u] >= k:
            cuts.add(u)
        elif parent[u] is not None:
            mass[parent[u]] += mass[u]
    original = list(cuts)
    for u, v in combinations(original, 2):
        upper = set(ancestors(u, parent))
        cuts.add(next(x for x in ancestors(v, parent) if x in upper))
    chosen = set()
    def earliest(vertices):
        candidates = [i for x in vertices for i in groups[x]]
        if candidates:
            chosen.add(min(candidates, key=lambda i: marks[i][1]))
    for u in cuts:
        earliest([u])
        spine = []
        v = parent[u]
        while v is not None and v not in cuts:
            spine.append(v)
            v = parent[v]
        if v is not None:
            earliest(spine)
    return chosen


def check_tree(seed):
    rng = Random(seed)
    parent = [None] + [rng.randrange(i) for i in range(1, 24)]
    marks = [(rng.randrange(len(parent)), rng.randrange(9)) for _ in range(120)]
    cases = 0
    for k in (1, 2, 5, 15, 30, 60, 100):
        chosen = select_net(parent, marks, k)
        assert len(chosen) * k <= 8 * len(marks)
        for u in range(len(parent)):
            for v in range(u + 1):
                nodes = set(path(u, v, parent))
                eligible = sorted(w for node, w in marks if node in nodes)
                if len(eligible) >= k:
                    threshold = eligible[k - 1]
                    assert any(marks[i][0] in nodes and marks[i][1] <= threshold
                               for i in chosen)
                cases += 1
    return cases


if __name__ == "__main__":
    comparisons = sum(check_table(d, m) for d, m in
                      [(1, 3), (2, 1), (2, 6), (3, 2), (3, 3), (4, 2), (5, 2)])
    paths = sum(check_tree(seed) for seed in range(12))
    print(f"已核对 {comparisons} 项块表关联和 {paths} 组路径门槛。")
