"""用整数及有理数核验 315–319 的圆盘分层、最小平方负载和嵌套取样。"""

from collections import Counter, defaultdict, deque
from fractions import Fraction as F
from itertools import combinations
from math import prod
from random import Random

from verify_local_cuttings import check
from verify_weighted_chord_routing import alternate, degree, energy, pair


def min_triangulation(k, cost):
    """用指定边权求含周界的最小费用，重建对角线集合。"""
    value = {}
    arg = {}
    for width in range(1, k):
        for a in range(k - width):
            b = a + width
            v, i = min(((value[a, i] + value[i, b], i) for i in range(a + 1, b)),
                       default=(0, None))
            value[a, b], arg[a, b] = v + cost[a, b], i
    edges = set()
    stack = [(0, k - 1)]
    while stack:
        a, b = stack.pop()
        edges.add((a, b))
        i = arg[a, b]
        if i is not None:
            stack.extend([(a, i), (i, b)])
    check(len(edges) == 2 * k - 3, "剖分边数不合")
    check(sum(cost[e] for e in edges) == value[0, k - 1], "最小费用重建不合")
    return value[0, k - 1], edges


def square_tests(rng, stats):
    """以弦端位于第 i 与 i+1 个顶点之间的边为第 i 个叶子。"""
    def test(k, graph):
        cost = {}
        for l, r in combinations(range(k), 2):
            f = sum(w for (a, b), w in graph.items() if (l <= a < r) != (l <= b < r))
            cost[l, r] = f * f
        val, chosen = min_triangulation(k, cost)
        leaves = sum(x * x for x in degree(graph, k))
        cross = energy(graph)
        check(val >= max(leaves, 2 * cross), "交替下界失败")
        check(val <= 32 * (leaves + cross), "本组数据超出有限核验范围")
        loads = Counter()
        for i, j, t in combinations(range(k), 3):
            es = {(i, j), (i, t), (j, t)}
            if es <= chosen:
                for a, b in graph:
                    if any((l <= a < r) != (l <= b < r) for l, r in es):
                        loads[i, j, t] += graph[a, b]
        total = sum(v * v for v in loads.values())
        check(val <= 4 * total <= 6 * val, "三度点处平方负载不合")
        stats["有序弦表"] += 1
    for k in range(3, 7):
        pairs = list(combinations(range(k), 2))
        for mask in range(1 << len(pairs)):
            test(k, {e: 1 for i, e in enumerate(pairs) if mask >> i & 1})
    for k in range(7, 29):
        for _ in range(8):
            test(k, {e: rng.randrange(1, 20) ** 2 for e in combinations(range(k), 2)
                     if rng.random() < .37})


def rings(sizes, rng):
    """各圈可骤然缩小或张开，以检查短闭曲线和长条区域。"""
    faces = []
    n = sizes[0]
    prev = list(range(n))
    for width in sizes[1:]:
        nxt = list(range(n, n + width))
        n += width
        m, a, b = len(prev), 0, 0
        while a < m or b < width:
            if b == width or (a < m and (a + 1) * width <= (b + 1) * m):
                faces.append((prev[a % m], prev[(a + 1) % m], nxt[b % width]))
                a += 1
            else:
                faces.append((prev[a % m], nxt[b % width], nxt[(b + 1) % width]))
                b += 1
        shift = rng.randrange(width)
        prev = nxt[shift:] + nxt[:shift]
    for i in range(len(prev)):
        faces.append((prev[i - 1], prev[i], n))
    return faces, n + 1


def skeleton(faces):
    g = defaultdict(set)
    for abc in faces:
        for u, v in combinations(abc, 2):
            g[u].add(v)
            g[v].add(u)
    return g


def bfs(g, sources, allowed=None):
    dis, root = {}, {}
    for a, group in sources.items():
        for v in group:
            check(v not in dis, "分区种子不互异")
            dis[v] = 0
            root[v] = a
    q = deque(dis)
    while q:
        u = q.popleft()
        for v in g[u]:
            if v not in dis and (allowed is None or v in allowed):
                dis[v] = dis[u] + 1
                root[v] = root[u]
                q.append(v)
    return dis, root


def components(g, nodes):
    pool = set(nodes)
    while pool:
        a = pool.pop()
        comp = {a}
        q = [a]
        while q:
            for v in g[q.pop()]:
                if v in pool:
                    pool.remove(v)
                    comp.add(v)
                    q.append(v)
        yield comp


def disk_test(sizes, marks, rng, stats):
    """直接从各层的高侧图取种子，验证边界归属、压缩图与原图距离。"""
    faces, nxt = rings(sizes, rng)
    old = skeleton(faces)
    k = len(marks)
    dist = [bfs(old, {u: [u]})[0] for u in marks]
    cost = {(i, j): dist[i][marks[j]] ** 2 for i, j in combinations(range(k), 2)}
    low, _ = min_triangulation(k, cost)
    val = len(faces)
    sides = []
    fixed = {u: i for i, u in enumerate(marks)}
    predecessor = {}
    for i, start in enumerate(marks):
        b = (marks[(i + 1) % k] - start) % sizes[0]
        val += b * b
        mesh = {(x, 0): (start + x) % sizes[0] for x in range(b + 1)}
        for y in range(1, b + 1):
            for x in range(b + 1 - y):
                mesh[x, y] = nxt
                nxt += 1
                faces.append((mesh[x, y], mesh[x, y-1], mesh[x+1, y-1]))
                if x:
                    faces.append((mesh[x-1, y], mesh[x, y], mesh[x, y-1]))
        for side, end in [([mesh[0, y] for y in range(b + 1)], i),
                          ([mesh[b-y, y] for y in range(b)], (i + 1) % k)]:
            for u, v in zip(side, side[1:]):
                fixed[v], predecessor[v] = end, u
            sides.append(side)
    g = skeleton(faces)
    check(len(faces) == val, "三角网格面数不合")
    h = bfs(g, {v: [v] for v in marks})[0]
    check(all(h[u] == j for side in sides for j, u in enumerate(side)), "外侧高度不合")
    for i, a in enumerate(marks):
        dis = bfs(g, {a: [a]})[0]
        check(all(dis[b] == dist[i][b] for b in marks), "粘合外侧后改变了指定点距离")
    lengths = Counter()
    for f in faces:
        v = {h[u] for u in f}
        if len(v) > 1:
            check(max(v) - min(v) == 1, "高度跨度错误")
            lengths[max(v)] += 1
    levels, r = [], 1
    while not levels or levels[-1][0] <= max(h.values()):
        levels.append((min(range(r, 2 * r), key=lambda t: lengths[t]), r))
        r *= 2
    check(sum(lengths[t] * r for t, r in levels) <= val, "等高线层费用错误")
    owner = {a: i for i, a in enumerate(marks)}
    for (t, r), (upper, _) in zip(levels, levels[1:]):
        remain = set(g) - owner.keys()
        for group in components(g, remain):
            contact = {v for v in group if h[v] == t}
            if group.isdisjoint(fixed) and 2 * len(contact) < r:
                # 高侧整个连通分支不碰周界且接触点少，检查其高侧也能短路相连。
                check(len(list(components(g, contact))) == 1, "封圈接触点不连通")
                u = min(contact)
                j = owner[next(a for a in g[u] if h[a] == t-1)]
                owner.update(dict.fromkeys(group, j))
                stats["短圈封闭"] += 1
        active = {v for v in g if t <= h[v] < upper and v not in owner}
        seeds = {}
        for side in sides:
            vertices = [v for v in side if v in active]
            if vertices:
                seeds[vertices[0]] = vertices
        cover = {v for pts in seeds.values() for v in pts}
        front = {v for v in active if h[v] == t}
        # 在高侧连通图取极大分离集，与沿游走取点有相同的覆盖半径。
        for v in sorted(front):
            if v not in cover:
                seeds[v] = [v]
                cover.add(v)
            q = {v} if v in seeds else set()
            for _ in range(r - 1):
                q = {x for y in q for x in g[y] if x in front}
                cover |= q
        dis, root = bfs(g, seeds, active)
        check(active == dis.keys() and max(dis.values(), default=0) <= 5 * r, "本层覆盖失败")
        labels = {}
        for v in seeds:
            a = predecessor[v] if v in predecessor else next(x for x in g[v] if h[x] == t-1)
            labels[v] = owner[a]
        owner.update({v: labels[root[v]] for v in active})
        stats["普通区"] += len(seeds)
    check(owner.keys() == g.keys() and all(owner[v] == i for v, i in fixed.items()), "边界归属错误")
    for i in range(k):
        check(len(list(components(g, [v for v in g if owner[v] == i]))) == 1, "同名区域不连通")
    edges = {pair(owner[a], owner[b]) for a in g for b in g[a] if owner[a] != owner[b]}
    check(len(edges) == 2 * k - 3 and not any(alternate(e, f) for e, f in combinations(edges, 2)),
          "压缩图不是指定多边形剖分")
    check(low <= sum(cost[e] for e in edges) <= 128 * val, "本组数据的平方距离费用越界")
    stats["圆盘"] += 1
    stats["三角面"] += val


def signed(line, p):
    a, b, c = line
    return a * p[0] + b * p[1] + c


def clip(poly, line, sign):
    out = []
    if not any(sign * signed(line, v) > 0 for v in poly):
        return out
    for p, q in zip(poly, poly[1:] + poly[:1]):
        a, b = sign * signed(line, p), sign * signed(line, q)
        if a >= 0:
            out.append(p)
        if a * b < 0:
            out.append(tuple(F(u * b - v * a, b - a) for u, v in zip(p, q)))
    return out


def bits(mask):
    return [j for j in range(mask.bit_length()) if mask >> j & 1]


def partition(mask, labels, frame, lookup):
    cells = [frame]
    for i in bits(mask):
        for line in labels[i]:
            cells = [part for poly in cells for sign in [-1, 1]
                     if (part := clip(poly, line, sign))]
    out, count = {}, Counter()
    for poly in cells:
        i = poly.index(min(poly, key=lambda p: p[0] + F(37, 11) * p[1]))
        order = poly[i:] + poly[:i]
        for j in range(1, len(order)-1):
            tri = (order[0], order[j], order[j+1])
            if tri not in lookup:
                tight, conflict, windows, depth = 0, 0, 0, 0
                p = tuple(sum(c) / F(3) for c in zip(*tri))
                for a, planes in enumerate(labels):
                    if all(signed(line, p) > 0 for line in planes):
                        depth |= 1 << a
                    sub = list(tri)
                    for line in planes:
                        vals = [signed(line, x) for x in tri]
                        if 0 in vals:
                            tight |= 1 << a
                        if min(vals) < 0 < max(vals):
                            conflict |= 1 << a
                        sub = clip(sub, line, 1)
                    if sub:
                        windows |= 1 << a
                    for v in tri:
                        if not all(signed(line, v) >= 0 for line in planes) and sub:
                            check(conflict >> a & 1, "非覆盖窗口没有支撑进入开内部")
                lookup[tri] = (tight, conflict, depth, windows)
            out[tri] = lookup[tri]
            tight, conflict, depth, windows = out[tri]
            check(tight & mask == tight and not (conflict & mask), "单层定义或冲突错误")
            check(windows & mask == depth & mask, "入样窗口在开格上覆盖不恒定")
            count[tri[1]] += 1
    check(max(count.values()) <= 4, "固定底边起点受费过多")
    return out


def subsets(n):
    v = n
    while True:
        yield v
        if not v:
            break
        v = (v - 1) & n


def window_test(stats):
    # 三角外框，窗口有一条或两条支撑，包含同一标签触发两条支撑的顶点。
    frame = [(F(0), F(0)), (F(101), F(0)), (F(0), F(101))]
    labels = [[(1, 1, -17)], [(-3, 4, 15)], [(2, -5, 116)], [(-7, 2, 151)],
              [(3, 8, -89), (9, -1, -23)], [(-4, -5, 319)], [(31, 11, -263)],
              [(-2, 17, 9), (13, -9, 86)]]
    walls = [(1, 0, 0), (0, 1, 0), (1, 1, -101)] + sum(labels, [])
    for (a, b, c), (d, e, f), (g, h, i) in combinations(walls, 3):
        check(a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g) != 0, "支撑有三重交")
    weights = [F(1, 2) if i % 3 == 0 else F(1) for i in range(len(labels))]
    size = (1 << len(labels)) - 1
    lookup = {}
    obs = {mask: partition(mask, labels, frame, lookup) for mask in range(size + 1)}
    stats["单层表"] += len(obs)
    for mask, table in obs.items():
        for tri, (tight, conflict, depth, windows) in table.items():
            for sub in subsets(mask ^ tight):
                check(tri in obs[tight | sub], "保留紧支撑后单形消失")
                stats["删样保留"] += 1
        for parent in subsets(mask):
            for tri, (tight, conflict, depth, windows) in table.items():
                # 低阈值仅为使枚举中提前停止与末层结束均出现。
                final = (parent & depth).bit_count() < 2 <= (mask & depth).bit_count()
                if final:
                    hits = [i for i in bits(mask) if all(signed(line, v) >= 0
                                                          for v in tri for line in labels[i])]
                    check(len(hits) >= 2 and sum((parent >> i) & 1 for i in hits) < 2,
                          "嵌套窗口的停止判据错误")
                    stats["本层首次满足"] += 1
                stats["相邻两层单形"] += 1
    # 逐项比较删样与反向补回给出的两个联合分布。
    for s in (1, 2, 4):
        rate = [w / s for w in weights]
        big = {mask: prod(p if mask >> i & 1 else 1-p for i, p in enumerate(rate))
               for mask in range(size+1)}
        for small in range(size+1):
            rem = size ^ small
            thinned = prod(p/2 if small >> i & 1 else 1-p/2 for i, p in enumerate(rate))
            restore = {i: rate[i] / (2-rate[i]) for i in bits(rem)}
            for add in subsets(rem):
                joint = thinned * prod(p if add >> i & 1 else 1-p for i, p in restore.items())
                check(joint == big[small|add] / (1 << (small|add).bit_count()), "删样与反向补回概率不合")
                stats["联合概率"] += 1


def main():
    rng = Random(3182026)
    stats = Counter()
    for _ in range(110):
        lengths = [rng.randrange(3, 28) for _ in range(rng.randrange(2, 26))]
        k = rng.randrange(3, lengths[0]+1)
        disk_test(lengths, sorted(rng.sample(range(lengths[0]), k)), rng, stats)
    for k in [3, 4, 5, 8, 13]:
        disk_test([3*k, 2*k] + [3]*65 + [5*k]*2, list(range(0, 3*k, 3)), rng, stats)
    check(stats["短圈封闭"] > 0, "未实际触发封圈")
    window_test(stats)
    square_tests(rng, stats)
    print("全部整数及有理数核验通过。")
    for name, count in stats.items():
        print(name, count)


if __name__ == "__main__":
    main()
