"""用有理平面排列核对笔记 188–189 中的跨格合并、覆盖行与概率补付。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from random import Random

from verify_slice_separation import check, crossing, height, subsets


def end_points(line):
    return [(x, height(line, x)) for x in line[:2]]


def slit(seg, e, eps):
    h = crossing(seg, e)
    if h is None:
        return [seg]
    a, b, k, v = seg
    check(a < h-eps < h+eps < b, "开缝宽度过大")
    return [(a, h-eps, k, v), (h+eps, b, k, v)]


def reached(lines, e, frame=None):
    # 竖直开间隙在两个相邻开条带里相接，当且仅当临界高度处有正长重叠。
    # 局部时放入作为障碍的参考边，合并时取所有能走到参考边的间隙。
    local = frame is not None
    curves = {**lines, "参考": e} if local else dict(lines)
    a, b = (frame[0][0], frame[0][1]) if local else (-40, 40)
    bottom, top = frame if local else ((a, b, 0, -300), (a, b, 0, 300))
    curves["下"] = bottom
    curves["上"] = top
    critical = {a, b, *(x for ln in curves.values() for x in ln[:2] if a < x < b)}
    vertices = {}
    for (i, f), (j, g) in combinations(curves.items(), 2):
        x = crossing(f, g)
        if x is not None and a < x < b:
            critical.add(x)
            y = height(f, x)
            if not local or height(bottom, x) <= y <= height(top, x):
                vertices[i, j] = (x, y)
    check(len(set(vertices.values())) == len(vertices), "出现未处理的重合交点")
    xs = sorted(critical | {x for x in e[:2] if a < x < b})
    slabs, adjacent, initial, old = [], [], set(), []
    for l, r in zip(xs, xs[1:]):
        mid = (l+r)*F(1, 2)
        order = [i for i, f in curves.items() if f[0] < mid < f[1]
                 and height(bottom, mid) < height(f, mid) < height(top, mid)]
        order.sort(key=lambda i: height(curves[i], mid))
        order = ["下", *order, "上"]
        current = []
        for i, j in zip(order, order[1:]):
            key = len(slabs)
            f, g = curves[i], curves[j]
            slabs.append((l, r, f, g))
            adjacent.append(set())
            current.append(key)
            if local and "参考" in (i, j):
                initial.add(key)
            if not local and e[0] < mid < e[1] and height(f, mid) < height(e, mid) < height(g, mid):
                initial.add(key)
            for prev in old:
                _, _, u, v = slabs[prev]
                if max(height(f, l), height(u, l)) < min(height(g, l), height(v, l)):
                    adjacent[prev].add(key)
                    adjacent[key].add(prev)
        old = current
    check(initial, "没有参考面")
    stack = [min(initial)] if not local else list(initial)
    seen = set(stack)
    while stack:
        s = stack.pop()
        for k in adjacent[s]-seen:
            stack.append(k)
            seen.add(k)
    check(initial <= seen, "各参考段没有合并为同一面")
    found = {}
    for (i, j), (x, y) in vertices.items():
        if i == "参考" or j == "参考":
            continue
        for k in seen:
            left, right, f, g = slabs[k]
            if x in (left, right) and height(f, x) <= y <= height(g, x):
                found[i, j] = (x, y)
                break
    if local:
        for name, x in [("左", a), ("右", b)]:
            for i, f in lines.items():
                y = height(f, x)
                if f[0] < x < f[1] and height(bottom, x) < y < height(top, x):
                    for k in seen:
                        l, r, u, v = slabs[k]
                        if x in (l, r) and height(u, x) <= y <= height(v, x):
                            found[i, name] = (x, y)
                            break
    return found, set(vertices.values())


def frames(stats):
    e = (F(-10), F(10), 0, 0)
    lines = [
        (-12, 12, F(1, 30), F(7, 2)),
        (-11, 11, F(-1, 9), F(-11, 5)),
        (-8, F(63, 10), F(4, 7), F(3, 7)),
        (F(-35, 4), F(-23, 4), F(-9, 4), -14),
        (F(-21, 8), F(15, 8), F(3, 2), F(31, 10)),
        (F(-7, 8), F(11, 4), -2, F(23, 5)),
        (-2, 9, F(5, 8), F(-43, 10)),
    ]
    eps = F(1, 10**6)
    # 作不交的竖边外框。真段的局部检查在框内，外框横边的投影有轻微倾斜。
    boxes = [((-10, -4, F(1, 15), -5), (-10, -4, F(1, 15), 5)),
             ((-3, 3, F(-1, 18), -4), (-3, 3, F(-1, 18), 4)),
             ((4, 10, F(1, 24), -5), (4, 10, F(1, 24), 5))]
    aux = {}
    targets = []
    for k, (bot, top) in enumerate(boxes):
        a, b = bot[:2]
        for t, ln in zip(("下", "上"), (bot, top)):
            aux[k, t] = (a+eps, b-eps, *ln[2:])
        # 将竖边向框内微移并轻微倾斜，避免出现竖直段。
        for name, x, direction in [("左", a, 1), ("右", b, -1)]:
            x0 = x+direction*4*eps
            gx = 20/eps
            side = (x0+(height(bot, x)+eps)/gx, x0+(height(top, x)-eps)/gx, gx, -gx*x0)
            for j, f in enumerate(slit(side, e, eps/500)):
                aux[k, name, j] = f
        possible = {}
        for i, line in enumerate(lines):
            intervals = sorted({a, b, *(x for x in line[:2] if a < x < b),
                                *(x for bound in (bot, top)
                                  if (x := crossing(line, bound)) is not None)})
            inside = [x for l, r in zip(intervals, intervals[1:]) if
                      line[0] < (x := (l+r)*F(1, 2)) < line[1] and
                      height(bot, x) < height(line, x) < height(top, x)]
            for x in inside:
                s = next(h for h in slit(line, e, eps) if h[0] < x < h[1])
                if not all(a < u < b and height(bot, u) < v < height(top, u)
                           for u, v in end_points(s)):
                    check(any(crossing(s, f) is not None for key, f in aux.items() if key[0] == k),
                          "跨框真截段没有碰到对应支配段")
                    stats["边框支配"] += 1
            for name, x in [("左", a), ("右", b)]:
                if line[0] < x < line[1] and height(bot, x) < height(line, x) < height(top, x):
                    possible[i, name] = (x, height(line, x))
        targets.append(possible)
    check(not any(crossing(s, t) is not None for s, t in combinations(aux.values(), 2)),
          "截短处理后边框互相横穿")
    for sample in subsets(tuple(range(len(lines)))):
        whole = {("段", i, j): s for i in sample for j, s in enumerate(slit(lines[i], e, eps))}
        cloud, all_points = reached({**whole, **aux}, e)
        visible = set(cloud.values())
        for k, frame in enumerate(boxes):
            local, _ = reached({i: lines[i] for i in sample}, e, frame)
            for (i, j), po in local.items():
                if j in ("左", "右"):
                    x, y = po
                    check(any(abs(X-x) <= 8*eps and abs(Y-y) <= 32*eps for X, Y in visible),
                          "原先可达的侧壁横穿未在合并面上保留")
                else:
                    check(po in visible, "合并后丢失真真或真框交点")
                stats["真框交点" if isinstance(j, str) else "真真交点"] += 1
            # 竖侧横穿的坐标有微扰。逐项检查它们在未裁剪的排列里仍然存在。
            for (i, name), (x, y) in targets[k].items():
                if i in sample:
                    check(any(abs(X-x) <= 8*eps and abs(Y-y) <= 32*eps for X, Y in all_points),
                          "原段与微调侧壁的交点丢失")
                    stats["侧壁横穿"] += 1
        stats["子集合并"] += 1


def value(h, pt):
    return h[0]*pt[0]+h[1]*pt[1]-h[2]


def cuts(h, pts):
    values = [value(h, x) for x in pts]
    check(0 not in values, "候选平面经过临界坐标")
    return min(values) < 0 < max(values)


def representatives(planes):
    xs = sorted({F(-10), F(10), *(F(h[2], h[0]) for h in planes
                                 if h[0] and abs(F(h[2], h[0])) < 10)})
    return [((x+y)/2, F(0)) for x, y in zip(xs, xs[1:])]


def stays(pts, selected):
    # 单独计算原边上保留下来的开区间，不依赖代表点列表。
    l, r = F(-10), F(10)
    for h in selected:
        if cuts(h, pts):
            return False
        if h[0] == 0:
            if value(h, pts[0])*value(h, (0, 0)) < 0:
                return False
            continue
        x = F(h[2], h[0])
        if value(h, pts[0])*h[0] < 0:
            r = min(r, x)
        else:
            l = max(l, x)
    return l < r


def power(weights, indices):
    return sum(weights[j] for j in indices)


def weighted_case(seg, planes, samples, stats):
    xs = representatives(planes)
    rows = [{j for j, h in enumerate(planes) if cuts(h, [*seg, x])} for x in xs]
    categories = [set() for _ in range(3)]
    for j in range(len(planes)):
        bits = [int(j in row) for row in rows]
        if all(bits):
            categories[0].add(j)
        elif any(bits):
            inc = bits == sorted(bits)
            check(inc or bits == sorted(bits, reverse=True), "未横穿真段的平面出现中段覆盖")
            categories[2 if inc else 1].add(j)
    # 用漏抽率 2^(-b) 直接检验三个预先固定的漏抽事件及其并。
    weights = [1+(3*j+len(xs)) % 5 for j in range(len(planes))]
    for cutoff in (1, 2, 3, 4):
        heavy = [r for r in rows if power(weights, r) >= 3*cutoff]
        certs = []
        for cat in categories:
            family = [cat & r for r in rows if power(weights, cat & r) >= cutoff]
            if family:
                smallest = min(family, key=len)
                check(all(smallest <= row for row in family), "最小覆盖行未嵌套")
                certs.append(smallest)
        prob = F(0)
        for pick in samples:
            if any(row.isdisjoint(pick) for row in heavy):
                check(any(c.isdisjoint(pick) for c in certs), "漏抽时三个极端见证全失效")
                prob += prod_prob(weights, pick)
                stats["补付"] += 1
        check(prob <= F(3, 2**cutoff), "补付概率超过三类上界")
        stats["补付概率"] += 1
    return rows


def prod_prob(weights, pick):
    out = F(1)
    for j, w in enumerate(weights):
        miss = F(1, 2**w)
        out *= 1-miss if j in pick else miss
    return out


def pair_check(s, u, planes, stats):
    xs = representatives(planes)
    pair = s+u
    samples = list(subsets(tuple(range(len(planes)))))
    left = weighted_case(s, planes, samples, stats)
    right = weighted_case(u, planes, samples, stats)
    full = []
    for x, a, b in zip(xs, left, right):
        row = {j for j, h in enumerate(planes) if cuts(h, [*pair, x])}
        check(row == a | b, "相交对的覆盖行没有按参考点分解")
        full.append(row)
    for pick in samples:
        chosen = [planes[j] for j in pick]
        live = stays(s, chosen) and stays(u, chosen)
        check(live == any(row.isdisjoint(pick) for row in full), "原边上区间与代表点判断不同")
        stats["共同留存核对"] += 1
        if not live and all(stays(pair, [h]) for h in chosen):
            stats["多向共同截断"] += 1


def coverage(stats):
    rng = Random(189188)
    # 两条相交的短段位于参考边上方，两道斜隔断分别排除左右两端。
    pair_check([(-1, 4), (1, 6)], [(-1, 6), (1, 4)],
               [(1, 1, 2), (-1, 1, 2), (1, 0, 4), (2, 0, -3)], stats)
    for _ in range(40):
        x0, y0 = rng.randint(-16, 16), rng.choice((-1, 1))*rng.randint(6, 12)
        s = [(x0-3, y0-1), (x0+3, y0+1)]
        u = [(x0-2, y0+2), (x0+2, y0-2)]
        candidates = [(rng.randint(1, 13), rng.randint(-5, 5), F(v, 17))
                      for v in [11, 49, 93, -13, -26, -59]]
        pair_check(s, u, candidates, stats)
        for a, b in [(1, 0), (-3, 2), (0, 1)]:
            heights = list(map(lambda j: F(j, 7), range(-809, 810, 14)))
            planes = [(a, b, t) for t in heights]
            values = [a*x+b*y for x, y in s+u]
            l = min(min(values), abs(10*a))
            h = max(max(values), -abs(10*a))
            interval = {j for j, t in enumerate(heights) if l < t < h}
            rows = [{j for j, plane in enumerate(planes) if cuts(plane, [*s, *u, x])}
                    for x in representatives(planes)]
            check(interval in rows and all(interval <= row for row in rows), "最强平行行与开区间不符")
            stats["平行最强行"] += 1
    check(stats["多向共同截断"] > 0, "没有实际检验联合截断情形")


def main():
    stats = Counter()
    frames(stats)
    coverage(stats)
    print("跨格截线、边上点与补付概率检查通过")
    print("，".join(f"{key} {n}" for key, n in sorted(stats.items())))


if __name__ == "__main__":
    main()
