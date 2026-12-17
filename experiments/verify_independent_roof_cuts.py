"""笔记 340–343。核对直通插值、两端独立取壳及合组开缝的费用。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random

from verify_actual_triangle_surfaces import Partition, det
from verify_coupled_roof_heights import solve
from verify_local_cuttings import check


def supporting(points, h):
    """枚举所有上支撑平面，使用有理数系数。"""
    planes = set()
    for p, q, r in combinations(points, 3):
        d = det(p, q, r)
        if not d:
            continue
        a = Q((h[q]-h[p])*(r[1]-p[1])-(h[r]-h[p])*(q[1]-p[1]), d)
        b = Q((h[r]-h[p])*(q[0]-p[0])-(h[q]-h[p])*(r[0]-p[0]), d)
        z = h[p]-a*p[0]-b*p[1]
        if all(a*x+b*y+z >= h[x, y] for x, y in points):
            planes.add((a, b, z))
    check(planes, "未找到上支撑平面")
    return planes


def roof(planes, p):
    return min(a*p[0]+b*p[1]+d for a, b, d in planes)


def midpoint(p, q):
    return Q(p[0]+q[0], 2), Q(p[1]+q[1], 2)


def options_for(rects, marks):
    rules = defaultdict(set)
    sides, nodes = [], set()
    for l, r, b, t in rects:
        lines = []
        for axis, pos in ((0, l), (0, r), (1, b), (1, t)):
            ps = sorted(p for p in marks if p[axis] == pos and l <= p[0] <= r and b <= p[1] <= t)
            for x, y, z in zip(ps, ps[1:], ps[2:]):
                d = Q(y[1-axis]-x[1-axis], z[1-axis]-x[1-axis])
                rules[y].add(((x, 1-d), (z, d)))
            lines.append(ps)
            nodes.update(ps)
        sides.append(lines)
    # 十字接头的直通线可能分属不同格，另把两侧射线接回。
    ring = defaultdict(set)
    for lines in sides:
        for ps in lines:
            for p, q in zip(ps, ps[1:]):
                ring[p].add(q)
                ring[q].add(p)
    for p in nodes:
        for x, z in combinations(sorted(ring[p]), 2):
            if det(x, p, z) == 0:
                j = int(x[0] == z[0])
                d = Q(p[j]-x[j], z[j]-x[j])
                check(0 < d < 1, "同向射线上存在两个近邻")
                rules[p].add(((x, 1-d), (z, d)))
    return {p: sorted(row) for p, row in rules.items()}, sides, nodes


def ordinate(p, tilt):
    x, y = p
    return Q(1200+tilt*(3*x-5*y)-(x*x if tilt == 1 else 0)-y*y)


def prepare(rects, marks, axis, size, rng, total):
    tilt = 1 if axis == 0 else -1
    old, _, nodes = options_for(rects, marks)
    fixed = {p: ordinate(p, tilt) for p in nodes if 0 in p or size in p}
    free = sorted(nodes-set(fixed))
    check(all(1 <= len(old[p]) <= 2 for p in free), "内部点的直通方向数不对")
    values, _ = solve(free, old, fixed, rng)
    total.update(free=len(free), two=sum(len(old[p]) == 2 for p in free))
    # 上端纵向只在横行边界换斜率，下端横向仿射，故各自沿所选切口仿射。
    # 仅在本侧画切口。两侧分点名单无需统一。
    cuts, add = [], set()
    for l, r, b, t in rects:
        width = (r-l, t-b)[axis]
        k = rng.randrange(1, width)
        x, y = l+k, b+k
        p, q = ((x, b), (x, t)) if axis == 0 else ((l, y), (r, y))
        cuts.append((p, q))
        add.update((p, q))
    opts, polys, now = options_for(rects, marks | add)
    pinned = {p: ordinate(p, tilt) for p in now if 0 in p or size in p or p in add}
    updated, _ = solve(sorted(now-set(pinned)), opts, pinned, rng)
    check(all(values[p] <= updated[p] <= ordinate(p, tilt) for p in nodes), "加入切口后原值越界")
    total["raised"] += sum(updated[p] > values[p] and p not in add for p in nodes)
    out = []
    for lines, cut in zip(polys, cuts):
        points = sorted(set(p for ps in lines for p in ps))
        planes = supporting(points, updated)
        for ps in lines:
            check(all(roof(planes, p) == updated[p] for p in ps), "上壳丢失了墙边顶点")
            for p, q in zip(ps, ps[1:]):
                check(roof(planes, midpoint(p, q)) == (updated[p]+updated[q])/2, "沿格边的插值不一致")
        p, q = cut
        check(roof(planes, midpoint(p, q)) == (updated[p]+updated[q])/2, "切口未保持原屋面高度")
        out.append((planes, cut))
        total.update(patches=1, planes=len(planes))
    return out


def heights(rng, total):
    for it in range(24):
        size = 8
        rects = []
        for y in range(0, size, 4):
            x = 4 if it % 2 == 0 else rng.randrange(2, 7)
            rects.extend([(0, x, y, y+4), (x, size, y, y+4)])
        marks = {(x, y) for l, r, b, t in rects for x, y in product((l, r), (b, t))}
        top = prepare(rects, marks, 0, size, rng, total)
        lower = prepare(rects, marks, 1, size, rng, total)
        for (pl, (p, q)), (ql, (r, s)) in zip(top, lower):
            xy = (p[0], r[1])
            check(roof(pl, xy) >= -roof(ql, xy), "两端取壳后交叉")
            total["cross"] += 1
    check(total["raised"] > 0 and total["two"] > 0, "未覆盖联动抬高和十字接头")


def graph_data(faces):
    banks, adj = defaultdict(list), defaultdict(set)
    for f, triangle in enumerate(faces):
        for j in range(3):
            a, b = triangle[j], triangle[(j+1) % 3]
            p, q = 3*f+j, 3*f+(j+1) % 3
            if b < a:
                a, b, p, q = b, a, q, p
            banks[a, b].append((f, p, q))
    for labels in banks.values():
        check(1 <= len(labels) <= 2, "小边入射数不对")
        if len(labels) == 2:
            (i, _, _), (j, _, _) = labels
            adj[i].add(j)
            adj[j].add(i)
    return banks, adj


def coalesce(adj, q, rng):
    """随机初分，收缩后按树自下而上合并。"""
    left, groups, owner = set(adj), [], {}
    while left:
        seed = rng.choice(sorted(left))
        s = {seed}
        left.remove(seed)
        while len(s) < q:
            options = sorted(set().union(*(adj[v] for v in s)) & left)
            if not options or rng.randrange(3) == 0:
                break
            p = rng.choice(options)
            s.add(p)
            left.remove(p)
        for p in s:
            owner[p] = len(groups)
        groups.append(s)
    new = {i: {owner[y] for z in group for y in adj[z]}-{i} for i, group in enumerate(groups)}
    root = rng.choice(list(new))
    tree = [root]
    parent = {root: None}
    for x in tree:
        for y in sorted(new[x]):
            if y not in parent:
                parent[y] = x
                tree.append(y)
    check(len(tree) == len(new), "输入对偶图不连通")
    answer, where = [], {}
    for x in reversed(tree):
        p = parent[x]
        if len(groups[x]) >= q or p is None:
            for i in groups[x]:
                where[i] = len(answer)
            answer.append(groups[x])
        else:
            groups[p].update(groups[x])
    for part in answer:
        check(len(part) <= q+3*q*q, "分组合并后过大")
        seen = {min(part)}
        todo = list(seen)
        for x in todo:
            for v in sorted((adj[x] & part)-seen):
                seen.add(v)
                todo.append(v)
        check(seen == part, "分组合并后不连通")
    check((len(answer)-1)*q <= len(adj), "新增组数超出预算")
    return owner, where, len(answer)


def glue(count, banks, labels):
    corners = Partition(count*3)
    regions = Partition(count)
    cut, edge_count = Counter(), 0
    boundary = set()
    for (a, b), entries in banks.items():
        edge_count += 1
        if len(entries) == 1:
            boundary.update([a, b])
            continue
        (i, p, t), (j, u, v) = entries
        if labels[i] != labels[j]:
            cut.update([a, b])
            edge_count += 1
            continue
        corners.join(p, u)
        corners.join(t, v)
        regions.join(i, j)
    d = sum(cut.values())//2
    return (regions.number(), corners.number()-edge_count+count, d,
            {a: m for a, m in cut.items() if a not in boundary})


def topology(rng, total):
    from verify_roof_path_ranks import periodic
    for n in range(4, 14):
        for cylinder in (True, False):
            tris = []
            for a, b, c, d in periodic(n, cylinder):
                tris.extend([(a, b, c), (c, d, a)])
            banks, adj = graph_data(tris)
            _, chi, _, _ = glue(len(tris), banks, [0]*len(tris))
            check(chi == (0 if cylinder else -1), "初始曲面示性数不对")
            for q in range(2, 14):
                old, final, groups = coalesce(adj, q, rng)
                _, _, before, _ = glue(len(tris), banks, old)
                c, e, cuts, interior = glue(len(tris), banks, final)
                check(c == groups and cuts <= before, "组数或切边预算不对")
                check(all(k > 1 for k in interior.values()), "内部出现单一切口端点")
                check(e-chi == cuts-len(interior) >= 0, "切开后的示性数变化错误")
                check((c-e-1+chi)*q <= len(tris), "合并后回路增量超过预算")
                total.update(group_tests=1, cuts=cuts, internal=len(interior), groups=c)


if __name__ == "__main__":
    counts = Counter()
    gen = Random(340)
    heights(gen, counts)
    topology(gen, counts)
    print("自由点", counts["free"], "十字接头", counts["two"], "间接抬高", counts["raised"])
    print("凸壳", counts["patches"], "支撑平面", counts["planes"], "上下切口横穿", counts["cross"])
    print("开缝实例", counts["group_tests"], "连通组", counts["groups"],
          "保留切边", counts["cuts"], "内部切口点", counts["internal"])
