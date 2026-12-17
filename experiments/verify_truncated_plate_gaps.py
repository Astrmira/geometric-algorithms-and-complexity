"""笔记 320。用整数和有理数检查共同空隙、迹的更新和带孔开域删样。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product
from random import Random

from verify_local_cuttings import check


def intervals(stats):
    domain = list(range(-1, 10))
    for depth in range(6):
        heights = list(range(0, 2 * depth, 2))
        cuts = [-10] + heights + [20]
        tests = []
        for a, b in combinations_with_replacement(domain, 2):
            tests.append(({i for i, (u, v) in enumerate(zip(cuts, cuts[1:]))
                           if a < v and u < b},
                          {z for z in heights if a <= z <= b}))
        for (u, p), (v, q) in product(tests, repeat=2):
            check(len(u & v) <= 1 + len(p & q), "共同空隙数超过真实交点加一")
            stats["共同空隙"] += 1
            stats["多次进入"] += len(u & v) >= 2


def through(p, q, owner):
    (x, y), (z, w) = sorted([p, q])
    check(x < z, "出现竖直段")
    m = F(w-y, z-x)
    return (x, z, m, y - m*x, owner)


def height(e, x):
    return e[2] * x + e[3]


def common_time(e, f):
    if e[2] == f[2]:
        return None
    x = (f[3] - e[3]) / (e[2] - f[2])
    if max(e[0], f[0]) < x < min(e[1], f[1]):
        return x
    return None


def line_sweep(rng, stats):
    for _ in range(360):
        n = rng.randint(2, 16)
        graph = []
        points = rng.sample(range(1, 200), 2*n)
        for i in range(n):
            graph.append(through((points[i], rng.randrange(-50, 100)),
                                 (points[i+n], rng.randrange(-50, 100)), i))
        low = through((0, -10), (200, 12), n)
        top = through((0, 80), (200, 51), n+1)
        events = {0, 200, *points}
        count = Counter()
        for a, b in combinations(graph + [low, top], 2):
            t = common_time(a, b)
            if t is not None:
                events.add(t)
                count[t] += 1
        prev, changes = set(), 0
        ordered = sorted(events)
        for a, b in zip(ordered, ordered[1:]):
            x = F(a+b, 2)
            levels = [(-100, -1)] + sorted((height(e, x), e[4]) for e in graph
                                           if e[0] < x < e[1]) + [(200, -2)]
            selected = {(i, j) for (u, i), (v, j) in zip(levels, levels[1:])
                        if u < height(top, x) and height(low, x) < v}
            changes += len(selected - prev)
            check(len(prev ^ selected) <= 6 * (1 + count[a]), "一次横截变动涉及过多空隙")
            stats["横截区间"] += 1
            prev = selected
        check(changes <= 1 + 6 * (2*n + sum(count.values())), "单张板片总变化超额")
        stats["横截迹段"] += changes


def planar(seed):
    # 产生被两张固定图夹住的平面域，三角孔可相交，线段作为未裁剪的板片迹。
    rng = Random(seed)
    while True:
        abscissae = iter(rng.sample(range(1, 500), 20))
        edges, owners = [], []
        for i in range(8):
            a = [(next(abscissae), rng.randrange(1, 500)) for _ in range(3 if i < 4 else 2)]
            es = [through(p, q, i) for p, q in combinations(a, 2)]
            owners.append(list(range(len(edges), len(edges)+len(es))))
            edges.extend(es)
        if any(len(group) > 1 and len({edges[j][2] for j in group}) < 3 for group in owners):
            continue
        event = {0: 0, 500: 0}
        for e in edges:
            event[e[0]] = event[e[1]] = 1 << e[4]
        for e, f in combinations(edges, 2):
            t = common_time(e, f)
            if t is not None:
                if t in event:
                    break
                event[t] = (1 << e[4]) | (1 << f[4])
        else:
            return edges, owners, event


def slabs(edges, groups, events):
    # 只在相邻两条真实边改变时切断条带，辅助全排列中无效的分点不进入输出。
    xs = sorted(events)
    table = []
    for a, b in zip(xs, xs[1:]):
        x = F(a+b, 2)
        active = []
        for i, group in enumerate(groups):
            h = sorted((height(edges[j], x), j) for j in group if edges[j][0] < x < edges[j][1])
            if h:
                active.append((h[0][0], h[0][1], h[-1][0], h[-1][1], 1 << i))
        table.append((a, sorted(active)))
    table.append((xs[-1], []))
    return table


def gaps(active, mask):
    cur = set()
    y, side = 0, -1
    for lo, a, hi, b, flag in active:
        if not mask & flag:
            continue
        if y < lo:
            cur.add((side, a))
        if y < hi:
            y, side = hi, b
    cur.add((side, -2))
    return cur


def trapezoids(table, mask):
    begin = {}
    result = set()
    for x, active in table:
        current = gaps(active, mask) if x < 500 else set()
        for a, b in begin.keys() - current:
            result.add((a, b, begin.pop((a, b)), x))
        for key in current - begin.keys():
            begin[key] = x
    return result


def check_removal(seed, stats):
    edges, groups, events = planar(seed)
    table = slabs(edges, groups, events)
    result = [trapezoids(table, mask) for mask in range(1 << len(groups))]
    for mask, traps in enumerate(result):
        for tri in traps:
            a, b, l, r = tri
            boundary = 0
            for e in (a, b):
                if e >= 0:
                    boundary |= 1 << edges[e][4]
            required = boundary | events[l] | events[r]
            check(required & mask == required, "依赖无关的辅助排列事件")
            check(required.bit_count() <= 6, "局部定义标签过多")
            stats["实际梯形"] += 1
            stats["仅保阻挡边失败"] += tri not in result[boundary]
            free = mask ^ required
            s = free
            while True:
                check(tri in result[required | s], "保留来源和两边仍改变了梯形")
                stats["保留检验"] += 1
                if not s:
                    break
                s = (s-1) & free


def main():
    stats = Counter()
    intervals(stats)
    line_sweep(Random(320193), stats)
    for i in range(32):
        check_removal(32000+i, stats)
    check(stats["仅保阻挡边失败"] > 0 and stats["多次进入"] > 0, "未触发必要情形")
    print("全部整数及有理数核验通过。")
    for name, count in stats.items():
        print(name, count)


if __name__ == "__main__":
    main()
