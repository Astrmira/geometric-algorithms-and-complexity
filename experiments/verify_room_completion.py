"""用三角链的二元秩独立核对笔记 542 的回填与单射。"""

from collections import Counter, defaultdict
from itertools import combinations
from random import Random


def rank(columns):
    """按最高位消去，列为非负整数表示的二元向量。"""
    basis = {}
    for col in columns:
        while col:
            bit = col.bit_length()
            if bit in basis:
                col ^= basis[bit]
            else:
                basis[bit] = col
                break
    return len(basis)


def parts(triangles, neighbors):
    """只许跨公共边走，不能穿过一处顶点。"""
    todo = set(triangles)
    while todo:
        start = todo.pop()
        group, stack = {start}, [start]
        while stack:
            new = neighbors[stack.pop()] & todo
            group.update(new)
            stack.extend(new)
            todo.difference_update(new)
        yield group


def make_surface(n, wrap, holes):
    """方格盘或带孔环面，每个大三角形分成六面。"""
    def vertex(x, y):
        return x % n + n * (y % n) if wrap else x + (n + 1) * y

    big, uses, points = [], Counter(), {}
    for x in range(n):
        for y in range(n):
            if (x, y) in holes:
                continue
            a, b, c, d = (vertex(x + dx, y + dy)
                          for dx, dy in ((0, 0), (1, 0), (1, 1), (0, 1)))
            for face in ((a, b, c), (a, c, d)):
                big.append(face)
                uses.update(combinations(sorted(face), 2))
    free = {v for tri in big for v in tri}
    for edge, k in uses.items():
        assert k in (1, 2)
        if k == 1:
            free.difference_update(edge)

    def index(key):
        return points.setdefault(tuple(sorted(key)), len(points))

    flags, stars = [], defaultdict(set)
    for tri in big:
        for edge in combinations(tri, 2):
            for v in edge:
                stars[v].add(len(flags))
                flags.append((index([v]), index(edge), index(tri)))
    return flags, {v: stars[v] for v in sorted(free)}


class Chains:
    def __init__(self, flags):
        self.total = set(range(len(flags)))
        self.vertices = [set(tri) for tri in flags]
        adj = defaultdict(list)
        for i, tri in enumerate(flags):
            for e in combinations(sorted(tri), 2):
                adj[e].append(i)
        self.neighbors = [set() for _ in flags]
        self.boundary = set()
        self.mask = [0] * len(flags)
        for j, faces in enumerate(adj.values()):
            for f in faces:
                self.mask[f] |= 1 << j
            if len(faces) == 1:
                self.boundary.add(faces[0])
            else:
                a, b = faces
                self.neighbors[a].add(b)
                self.neighbors[b].add(a)
        self.fullrank = rank(self.mask)
        assert self.boundary and self.fullrank == len(flags)

    def analyze(self, chosen):
        """用链群的维数算每片的第一同调秩，再直接求包含映射的核。"""
        edges, boundary = 0, 0
        seen = set()
        excess, betti = 0, 0
        for group in parts(chosen, self.neighbors):
            local, points = 0, set()
            for f in group:
                local |= self.mask[f]
                boundary ^= self.mask[f]
                points.update(self.vertices[f])
            assert seen.isdisjoint(points)
            seen.update(points)
            edges |= local
            b = local.bit_count() - len(points) + 1 - rank(self.mask[f] for f in group)
            assert b >= 0
            excess += max(0, b - 1)
            betti += b
        outside = rank(m & ~edges for m in self.mask)
        kernel = self.fullrank - outside - rank(self.mask[f] for f in chosen)
        assert 0 <= kernel <= betti
        return excess, betti, kernel, boundary

    def check(self, chosen, counts):
        assert not chosen & self.boundary
        filled = set(chosen)
        trapped = 0
        for comp in parts(self.total - chosen, self.neighbors):
            if comp.isdisjoint(self.boundary):
                trapped += 1
                filled.update(comp)
        initial = self.analyze(chosen)
        final = self.analyze(filled)
        assert initial[2] == trapped and final[2] == 0
        assert final[0] <= self.excess and final[1] <= self.betti
        assert final[3] & ~initial[3] == 0
        counts["样本"] += 1
        counts["回填前核非零"] += bool(initial[2])
        counts["所填分支"] += trapped
        counts["回填后保留非零秩"] += bool(final[1])
        counts["回填后秩超过一"] += final[1] > 1


def main():
    rng = Random(542)
    counts = Counter()
    for n, wrap, holes, expected in (
        (7, False, set(), 0),
        (9, False, {(2, 2), (6, 6)}, 2),
        (7, True, {(0, 0)}, 2),
        (9, True, {(0, 0), (4, 4)}, 3),
    ):
        flags, stars = make_surface(n, wrap, holes)
        s = Chains(flags)
        s.excess, s.betti, kernel, _ = s.analyze(s.total)
        assert s.betti == expected and kernel == 0
        all_free = set().union(*stars.values())
        s.check(set(), counts)
        s.check(all_free, counts)
        for star in stars.values():
            s.check(all_free - star, counts)
        for level in range(1, 10):
            for _ in range(20):
                q = set().union(*(star for star in stars.values() if rng.randrange(10) < level))
                s.check(q, counts)
    assert counts["回填前核非零"] and counts["回填后秩超过一"]
    print("板内回填和第一同调单射核对通过", dict(counts))


if __name__ == "__main__":
    main()
