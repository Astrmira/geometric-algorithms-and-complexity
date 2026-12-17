"""笔记 466–468。按有理切片和开接缝独立复算拼合前后的第一同调秩。"""

from collections import Counter, defaultdict
from itertools import combinations
from random import Random

from verify_actual_triangle_surfaces import (
    Coincidence, Partition, Q, bisect, charts, det, diff, facets, height, sample,
    true_counts,
)
from verify_local_cuttings import check


def example():
    # 逐一核对不同尺度之间不交，以及每条同尺度弦均有一段独占上包络。
    total = Counter()
    for h in (1, 3, 8):
        for k in (1, 2, 5, 11):
            segments = []
            for i in range(1, h+1):
                s = Q(1, 10**i)
                for r in range(1, k+1):
                    u = 1+Q(r, k+1)
                    x, y = 2*s*u, 2*s/u
                    check(0 < x < 1 and 0 < y < 1, "截距越出窗口")
                    segments.append((i, x, y))
            crossings = 0
            for (a, x, y), (b, z, w) in combinations(segments, 2):
                crosses = (x-z)*(y-w) < 0
                check(crosses == (a == b), "真横穿的尺度不符")
                if crosses:
                    crossings += 1
                    check(y/2 > w*(1-x/(2*z)) and w/2 > y*(1-z/(2*x)),
                          "切点未独占上包络")
            check(2*crossings == h*k*(k-1), "总交点数不符")
            total.update(instances=1, crossings=crossings, tangents=len(segments))
    return total


def in_plane(edge, planes):
    (a, b), data = edge
    i = data[0][1]
    return any(height(h, a[:2]) == height(h, b[:2]) == 0 for h in planes[i])


def sections(rng, n):
    tris, hs = sample(rng, n)
    ends, triples = true_counts(tris, hs)
    cells = facets(tris, hs, ends)
    # 所有面同步加入剖分线，再决定每张面是否真的在这条线处切开。
    tests = [(1, rng.randrange(-3, 4), rng.randrange(-65, 66)) for _ in range(rng.randrange(4))]
    for line in tests:
        cells = [(i, part) for i, poly in cells for part in bisect(poly, line)[0]]
    edges, size = charts(tris, hs, cells)
    planes = [[l for l in tests if rng.randrange(3)] for _ in tris]
    return hs, cells, edges, size, planes, len(triples)


def identify(hs, cells, edges, planes, sign):
    flat = []
    raw = []
    at = defaultdict(list)
    for (a, b), data in edges.items():
        if len(data) == 2:
            if not in_plane(((a, b), data), planes):
                flat.append(data)
        if len(data) != 4:
            continue
        pair = frozenset(i for _, i, _, _ in data)
        use = []
        for q, i, p, v in data:
            j, = pair-{i}
            z = sum(height(diff(hs[i], hs[j]), x) for x in cells[q][1])
            check(z != 0, "退化扇区")
            if sign*z < 0:
                use.append((q, i, p, v))
        check(len(use) == 2, "接缝岸数错误")
        for x in a, b:
            at[x].append(len(raw))
        raw.append((pair, use))
    lines = Partition(len(raw))
    complete = {}
    for x, ids in at.items():
        if len(ids) == 6:
            # 在上端只取每对面低于第三面的那条半边，翻转时相反。
            sheets = set().union(*(raw[i][0] for i in ids))
            check(len(sheets) == 3, "三重交标签数错误")
            core = []
            for a in ids:
                remaining, = sheets-raw[a][0]
                other = next(y for y in point_pair(raw[a][1], x, hs, cells))
                if sign*(other[2]-height(hs[remaining], other[:2])) < 0:
                    core.append(a)
            check(len(core) == 3, "三重交中公用屋面的半边数错误")
            complete[x] = core
        elif len(ids) == 2:
            u, v = ids
            pair = raw[u][0]
            check(pair == raw[v][0], "共线接缝标签发生变化")
            if all(height(l, x[:2]) != 0 for i in pair for l in planes[i]):
                lines.join(u, v)
        else:
            check(len(ids) == 1, "真交段局部分支数不符")
    parts = defaultdict(list)
    for j, (_, data) in enumerate(raw):
        parts[lines.root(j)].append(data)
    core_ids = [[lines.root(i) for i in triple] for triple in complete.values()]
    return flat, parts, core_ids


def point_pair(data, x, hs, cells):
    q, i, p, v = data[0]
    path = cells[q][1]
    base = sum(len(t) for _, t in cells[:q])
    for index in p, v:
        y = path[index-base]
        if x[:2] != y:
            yield y+(height(hs[i], y),)


def rank(cells, size, patches, active):
    # 直接在剖分上数顶点、边和面，保留共点而不共扇区的多份副本。
    corners = Partition(size)
    faces = Partition(len(cells))
    incidence = sum(len(cells[q][1]) for q in active)
    vertices = incidence
    edge_count = incidence
    for (q, _, a, b), (s, _, u, v) in patches:
        check((q in active) == (s in active), "配对丢失一岸")
        if q in active:
            for f, g in ((a, u), (b, v)):
                vertices -= int(corners.root(f) != corners.root(g))
                corners.join(f, g)
            edge_count -= 1
            faces.join(q, s)
    components = len({faces.root(q) for q in active})
    return components-vertices+edge_count-len(active), components, faces


def audit(rng, instance, sign, total):
    hs, cells, edges, size, planes, triples = instance
    flat, seams, cores = identify(hs, cells, edges, planes, sign)
    check(len(cores) == triples, "真三重交与开边链环登记不符")
    every = set(range(len(cells)))
    _, _, pieces = rank(cells, size, flat, every)
    for cut in (0, 1, 2, 3, 4):
        chosen = {s for s in seams if rng.randrange(4) < cut}
        pairs = [edge for s in chosen for edge in seams[s]]
        used = {pieces.root(q) for e in pairs for q, _, _, _ in e}
        active = {q for q in every if pieces.root(q) in used}
        h, count, _ = rank(cells, size, flat, active)
        betti, components, _ = rank(cells, size, flat+pairs, active)
        graph = Partition(len(cells))
        for s in chosen:
            mates = {tuple(sorted(pieces.root(q) for q, _, _, _ in e)) for e in seams[s]}
            check(len(mates) == 1, "同一开接缝接到了不同平面片")
            graph.join(*mates.pop())
        c = len({graph.root(q) for q in used})
        check(count == len(used) and c == components, "开接缝图分支数有误")
        links = sum(all(j in chosen for j in core) for core in cores)
        cycles = len(chosen)-count+c
        check(betti == h+cycles-links and min(h, cycles, betti) >= 0,
              "拼合后第一同调与平面孔、图回路及完整链环的计数不符")
        total.update(cases=1, holes=h, cycles=cycles, links=links, betti=betti,
                     partial=int(0 < len(chosen) < len(seams)), joins=len(chosen))


def run():
    tests = example()
    rng = Random(467)
    total = Counter()
    for n in range(3, 11):
        for _ in range(16):
            for _ in range(100):
                try:
                    instance = sections(rng, n)
                except Coincidence:
                    continue
                break
            else:
                raise ArithmeticError("未能取得一般位置数据")
            total.update(inputs=1, triples=instance[-1])
            for sign in (1, -1):
                audit(rng, instance, sign, total)
    check(min(total[k] for k in ("links", "holes", "cycles", "partial")) > 0,
          "有拓扑类型遗漏")
    print("整弦实例", tests["instances"], "切线", tests["tangents"], "真横穿", tests["crossings"])
    print("三角形输入", total["inputs"], "三重交", total["triples"], "开接缝选择", total["cases"],
          "其中部分保留", total["partial"])
    print("拼合", total["joins"], "平面孔", total["holes"], "图回路", total["cycles"],
          "完整链环", total["links"], "第一同调维数", total["betti"])


if __name__ == "__main__":
    run()
