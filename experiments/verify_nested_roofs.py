"""笔记 203–207 的小网格穷举及多轮倾斜四边形有理数检查。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from random import Random

from verify_local_cuttings import check, subsets
from verify_rectangular_caps import add, area_and_integral, edge, eval_at, meet, parts, sequence, surfaces


def board(w, h, holes):
    cells = set(product(range(w), range(h))) - holes
    at = Counter(add(c, d) for c in cells for d in product(range(2), repeat=2))
    defects = {v for v, k in at.items() if k < 4}
    sides = defaultdict(list)
    for i, j in cells:
        loop = ((i, j), (i+1, j), (i+1, j+1), (i, j+1))
        for x, y in zip(loop, loop[1:]+loop[:1]):
            sides[edge(x, y)].append((i, j))
    boundary = {e for e in sides if len(sides[e]) == 1}
    blue = {}
    for x, y in sorted(sides):
        if (x, y) in boundary or x[1] != y[1]:
            continue
        prev = ((x[0]-1, x[1]), x)
        # 同一直线跨越缺口可以提前断开，相遇的各条蓝线仍然互异。
        blue[x, y] = blue[prev] if x not in defects and prev in blue else x
    return cells, defects, sides, boundary, blue


def red_rays(board_data, selected):
    cells, defects, sides, _, blue = board_data
    red = set()
    for p in defects:
        for step in (-1, 1):
            v = p
            while True:
                x = add(v, (0, step))
                k = edge(x, v)
                if k not in sides:
                    break
                red.add(k)
                if x in defects:
                    break
                if blue[x, add(x, (1, 0))] in selected:
                    break
                v = x
    return red


def split(board_data, red, selected):
    cells, defects, sides, boundary, blue = board_data
    cuts = boundary | red | {k for k, name in blue.items() if name in selected}
    adj = {c: [] for c in cells}
    for k in sides.keys()-cuts:
        a, b = sides[k]
        adj[a].append(b)
        adj[b].append(a)
    owner = {}
    for c in sorted(cells):
        if c in owner:
            continue
        stack, block = [c], {c}
        while stack:
            p = stack.pop()
            stack.extend(x for x in adj[p] if x not in block)
            block.update(adj[p])
        x, y = zip(*block)
        box = min(x), max(x)+1, min(y), max(y)+1
        check(len(block) == (box[1]-box[0])*(box[3]-box[2]), "沿红线延长后存在不完整块")
        for p in block:
            owner[p] = box
    for k in cuts-boundary:
        a, b = sides[k]
        check(owner[a] != owner[b], "切口留在一个矩形的开内部")
    return owner


def compare(data, older, newer, counts):
    previous, walls = older
    current, changes = newer
    check(changes <= walls, "撤线顺序有误")
    old_cuts, new_cuts = red_rays(data, walls), red_rays(data, changes)
    check(old_cuts <= new_cuts, "有旧红线消失")
    common = split(data, new_cuts, walls)
    for q in set(common.values()):
        p = q[0], q[2]
        u, v = previous[p], current[p]
        check(q[:2] == v[:2] and u[0] <= q[0] < q[1] <= u[1], "旧蓝带没有横贯整个新块")
        check(q[2:] == u[2:] and v[2] <= q[2] < q[3] <= v[3], "旧蓝带竖直方向截断")
        counts["公共块"] += 1
    counts["相邻轮"] += 1


def exhaustive(counts):
    for holes in subsets(list(product((1, 2), repeat=2))):
        data = board(4, 4, set(holes))
        blue = sorted(set(data[4].values()))
        views = {}
        for s in subsets(blue):
            walls = frozenset(s)
            blocks = split(data, red_rays(data, walls), walls)
            views[walls] = blocks, walls
            counts["单轮"] += 1
            if not s:
                t = sum(q[1]-q[0] for q in set(blocks.values()))
                b = sum(x[1] == y[1] for x, y in data[3])
                check(2*t == b, "最终红带未按蓝边界结清")
            if len(s) == len(blue):
                check(all(q[3]-q[2] == 1 for q in blocks.values()), "全选时一块有多条蓝带")
        for s, old in views.items():
            for t in subsets(tuple(s)):
                compare(data, old, views[frozenset(t)], counts)


def audit_grid(rng, counts):
    w, h = 7, 9
    holes = set(rng.sample(list(product(range(1, w-1), range(1, h-1))), 4))
    data = board(w, h, holes)
    red, blue = sequence(rng, w, True), sequence(rng, h, True)
    points = {(i, j): meet(a, b) for i, a in enumerate(red) for j, b in enumerate(blue)}
    def truth(p):
        return F(3)+sum(min(0, u+v*p[0]-p[1]) for u, v in blue[1:-1])
    def corners(q):
        a, b, c, d = q
        return [points[i] for i in ((a, c), (b, c), (b, d), (a, d))]
    def integral(q, planes):
        return sum(area_and_integral(poly, lambda p: eval_at(f, p))[1]
                   for poly, f in parts(corners(q), planes[0], planes[-1], True))

    def layer(q, old, new):
        # 先沿两张上壳的对角分别裁剪，再积分交集上的高度差。
        total = F(0)
        for poly, f in parts(corners(q), old[0], old[-1], True):
            for sub, g in parts(poly, new[0], new[-1], True):
                def gap(p):
                    return eval_at(f, p)-eval_at(g, p)
                check(all(gap(x) >= 0 for x in sub), "后一轮上壳超过前一轮")
                total += area_and_integral(sub, gap)[1]
                counts["逐层裁剪"] += 1
        return total

    active = frozenset(data[4].values())
    previous = split(data, red_rays(data, active), active)
    before = {q: surfaces(corners(q), truth, True) for q in set(previous.values())}
    initial = sum(integral(q, planes) for q, planes in before.items())
    removed = F(0)
    for step in range(5):
        now = frozenset(x for x in sorted(active) if step < 4 and rng.randrange(2))
        red_cuts = red_rays(data, now)
        current = split(data, red_cuts, now)
        compare(data, (previous, active), (current, now), counts)
        after = {q: surfaces(corners(q), truth, True) for q in set(current.values())}
        common = split(data, red_cuts, active)
        pieces = defaultdict(set)
        for q in set(common.values()):
            p = q[0], q[2]
            v, u = current[p], previous[p]
            removed += layer(q, before[u], after[v])
            pieces[v].add(u)
            counts["旧面被截窄"] += int(q[:2] != u[:2])
        for v, strips in pieces.items():
            # 任一旧上壳片都是此次整个块的上支撑。
            for u in strips:
                for p in corners(v):
                    check(all(eval_at(f, p) >= truth(p) for f in before[u]),
                          "旧片不是整个新块的上支撑")
            counts["多带叠合"] += len(strips) >= 2
        current_total = sum(integral(q, planes) for q, planes in after.items())
        check(initial == removed+current_total, "分层取出体积之和与最终上壳不符")
        counts["体积恒等"] += 1
        active, previous, before = now, current, after


def thinning(counts):
    # 每一位置独立取三种状态，完整枚举前一轮已有的线和本轮留下的线。
    for k in range(1, 8):
        for old_p in (F(1, 2), F(1, 4), F(1, 8)):
            probs = 1-old_p, old_p/2, old_p/2
            average = F(0)
            for seq in product(range(3), repeat=k):
                weight = F(1)
                hits = 0
                live = True
                for x in seq:
                    weight *= probs[x]
                    if live:
                        hits += int(x != 0)
                        live = x != 2
                average += hits*weight
                counts["沿线状态"] += 1
            check(average == 2*(1-(1-old_p/2)**k) <= 2, "红线遇到旧蓝线的次数估计错误")


def main():
    rng = Random(203207)
    counts = Counter()
    exhaustive(counts)
    thinning(counts)
    for _ in range(14):
        audit_grid(rng, counts)
    for key in ("旧面被截窄", "多带叠合", "体积恒等"):
        check(counts[key] > 0, "未覆盖"+key)
    print("单向延伸及多轮上壳的精确核验通过")
    print("，".join(f"{key} {v}" for key, v in sorted(counts.items())))


if __name__ == "__main__":
    main()
