"""独立复核九点严格导航实例的原始需求、平面代价和分块凸包价格。"""

from collections import Counter
from itertools import combinations, permutations, product


POINTS = (
    (160, -26), (146, 39), (30, 81), (-42, 95), (-93, 103),
    (-94, 28), (-93, -24), (-91, -85), (92, -63),
)
INDICES = range(len(POINTS))


def check(ok, reason):
    if not ok:
        raise ValueError(reason)


def edge(i, j):
    return min(i, j), max(i, j)


def dist2(i, j):
    x, y = POINTS[i]
    u, v = POINTS[j]
    return (x - u) ** 2 + (y - v) ** 2


def turn(i, j, k):
    x, y = POINTS[i]
    u, v = POINTS[j]
    a, b = POINTS[k]
    return (u - x) * (b - y) - (v - y) * (a - x)


def incircle(i, j, k, l):
    return (dist2(i, l) * turn(l, j, k) - dist2(j, l) * turn(l, i, k)
            + dist2(k, l) * turn(l, i, j))


def crosses(e, f):
    i, j = e
    k, l = f
    return (turn(i, j, k) * turn(i, j, l) < 0
            and turn(k, l, i) * turn(k, l, j) < 0)


def plane(edges):
    return not any(crosses(e, f) for e, f in combinations(edges, 2))


def plane_sets(remaining):
    """先选定一条弦，再剔除与之相交的剩余弦，各无交集恰访问一次。"""
    yield frozenset()
    for i, e in enumerate(remaining):
        after = [f for f in remaining[i + 1:] if not crosses(e, f)]
        for part in plane_sets(after):
            yield part | {e}


def main():
    edges = set(combinations(INDICES, 2))
    hull = {edge(i, (i + 1) % len(POINTS)) for i in INDICES}
    check(len(edges) == len({dist2(*e) for e in edges}) == 36, "距离出现并列")
    check(all(turn(*t) > 0 for t in combinations(INDICES, 3)), "循环顺序非严格凸")
    check(all(incircle(*t) for t in combinations(INDICES, 4)), "出现共圆四点")
    check(not any(crosses(e, f) for e in hull for f in edges), "外边与别边相交")

    # 需求逐一从欧氏严格下降重建，不把端点互换当作同一行。
    rows = {(i, j): {edge(i, k) for k in INDICES
                    if k != i and dist2(k, j) < dist2(i, j)}
            for i, j in permutations(INDICES, 2)}
    check(len(rows) == 72, "有序需求计数异常")
    dual = [(0, 1), (0, 8), (2, 0), (2, 3), (3, 4), (4, 5),
            (5, 1), (5, 6), (6, 0), (6, 7), (7, 8)]
    check(all(rows[i].isdisjoint(rows[j]) for i, j in combinations(dual, 2)),
          "普通线性规划对偶有重复负荷")
    a, b, c, d, w = (3, 5), (3, 6), (3, 8), (5, 8), (6, 8)
    ordinary = hull | {b, d}
    upper = hull | {(1, 6), (1, 8), (3, 5)}
    check(len(ordinary) == len(dual) == 11 and all(ordinary & s for s in rows.values()),
          "普通价格上下界不符")
    check(len(upper) == 12 and plane(upper) and all(upper & s for s in rows.values()),
          "平面整数上界不成立")

    # 任意凸分解中含有这对互反需求的原子都得购买该条外边。
    for i, j in hull:
        left = rows[i, j] - {(i, j)}
        right = rows[j, i] - {(i, j)}
        check(all(crosses(x, y) for x, y in product(left, right)), "外边强制失败")
    residual = {r: s for r, s in rows.items() if hull.isdisjoint(s)}
    by_source = {r[0]: s for r, s in residual.items()}
    check(set(residual) == {(3, 7), (5, 1), (6, 0), (8, 2)}, "余下需求不符")
    freq = Counter(e for s in residual.values() for e in s)
    check({e for e in freq if freq[e] >= 2} == {a, b, c, d} and max(freq.values()) == 2,
          "共享列不符")
    solo = {i: {e for e in s if freq[e] == 1} for i, s in by_source.items()}
    check(solo[6] >= {w} and crosses(b, d), "半权构造的边关系异常")
    two = [set(p) for p in combinations(sorted(edges - hull), 2)
           if all(set(p) & s for s in residual.values())]
    check(two == [{b, d}], "两条可选边的唯一解不符")

    # 所有余下需求只用对角线。删去外边不会改变它们，因而只遍历对角线。
    atoms = list(plane_sets(sorted(edges - hull)))
    check(len(set(atoms)) == len(atoms), "重复枚举了平面原子")
    check(min(len(f) for f in atoms if all(f & s for s in residual.values())) == 3,
          "平面整数下界不符")
    for f in atoms:
        paid = {i for i, s in by_source.items() if f & s}
        if {3, 5} <= paid:
            check(len(f & ({a, c} | solo[3] | solo[5])) >= 1, "双行不等式失效")
        if {3, 5, 8} <= paid:
            check(len(f & ({a, c} | solo[3] | solo[5] | solo[8])) + (d in f) >= 2,
                  "三行不等式失效")

    # 逐个原始双行找两个互补原子。所有双行使用同一向量，五条弦均为半权。
    half = {a, b, c, d, w}
    parts = [(hull | f, hull | (half - f)) for f in atoms
             if f <= half and a in f and plane(half - f)]
    count = 0
    for s, t in combinations(rows.values(), 2):
        check(any(s & x and t & x and s & y and t & y for x, y in parts),
              "某双行没有互补分解")
        count += 1
    check(count == 2556, "双行未遍历完毕")
    check(2 * len(hull) + len(half) == 23, "半权目标值错误")

    # 仅在固定全部外边时复核一行层的 34/3；普通无条件一行层不在此断言内。
    weights3 = {3: 1, 5: 2, 6: 3, 8: 2}
    for e in edges - hull:
        load = sum(weights3[i] for i, s in by_source.items() if e in s)
        check(load - int(e in {b, d}) <= 3, "交叉扣减后的列负荷不合法")
    for r, s in rows.items():
        phases = ([{b}, {a, d, w}, {c, d, w}] if r == (3, 7)
                  else [{a, b, c}, {d, w}, {d, w}])
        check(all(plane(hull | f) and (hull | f) & s for f in phases), "单行原子不合法")
        check(Counter(e for f in phases for e in f) == Counter([a, b, c, d, d, w, w]),
              "单行原子的边际向量变化")
    check(3 * len(hull) + sum(weights3.values()) - 1 == 34, "单行层价格异常")
    print(f"九点核验通过，{len(rows)} 个有序需求，{count} 对原始双行，"
          f"{len(atoms)} 个无交对角线子集。")
    print("普通线性与整数最优均为 11，平面整数最优为 12。")
    print("固定外边时一行层为 34/3，自由双行层为 23/2，三行层价格为 12。")


if __name__ == "__main__":
    main()
