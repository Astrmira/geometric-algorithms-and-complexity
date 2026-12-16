"""用精确有理线段检查笔记 183–185 的骨架、面边界与两次抽样。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check


def data(rng, n, dense):
    # 支撑写成 x=u y+v。用高度沿段排序，永远不需要反三角函数。
    while True:
        slopes = rng.sample(range(-1109, 1110), n)
        offsets = rng.sample(range(-100003, 100004), n)
        bounds = []
        for _ in slopes:
            lo, hi = sorted(rng.sample(range(-400, 401), 2))
            bounds.append((-400, 400) if dense else (lo, hi))
        crosses = {}
        ys = {0}
        for i, j in combinations(range(n), 2):
            y = F(offsets[j]-offsets[i], slopes[i]-slopes[j])
            if y in ys or y in bounds[i] or y in bounds[j]:
                break
            ys.add(y)
            if max(bounds[i][0], bounds[j][0]) < y < min(bounds[i][1], bounds[j][1]):
                crosses[i, j] = y
        else:
            return slopes, bounds, crosses


def connected_sets(graph):
    unseen = set(graph)
    while unseen:
        part = {min(unseen)}
        stack = list(part)
        while stack:
            x = stack.pop()
            for y in sorted(graph[x]-part):
                part.add(y)
                stack.append(y)
        unseen -= part
        yield part


def skeleton(graph, part, rng):
    # 先贪心选支配集。偶尔打乱选择次序以保留需要补连通性的样例。
    uncovered = set(part)
    owner = {}
    anchors = set()
    while uncovered:
        order = sorted(uncovered)
        rng.shuffle(order)
        x = max(order, key=lambda i: len(graph[i] & uncovered))
        if rng.randrange(4) == 0:
            x = order[0]
        anchors.add(x)
        for y in ({x} | graph[x]) & uncovered:
            owner[y] = x
        uncovered -= {x} | graph[x]
    initial = len(anchors)
    done = {min(anchors)}
    while len(done) < initial:
        x, y = next((x, y) for x in sorted(part) for y in sorted(graph[x])
                    if owner[x] in done and owner[y] not in done)
        anchors.update((x, y))
        done.add(owner[y])
    check(len(anchors) <= 3*initial, "支配段补连通超过预算")
    check(len(list(connected_sets({x: graph[x] & anchors for x in anchors}))) == 1,
          "补出的骨架不连通")
    check(all(graph[x] & anchors for x in part-anchors), "有段没碰到骨架")
    return anchors, len(anchors)-initial


def walks(slopes, intervals, crosses):
    # 在每个交点把有向边反向，再取绕该点顺时针的下一条边，使面始终在左。
    nodes = {i: [(a, (i, -1)), (b, (i, -2))] for i, (a, b) in intervals.items()}
    for (i, j), y in crosses.items():
        if i not in nodes or j not in nodes:
            continue
        if max(intervals[i][0], intervals[j][0]) <= y <= min(intervals[i][1], intervals[j][1]):
            for a in (i, j):
                nodes[a].append((y, (i, j)))
    fan = defaultdict(list)
    ends = {}
    edge_total = 0
    for i, items in nodes.items():
        pts = [v for _, v in sorted(dict(items).items())]
        check(all(v[1] >= 0 for v in pts[1:-1]), "内部出现自由端点")
        for k, (v, w) in enumerate(zip(pts, pts[1:])):
            edge_total += 1
            fan[v].append((i, k, 1))
            fan[w].append((i, k, -1))
            ends[i, k, 1] = w
            ends[i, k, -1] = v
    check(all(len(lst) in (1, 3, 4) for lst in fan.values()), "交点的度数异常")
    clockwise = {}
    for lst in fan.values():
        lst.sort(key=lambda d: (d[2] < 0, -slopes[d[0]]))
        for k, d in enumerate(lst):
            clockwise[d] = lst[k-1]
    used, cycles = set(), []
    for start in ends:
        if start in used:
            continue
        d = start
        seq = []
        while d not in used:
            used.add(d)
            seq.append(d)
            i, k, way = d
            d = clockwise[i, k, -way]
        check(d == start, "边界游走没有闭合")
        cycles.append(seq)
    check(len(fan)-edge_total+len(cycles) == 2, "连通图的欧拉关系不符")
    return cycles, ends, fan


def check_blocks(cycle, ends, fan, totals):
    # 每个符号写作线段、方向与循环切开后的圈号。合并穿过三岔口的直行步骤。
    word = []
    last = {}
    lap = Counter()
    tips, flat = 0, 0
    for h, (i, k, way) in enumerate(cycle):
        tips += len(fan[ends[i, k, way]]) == 1
        if h and cycle[h-1][0] == i and cycle[h-1][2] == way:
            flat += 1
            continue
        label = (i, way)
        pos = k*way
        if label in last and last[label] > pos:
            lap[label] += 1
            check(lap[label] == 1, "一个方向绕过了不止一次切口")
        last[label] = pos
        word.append((i, way, lap[label]))
    for x, y in combinations(sorted(set(word)), 2):
        switch = 0
        prev = None
        for z in word:
            if z in (x, y) and z != prev:
                switch += 1
                prev = z
        check(switch <= 4, "出现了五次交替")
        totals["四次交替"] += switch == 4
    # 贪心在方向半圈的分界处断块，检查每块内标号互异。
    blocks = 0
    seen = set()
    side = None
    for z in word:
        if z[1] != side:
            blocks += 1
            side = z[1]
            seen.clear()
        check(z not in seen, "相同方向的单调链内出现重复段")
        seen.add(z)
    check(blocks <= 2*tips+4, "同一面所需的单调链过多")
    totals["核心面"] += 1
    totals["自由端点"] += tips
    totals["三岔直行"] += flat


def check_marks(cycle, direction, tails, slopes, totals):
    used = set()
    for k, here in enumerate(cycle):
        nxt = cycle[(k+1) % len(cycle)]
        i, j = here[0], nxt[0]
        if i == j or i not in tails or j not in tails:
            continue
        # 两个根都在该角下方或都在上方时，沿边界的纵向符号改变。
        if here[2] != nxt[2]:
            totals["纵向极值"] += 1
            continue
        # 根与自由端的方向由方向组决定，面沿行走方向在左。
        exit_id = j if nxt[2] == direction else i
        other = i if exit_id == j else j
        side = slopes[other] > slopes[exit_id]
        key = (exit_id, side)
        check(key not in used, "同一面在同一尾段的同侧重复收费")
        used.add(key)
        totals["混合角"] += 1
    totals["尾段面"] += 1
    totals["双侧均收费"] += len(used)-len({x for x, _ in used})


def check_geometry(rng, totals):
    for dense in (False, True):
        for size in (6, 11, 18):
            for _ in range(45):
                slopes, bounds, crosses = data(rng, size, dense)
                graph = {i: set() for i in range(size)}
                for i, j in crosses:
                    graph[i].add(j)
                    graph[j].add(i)
                for part in connected_sets(graph):
                    anchors, extra = skeleton(graph, part, rng)
                    totals["连通分支"] += 1
                    totals["补入代表段"] += extra
                    base = {i: bounds[i] for i in sorted(anchors)}
                    middles = {}
                    tails = {-1: {}, 1: {}}
                    for i in sorted(part-anchors):
                        ys = sorted(crosses[min(i, j), max(i, j)] for j in graph[i] & anchors)
                        if len(ys) > 1:
                            middles[i] = (ys[0], ys[-1])
                        tails[-1][i] = (bounds[i][0], ys[0])
                        tails[1][i] = (ys[-1], bounds[i][1])
                    totals["中段"] += len(middles)
                    cycles, ends, fan = walks(slopes, base | middles, crosses)
                    check(sum(len(v) == 1 for v in fan.values()) == 2*len(base),
                          "中段制造了自由端点")
                    for cycle in cycles:
                        check_blocks(cycle, ends, fan, totals)
                    for d in (-1, 1):
                        cycles, _, _ = walks(slopes, base | tails[d], crosses)
                        for cycle in cycles:
                            check_marks(cycle, d, tails[d], slopes, totals)


def check_sampling(rng, totals):
    # 在 y=0 处开缝。相交关系用交点所在半平面判定，缝小到不吞掉任何交点。
    for n in (4, 5, 6, 7):
        slopes, bounds, crosses = data(rng, n, True)
        graph = {(i, side): set() for i in range(n) for side in (False, True)}
        edges = []
        for (i, j), y in crosses.items():
            a, b = (i, y > 0), (j, y > 0)
            graph[a].add(j)
            graph[b].add(i)
            edges.append((a, b))
        for p, B in ((F(1), 3), (F(3, 5), 4), (F(1, 3), 1)):
            weights = (1-p, p-p/B, p/B)
            pairs = Counter()
            mass = 0
            for states in product(range(3), repeat=n):
                w = 1
                for z in states:
                    w *= weights[z]
                mass += w
                remaining = {a for a, neighbors in graph.items()
                             if states[a[0]] == 1 and all(states[j] != 2 for j in neighbors)}
                for x, y in edges:
                    if x in remaining and y in remaining:
                        pairs[x, y] += w
                totals["标记状态"] += 1
            check(mass == 1, "两轮标记的概率和不为一")
            for x, y in edges:
                d = len((graph[x] | graph[y]) - {x[0], y[0]})
                exact = weights[1]**2 * (1-p/B)**d
                check(pairs[x, y] == exact, "开缝后未支配相交的概率不符")
                for a in (x, y):
                    check(exact <= p**2*(1-p/B)**(len(graph[a])-1),
                          "单侧次数的概率上界不符")
                    totals["次数概率"] += 1
    # 用伯努利幂而非浮点指数，逐点比较两倍相邻抽样率的积分上界。
    for B, d in product((1, 2, 3, 8), range(1, 72)):
        total = 0
        for j in range(12):
            p = F(1, 2**j)
            cost = p*d*(1-p/B)**(d-1)
            budget = 2*B*((1-p/(2*B))**d-(1-p/B)**d)
            check(cost <= budget, "一层的概率积分上界不符")
            total += cost
            totals["尺度积分"] += 1
        check(total <= 2*B, "同一位置的跨尺度总和超出预算")


def main():
    rng = Random(20261216)
    totals = Counter()
    check_geometry(rng, totals)
    check_sampling(rng, totals)
    for key in ("双侧均收费", "三岔直行", "补入代表段", "四次交替", "混合角", "中段"):
        check(totals[key] > 0, "样例没有覆盖"+key)
    print("单面骨架与跨尺度检查通过")
    print("，".join(f"{k} {totals[k]}" for k in sorted(totals)))


if __name__ == "__main__":
    main()
