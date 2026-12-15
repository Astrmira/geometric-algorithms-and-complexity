"""在两张完整三正则正交图上核对定理 19.5 的构造与原始、对偶费用。

基本用例是 K₄ 和立方体。用 --full 从实际点集的每个受影响源重算行和方向。
不枚举无变化背景上的有序点对，那些需求由强制格邻点直接满足。
"""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from itertools import combinations, product
from pathlib import Path

from planar_construction import Assembly, WIDTH, centers, check, distinguished, length, pair, squared
import verify_planar_assembly as atlas


def example_k4():
    """外三角形用四个折点绕过内部顶点。"""
    l, t, r, m = (0, 1), (1, 2), (2, 1), (1, 1)
    return [[m, l], [m, t], [m, r], [l, (0, 2), t], [r, (2, 2), t],
            [l, (0, 0), (2, 0), r]]


def example_cube():
    """内外方框用四条直线段相连。"""
    small = [(1, 1), (3, 1), (3, 3), (1, 3)]
    large = [(0, 0), (4, 0), (4, 4), (0, 4)]
    # 外框顶点放在边中，给连接两层的边留下第三个方向。
    mid = [(1, 0), (4, 1), (3, 4), (0, 3)]
    return ([[small[i-1], small[i]] for i in range(4)] +
            [[mid[i-1], large[i], mid[i]] for i in range(4)] +
            [[mid[i], small[i]] for i in range(4)])


def tables():
    records = atlas.records(Path(__file__).with_name("planar-assembly.tex").read_text(encoding="utf-8"))
    straight = atlas.local_rows("T")
    data = {}
    for t in atlas.EXPECTED:
        live = atlas.local_rows(t)
        rows, cols, ports, external = atlas.core_matrix(t, live, straight)
        prices = {e: 1 if e in external else 2 for e in cols if e not in ports}
        data[t] = (
            [[cols[i] for i in records[t, f"P{b}"]] for b in range(2)],
            [[rows[j] for j in records[t, f"D{i}"]] for i in range(len(ports))],
            ports, {p: live[p] for p, _ in rows}, prices,
        )
    return data


def place(core, edge):
    return pair(core.place(edge[0]), core.place(edge[1]))


def selected(m, a, b):
    """形式位置从一开始编号，边号为其左侧的位置数。"""
    used = set(range(1+a, m-b, 2))
    if a:
        used.add(0)
    if b:
        used.add(m)
    if (m-a-b) % 2:
        used.add(m-b-1)
    check(len(used) == (m+1)//2 + (a and b), "形式导线费用", m, a, b)
    check(all(i in used or i-1 in used for i in range(1, m+1)), "漏掉形式位置")
    return used


def solution(job, data, independent, half=None):
    """整数态按独立集取端口。半权态分别在顶点和导线上混合，最终只计一次端口。"""
    result = set()
    for v, core in job.hubs.items():
        bit = int(v in independent) if half is None else half
        result.update(place(core, e) for e in data["H"][0][bit])
    for (u, v), path in job.wires.items():
        a, b = ((int(u in independent), int(v in independent))
                if half is None else (half, 1-half))
        used = selected(length(path), a, b)
        result.update(e for j, e in distinguished(path) if j in used)
        for start, core in centers(path):
            bit = int(start in used and start + WIDTH[core.kind] in used)
            result.update(place(core, e) for e in data[core.kind][0][bit])
    return result


def check_mandatory(job):
    """从存活的格边和所有含增点的边重新计数，不用构造器的删边补边公式。"""
    x0, x1, y0, y1 = job.bounds
    check(all(x0 < x < x1 and y0 < y < y1 and x % 100 == 0 and y % 100 == 0
              for x, y in job.removed), "删点越界或不在格上")
    check(all(x0 < x < x1 and y0 < y < y1 and (x % 100 or y % 100)
              for x, y in job.extra), "增点越界或与格点重复")
    # 直接生成修改附近的小点集，外界最近邻距离均为 100。
    affected = set(job.extra)
    nearby = set(job.extra)
    for x, y in job.removed | job.extra:
        a, b = x//100*100, y//100*100
        for i, j in product(range(-2, 4), repeat=2):
            q = (a+i*100, b+j*100)
            if q not in job.removed:
                nearby.add(q)
                if max(abs(q[0]-x), abs(q[1]-y)) <= 100:
                    affected.add(q)
    check(affected == job.changed, "受影响的源点集合")
    patch = atlas.Patch(nearby)
    radii = {p: patch.nearest_sq(p) for p in affected}
    check(radii == job.nearest, "独立复算的最近邻距离")
    # 格点之间唯一可能的最近邻边是水平或竖直的格边。逐行逐列只向前数一次。
    count = 0
    n = len(job.extra)
    for x in range(x0, x1+1, 100):
        for y in range(y0, y1+1, 100):
            p = x, y
            if p in job.removed:
                continue
            n += 1
            near = radii.get(p, 10000)
            for q in ((x+100, y), (x, y+100)):
                if q[0] <= x1 and q[1] <= y1 and q not in job.removed:
                    count += int(near == 10000 or radii.get(q, 10000) == 10000)
    for p in job.extra:
        for q in patch.square(p, 150):
            if q in job.extra and p >= q:
                continue
            count += int(atlas.sq(p, q) in (radii[p], radii.get(q, 10000)))
    check(n == job.point_count and count == job.mandatory, "点数或必选边总数", n, count)


def check_capacity(job, data):
    """复算 Lean 中 Layout.capacity 的两倍。这里检查全部列，与选择哪张对偶证书无关。"""
    price = Counter()
    for core in job.cores:
        for e, p in data[core.kind][4].items():
            price[place(core, e)] += p
    for path in job.wires.values():
        actual = dict(distinguished(path))
        for j, before in actual.items():
            price[before] += 2
            if j+1 not in actual:
                continue
            after = actual[j+1]
            s, = set(before) & set(after)
            for t in (set(before) | set(after)) - {s}:
                d = squared(s, t)
                for u in job.square(t, 173):
                    if squared(t, u) < d and u not in before and u not in after:
                        price[pair(s, u)] += 1
    check(max(price.values()) <= 2, "逐列半价分摊超额", price.most_common(1))
    for e in price:
        u, v = e
        check(squared(u, v) not in (job.nearest.get(u, 10000), job.nearest.get(v, 10000)),
              "必选边占用剩余容量", e)


def row_certificate(job, data):
    """分母为六的全局对偶。每个顶点均分三份权重，导线按二比一混合两种标记。"""
    load = Counter()
    targets = defaultdict(Counter)
    def add(s, row, w):
        targets[s][row] += w
        for u in row:
            load[pair(s, u)] += w

    def apply(core, index, weight):
        for s, row in data[core.kind][1][index]:
            add(core.place(s), tuple(sorted(core.place(u) for u in row)), weight)

    for hub in job.hubs.values():
        for i in range(3):
            apply(hub, i, 1)
    for path in job.wires.values():
        actual = dict(distinguished(path))
        check(len(actual) == sum(1 for _ in distinguished(path)), "指定边编号冲突")
        left = {place(path[0], e) for e in data["H"][2]}
        right = {place(path[-1], e) for e in data["H"][2]}
        check(actual[0] in left and actual[length(path)] in right, "枢纽端口不合")
        for start, core in centers(path):
            ports = data[core.kind][2]
            stop = start + WIDTH[core.kind]
            check({place(core, e) for e in ports} == {actual[start], actual[stop]}, "核心端口不合")
            for i, e in enumerate(ports):
                pos = start + 1 if place(core, e) == actual[start] else stop
                apply(core, i, 2 if pos % 2 else 1)
        for j, before in actual.items():
            if j+1 not in actual:
                continue
            after = actual[j+1]
            s, = set(before) & set(after)
            # 剩余普通点的两个相邻目标行由实际坐标产生。
            for t in (set(before) | set(after)) - {s}:
                d = squared(s, t)
                row = tuple(sorted(u for u in job.square(t, 173) if squared(t, u) < d))
                add(s, row, 2 if (j+1) % 2 else 1)
    check(max(load.values()) <= 6, "全局对偶列超载", load.most_common(1))
    check(sum(sum(v.values()) for v in targets.values()) ==
          6*(job.base-job.mandatory) - 3*len(job.hubs), "全局对偶值")
    return targets


def straight_rows(job, s, adj):
    """把已知侧向的离散近邻判定用于实际点，不读取任何核心表格。"""
    first, second = adj
    long_axis = 0 if first[0] != second[0] else 1
    a, b = s[long_axis], s[1-long_axis]
    u = first[1-long_axis] - b
    check(second[1-long_axis] - b == u and abs(u) == 165, "直线齿侧", s)
    def local(dx, dy):
        x, y = a + dx, b + dy
        return (x,y) if long_axis == 0 else (y,x)
    # 墙点的轴向坐标为整格，齿点在半格上。
    if a % 100 == 0:
        targets = [first, second, local(0, 200 if u > 0 else -200)]
    else:
        targets = [local(dx, u) for dx in (-150, -50, 50, 150)]
    for t in targets:
        d = squared(s, t)
        yield tuple(sorted(p for p in job.square(t, 224) if squared(p, t) < d))


def predicted(job, data):
    seen = set()
    for c in job.cores:
        for s, rows in data[c.kind][3].items():
            p = c.place(s)
            check(p not in seen, "两个核心占有同一源", p)
            seen.add(p)
            yield p, tuple(sorted(tuple(sorted(c.place(u) for u in row)) for row in rows))
    for path in job.wires.values():
        actual = dict(distinguished(path))
        for i, e in actual.items():
            if i+1 in actual:
                next_edge = actual[i+1]
                s, = set(e) & set(next_edge)
                check(s not in seen, "直线重复源", s)
                seen.add(s)
                yield s, tuple(sorted(straight_rows(job, s, (set(e) | set(next_edge)) - {s})))


def full_rows(job):
    """在整图上独立重建受影响源的候选集和远距证书，不使用预测行。"""
    patch = atlas.Patch(set())
    patch.square = job.square
    for s in sorted(job.changed):
        rows = patch.rows(s)
        check(patch.nearest_sq(s) == job.nearest[s], "实际最近邻", s)
        if rows:
            yield s, rows


def verify(job, independent, data, full):
    check(independent <= set(job.hubs) and
          all(u not in independent or v not in independent for u, v in job.wires), "独立集")
    check(not any(all(u not in subset or v not in subset for u, v in job.wires)
                  for subset in combinations(job.hubs, len(independent)+1)), "存在更大的独立集")
    if full:
        check_mandatory(job)
        check_capacity(job, data)
    integer = solution(job, data, independent)
    half = Counter(solution(job, data, independent, 0)) + Counter(solution(job, data, independent, 1))
    required = job.budget(len(independent))
    check(len(integer) + job.mandatory == required, "整数费用")
    check(sum(half.values()) + 2*job.mandatory == 2*job.base - len(job.hubs), "分数费用")
    check(max(half.values()) <= 2, "分数变量超过一")
    for e in integer | set(half):
        u, v = e
        check(u != v and u not in job.removed and v not in job.removed, "端点不合法", e)
        x0, x1, y0, y1 = job.bounds
        check(all(x0 <= x <= x1 and y0 <= y <= y1 and
                  ((x, y) in job.extra or (x % 100 == 0 and y % 100 == 0)) for x, y in e),
              "端点不属于点集", e)
        check(squared(u, v) not in (job.nearest.get(u, 10000),job.nearest.get(v, 10000)),
              "重复使用必选边", e)
    dual = row_certificate(job, data)
    expected = dict(predicted(job, data))
    count, total = len(expected), sum(map(len, expected.values()))
    for s, rows in full_rows(job) if full else list(expected.items()):
        check(expected.pop(s, None) == rows, "装配后残余行变化", s)
        for row in rows:
            check(any(pair(s, u) in integer for u in row), "整数解漏行", s)
            check(sum(half[pair(s, u)] for u in row) >= 2, "分数解漏行", s)
        check(set(dual.pop(s, {})) <= set(rows), "对偶清单中存在无效行", s)
    check(not expected and not dual, "未对齐全部源", len(expected), len(dual))
    print(f"{len(job.hubs)} 顶点，点数 {job.point_count}，必选 {job.mandatory}，"
          f"活跃源 {count}，残余行 {total}，基线 {job.base}，"
          f"整数费用 {required}，分数原始与对偶值 {job.base-len(job.hubs)//2}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full", action="store_true", help="逐个受影响源重建全部行并检查远处方向")
    args = parser.parse_args()
    data = tables()
    verify(Assembly(example_k4()), {(1, 1)}, data, args.full)
    verify(Assembly(example_cube()), {(1, 1), (3, 3), (4, 1), (0, 3)}, data, args.full)
    print("整图费用、指定边和原始对偶证书已通过" + ("，已独立重算必选边、逐列容量和每个受影响源" if args.full else ""))


if __name__ == "__main__":
    main()
