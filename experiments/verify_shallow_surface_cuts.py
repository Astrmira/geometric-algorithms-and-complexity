"""在多个带孔曲面上核对短路切图、共用树边和切开后的拓扑。"""

from collections import defaultdict, deque
from itertools import product
from random import Random


class Components:
    """用并查集分开切口两岸的顶点副本。"""

    def __init__(self, n):
        self.parent = list(range(n))

    def root(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def join(self, x, y):
        x, y = self.root(x), self.root(y)
        if x == y:
            return False
        self.parent[x] = y
        return True


def pair(a, b):
    assert a != b
    return min(a, b), max(a, b)


def sides(t):
    return zip(t, t[1:] + t[:1])


def make_surface(g, w, holes):
    """用周期方网格构造环面，相邻环面各去一个方格再反向缝合。"""
    assert g >= 1 and 1 <= holes <= 4 and w >= 8
    vertices = Components(g * w * w)
    mesh, boundary = [], []
    right = None
    for b in range(g):
        def at(i, j):
            return b * w * w + (i % w) * w + j % w

        def box(i, j):
            return at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)

        absent = set()
        if right is not None:
            left = box(0, 0)
            absent.add((0, 0))
            for a, c in zip(right, reversed(left)):
                assert vertices.join(a, c)
        if b + 1 < g:
            right = box(w // 2, w // 2)
            absent.add((w // 2, w // 2))
        if b == 0:
            for i, j in [(0, w // 2), (w // 2, 0), (2, 2), (w - 2, w - 2)][:holes]:
                absent.add((i, j))
                boundary.append(box(i, j))
        for i, j in product(range(w), repeat=2):
            if (i, j) in absent:
                continue
            a, c, d, e = box(i, j)
            mesh.extend(((a, c, d), (a, d, e)))

    ids = {}
    def renumber(t):
        return tuple(ids.setdefault(vertices.root(x), len(ids)) for x in t)

    mesh = [renumber(t) for t in mesh]
    boundary = [renumber(t) for t in boundary]
    size = len(ids)
    full = list(mesh)
    for i, cycle in enumerate(boundary):
        full.extend((x, y, size + i) for x, y in sides(cycle))
    return mesh, full, boundary, size


def incidence(mesh):
    owners = defaultdict(list)
    for i, t in enumerate(mesh):
        for a, b in sides(t):
            owners[pair(a, b)].append((i, a, b))
    for o in owners.values():
        assert 1 <= len(o) <= 2
        if len(o) == 2:
            assert o[0][1:] == o[1][1:][::-1]
    return owners


def cut_euler(mesh, owners, cut):
    """逐边粘合，数出切开后各分支、边界圈和欧拉示性数。"""
    points = Components(3 * len(mesh))
    regions = Components(len(mesh))
    left = []

    def idx(i, x):
        return i * 3 + mesh[i].index(x)

    for e, rec in owners.items():
        if e in cut or len(rec) == 1:
            left.extend((idx(i, a), idx(i, b)) for i, a, b in rec)
        else:
            i, j = rec[0][0], rec[1][0]
            regions.join(i, j)
            for x in e:
                points.join(idx(i, x), idx(j, x))
    end = {}
    for a, b in left:
        p, q = points.root(a), points.root(b)
        assert p not in end
        end[p] = q
    assert set(end) == set(end.values())
    loops = 0
    while end:
        loops += 1
        start = p = next(iter(end))
        while p in end:
            p = end.pop(p)
        assert p == start
    v = sum(p == i for i, p in enumerate(points.parent))
    f = len(mesh)
    assert (3 * f + len(left)) % 2 == 0
    chi = v - (3 * f + len(left)) // 2 + f
    count = sum(p == i for i, p in enumerate(regions.parent))
    return count, loops, chi


def check(g, w, holes, s, seed):
    mesh, full, rings, n = make_surface(g, w, holes)
    m = n + holes
    edges, fe = incidence(mesh), incidence(full)
    assert cut_euler(mesh, edges, set()) == (1, holes, 2 - 2 * g - holes)
    assert cut_euler(full, fe, set()) == (1, 0, 2 - 2 * g)
    rng = Random(seed)
    boundary = set().union(*rings)
    marks = rng.sample(sorted(set(range(n)) - boundary), s)
    roots = list(range(n, m)) + marks
    rng.shuffle(roots)
    adj = [[] for _ in range(m)]
    order = list(fe)
    rng.shuffle(order)
    for a, b in order:
        adj[a].append(b)
        adj[b].append(a)

    parent = {p: p for p in roots}
    dist = {p: 0 for p in roots}
    bfs = deque(roots)
    forest = set()
    trees = Components(m)
    while bfs:
        p = bfs.popleft()
        for q in adj[p]:
            if q not in parent:
                parent[q] = p
                dist[q] = dist[p] + 1
                bfs.append(q)
                forest.add(pair(p, q))
                assert trees.join(p, q)
    assert len(parent) == m
    bridge = {e for e in order if trees.join(*e)}
    assert len(bridge) == holes + s - 1
    tree = forest | bridge
    dual = Components(len(full))
    other = set()
    for e in reversed(order):
        if e not in tree and not dual.join(fe[e][0][0], fe[e][1][0]):
            other.add(e)
    assert len(other) == 2 * g
    assert cut_euler(full, fe, tree | other) == (1, 1, 1)

    paths = []
    for a, b in sorted(bridge | other):
        for v in (a, b):
            path = []
            while v != parent[v]:
                path.append(v)
                v = parent[v]
            paths.append(path)
    used = set().union(*paths)
    pruned = bridge | other | {pair(x, parent[x]) for x in used}
    assert cut_euler(full, fe, pruned) == (1, 1, 1)
    original = {e for e in pruned if len(edges.get(e, [])) == 2}
    c, b, chi = cut_euler(mesh, edges, original)
    assert chi == 2 * c - b

    # 重新从实际边界和标记点测距，不使用封口锥点的距离作定义。
    start = boundary | set(marks)
    actual = {v: 0 for v in start}
    bfs = deque(start)
    while bfs:
        p = bfs.popleft()
        for q in adj[p]:
            if q < n and q not in actual:
                actual[q] = actual[p] + 1
                bfs.append(q)
    assert all(actual[p] <= dist[p] <= actual[p] + 1 for p in range(n))
    total = repeats = saved = 0
    for d in range(max(actual.values()) + 1):
        rare = {v for v in actual if actual[v] > d}
        far = {v for v in used if dist[v] > d + 1}
        assert far <= rare
        bound = len(other) + len(bridge) + (d + 1) * len(paths) + len(rare)
        assert len(pruned) <= bound
        naive = sum(sum(dist[v] > d + 1 for v in row) for row in paths)
        total += 1
        repeats += int(naive > len(far))
        saved += naive - len(far)
    return len(original), total, repeats, saved


def main():
    results = [
        check(g, w, holes, marks, seed)
        for g, w, holes, marks, seed in product(
            [1, 2, 3, 5], [8, 11, 15], [1, 2, 4], [0, 1, 5], [7, 31]
        )
    ]
    edges, tests, repeats, saved = map(sum, zip(*results))
    assert repeats and saved
    print(f"曲面算例 {len(results)} 份，切开原图内部边 {edges} 条，切后亏格均为零。")
    print(f"距离门槛核对 {tests} 次，其中 {repeats} 次有共用长路，合计少计重复树边 {saved} 次。")


if __name__ == "__main__":
    main()
