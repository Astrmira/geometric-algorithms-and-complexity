"""用有理数核对笔记 461–465 的出口、极端接触和分室记录。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations
from random import Random

from verify_actual_triangle_surfaces import (
    Coincidence, bisect, cyclic, height, inside, sample, true_counts,
)
from verify_local_cuttings import check


def dot(row, p):
    return sum(x*y for x, y in zip(row, (*p, 1)))


def signs(rows, p):
    values = [dot(row, p) for row in rows]
    if 0 in values:
        raise Coincidence
    return tuple(a > 0 for a in values)


def between(a, b, t):
    return tuple(x+t*(y-x) for x, y in zip(a, b))


def cuts(rows, a, b):
    # 只用开段横穿。端点或两条测试线的交点退化时重抽。
    out = {}
    for i, row in enumerate(rows):
        u, v = dot(row, a), dot(row, b)
        if not u or not v:
            raise Coincidence
        if u*v < 0:
            t = Q(u, u-v)
            if t in out:
                raise Coincidence
            out[t] = i
    return out


def rooms(rows, a, b):
    times = sorted([Q(0), *cuts(rows, a, b), Q(1)])
    return [signs(rows, between(a, b, (lo+hi)/2)) for lo, hi in zip(times, times[1:])]


def line_at(h, p):
    return (*p, height(h, p))


def verify_exits(rows, a, b, p, counts):
    # 一边从端点的室名决定，一边独立求每条测试平面的横穿参数。
    room = signs(rows, p)
    events = cuts(rows, a, b)
    k = next(i for i in range(len(a)) if a[i] != b[i])
    t = Q(p[k]-a[k], b[k]-a[k])
    check(0 < t < 1 and between(a, b, t) == p, "真交点未在截段开部")
    if t in events:
        raise Coincidence
    detected = bool(events) and min(events) < t < max(events)
    local = room in (signs(rows, a), signs(rows, b))
    check(detected != local, "真端点室名与双向检出不一致")
    counts["出口比较"] += 1
    if detected:
        # 两条有向测试线共同选出的开楔，在整条支撑上不能伸出原段。
        first, last = events[min(events)], events[max(events)]
        check(first != last, "首末出口重合")
        for j in (first, last):
            check(dot(rows[j], a)*dot(rows[j], b) < 0, "出口没有穿过所选真段")
        check(dot(rows[first], p)*dot(rows[first], a) < 0, "左端和位置未分开")
        check(dot(rows[last], p)*dot(rows[last], b) < 0, "右端和位置未分开")
        counts["两线检出"] += 1
    return local


def probe(tris, hs, folds, rows, rng):
    totals = Counter()
    active = defaultdict(set)
    pairs = set()
    for i, (tri, h) in enumerate(zip(tris, hs)):
        for a, b in cyclic(tri):
            route = rooms(rows, line_at(h, a), line_at(h, b))
            check(len(route) == len(set(route)), "原边在同一开室中重访")
            for room in route:
                active[room].add(i)
    check(sum(map(len, active.values())) <= 3*len(tris)*(len(rows)+1), "原边访问过多")
    tips = set()
    for ij, (a, b) in folds.items():
        i, j = ij
        z, w = line_at(hs[i], a), line_at(hs[i], b)
        for room in rooms(rows, z, w):
            if set(ij) <= active[room]:
                pairs.add((ij, room))
        for p in (a, b):
            room = signs(rows, line_at(hs[i], p))
            for u in ij:
                if inside(tris[u], p) > 0 and u in active[room]:
                    tips.add((ij, room))
                    check((ij, room) in pairs, "活跃窗口中的内部尖端没有同室记录")
                    totals["活跃尖端"] += 1
    check(len(pairs) <= sum(len(ids)*(len(ids)-1)//2 for ids in active.values()), "同室数超过预算")
    totals["真交段"] += len(folds)
    totals["同室记录"] += len(pairs)
    totals["含尖端记录"] += len(tips)

    used = set()
    for _ in range(14):
        # 竖直切片自行选择。检查全部横穿，含不接触指定面的那些。
        u, v = rng.sample(range(1, 79), 2)
        eq = (u, v, rng.randrange(-1571, 1572))
        traces = {}
        for i, (tri, h) in enumerate(zip(tris, hs)):
            _, ends = bisect(tri, eq)
            if ends:
                traces[i] = sorted(line_at(h, z) for z in ends)
        lists = defaultdict(list)
        for ij, (a, b) in folds.items():
            i, j = ij
            s, t = height(eq, a), height(eq, b)
            if not s or not t:
                raise Coincidence
            if s*t >= 0:
                continue
            x = between(a, b, s/(s-t))
            p = line_at(hs[i], x)
            check(p == line_at(hs[j], x), "真实折棱两侧的高度不同")
            answers = [verify_exits(rows, *traces[label], p, totals) for label in ij]
            if all(answers):
                room = signs(rows, p)
                check((ij, room) in pairs, "就近普通位置不在同室名单中")
                used.add((ij, room))
                for label in ij:
                    lists[label].append((p, room))
                totals["就近横穿"] += 1
        for label, seq in lists.items():
            order = [r for _, r in sorted(seq)]
            check(sum(x != y for x, y in zip(order, order[1:])) <= 1, "一根截段换窗超过一次")
            check(set(order) <= {signs(rows, p) for p in traces[label]}, "截段中间另现新窗")
            totals["逐段换窗"] += 1
            totals["异名相邻"] += int(len(set(order)) > 1)
    totals["就近记录"] += len(used)
    return totals


def verify_pins(rng, totals):
    # 有理折线的所有离散斜率递减。以弦插值模拟指定点处取等。
    for _ in range(1000):
        steps = sorted((rng.randrange(-19, 25) for _ in range(20)), reverse=True)
        a = [Q(rng.randrange(-50, 51))]
        for h in steps:
            a.append(a[-1]+h)
        intervals = [i for i in range(20) if rng.randrange(3) == 0]
        if not intervals:
            continue
        first, last = min(intervals), 1+max(intervals)
        slope = steps[first]
        for i in range(first, last):
            a[i+1] = a[i]+slope
        for i in range(last, len(steps)):
            a[i+1] = a[i]+steps[i]
        diffs = [y-x for x, y in zip(a, a[1:])]
        check(diffs == sorted(diffs, reverse=True), "待压缩的屋面不凹")
        for j in intervals:
            t = Q(2*j+1, 2)
            value = a[first]+(a[last]-a[first])*(t-first)/(last-first)
            check(value == (a[j]+a[j+1])/2, "只固定最早最晚接触点未保住中间高度")
            totals["线性接触"] += 1


def main():
    rng = Random(461465)
    totals = Counter()
    for case in range(140):
        for _ in range(400):
            tris, hs = sample(rng, 4+case % 5)
            try:
                folds, triples = true_counts(tris, hs)
                if triples or not folds:
                    continue
                rows = [tuple(rng.randrange(-197, 198) for _ in range(2))
                        +(rng.randrange(1, 12), rng.randrange(-18001, 18002))
                        for _ in range(1+case % 10)]
                part = probe(tris, hs, folds, rows, rng)
            except Coincidence:
                continue
            totals.update(part)
            totals["无三重交输入"] += 1
            break
        else:
            raise ArithmeticError("未找到无退化的无三重交表")
    verify_pins(rng, totals)
    check(min(totals["两线检出"], totals["就近横穿"], totals["异名相邻"]) > 0, "两类位置或换窗例不足")
    print("出口与局部窗口的有理数核验通过", dict(totals))


if __name__ == "__main__":
    main()
