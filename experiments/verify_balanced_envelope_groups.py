"""笔记 326–327 的有限枚举。比较任意删样与独立抽样，并核对星形分组和块递推。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_grounded_envelope import construct, small
from verify_local_cuttings import check


def table_rows(d, m):
    """独立重建未展开的冻结行，避免用几何比较的结果反推行分界。"""
    if d == 1:
        return [(True, list(range(i*m, i*m+m))) for i in range(2)]
    if m == 1:
        return [(j == 0, [i]) for i in range(2) for j in range(d)]
    inner = table_rows(d, m-1)
    outer = table_rows(d-1, sum(head for head, _ in inner))
    offset = sum(len(row) for head, row in outer if head)
    result = []
    for head, row in outer:
        if not head:
            result.append((False, row))
            continue
        it = iter(row)
        for launch, letters in inner:
            new = [v+offset for v in letters]
            if launch:
                new.append(next(it))
            result.append((launch, new))
        result.append((False, row[::-1]))
        offset += sum(len(letters) for launch, letters in inner if launch)
    return result


def check_deletion(d, m, counters):
    table = construct(d, [1+F(i+1, 4) for i in range(m)], F(1, 128), F(4), Counter())
    rows = table_rows(d, m)
    size = len(table.slope)
    seq = [(flag, tuple(row)) for flag, row in rows if flag]
    check(seq == [(a, row) for _, a, row in table.events if a], "端口次序不同")
    seq = [k for flag, row in rows if not flag for k in row]
    check(seq == [v for _, a, (v, *_) in table.events if not a], "冻结行次序不同")
    mask_rows = [sum(1 << k for k in row) for flag, row in rows if not flag]
    starts, lasts = table.starts(), table.lasts()
    eps = small(table.margin())/(size+2)
    segments = []
    for k in range(size):
        j = lasts[k]
        x = table.events[j][0]
        y = table.events[j+1][0] if j+1 < len(table.events) else 2*x
        segments.append((starts[k]*(1+(k+1)*eps), (x+y)/2, table.slope[k]))
    endpoints = {x for l, r, _ in segments for x in (l, r)}
    events = []
    for i, j in combinations(range(size), 2):
        l, r, a = segments[i]
        u, v, b = segments[j]
        if a == b:
            continue
        x = (a*l-b*u)/(a-b)
        if not max(l, u) < x < min(r, v):
            continue
        check(x not in endpoints, "截段横穿落在端点列")
        height = a*(x-l)
        blockers = 0
        for k, (t, end, h) in enumerate(segments):
            if k in (i, j) or not t < x < end:
                continue
            value = h*(x-t)
            check(value != height, "三段共点")
            if value < height:
                blockers |= 1 << k
        events.append(((1 << i) | (1 << j), blockers))
    counts = Counter()
    for mask in range(1 << size):
        changes = sum(max(0, (r & mask).bit_count()-1) for r in mask_rows)
        switches = sum((used & mask) == used and not (bad & mask) for used, bad in events)
        n = mask.bit_count()
        check(switches >= changes-2*n >= (d-3)*n-len(mask_rows), "任意子族换线下界不成立")
        counts[n] += switches
        counters["全部子族"] += 1
        if switches:
            counters["有真换线的子族"] += 1
    for a, b in [(1, 1), (1, 2), (1, 4), (1, 8), (2, 3), (7, 13)]:
        p = F(a, b)
        exact = sum(num*p**k*(1-p)**(size-k) for k, num in counts.items())
        local = sum(p*p*(1-p)**bad.bit_count() for _, bad in events)
        check(exact == local, "抽样的直接枚举与交点公式不符")
        counters["比较期望"] += 1


def partition(graph, groups, star, counters):
    """小图放低分组阈值，直接核对换点与不完整星的个数。"""
    remaining = set(range(len(graph)))
    stars = []
    while True:
        center = max(remaining, key=lambda v: len(graph[v] & remaining), default=None)
        if center is None or len(graph[center] & remaining) < star-1:
            break
        entries = [center]+sorted(graph[center] & remaining)[:star-1]
        stars.append(entries)
        remaining.difference_update(entries)
    check(all(len(graph[v] & remaining) < star for v in remaining), "余图度数太大")
    loose = sorted(remaining)
    mins = [set(loose[i::groups]) for i in range(groups)]
    for i, part in enumerate(mins):
        while (p := next((p for p in part if graph[p] & part), None)) is not None:
            allowed = [(q, other) for other in mins if other is not part and not other & graph[p]
                       for q in other if not graph[q] & part]
            check(bool(allowed), "找不到无损对换")
            q, other = allowed[0]
            part.remove(p)
            other.remove(q)
            part.add(q)
            other.add(p)
            counters["消去组内边的对换"] += 1
    sizes = [len(range(i, len(graph), groups)) for i in range(groups)]
    stream = [v for block in stars for v in block]
    result = []
    for base, count in zip(mins, sizes):
        check(all(not (graph[p] & base) for p in base), "余图中有组内边")
        need = count-len(base)
        chosen = set(stream[:need])
        del stream[:need]
        cut = sum(0 < len(chosen.intersection(block)) < star for block in stars)
        check(need >= 0 and cut <= 2, "余量或被截开的星形子图数不对")
        for block in stars:
            if set(block) <= chosen:
                check(set(block[1:]) <= graph[block[0]], "支配段没有碰到整个星形子图")
        result.append(chosen | base)
        counters["被截星"] += cut
    check(not stream and set.union(*result) == set(range(len(graph))), "分组丢失顶点")
    check([len(group) for group in result] == sizes, "均分容量不符")
    counters["等分图"] += 1


def verify_colors(stats):
    rng = Random(327)
    for n, (groups, star) in product([47, 96, 193, 259], [(24, 3), (32, 4), (40, 5)]):
        for divisor in [3, 8, 32, 64, 256]:
            graph = [set() for _ in range(n)]
            for i, j in combinations(range(n), 2):
                if rng.randrange(divisor) == 0:
                    graph[i].add(j)
                    graph[j].add(i)
            partition(graph, groups, star, stats)
        graph = [set() for _ in range(n)]
        for i in range(groups):
            if i+groups < n:
                graph[i].add(i+groups)
                graph[i+groups].add(i)
        partition(graph, groups, star, stats)


def verify_cost(stats):
    for i, b, extra in product(range(2, 10), range(2, 130), range(1, 161)):
        m = b+extra
        g = (m+b-1)//b
        check(b*g <= 2*m and 3*m+4**(i-1)*b*g <= 4**i*m, "跨组递推超额")
        stats["块递推"] += 1
    for depth, degree, b in product(range(1, 17), [0, 1, 7, 30, 500, 2500], [1, 4, 32, 2048]):
        # 直接按 (1-t/B) 的整数幂求和，不借用浮点指数函数。
        total = sum(F(degree, 2**j)*(1-F(1, b*2**j))**degree for j in range(depth))
        check(total <= 2*b, "尺度积分上界错误")
        stats["逐层和"] += 1


def main():
    stats = Counter()
    for d, m in [(2, 2), (3, 2)]:
        check_deletion(d, m, stats)
    verify_colors(stats)
    verify_cost(stats)
    print("任意删段、真换线、均分和多尺度求和核验通过。")
    for key, value in stats.items():
        print(key, value)


if __name__ == "__main__":
    main()
