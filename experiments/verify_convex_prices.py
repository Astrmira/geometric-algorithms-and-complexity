"""从严格凸坐标重建两种交叉松弛的实边、整行和最优上界证书。"""
from collections import Counter
from itertools import combinations


def check(ok, reason):
    if not ok:
        raise ValueError(reason)


def edge(i, j):
    return tuple(sorted((i, j)))


def convex_data(r, reverse):
    """用整数清分母，保留原来八个锚点的相对位置。"""
    old = [(-8, 75), (390, 0), (1120, 120), (1506, 190), (1624, 215),
           (1340, 610), (515, 1420), (454, 1442), (-8, 80)]
    m = 2*r - 2
    f = 10**21 * (m + 1)**9
    scale = 2 * f**3
    # 负编号按顺序表示替换原第一个站点的整条链。
    chain = [-j-1 for j in range(m+1)]
    cyclic = [0, *chain, *range(2, 9)]
    p = {i: (scale*x, scale*y) for i, (x, y) in enumerate(old) if i != 1}
    for i, j in enumerate(chain):
        a = 200*m*i + 2*i*i
        h = 2 * (m-i if reverse else i) + 11 * (i % 2)
        b = 2*f*f*a
        c = f*a*a - 2*h
        p[j] = (scale*390 + 1420*b + 125*c, -125*b + 1420*c)
    # 按定理中的整数标签消除等距、共线和共圆退化。
    n = len(cyclic)
    radius = max(abs(t) for pt in p.values() for t in pt)
    factor = 1 + 16*n**9 + 32*(radius+1)*n**3
    new = {i: (factor*p[i][0]+2*n*n*k, factor*p[i][1]+k*k)
           for k, i in enumerate(cyclic, 1)}
    return cyclic, new, chain


def audit(r, reverse=True):
    cyclic, point, chain = convex_data(r, reverse)
    n = len(cyclic)
    pos = {i: a for a, i in enumerate(cyclic)}
    even = chain[::2]
    first, last = chain[0], chain[-1]
    prices = 3*r + 7

    def orientation(i, j, k):
        a, b = point[i]
        x, y = point[j]
        s, t = point[k]
        return (x-a)*(t-b) - (y-b)*(s-a)

    def crosses(e, f):
        i, j = sorted(map(pos.get, e))
        x, y = sorted(map(pos.get, f))
        return i < x < j < y or x < i < y < j

    def plane(edges):
        return all(not crosses(e, f) for e, f in combinations(edges, 2))

    check(all(orientation(*triple) > 0 for triple in combinations(cyclic, 3)), "严格凸性不符")
    distances = {edge(i, j): sum((u-v)**2 for u, v in zip(point[i], point[j], strict=True))
                 for i, j in combinations(cyclic, 2)}
    check(len(set(distances.values())) == n*(n-1)//2, "全局边长有平局")

    def dist(i, j):
        return 0 if i == j else distances[edge(i, j)]

    def star(i, others):
        return {edge(i, x) for x in others}

    rows = {(i, j): star(i, (k for k in cyclic if dist(k, j) < dist(i, j)))
            for i in cyclic for j in cyclic if i != j}
    check(len(rows) == n*(n-1), "行数变化")
    pack = {
        (0, first): star(0, chain), (2, 6): star(2, [5, 6, 7, *chain]),
        (8, 4): star(8, [2, 3, 4, 5, *chain]), (8, 0): {edge(8, 0)},
        (3, 2): {edge(2, 3)}, (3, 4): {edge(3, 4)}, (3, 5): {edge(3, 5)},
        (5, 7): star(5, [6, 7]), (7, 6): {edge(6, 7)},
    }
    for u, v in zip(chain, chain[1:]):
        pack[u, v] = {edge(u, v)}
    for u in even:
        pack[u, 6] = star(u, [5, 6, 7]) | star(u, (j for j in chain if dist(j, 6) < dist(u, 6)))
    check(len(pack) == prices and all(rows[k] == v for k, v in pack.items()), "打包行支撑错误")
    charged = Counter(e for row in pack.values() for e in row)
    check(max(charged.values()) == 1, "打包行共享了列")
    check(rows[8, 7] == star(8, [5, 6, 7]), "反向第七行有误")
    check(rows[7, 8] == star(7, [0, 2, 8, *chain]), "正向第八行有误")
    check(rows[2, last] == star(2, [0, 8, *chain]), "对照行有误")
    free = {edge(0, 2), edge(0, 7), edge(6, 8), edge(7, 8)} | star(7, chain[1::2])
    check(not free.intersection(charged), "未计价列出现于打包行")
    end = last if reverse else first
    a, d, small = edge(end, 5), edge(end, 6), edge(last, 2)
    c = star(7, even)
    z, u, f, g, h = edge(2, 7), edge(2, 8), edge(5, 8), edge(7, 8), edge(first, 8)
    check(rows[end, 6] == {a, d, edge(end, 7)}, "最低径向点支撑有误")
    check(all(crosses(f, col) for col in c | {z}), "控价交叉缺失")
    fixed = {edge(0, first), edge(0, 8), edge(2, 3), edge(3, 4), edge(3, 5),
             edge(5, 6), edge(6, 7)} | {edge(v, w) for v, w in zip(chain, chain[1:])}
    skip = {edge(i, j) for i, j in zip(even, even[1:])}

    def covers(weights, denominator, cost, forced):
        check(sum(weights.values()) == cost and weights[g] == forced, "总价或强制列错误")
        check(all(0 <= v <= denominator for v in weights.values()), "边权越界")
        check(all(sum(weights.get(e, 0) for e in row) >= denominator for row in rows.values()),
              "真实需求未覆盖")

    def mixture(atoms, denominator, extra):
        weight = Counter()
        check(sum(mult for mult, _ in atoms) == denominator, "概率质量错误")
        for mult, cols in atoms:
            check(plane(fixed | cols), "非平面分量")
            weight.update({e: mult for e in fixed | cols})
        covers(weight, denominator, prices*denominator + extra, extra)

    if reverse:
        k, den = r+2, 3*r+5
        high = skip | {a, small, f}
        low = c | {z, u, g}
        support = fixed | high | low
        w = {e: k if e in fixed else k-1 if e in high else 1 for e in support}
        covers(w, k, prices*k + 1, 1)
        # 正支撑交叉图的边集逐项核对，任意团因而至多二元。
        pairs = {frozenset((e, j)) for e, j in combinations(support, 2) if crosses(e, j)}
        exact = ({frozenset((e, j)) for e in c for j in (u, f)}
                 | {frozenset((a, z)), frozenset((a, u)), frozenset((f, z))})
        check(pairs == exact, "交叉团支撑不符")
        check(all(sum(w[e] for e in pair) <= k for pair in pairs), "交叉边超过单位价")
        check(all(crosses(e, j) for e, j in combinations((d, f, z), 2)), "缺少三角约束")
        cycle = [a, z, f, edge(last, 7), u]
        check(all(crosses(cycle[i], cycle[j]) == ((i-j) % 5 in (1, 4))
                  for i, j in combinations(range(5), 2)), "五环不成立")
        mixture([(3*r, high), (2, skip | {u, small, f}), (2, c | {z, g}),
                 (1, c | {a, d, small, h, g})], den, 3)
        ordinary = (fixed | high | {edge(first, 7)}) - {edge(even[0], even[1])}
        planar = fixed | high | {g}
        check(plane(planar), "整数平面上界有交叉")
        covers(Counter(ordinary), 1, prices, 0)
        covers(Counter(planar), 1, prices+1, 1)
    else:
        for j in even[1:]:
            for tri in ((a, u, edge(j, 7)), (d, f, edge(j, 7))):
                check(all(crosses(x, y) for x, y in combinations(tri, 2)), "同锚对照缺三角")
        mixture([(r, skip | {small, a, f}), (1, c | {small, h, g})], r+1, 1)
    model = "逆序" if reverse else "正序"
    print(f"{model}构造，{n} 点、{len(rows)} 行、{len(distances)} 列，全部满足。")


if __name__ == "__main__":
    for size in (2, 3, 4, 7, 16, 40):
        audit(size)
        if size >= 3:
            audit(size, False)
