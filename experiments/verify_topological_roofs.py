"""笔记 328–331 的有限核验。方格胶合、递归分块、二核压缩及剖分交叠的逐层计数。"""

from collections import Counter, defaultdict, deque
from fractions import Fraction
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check


def edge(a, b):
    return (a, b) if a < b else (b, a)


def plus(a, d):
    return a[0] + d[0], a[1] + d[1]


def groups(vertices, neighbors):
    unseen = set(vertices)
    while unseen:
        root = unseen.pop()
        part = {root}
        queue = [root]
        while queue:
            for y in neighbors(queue.pop()):
                if y in unseen:
                    unseen.remove(y)
                    part.add(y)
                    queue.append(y)
        yield part


def integers(rows):
    """按连续整数拆成极大区间。"""
    intervals = []
    for i in sorted(rows):
        if not intervals or i-1 not in intervals[-1]:
            intervals.append(set())
        intervals[-1].add(i)
    return intervals


def perimeter(cells, adj):
    return sum(4-len(adj[a] & cells) for a in cells)


def disk(cells, adj, base, direction, counts):
    """沿基边取下整列，对剩余每一片从唯一接缝换向递归。"""
    dx, dy = direction
    side = dy, -dx
    width = len(base)
    p = perimeter(cells, adj)
    counts["圆盘片"] += 1
    check(all(plus(a, (-dx, -dy)) not in adj[a] & cells for a in base), "基边未露出")
    base.sort(key=lambda x: x[0]*dy-x[1]*dx)
    check(all(plus(a, side) == b and b in adj[a] for a, b in zip(base, base[1:])),
          "基边不连续")
    column = {}
    parent = []
    active = dict(enumerate(base))
    runs = cuts = merges = 0
    while active:
        pieces = []
        for i, a in active.items():
            check(a in cells and a not in column, "列重合")
            column[a] = i
            if i-1 not in active or a not in adj[active[i-1]]:
                pieces.append(set())
            pieces[-1].add(i)
        if parent:
            # 逐段核对下一层是否只拆分、不重新合流。
            for q in pieces:
                check(sum(q <= r for r in parent) == 1, "上层行段重新合流")
                merges += 1
            for r in parent:
                children = [q for q in pieces if q <= r]
                ends = {v for q in children for v in (min(q), max(q)+1)}
                cuts += len(ends - {min(r), max(r)+1})
        runs += len(pieces)
        parent = pieces
        active = {i: plus(a, direction) for i, a in active.items()
                  if plus(a, direction) in adj[a] & cells}
    tile = set(column)
    check(perimeter(tile, adj) == 2*(runs+width), "行段与周长不匹配")
    check(cuts <= 2*merges, "每个子段至多两刀")
    counts["行段"] += runs
    counts["合并"] += merges
    counts["拆分上界"] += cuts+width
    total = width
    length = perimeter(tile, adj)
    for part in groups(cells-tile, adj.__getitem__):
        joint = [(a, b) for a in part for b in adj[a] & tile]
        dirs = {(a[0]-b[0], a[1]-b[1]) for a, b in joint}
        check(len(dirs) == 1 and next(iter(dirs)) in (side, (-dy, dx)), "非单一侧窗")
        check(len({column[b] for a, b in joint}) == 1, "侧窗跨越多列")
        total2, length2 = disk(part, adj, [a for a, _ in joint], next(iter(dirs)), counts)
        total += total2
        length += length2
    check(total <= p-width and length == p+2*(total-width), "递归周长超额")
    return total, length


def strips(cells, adj):
    columns = list(groups(cells, lambda a: [b for b in adj[a] if b[0] == a[0]]))
    which = {a: i for i, col in enumerate(columns) for a in col}
    seams = defaultdict(set)
    for x, y in cells:
        q = x+1, y
        if q in adj[x, y] and q in cells:
            seams[which[x, y], which[q]].add(y)
    links = [(i, j, rows) for (i, j), ys in seams.items() for rows in integers(ys)]
    incidence = [set() for _ in columns]
    for a, (i, j, _) in enumerate(links):
        incidence[i].add(a)
        incidence[j].add(a)
    return columns, links, incidence


def verify_patch(cells, adj, counts):
    p = perimeter(cells, adj)
    cols, links, inc = strips(cells, adj)
    v = len(cols)
    allcols = set(range(v))
    rank = len(links)-v+1
    # 用每个方格右上角的四条胶合独立重算内点及欧拉示性数。
    inside = 0
    for x, y in cells:
        a, b, c, d = (x, y), (x+1, y), (x+1, y+1), (x, y+1)
        if b in adj[a] and d in adj[a] and c in adj[b] and c in adj[d]:
            inside += 1
    check(rank == 1-len(cells)+(4*len(cells)-p)//2-inside, "欧拉计数不等")
    counts["连通图"] += 1
    counts["独立回路"] += rank
    check(p >= 2*v and rank >= 0, "列数或回路数错误")
    if rank == 0:
        disk(cells, adj, [min(cells)], (1, 0), counts)
        return

    def other(i, a):
        l, r, _ = links[a]
        return l+r-i

    core = set(allcols)
    deg = list(map(len, inc))
    pending = deque(i for i in core if deg[i] < 2)
    while pending:
        i = pending.popleft()
        core.remove(i)
        for a in inc[i]:
            j = other(i, a)
            if j in core:
                deg[j] -= 1
                if deg[j] == 1:
                    pending.append(j)
    around = {i: {a for a in inc[i] if other(i, a) in core} for i in core}
    marked = {i for i in core if deg[i] > 2} or {min(core)}
    check(sum(len(around[i]) for i in marked) <= 6*rank, "标出列过多")
    tree = {a for a, (i, j, _) in enumerate(links) if (i in core) != (j in core)}
    length = lambda es: sum(len(links[a][2]) for a in es)
    check(length(tree) <= p, "树的接缝超额")
    bends = {i for i in core-marked if len({links[a][0] == i for a in around[i]}) == 1}
    cuts = set().union(*(around[i] for i in bends))
    old = p+2*length(tree)
    check(length(cuts) <= old, "折返接缝超额")
    counts["折返列"] += len(bends)
    tails = set()
    paths = []
    for block in groups(core-marked-bends, lambda i: [other(i, a) for a in around[i]]):
        ends = [(i, a) for i in block for a in around[i] if other(i, a) in marked]
        check(len(ends) <= 2, "残路径分支")
        if len(ends) < 2:
            tails.update(a for i, a in ends)
            continue
        i, a = ends[0]
        order = []
        intervals = [links[a][2]]
        while i not in marked:
            order.append(i)
            a, = around[i]-{a}
            intervals.append(links[a][2])
            i = other(i, a)
        check(set(order) == block, "路径没有遍历完")
        paths.append((order, intervals))
    check(length(tails) <= old+2*length(cuts), "残树接缝超额")
    height_loss = terminal_cuts = 0
    kept = set().union(*(cols[i] for i in marked))
    for order, intervals in paths:
        common = set.intersection(*intervals)
        lost = sum(2*len(cols[i])-len(intervals[j])-len(intervals[j+1])
                   for j, i in enumerate(order))
        both = len(intervals[0])+len(intervals[-1])-2*len(common)
        check(both <= lost, "贯穿行的损失不等式失败")
        height_loss += lost
        terminal_cuts += both
        counts["路径"] += 1
        counts["非空贯穿"] += bool(common)
        for i in order:
            kept.update(a for a in cols[i] if a[1] in common)
    old += 2*(length(cuts)+length(tails))
    check(height_loss <= old, "分配给路径的边界超额")
    check(len(marked)+len(paths) <= 6*rank, "压缩列过多")
    check(perimeter(kept, adj) <= old+2*(terminal_cuts+2*v), "保留部分周长超额")
    # 切走的集合可沿旧的树接缝重新接回，连通片仍须无圈。
    for part in groups(cells-kept, adj.__getitem__):
        s, l, _ = strips(part, adj)
        check(len(l) == len(s)-1, "被切掉的片有圈")
        disk(part, adj, [min(part)], (1, 0), counts)


def ears(order, rng):
    order = list(order)
    result = set()
    while len(order) >= 4:
        i = rng.randrange(len(order))
        result.add(edge(order[i-1], order[(i+1) % len(order)]))
        del order[i]
    return result


def planar_map(n, red, blue):
    """抛物线上的凸多边形。按弦的真实有理交点排序，独立恢复面。"""
    boundary = {edge(i, (i+1) % n) for i in range(n)}
    chords = red | blue | boundary
    splits = {e: [(e[0], e[0]), (e[1], e[1])] for e in chords}
    ends = {}
    for (a, b), (c, d) in combinations(sorted(chords), 2):
        if a < c < b < d:
            v = n+len(ends)
            x = Fraction(a*b-c*d, a+b-c-d)
            check(c < x < b, "横穿横坐标不在公共区间内")
            splits[a, b].append((x, v))
            splits[c, d].append((x, v))
            ends[v] = [a, c, b, d]
    order = defaultdict(dict)
    for (a, b), points in splits.items():
        points.sort()
        for (_, u), (_, v) in zip(points, points[1:]):
            order[u][b] = v
            order[v][a] = u
    step = {}
    for v, info in order.items():
        targets = sorted(info, key=lambda x: (x-v) % n) if v < n else ends[v]
        for j, t in enumerate(targets):
            step[info[t], v] = v, info[targets[j-1]]
    darts = set(step)
    edges = {edge(a, b) for a, b in darts}
    faces = []
    exterior = 0
    while darts:
        start = cur = next(iter(darts))
        face = []
        while cur in darts:
            darts.remove(cur)
            face.append(cur[0])
            cur = step[cur]
        check(start == cur and len(face) == len(set(face)), "面边界不闭合")
        if all(v < n for v in face) and (face[1]-face[0]) % n == n-1 and len(face) == n:
            exterior += 1
        else:
            faces.append(tuple(face))
    check(exterior == 1 and len(order)-len(edges)+len(faces) == 1, "平面图不满足欧拉公式")
    check(all(3 <= len(f) <= 6 for f in faces), "三角形交叠面边数异常")
    return set(order), edges, faces


def layers(data, marked, boundary_size, counts):
    v0, e0, f0 = data
    vertices = v0-marked
    edges = {e for e in e0 if set(e) <= vertices}
    faces = [f for f in f0 if set(f) <= vertices]
    counts["剥离实例"] += 1
    last = None
    total = 0
    stop = False
    while True:
        adj = {a: set() for a in vertices}
        for a, b in edges:
            adj[a].add(b)
            adj[b].add(a)
        c = sum(1 for _ in groups(vertices, adj.__getitem__))
        chi = len(vertices)-len(edges)+len(faces)
        h = c-chi
        corners = Counter(a for f in faces for a in f)
        exposed = {a for a in vertices if corners[a] < 4}
        counts["孤点"] += sum(not adj[a] for a in vertices)
        counts["长面轮次"] += sum(len(f) > 4 for f in faces)
        counts["层"] += 1
        check(all(len(f) in (4, 6) for f in faces), "普通面没有交替")
        p = 2*len(edges)-sum(map(len, faces))
        s = sum(len(f)-4 for f in faces)
        e00 = sum(a in exposed and b in exposed for a, b in edges)
        e01 = sum((a in exposed) != (b in exposed) for a, b in edges)
        check(min(p, e00) >= len(exposed)-c, "外露边数不足")
        check(4*len(exposed)-2*e00-e01 == p+s+4*chi, "第一条度亏等式错误")
        if last is None:
            h0, p0 = h, p
            check(0 <= h <= len(marked)-boundary_size, "平面回路数错误")
        else:
            h_old, p_old, s_old, old01 = last
            check(h <= h_old, "回路数在剥离时上升")
            check(old01 == p+s+4*chi, "第二条度亏等式错误")
            check(p+s <= p_old-s_old+8*h0, "剥离不等式错误")
        if s <= 16*h0:
            stop = True
        if not stop:
            total += s
        check(total <= 2*p0, "早期长面总费用过高")
        if not vertices:
            return
        last = h, p, s, e01
        check(exposed, "剥离停在非空复形")
        vertices = vertices-exposed
        edges = {e for e in edges if set(e) <= vertices}
        faces = [f for f in faces if set(f) <= vertices]


def grids(rng, counts, deep):
    # 一组枚举所有留格方式，另一组保留全部格而枚举所有配对方式。
    for w, h, full in ((4, 4 if deep else 3, True), (3, 3, False)):
        board = list(product(range(w), range(h)))
        pairs = [(a, plus(a, d)) for a in board for d in [(1, 0), (0, 1)] if plus(a, d) in board]
        for bits in range(int(full), 1 << (len(board) if full else len(pairs))):
            cells = {a for j, a in enumerate(board) if not full or bits & (1 << j)}
            adj = {a: set() for a in cells}
            for j, (a, b) in enumerate(pairs):
                if a in cells and b in cells and (full or bits & (1 << j)):
                    adj[a].add(b)
                    adj[b].add(a)
            for part in groups(cells, adj.__getitem__):
                verify_patch(part, adj, counts)
            counts["方格实例"] += 1
    for j in range(400 if deep else 80):
        n = rng.randrange(6, 18)
        cells = {a for a in product(range(n), repeat=2) if rng.randrange(10) > 0}
        adj = {a: set() for a in cells}
        for a in sorted(cells):
            for d in [(1, 0), (0, 1)]:
                b = plus(a, d)
                if b in cells and rng.randrange(20):
                    adj[a].add(b)
                    adj[b].add(a)
        for part in groups(cells, adj.__getitem__):
            verify_patch(part, adj, counts)
        counts["方格实例"] += 1


def overlays(rng, counts, deep):
    for j in range(280 if deep else 50):
        n = rng.randrange(9, 90 if deep else 45)
        red = ears(range(n), rng)
        blue = ears(range(n), rng)
        if j % 3 == 0:
            red = {(0, i) for i in range(2, n-1)}
            blue = {(i, n-1) for i in range(1, n-2)}
        if j % 3 == 1:
            # 两个同心的交替三角形，向外逐层扩展以加深中间六边形的位置。
            size = rng.randrange(2, 14)
            n = 6*size
            def rounds(shift):
                result = set()
                poly = [(2*i+shift)*size for i in range(3)]
                for j in range(3):
                    a, b = poly[j], poly[(j+1) % 3]
                    result.add(edge(a, b))
                    for t in range(1, size):
                        result.add(edge((a+t) % n, (b-t+1) % n))
                        result.add(edge((a+t) % n, (b-t) % n))
                return result
            red, blue = rounds(0), rounds(1)
        check(len(red) == len(blue) == n-3, "三角剖分对角线数不符")
        data = planar_map(n, red, blue)
        extra = sorted(data[0]-set(range(n)))
        counts["普通交叉"] += len(extra)
        for count in {0, min(2, len(extra)), len(extra)//6}:
            layers(data, set(range(n)) | set(rng.sample(extra, count)), n, counts)


def main():
    from argparse import ArgumentParser
    parser = ArgumentParser(description="核验屋面分块与回路计费")
    parser.add_argument("--deep", action="store_true", help="增加一行方格和有理剖分样本")
    deep = parser.parse_args().deep
    rng = Random(330)
    counts = Counter()
    grids(rng, counts, deep)
    overlays(rng, counts, deep)
    print("方格分块与剥离核验通过")
    for label, value in counts.items():
        print(label, value)


if __name__ == "__main__":
    main()
