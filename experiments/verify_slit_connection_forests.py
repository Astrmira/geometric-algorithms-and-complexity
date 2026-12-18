"""精确核对笔记 520 的旧分支缩并和 521 的分隔三重交计费。"""

from collections import Counter, defaultdict
from itertools import combinations
from random import Random


def routes(rows, columns):
    # 旧图的竖直裂缝跨越所有横排。每排有两个独立短裂缝作终点。
    # 横排在每个纵列的交点归属于同一个旧分支。
    return [[-(2*i+1), *range(columns), -(2*i+2)] for i in range(rows)]


def retained(paths, order):
    # 非负数为旧分支，负数也可以是加入的折点或其他旧分支。
    parent = {v: v for path in paths for v in path}

    def root(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    edges = [(i, j) for i, row in enumerate(paths) for j in range(len(row)-1)]
    order.shuffle(edges)
    keep = []
    for i, j in edges:
        x, y = paths[i][j:j+2]
        a, b = root(x), root(y)
        if a != b:
            parent[a] = b
            keep.append((i, j))
    return keep


def components(vertices, edges):
    # 另按无向可达性复算，不复用缩并时的并查集。
    rest = set(vertices)
    links = defaultdict(set)
    for x, y in edges:
        links[x].add(y)
        links[y].add(x)
    parts = set()
    while rest:
        active = [rest.pop()]
        visited = set(active)
        while active:
            new = links[active.pop()] & rest
            active.extend(new)
            visited.update(new)
            rest.difference_update(new)
        parts.add(frozenset(visited))
    return parts


def check(paths, rng, stats):
    vertices = {v for path in paths for v in path}
    pairs = [(x, y) for row in paths for x, y in zip(row, row[1:])]
    before = components(vertices, pairs)
    keep = retained(paths, rng)
    after = components(vertices, (paths[i][j:j+2] for i, j in keep))
    assert before == after
    assert len(keep) == len(vertices)-len(before)
    stats["连接表"] += 1
    stats["初始子边"] += len(pairs)
    stats["保留子边"] += len(keep)


def gaps(rng, stats):
    # 共用同一组三重交标识，在每一对的每一端上独立模拟粗开区间和保留次序。
    n = rng.randrange(3, 14)
    d = rng.randrange(1, 7)
    sep = set()
    triples = [t for t in combinations(range(n), 3) if rng.randrange(2)]
    pairs = [p for p in combinations(range(n), 2) if rng.randrange(3)]
    glued = 0
    for pair in pairs:
        events = [t for t in triples if set(pair) <= set(t)] + [None]*d
        rng.shuffle(events)
        for _ in range(2):
            touched = False
            pending = []
            for e in events + [None]:
                if rng.randrange(3):
                    glued += 1
                    if touched:
                        assert pending
                        sep.update(pending)
                    touched = True
                    pending = []
                if e is None:
                    touched = False
                    pending = []
                else:
                    pending.append(e)
    assert glued <= 2*(d+1)*len(pairs) + 6*len(sep)
    stats["分隔表"] += 1
    stats["分隔点"] += len(sep)
    stats["拼合区间"] += glued


def main():
    rng = Random(520)
    stats = Counter()
    for n in (4, 8, 16, 32, 64, 128, 256):
        paths = routes(n, n)
        check(paths, rng, stats)
        assert len(retained(paths, rng)) == 3*n-1
    for _ in range(500):
        b = rng.randint(1, 35)
        paths = [[rng.randrange(b) for _ in range(rng.randint(1, 60))]
                 for _ in range(rng.randint(1, 24))]
        check(paths, rng, stats)
        gaps(rng, stats)
    print("连接森林和三重交费用复算通过", dict(stats))


if __name__ == "__main__":
    main()
