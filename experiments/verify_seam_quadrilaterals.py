"""用整数平面直线图复核笔记 533 的连线侧预算、洞和合并路径。"""

from collections import Counter, defaultdict
from functools import cmp_to_key
from itertools import combinations
from random import Random


def det(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])


def intersects(ab, cd):
    a, b = ab
    c, d = cd
    for i in (0, 1):
        if min(a[i], b[i]) > max(c[i], d[i]) or min(c[i], d[i]) > max(a[i], b[i]):
            return False
    return det(a, b, c)*det(a, b, d) <= 0 and det(c, d, a)*det(c, d, b) <= 0


def rotation(o, a, b):
    def half(p):
        return p[1] < o[1] or (p[1] == o[1] and p[0] < o[0])

    if half(a) != half(b):
        return 1 if half(a) else -1
    return -det(o, a, b)


def walks(edges):
    # 从每条有向边出发，取反向边在逆时针表中的前一项，使面留在左侧。
    adj = defaultdict(list)
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    nxt = {}
    for u, vs in adj.items():
        vs.sort(key=cmp_to_key(lambda x, y: rotation(u, x, y)))
        for i, v in enumerate(vs):
            nxt[v, u] = (u, vs[i-1])
    assert len(nxt) == 2*len(edges)
    while nxt:
        start = edge = next(iter(nxt))
        path = []
        while edge in nxt:
            path.append(edge)
            edge = nxt.pop(edge)
        assert edge == start
        yield path


def inside(corners, p):
    return all(det(corners[i-1], a, p) > 0 for i, a in enumerate(corners))


def components(adj):
    seen = set()
    for start in adj:
        if start in seen:
            continue
        block = {start}
        queue = [start]
        for v in queue:
            for w in adj[v]:
                if w not in block:
                    block.add(w)
                    queue.append(w)
        seen |= block
        yield block


def check(marks, links, holes, stats):
    # 标记段竖直，首末纵坐标递增，符号指定从哪一侧接入。
    g, r = len(marks), len(links)
    bars = [((x, l), (x, h)) for x, l, h, _ in marks]
    assert not any(intersects(a, b) for a, b in combinations(bars, 2))
    endpoints = set(p for edge in bars for p in edge)
    split = [list(bar) for bar in bars]
    owner = {}
    adj = {i: [] for i in range(g)}
    for i, (a, b) in enumerate(links):
        assert a[0] < b[0]
        ends = []
        for p, side in ((a, 1), (b, -1)):
            idx, = (j for j, (x, l, h, d) in enumerate(marks)
                    if x == p[0] and l < p[1] < h and side == d)
            assert p not in owner
            owner[p] = idx
            split[idx].append(p)
            ends.append(idx)
        u, v = ends
        adj[u].append(v)
        adj[v].append(u)
        assert all(not intersects((a, b), bar)
                   for j, bar in enumerate(bars) if j not in ends)
    assert not any(intersects(a, b) for a, b in combinations(links, 2))
    assert not any(intersects(a, b) for a, b in combinations(holes, 2))
    assert all(not intersects(h, e) for h in holes for e in bars+links)

    edges = list(links)
    for col in split:
        col.sort()
        edges.extend(zip(col, col[1:]))
    labels = {e: i for i, e in enumerate(links)}
    labels.update({(b, a): i for i, (a, b) in enumerate(links)})
    pos = 0
    good = defaultdict(list)
    faces = []
    bad_sides = 0
    used_holes = set()
    for walk in walks(edges):
        wires = [e for e in walk if e in labels]
        area2 = sum(a[0]*b[1]-a[1]*b[0] for a, b in walk)
        if area2 <= 0:
            # 岛的外周也按坏侧计，可与外层正向游走共同结算。
            bad_sides += len(wires)
            continue
        pos += 1
        assert len(wires) >= 2
        if len(wires) != 2 or any(a in endpoints for a, _ in walk):
            bad_sides += len(wires)
            continue
        corners = list(wires[0]+wires[1])
        assert len(set(corners)) == 4
        assert all(det(corners[i-2], corners[i-1], a) > 0 for i, a in enumerate(corners))
        if any(inside(corners, p) for p in endpoints):
            bad_sides += 2
            stats["含内岛的外圈"] += 1
            continue
        occupied = {i for i, (p, _) in enumerate(holes) if inside(corners, p)}
        if occupied:
            assert not used_holes & occupied
            used_holes |= occupied
            bad_sides += 2
            continue
        faces.append(corners)
        for e in wires:
            good[labels[e]].append(len(faces)-1)

    assert pos == r-g+len(list(components(adj)))
    assert 2*len(faces)+bad_sides == 2*r
    assert bad_sides <= 10*g+2*len(holes)
    # 可取一个包含所有数据的外框。测试图的标记段自身也是孤立分支。
    assert bad_sides <= 10*g+2*(g+len(holes))
    via = {i: [] for i in range(len(faces))}
    for k, ids in good.items():
        assert len(ids) in (1, 2)
        if len(ids) == 2:
            a, b = ids
            via[a].append(b)
            via[b].append(a)
    bands = 0
    protected = 0
    for block in components(via):
        assert max(len(via[i]) for i in block) <= 2
        assert sum(len(via[i]) for i in block) == 2*(len(block)-1)
        sets = {frozenset(owner[p] for p in faces[i]) for i in block}
        assert len(sets) == 1 and len(next(iter(sets))) == 2
        points = sorted({p for i in block for p in faces[i]})
        assert len(points) == 2*len(block)+2
        m = len(block)+1
        quad = [points[0], points[m], points[-1], points[m-1]]
        assert all(det(quad[i-2], quad[i-1], a) > 0 for i, a in enumerate(quad))
        for j in range(m):
            assert (points[j], points[m+j]) in labels
        protected += m-2
        bands += 1
    assert protected == sum(len(v) == 2 for v in good.values())
    assert r-protected <= bad_sides and 2*bands <= bad_sides
    stats.update({"实例": 1, "标记段": g, "连线": r, "内障碍": len(holes),
                  "有界面": pos, "合并前四边形": len(faces), "合并路径": bands,
                  "保留的内部连线": protected, "未用连线侧": bad_sides})


def dense(count, layers, rng):
    marks = [(100*i, -10, 20*count+10, 1 if i%2 == 0 else -1)
             for i in range(2*layers)]
    links = []
    holes = []
    for j in range(layers):
        x = 200*j
        for k in range(count):
            y = k*20
            links.append(((x, y+rng.randrange(4)), (x+100, y+rng.randrange(4))))
            if k+1 < count and rng.randrange(13) == 0:
                holes.append(((x+30, y+8), (x+40, y+11)))
    return marks, links, holes


def irregular(rng):
    marks = []
    for i in range(rng.randint(3, 16)):
        low = rng.randrange(1000)
        marks.append((i*100, low, low+rng.randrange(120, 500), rng.choice([-1, 1])))
    links = []
    bars = [((x, a), (x, b)) for x, a, b, _ in marks]
    for _ in range(160):
        j, k = sorted(rng.sample(range(len(marks)), 2))
        if marks[j][3] != 1 or marks[k][3] != -1:
            continue
        e = tuple((x, rng.randrange(a+1, b)) for x, a, b, _ in (marks[j], marks[k]))
        if any(intersects(e, b) for b in links+bars[j+1:k]):
            continue
        links.append(e)
    return marks, links, []


if __name__ == "__main__":
    rng = Random(533)
    stats = Counter()
    for count, layers in ((2, 3), (30, 6), (512, 1), (250, 2)):
        check(*dense(count, layers, rng), stats)
    for _ in range(512):
        check(*irregular(rng), stats)
    check([(0, 0, 100, 1), (100, 0, 100, -1), (30, 25, 75, 1), (60, 25, 75, -1)],
          [((0, 10), (100, 10)), ((0, 90), (100, 90)), ((30, 40), (60, 40)),
           ((30, 60), (60, 60))], [], stats)
    print("标记段、内岛和四边形合并预算复核通过", dict(stats))
