"""核对分组扩张中的重数、格点合并、参数预算及树坐标判据。"""

from fractions import Fraction
from functools import lru_cache
from itertools import combinations, product
from math import comb


def integer_graph():
    points = [(x, y) for x in range(1, 4) for y in range(1, 9)]
    lines = [(s, b) for s in range(1, 4) for b in range(-3, 6)]
    n = len(points)
    adj = [set() for _ in range(n+len(lines))]
    for i, (x, y) in enumerate(points):
        for j, (s, b) in enumerate(lines, n):
            if y == x*s+b:
                adj[i].add(j)
                adj[j].add(i)
            for u in range(1, 4):
                for v in (1, 4, 9):
                    assert y-s*x-b == y+v-s*(x+u)-(b+v-s*u)
                    assert y-s*x-b == y+u*x+v-(s+u)*x-(b+v)
    return points, adj


def grouped_witnesses():
    points, adj = integer_graph()
    n = len(points)
    checked = 0
    for colors in (tuple(x for x, y in points), tuple(y % 3 for x, y in points),
                   tuple((x+y) % 4 for x, y in points), tuple(range(n))):
        for b in (1, 2):
            rows = {}
            for j in range(n, len(adj)):
                counts = [colors[p] for p in adj[j]]
                available = [z for z in set(counts)
                             if (counts.count(z) >= 2) == (b == 1)]
                for c in combinations(sorted(available), b):
                    rows.setdefault(c, set()).add(j)
            unique = [dict() for _ in points]
            total = repeated = 0
            for c, lines in rows.items():
                known = {p for p in range(n) if colors[p] in c}
                assert all(len(adj[j] & known) >= 2 for j in lines)
                for p in range(n):
                    hit = adj[p] & lines
                    total += len(hit)
                    if len(hit) == 1:
                        unique[p][c] = next(iter(hit))
                    elif hit:
                        repeated += len(hit)
            assert sum(map(len, unique)) == total-repeated
            pairs = 0
            for p, entry in enumerate(unique):
                for c, d in combinations(entry, 2):
                    if entry[c] == entry[d]:
                        continue
                    known = {x for x in range(n) if colors[x] in c+d}
                    active = {j for j in range(n, len(adj)) if len(adj[j] & known) >= 2}
                    assert len(active & adj[p]) >= 2
                    pairs += 1
            checked += pairs
    assert checked
    return checked


def merge_clusters():
    points, adj = integer_graph()
    n = len(points)
    around = [{v} | adj[v] | set().union(*(adj[u] for u in adj[v]))
              for v in range(len(adj))]

    @lru_cache(None)
    def grow(seeds):
        known = set(seeds)
        for _ in range(4):
            known |= {i for i, neighbors in enumerate(adj)
                      if len(neighbors & known) >= 2}
        return known

    cases = nontrivial = 0
    for k in range(1, 5):
        for seeds in combinations(range(n), k):
            groups = [frozenset({p}) for p in seeds]
            while True:
                pair = next(((a, b) for a, b in combinations(groups, 2)
                             if any(around[v] & grow(b) for v in grow(a))), None)
                if pair is None:
                    break
                a, b = pair
                groups = [c for c in groups if c != a and c != b]+[a | b]
            combined = set().union(*(grow(group) for group in groups))
            assert combined == grow(frozenset(seeds))
            nontrivial += bool(len(groups) > 1 and len(combined) > k)
            cases += 1
    assert cases == sum(comb(n, k) for k in range(1, 5)) and nontrivial
    return cases, nontrivial


def exponents():
    # 先按总预算删去大表，再让单块内的全部私表合并。
    for j in range(1, 100):
        delta = Fraction(j, 300)
        beta = delta/8
        groups = 1+2*beta+Fraction(1, 3)-delta/2
        cutoff = (2+beta)*Fraction(2, 3)
        assert cutoff-groups == delta/3 > delta/4
        eps = beta/21
        assert 3*eps < 2*beta and 4*eps < 3*delta/4
        assert 2+2*beta/3 > 2+beta/2
    # 两个前缀共用末边，按映射取最大值时仍能保留正确份额。
    for n in range(1, 4):
        for values in product(range(4), repeat=2*n):
            assert n*(max(values[:n])+max(values[n:])) >= sum(values)
    return 99


def rank(rows):
    # 每一步按非零主元交叉相乘，整个消元只用整数。
    pivots = {}
    for row in rows:
        row = list(row)
        for i in range(len(row)):
            x = row[i]
            if not x:
                continue
            if i not in pivots:
                pivots[i] = row
                break
            basis = pivots[i]
            row = [v*basis[i]-x*w for v, w in zip(row, basis)]
    return len(pivots)


def trees():
    # 列出所有无标号有根树，每棵只保留子树的规范排序。
    shapes = {1: {()}}
    for size in range(2, 7):
        def children(left, low):
            if left == 0:
                yield ()
            for k in range(1, left+1):
                for tree in shapes[k]:
                    if tree >= low:
                        for tail in children(left-k, tree):
                            yield (tree,)+tail
        shapes[size] = set(children(size-1, ()))
    assert [len(x) for x in shapes.values()] == [1, 1, 2, 4, 9, 20]
    for size, cases in shapes.items():
        for tree in sorted(cases):
            parents = [-1]
            def visit(node, i):
                for child in node:
                    j = len(parents)
                    parents.append(i)
                    visit(child, j)
            visit(tree, 0)
            assert len(parents) == size
            yield parents


def assignments(parents, rooted):
    n = len(parents)
    edges = [(i, p) for i, p in enumerate(parents) if i]
    derivative = []
    for i, p in edges:
        # 点侧和行侧交替，第一坐标取互异正整数。
        a, b = i, p
        while parents[b] >= 0 and parents[parents[b]] >= 0:
            b = parents[parents[b]]
        point, line = (p, a) if b == 0 else (a, p)
        row = [0]*(2*n)
        row[2*point:2*point+2] = [-line-2, 1]
        row[2*line:2*line+2] = [-point-2, -1]
        derivative.append(row)
    received = []
    for orientation in product(*edges):
        counts = tuple(orientation.count(i) for i in range(n))
        received.append(counts)
    assert len(received) == len(set(received))
    # 每个顶点取零、一、两个坐标。先不分第一、第二坐标检验整数容量。
    feasible = {}
    for caps in product(range(3), repeat=n):
        if rooted and caps[0]:
            continue
        possible = any(all(u <= v for u, v in zip(r, caps)) for r in received)
        if not rooted:
            for k in range(len(edges)+1):
                for subset in combinations(edges, k):
                    vertices = {u for edge in subset for u in edge}
                    if sum(caps[v] for v in vertices) < k:
                        assert not possible
                        break
                else:
                    continue
                break
            else:
                assert possible
        feasible[caps] = possible
    cases = accepted = 0
    for chosen in product(range(4), repeat=n-int(rooted)):
        flags = ((3,) if rooted else ())+chosen
        caps = tuple(2-x.bit_count() for x in flags)
        free = [2*i+j for i, mask in enumerate(flags) for j in (0, 1)
                if not mask & (1 << j)]
        actual = rank([[row[j] for j in free] for row in derivative]) == len(edges)
        assert actual == feasible[caps]
        cases += 1
        accepted += actual
    return cases, accepted


if __name__ == "__main__":
    print("不同邻行送达同一点的凭据对数", grouped_witnesses())
    print("格点合并情形数和分组后仍扩张的情形数", *merge_clusters())
    print("不平衡切分与逐中心固定历史的预算组数", exponents())
    for rooted in (True, False):
        values = [assignments(p, rooted) for p in trees()]
        print("给根坐标" if rooted else "不固定根",
              "小树数、坐标选择数和满秩数", len(values), *map(sum, zip(*values)))
