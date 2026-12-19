"""笔记 728–734。按整数与有理数复核两端互报、同类名次及截面内的选点。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, pairwise, product
from random import Random

from verify_local_cuttings import check
from verify_transversal_scan_balance import envelope


def check_lists(stats):
    """以最小可用档直接核算每处的收发量，份数不相等时也逐份计。"""
    for n in range(2, 7):
        for sizes in product(range(1, 5), repeat=n):
            arrivals = defaultdict(Counter)
            for i, j in combinations(range(n), 2):
                small = min(sizes[i], sizes[j])
                mass = sum(sizes[i:j+1])
                k = (mass+small-1)//small
                check((k-1)*small < mass <= k*small <= 2*mass, "传递步数取整错误")
                arrivals[k][i] += sizes[j]
                arrivals[k][j] += sizes[i]
                stats["互报位置对"] += 1
            total = Counter()
            for k in sorted(arrivals):
                total.update(arrivals[k])
                check(all(total[i] <= 2*k*sizes[i] for i in range(n)), "单侧接收过多")
                stats["互报长度档"] += 1


def interior_hit(a, b, p):
    """点在给定有向边左侧的严格符号，坐标在抛物线上。"""
    return (b-a)*(p-a)*(p-b)


def open_overlap(left, right):
    """用分离轴核对非退化三角形的开内部相交，允许共顶点或共边。"""
    for tri, points in ((left, right), (right, left)):
        for i in range(3):
            a, b = tri[i], tri[(i+1) % 3]
            if max(interior_hit(a, b, p) for p in points) <= 0:
                return False
    return True


def separate(tri, n):
    """按每一对边界间隙放弦，直接判定会不会只把中间顶点隔开。"""
    a, q, b = tri
    result = set()
    for l, r in combinations(range(n+1), 2):
        x, y, z = (l <= i < r for i in (a, q, b))
        if x == z and y != x:
            result.add((l, r))
    return result


def convex_tests(stats):
    n = 14
    triangles = list(combinations(range(n), 3))
    marks = {t: separate(t, n) for t in triangles}
    for first, second in combinations(triangles, 2):
        if open_overlap(first, second):
            continue
        check(first[1] != second[1], "开部不交却共用中间顶点")
        stats["开三角形不交"] += 1
        if set(first).isdisjoint(second):
            check(marks[first].isdisjoint(marks[second]), "两只三角形共用单独隔离弦")
            stats["顶点全异的弦名单"] += 1


def prefixes(mask, order):
    return next((i for i, bit in enumerate(order) if mask & (1 << bit)), len(order))


def ranks(rows, restore, a, b):
    """未同类返回空值，同类按闭区间内实际同色点计步数。"""
    if (rows[a] ^ rows[b]) & restore:
        return None
    return sum(1 for c in range(a+1, b+1) if not (rows[a] ^ rows[c]) & restore)


def class_bounds(rows, bits, rng, stats):
    """按恢复率三分之一精确求联合分布，另测远线前缀和截面内的弦。"""
    orders = [rng.sample(range(bits), bits) for _ in rows]
    outcomes = list(range(1 << bits))
    weights = {r: 2**(bits-r.bit_count()) for r in outcomes}
    check(sum(weights.values()) == 3**bits, "观察结果的整数权和有误")
    for a, b in combinations(range(len(rows)), 2):
        mask = rows[a] ^ rows[b]
        q = (a+b+1)//2
        sep = rows[a] ^ rows[q]
        joint, by_rank, by_price = Counter(), Counter(), Counter()
        all_mass = 0
        for r in outcomes:
            if r & mask:
                continue
            rank = ranks(rows, r, a, b)
            cost = (prefixes(r, orders[q])+prefixes(r, orders[b])
                    + (0 if sep & r else sep.bit_count()))
            all_mass += weights[r]
            joint[rank, cost] += weights[r]
            by_rank[rank] += weights[r]
            by_price[cost] += weights[r]
        check(all_mass*3**mask.bit_count() == 3**bits*2**mask.bit_count(),
              "两端一致事件概率有误")
        for k, t in product(by_rank, by_price):
            event = sum(w for (j, v), w in joint.items() if j <= k and v >= t)
            left = sum(w for j, w in by_rank.items() if j <= k)
            right = sum(w for v, w in by_price.items() if v >= t)
            check(event*all_mass <= left*right, "同类短名次和高价格出现正条件相关")
            stats["严格负相关"] += event*all_mass < left*right
            stats["同类条件不等式"] += 1
    for r in outcomes:
        group = defaultdict(list)
        for i, x in enumerate(rows):
            group[x & r].append(i)
        for k in range(1, len(rows)):
            count = sum(sum(min(k, j) for j in range(len(ids))) for ids in group.values())
            check(count <= k*len(rows), "同类名次候选过多")
            stats["同类计数"] += 1


def check_classes(stats, rng):
    for rows in product(range(4), repeat=5):
        class_bounds(rows, 2, rng, stats)
    for bits in (4, 6, 8):
        for _ in range(22):
            rows = rng.choices(range(1 << bits), k=9)
            class_bounds(rows, bits, rng, stats)
    class_bounds([0, 3, 3, 5, 9, 7, 9, 3, 5, 0], 5, rng, stats)


def fold_points(planes, ids):
    seq, folds = envelope(planes, ids, 0)
    return [(p, Q(x, d), planes[p[0]][0]*Q(x, d)+planes[p[0]][1])
            for p, (x, d) in zip(pairwise(seq), folds)]


def maxima(points, a, b):
    """用弦和顶点的行列式直接选择最大偏离处。"""
    _, x, z = points[a]
    _, y, w = points[b]
    values = {p: (v-z)*(y-x)-(w-z)*(u-x) for p, u, v in points[a+1:b]}
    best = max(values.values())
    check(best > 0, "内折点没有在端点弦上方")
    return [p for p in values if values[p] == best]


def local_mass(points, a, b, i):
    return (points[i+1][1]-points[i-1][1])/(2*(points[b][1]-points[a][1]))


def check_obj(planes, fixed, extra, stats):
    for flags in product(range(3), repeat=len(extra)):
        small = fixed | {p for p, j in zip(extra, flags) if j == 1}
        real = small | {p for p, j in zip(extra, flags) if j == 2}
        full = fold_points(planes, real)
        pilot = fold_points(planes, small)
        where = {p: i for i, (p, u, z) in enumerate(pilot)}
        same = {i: where[p] for i, (p, u, z) in enumerate(full) if p in where}
        for a, b in combinations(same, 2):
            if b-a == 1:
                continue
            l, r = same[a], same[b]
            top = maxima(full, a, b)
            if all(p in where for p in top):
                check(maxima(pilot, l, r) == top, "端点弦最大偏离集合改变")
                stats["弦高最大值"] += 1
                stats["并列最大值"] += len(top) > 1
                stats["换链仍保留最大值"] += r-l != b-a
            for i in range(a+1, b):
                if {i-1, i, i+1} <= same.keys():
                    check(local_mass(full, a, b, i) == local_mass(pilot, l, r, same[i]),
                          "邻接片质量改变")
                    stats["位置权重"] += 1


def check_objectives(stats, rng):
    for j in range(6):
        base = [-20, 0, 30, 60, 90, 120, 140]
        planes = [(-2*t*1000, t*t*1000, 0) for t in base]
        for i in range(5):
            a = rng.randrange(-18, 120)
            b = rng.randrange(a+3, min(145, a+47))
            planes.append((-(a+b)*1000-13*i-1, a*b*1000+83+i+j, 0))
        check_obj(planes, set(range(7)), range(7, 12), stats)


def main():
    rng = Random(734)
    stats = Counter()
    check_lists(stats)
    convex_tests(stats)
    check_classes(stats, rng)
    check_objectives(stats, rng)
    for item, count in sorted(stats.items()):
        check(count > 0, f"{item}没有有效实例")
        print(f"{item}核对通过，共 {count} 项")


if __name__ == "__main__":
    main()
