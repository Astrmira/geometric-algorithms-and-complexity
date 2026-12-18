"""笔记 536–539。用有理截痕、等高配对和逐分支欧拉计数核对完整截面切割。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations
from random import Random

from verify_actual_triangle_surfaces import (
    Coincidence, Partition, bisect, charts, check, diff, facets, height, inside, sample,
)


def room():
    return [(Q(x)+Q(1, 61), Q(y)+Q(1, 79)) for x, y in ((-32, -38), (39, -38), (39, 31), (-32, 31))]


def clip(poly):
    for h in ((-1, 0, -32), (1, 0, -39), (0, -1, -38), (0, 1, -31)):
        cells, _ = bisect(poly, h)
        poly = next((c for c in cells if sum(height(h, p) for p in c) < 0), None)
        if poly is None:
            return None
    return poly


def events(active, hs):
    # 两张板可能在同一条裁剪平面上同时结束，端点只计一次。
    ends = {}
    double = 0
    for i, j in combinations(range(len(active)), 2):
        hits = Counter()
        for a, b in ((i, j), (j, i)):
            _, cut = bisect(active[a], diff(hs[a], hs[b]))
            for p in cut:
                if inside(active[b], p) >= 0:
                    hits[p] += 1
        if hits:
            if len(hits) != 2:
                raise Coincidence
            double += sum(n == 2 for n in hits.values())
            ends[i, j] = list(hits)
    triples = set()
    for i, j, k in combinations(range(len(active)), 3):
        a, b, c = diff(hs[i], hs[j])
        d, e, f = diff(hs[i], hs[k])
        if a*e == b*d:
            raise Coincidence
        p = Q(b*f-c*e, a*e-b*d), Q(c*d-a*f, a*e-b*d)
        m = min(inside(active[t], p) for t in (i, j, k))
        if m == 0:
            raise Coincidence
        if m > 0:
            triples.add(p+(height(hs[i], p),))
    return ends, triples, double


def topology(hs, cells, pairs, n, sign, passive):
    # 保留所有细分，先不切被动截面，再逐批取消截面两岸的接合。
    corners = Partition(n)
    parts = Partition(len(cells))
    boundary = []
    glued = []
    at = {}
    for (a, b), sides in pairs.items():
        for q, i, v, w in sides:
            at[v] = (a, i, q)
            at[w] = (b, i, q)
        if len(sides) == 1:
            boundary.extend(sides)
            continue
        if len(sides) == 4:
            used = []
            for side in sides:
                q, i, v, w = side
                j = next(t for _, t, _, _ in sides if t != i)
                z = sum(height(diff(hs[i], hs[j]), p) for p in cells[q][1])
                check(z != 0, "真交段两侧的高度关系不确定")
                (used if sign*z < 0 else boundary).append(side)
            sides = used
        elif any(height(h, a) == a[2] and height(h, b) == b[2] for h in passive):
            boundary.extend(sides)
            continue
        check(len(sides) == 2, "一次接合的面侧数不为二")
        (q, _, x, y), (r, _, z, w) = sides
        corners.join(x, z)
        corners.join(y, w)
        parts.join(q, r)
        glued.append(q)
    labels = [parts.root(i) for i in range(len(cells))]
    chi = Counter(labels)
    for q in glued:
        chi[labels[q]] -= 1
    degree = Counter()
    for q, _, v, w in boundary:
        chi[labels[q]] -= 1
        degree[corners.root(v)] += 1
        degree[corners.root(w)] += 1
    check(set(degree.values()) == {2}, "切口边界不是若干闭圈")
    sector = defaultdict(set)
    for i in range(n):
        sector[corners.root(i)].add(at[i][1])
    marks = {}
    for v, incident in sector.items():
        point, _, q = at[v]
        chi[labels[q]] += 1
        if len(incident) == 3 and v not in degree:
            check(point not in marks, "同一活跃三重交给了两次内圈")
            marks[point] = labels[q]
    check(all(c <= 1 for c in chi.values()), "分支的欧拉示性数大于一")
    return labels, chi, marks


def run_one(active, support, cuts, stats, case="一般"):
    ends, triples, double = events(active, support)
    hs = support + cuts
    pieces = facets(active, hs, ends)
    edges, n = charts(active, hs, pieces)
    local = Counter({"输入": 1, "活跃相交对": len(ends), "活跃三重交": len(triples),
                     "同时裁出的交段端点": double, "被动截面": len(cuts)})
    for sign in (1, -1):
        base, before, marks = topology(hs, pieces, edges, n, sign, [])
        check(set(marks) == triples, "独立求出的三重交与内圈不一致")
        check(sum(1-v for v in before.values()) <= 2*len(ends), "初始转角界失败")
        anchors = Counter(marks.values())
        for k in range(1, len(cuts)+1):
            now, after, _ = topology(hs, pieces, edges, n, sign, cuts[:k])
            origin = {}
            for a, b in zip(now, base):
                check(origin.setdefault(a, b) == b, "被动切口合并了原分支")
            loss = Counter()
            for a, v in after.items():
                loss[origin[a]] += max(0, -v)
            for a, v in before.items():
                check(loss[a] <= max(0, -v)+anchors[a], "超出首个回路的部分超过标记预算")
                if loss[a] > max(0, -v):
                    local["负欧拉量严格增加"] += 1
            local["两端及前缀"] += 1
            local["切后分支"] += len(after)
            local["秩一分支"] += sum(v == 0 for v in after.values())
            local["多回路分支"] += sum(v < 0 for v in after.values())
            if sign == 1 and case == "嵌套":
                check(sum(v == 0 for v in after.values()) >= k, "嵌套闭截面没有产生足够多的圆环")
            if sign == 1 and case == "双孔":
                check(max(loss.values()) >= k-1, "分离的闭截面没有在同一分支制造孔")
    stats.update(local)


def main():
    totals = Counter()
    run_one([room() for _ in range(3)], [(1, 0, 0), (0, 1, 0), (-1, -1, 0)],
            [(0, 0, -i) for i in range(1, 13)], totals, "嵌套")
    run_one([room() for _ in range(4)], [(1, 0, 4), (-1, 0, 4), (0, 1, 0), (0, -1, 0)],
            [(Q(1, 3), 0, 1), (Q(-1, 3), 0, 1)], totals, "双孔")
    rng = Random(537)
    for _ in range(120):
        for attempt in range(80):
            try:
                m = rng.randrange(2, 8)
                tris, hs = sample(rng, m+4)
                active = []
                support = []
                for t, h in zip(tris[:m], hs[:m]):
                    poly = clip(t)
                    if poly:
                        active.append(poly)
                        support.append(h)
                if len(active) < 2:
                    continue
                run_one(active, support, hs[m:], totals)
            except Coincidence:
                continue
            break
        else:
            raise AssertionError("未能避开偶然退化")
    print("活跃屋面与完整被动截面的分支预算核对通过", dict(totals))


if __name__ == "__main__":
    main()
