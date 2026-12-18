"""核验 553 的复制矩阵与 556 的移位二分图。

穷举把树中每个顶点都允许用作一个左端位置。小树只检验组合命题。
另构造一对较大实例，隔离第四条性质对环的作用。
"""

from collections import Counter
from functools import lru_cache
from itertools import combinations
from math import comb

from verify_merge_tree_queues import Node, join, label, postorder


def orders(height, width, counts):
    root = Node()
    root, _ = join(root, [(root, 0)], height, width)
    nodes = list(postorder(root))
    leaves = [x for x in nodes if not x.children]
    rank = {x: i for i, x in enumerate(leaves)}
    cols = [sorted(rank[label(y)[0]] for y in x.marks) for x in nodes if x.children]
    rows = [[] for _ in leaves]
    for j, col in enumerate(cols):
        assert len(col) >= width and len(set(col)) == len(col)
        for i in col:
            rows[i].append(j)
    for i, row in enumerate(rows):
        assert len(row) == height
        for a, b in combinations(row, 2):
            assert all(x == i or x < cols[a][0] or x > cols[a][-1] for x in cols[b])
            counts["共行"] += 1
    for j, col in enumerate(cols):
        for a, b in combinations(col, 2):
            assert set(rows[a]).intersection(rows[b]) == {j}
            assert all(x < y for x in rows[a] for y in rows[b]
                       if (x < j and y < j) or (j < x and j < y))
            counts["共列"] += 1


@lru_cache(None)
def shapes(n):
    # 有序树删去根给出一列大小和为 n-1 的有序树。
    if n == 1:
        return ((),)
    return tuple((first,) + tail for k in range(1, n)
                 for first in shapes(k) for tail in shapes(n-k))


def parent_map(shape):
    parent = {}

    def visit(tree):
        roots = [visit(child) for child in tree]
        r = len(parent)
        parent[r] = None
        for child in roots:
            parent[child] = r
        return r
    visit(shape)
    return parent


def routes(parent):
    result = {}
    for start in parent:
        path = []
        x = start
        while x is not None:
            path.append(x)
            x = parent[x]
        result[start] = tuple(path)
    return result


def compatible(paths, a, b, *, right=True):
    # 只使用祖先、孩子次序与四条规则。顶点编号为后序。
    p, x, z = a
    q, y, v = b
    if z == v and (x in paths[y] or y in paths[x]):
        return False
    if p == q:
        return z < y or v < x
    if not right or p in paths[q] or q in paths[p]:
        return True
    w = next(t for t in paths[p] if t in paths[q])
    if p < q:
        return not (w < x and w < v and x <= v)
    return not (w < y and w < z and y <= z)


def acyclic(edges):
    # 左右顶点分开编号。每次加边独立检查两端是否已经连通。
    parts = {}

    def get(x):
        while x != parts.setdefault(x, x):
            x = parts[x]
        return x

    for p, _, z in edges:
        a, b = get(p), get(~z)
        if a == b:
            return False
        parts[a] = b
    return True


def exhaust(shape, counts):
    paths = routes(parent_map(shape))
    triples = [(p, x, z) for p, path in paths.items() for x, z in combinations(path[1:], 2)]
    later = []
    for i, a in enumerate(triples):
        later.append(sum(1 << j for j in range(i+1, len(triples))
                         if compatible(paths, a, triples[j])))

    def check(mask, group):
        assert acyclic(group)
        counts["合法边表"] += 1
        counts["最大边数"] = max(counts["最大边数"], len(group))
        while mask:
            low = mask & -mask
            k = low.bit_length()-1
            mask -= low
            check(mask & later[k], group + [triples[k]])

    check((1 << len(triples))-1, [])
    counts["有序树"] += 1


def boundary(counts):
    # 两个分支各有一次内部会合，再在两分支上方安排两次交叉配对。
    # 区分原顶点和标记不影响这项纯组合检查。
    parent = {0: 1, 1: 4, 2: 3, 3: 4, 4: 5, 5: 6, 6: 14,
              7: 8, 8: 11, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14,
              14: 15, 15: None}
    paths = routes(parent)
    cycle = [(0, 1, 4), (2, 3, 4), (7, 8, 11), (9, 10, 11),
             (0, 6, 15), (7, 13, 15), (2, 5, 14), (9, 12, 14)]
    assert all(x in paths[p][1:] and z in paths[x][1:] for p, x, z in cycle)
    assert all(compatible(paths, a, b, right=False) for a, b in combinations(cycle, 2))
    assert not acyclic(cycle)
    assert any(not compatible(paths, a, b) for a, b in combinations(cycle, 2))
    counts["去掉第四条后出现的圈长"] = len(cycle)
    # 三个左顶点在同一处会合。最左项等右边全部完结后可以再次发出。
    tree = {0: 1, 1: 6, 2: 3, 3: 6, 4: 5, 5: 6, 6: 7, 7: 8, 8: None}
    edges = [(0, 1, 6), (2, 3, 6), (4, 5, 6), (0, 7, 8)]
    paths = routes(tree)
    assert all(x in paths[p][1:] and z in paths[x][1:] for p, x, z in edges)
    assert all(compatible(paths, a, b) for a, b in combinations(edges, 2))
    assert acyclic(edges)


if __name__ == "__main__":
    results = Counter()
    for args in ((2, 2), (3, 2), (2, 8)):
        orders(*args, results)
    for n in range(1, 9):
        assert len(shapes(n)) == comb(2*n-2, n-1)//n
        for t in shapes(n):
            exhaust(t, results)
    boundary(results)
    print("四个禁形、移位森林与去掉右侧排斥的反例复核通过", dict(results))
