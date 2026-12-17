"""用有理数和整数核验笔记 289–292 的截断、按标号借用与空间模板。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import prod
from random import Random

from verify_face_skeletons import data, walks


def check_disks(rng, totals):
    """对真实直线段的平面图开孔，核对分支、末端和未删点的旋转次序。"""
    for n in range(4, 13):
        for _ in range(10):
            slopes, intervals, crosses = data(rng, n, True)
            for _ in range(15):
                if len(crosses) == n * (n - 1) // 2:
                    break
                slopes, intervals, crosses = data(rng, n, True)
            if len(crosses) != n * (n - 1) // 2:
                continue
            # 先保留三条完整段，其他段仅取它们与这三条段之间的中部。
            bounds = {i: gap for i, gap in enumerate(intervals[:3])}
            for i in range(3, n):
                hits = sorted(crosses[j, i] for j in range(3))
                bounds[i] = hits[0], hits[-1]
            _, ends, rotations = walks(slopes, bounds, crosses)
            edges = [(e, ends[e], ends[e[0], e[1], -1]) for e in ends if e[2] == 1]
            assert sum(len(r) == 1 for r in rotations.values()) == 6
            for size in (1, 3, len(rotations) // 2, len(rotations)):
                deleted = set(rng.sample(sorted(rotations), size))
                turns, graph, ends_kept = defaultdict(list), defaultdict(set), {}
                for k, (edge, left, right) in enumerate(edges):
                    # 每条小边保留一段，两侧分别产生新的末端。
                    u = ("切口", k, 1) if left in deleted else left
                    v = ("切口", k, 0) if right in deleted else right
                    graph[u].add(v)
                    graph[v].add(u)
                    back = edge[0], edge[1], -1
                    ends_kept[edge], ends_kept[back] = u, v
                    turns[u].append(back)
                    turns[v].append(edge)
                for pt, rotation in rotations.items():
                    if pt not in deleted:
                        assert sorted(turns[pt], key=lambda d: (d[2] < 0, -slopes[d[0]])) == rotation
                        totals["未删点局部次序"] += 1
                assert sum(len(v) == 1 for v in graph.values()) <= 6 + 4 * size
                seen = set()
                for start in graph:
                    if start in seen:
                        continue
                    todo, block = [start], set()
                    while todo:
                        pt = todo.pop()
                        if pt not in block:
                            block.add(pt)
                            todo.extend(graph[pt] - block)
                    seen.update(block)
                    old_count = sum(v in rotations for v in block)
                    if old_count:
                        assert len(block) <= 5 * old_count
                    else:
                        assert len(block) == 2
                    totals["开孔后连通分支"] += 1
                assert len(ends_kept) == len(ends)
                totals["开孔表"] += 1
    assert totals["开孔表"] >= 20


def check_colors(totals):
    """穷举共享同一标号的两半截段，按原始标签抽样并分配颜色。"""
    weights = {-1: 16, 0: 3, 1: 2, 2: 4, 3: 3}
    den = sum(weights.values())
    rate = F(den - weights[-1], den)
    for n in (4, 5, 6):
        # 支撑为 x=a y+a²-θa。二的幂保证交点高度互异，半整数平移避开开缝。
        theta = F(2**n + 1, 2)
        intersections = {(i, j): theta - 2**i - 2**j for i, j in combinations(range(n), 2)}
        pieces = list(product(range(n), range(2)))
        layers = {x: 1 + ((x[0] // 2) + x[1]) % 3 for x in pieces}
        pairs = [((i, int(y > 0)), (j, int(y > 0))) for (i, j), y in intersections.items()]
        neighbors = {x: set() for x in pieces}
        for x, y in pairs:
            neighbors[x].add(y)
            neighbors[y].add(x)
        marked_count, core_cross, misses = Counter(), Counter(), Counter()
        total_weight = 0
        for state in product(weights, repeat=n):
            weight = prod(weights[c] for c in state)
            total_weight += weight
            sampled = {x for x in pieces if state[x[0]] >= 0}
            assigned = set()
            for j in range(1, 4):
                marked = {x for x in sampled if state[x[0]] == j and layers[x] >= j}
                own = {x for x in sampled if layers[x] == j and (state[x[0]] == 0 or state[x[0]] > j)}
                assert marked.isdisjoint(own)
                assert assigned.isdisjoint(marked | own)
                assigned.update(marked | own)
                core = marked | {x for x in own if neighbors[x] & marked}
                residual = own - core
                marked_count[j] += weight * len(marked)
                for x, y in pairs:
                    if x in core and y in core:
                        core_cross[j] += weight
                    if x in residual and y in residual:
                        assert layers[x] == j == layers[y]
                        misses[j, x, y] += weight
            assert assigned == sampled
            totals["抽样和颜色状态"] += 1
        assert total_weight == den**n
        for j in range(1, 4):
            q = F(weights[j], den - weights[-1])
            pool = {x for x in pieces if layers[x] >= j}
            group = {x for x in pieces if layers[x] == j}
            pool_pairs = sum(x in pool and y in pool for x, y in pairs)
            own_pairs = sum(x in group and y in group for x, y in pairs)
            assert F(marked_count[j], total_weight) == len(pool) * rate * q
            assert F(core_cross[j], total_weight) <= rate**2 * (own_pairs + 2 * q * pool_pairs)
            for x, y in pairs:
                if x in group and y in group:
                    for v in (x, y):
                        d = len({z[0] for z in neighbors[v] & pool})
                        assert F(misses[j, x, y], total_weight) <= rate**2 * (1 - rate * q)**(d - 1)
                        totals["缺席概率上界"] += 1
    assert totals["缺席概率上界"] > 0


def check_packets(totals):
    """用未扰动模板求准确交点，检查度数、三重交、横穿范围与组内费用。"""
    for h in (4, 5, 8, 11, 16):
        b = h**2
        scale = (256 * b)**4
        forms = []
        for u, v in product(range(h), repeat=2):
            a = 100 * h * u + v
            forms.append((u, a, 4 * v * scale + a * a))
        hits = defaultdict(set)
        for (u, a, ha), (w, c, hc) in combinations(forms, 2):
            x = F(ha - hc, scale * (a - c))
            if u == w:
                assert abs(x) > 1
            else:
                assert abs(x) < F(1, 10)
                for slope in (a, c):
                    assert x not in hits[slope]
                    hits[slope].add(x)
                # 固定横坐标，投影三角形内的纵坐标严格包含所有细片。
                lo = -F(3, 2) - x / 2
                hi = min(1 + 2 * x, 1 - 3 * x)
                assert lo < 0 < F(1, 64) < hi
                totals["模板相交对"] += 1
            totals["模板段对"] += 1
        assert len(hits) == b and all(len(row) == b - h for row in hits.values())
        # 由直接枚举小整数分拆，核对单个付费类必需的相交数。
        if h <= 5:
            for sizes in product(range(h + 1), repeat=h):
                s = sum(sizes)
                crosses = sum(a * c for a, c in combinations(sizes, 2))
                assert 2 * crosses >= s * s - h * s
                totals["付费类规模表"] += 1
    for h in (64, 100, 400, 1024):
        b = h**2
        for classes in range(1, h):
            if classes * classes >= h:
                continue
            assert 2 * classes * h <= b
            assert b * b - 4 * classes * h * b >= b * b // 2
            totals["少组计数"] += 1


def main():
    rng = Random(290_291_292)
    totals = Counter()
    check_disks(rng, totals)
    check_colors(totals)
    check_packets(totals)
    for label, count in totals.items():
        print(f"{label}通过 {count} 项")


if __name__ == "__main__":
    main()
