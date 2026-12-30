"""只用整数和有理数复算若干正文例子。无需 TeX 或 PDF。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import isqrt


def check(statement):
    if not statement:
        raise ArithmeticError("算例与声明不符")


def norm2(p):
    return sum(x * x for x in p)


def difference(p, q):
    return tuple(x - y for x, y in zip(p, q))


def cross(p, q):
    return p[0] * q[1] - p[1] * q[0]


def dyadic():
    # 每个候选点的两个坐标中，第二个取三位二进制反序。
    cells = [(2 * i, 2 * int(f"{i:03b}"[::-1], 2)) for i in range(8)]
    counts = []
    for k in range(5):
        w, h = 2 ** k, 2 ** (4 - k)
        boxes = list(product(range(0, 16 // w, 2), range(0, 16 // h, 2)))
        for a, b in boxes:
            check(sum((x // w, y // h) == (a, b) for x, y in cells) == 1)
        counts.append(len(boxes))
    check(counts == [8, 4, 4, 4, 8])
    for i, j, values in [(0, 7, [0, 1, 3, 7]), (1, 6, [1, 2, 2, 6])]:
        check([i + (j - i) % (2 ** k) for k in range(4)] == values)
    check([w for w in range(8) if abs(2 * w + 1 - 6) < 2] == [2, 3])
    for gap in range(1, 129):
        charges = sum(min(t, gap - t + 1) for t in
                      (1 << k for k in range(gap.bit_length())))
        check(charges == gap)
    print("分块、余数、前缀和空区间计费均已核对。")


def sections():
    h = Q(1, 5)
    check(h * h * (2 - h * h) == Q(7, 25) ** 2)
    center = Q(1, 8), Q(1, 16), Q(3, 4)
    for eta in (-Q(1, 4), Q(1, 4)):
        point = center[0], eta, eta * eta / 2
        power = norm2(difference(point, center)) - norm2(center[1:])
        check(power == eta ** 4 / 4 + eta ** 2 / 4 - eta / 8)
        check((power < 0) == (eta > 0))
    for x in (Q(-3, 2), Q(-1, 2), Q(1, 2), Q(3, 2)):
        t = x / 3
        z = (1 + 2*t - t*t) / (1 + t*t)
        w = (1 - 2*t - t*t) / (1 + t*t)
        check(z*z + w*w == 2)
        power = Q(7, 4) * (z - Q(1, 6))**2 + (w + Q(7, 24))**2 - Q(1661, 576)
        b = x * (Q(8, 9)*x*x - 1) / (1 + x*x/9)**2
        check(power == -Q(2, 9)*b and power != 0 and (power < 0) == (x**3 > x))
    for a, x in product([Q(i, 2) for i in range(-2, 3)], [Q(i, 12) for i in range(-12, 13)]):
        y, z = x*x + a*x, a*a*x*x
        check(z == (y - x*x)**2 and (1 + a*a/4)*x*x + a*x == y + z/4)
    print("切片宽度、球幂、三次比较和四次曲面上的五条二次曲线均已核对。")


def empty_pairs():
    # 用三点确定提升后的平面，逐个比较其余点的高度。
    sites = {"A": (-6, 8), "B": (-8, -6), "C": (10, 0)}
    sites.update({k.lower(): tuple(Q(2, 5)*v for v in p) for k, p in list(sites.items())})
    union = set()
    for rho, extra in [(Q(99, 100), ["Ab", "Ac", "Bc"]), (Q(101, 100), ["Ba", "Ca", "Cb"])]:
        height = {k: x*x + rho*y*y for k, (x, y) in sites.items()}
        edges = set()
        for a, b, c in combinations(sites, 3):
            u, v = difference(sites[b], sites[a]), difference(sites[c], sites[a])
            d = cross(u, v)
            if d == 0:
                continue

            def residual(k):
                p = difference(sites[k], sites[a])
                t = cross(p, v) * (height[b] - height[a]) + cross(u, p) * (height[c] - height[a])
                return height[k] - height[a] - t / d

            if all(residual(k) > 0 for k in sites if k not in (a, b, c)):
                edges.update(frozenset(pair) for pair in combinations((a, b, c), 2))
        expected = ["AB", "AC", "BC", "ab", "bc", "ac", "Aa", "Bb", "Cc"] + extra
        check(edges == {frozenset(e) for e in expected})
        union.update(edges)
    check(len(union) == 15)
    print("两种轴比各给出十二条边，合起来恰为十五对。")


def depths():
    # 原点不在有限集的凸包内，当且仅当有一条过原点的直线把所有点严格放在同侧。
    def contains(points):
        if not points:
            return False
        if (0, 0) in points:
            return True
        return not any(all(cross(p, q) > 0 or
                           (cross(p, q) == 0 and p[0]*q[0] + p[1]*q[1] > 0)
                           for q in points) for p in points)

    for c, expected in [(0, 2), (Q(3, 4), 1), (Q(-3, 2), 0)]:
        row = [(x, 1 - Q(x*x, 2) + c) for x in range(-2, 3)]
        depth = next(k for k in range(6)
                     if any(not contains(p) for p in combinations(row, 5-k)))
        check(depth == expected)
    for sample in combinations(range(6), 3):
        freq = [len(set(sample).intersection(pair)) for pair in combinations(range(6), 2)]
        check([freq.count(k) for k in range(3)] == [3, 9, 3])
        check(Q(sum((v-1)**2 for v in freq), len(freq)) == Q(2, 5))
    print("三行的深度为 2、1、0。二十个三点样本的相对误差平方均值同为 2/5。")


def seven_groups():
    sites = [(10, 0), (6, 8), (-2, 10), (-9, 4), (-9, -4), (-2, -10), (6, -8)]
    covers = []
    for i, p in enumerate(sites):
        gain = [norm2(t) - norm2(difference(p, t)) for t in sites]
        check(0 not in gain)
        covers.append({j for j, a in enumerate(gain) if a > 0})
        check(covers[-1] == {(i + d) % 7 for d in (-1, 0, 1)})
    check(all(len(a | b) < 7 for a, b in combinations(covers, 2)))
    check(len(covers[0] | covers[2] | covers[4]) == 7)
    check(all(sum(Q(1, 3) for s in covers if i in s) == 1 for i in range(7)))
    print("七组的整数最优值为 3，均匀分数覆盖及其对偶的值为 7/3。")


def six_sites():
    # 边编号用整数 10i+j，始终令 i<j。先计算所有严格改进，再从必买边开始枚举。
    sites = [(-1, 12), (-23, 0), (-20, -6), (8, -11), (23, -2), (23, 0)]
    indices = range(len(sites))
    triples = combinations(indices, 3)
    check(all(cross(difference(sites[j], sites[i]), difference(sites[k], sites[i])) > 0
              for i, j, k in triples))
    d = [[norm2(difference(p, q)) for q in sites] for p in sites]
    edges = {10*i + j: d[i][j] for i, j in combinations(indices, 2)}
    rows = [{10*min(s, u)+max(s, u) for u in indices if d[u][t] < d[s][t]}
            for s in indices for t in indices if s != t]
    forced = set().union(*(r for r in rows if len(r) == 1))
    check(forced == {3, 12, 34, 45})
    optional = sorted(edges.keys() - forced)

    def plane(graph):
        for e, f in combinations(sorted(graph), 2):
            i, j = divmod(e, 10)
            k, l = divmod(f, 10)
            if i < k < j < l:
                return False
        return True

    # 用根式的有理包围区间严格区分长度，避免依赖浮点误差。
    scale = 10 ** 9
    costs = {e: isqrt(square*scale**2) for e, square in edges.items()}
    results = []
    for k in range(len(optional)+1):
        for extra in combinations(optional, k):
            graph = forced.union(extra)
            if all(graph.intersection(row) for row in rows):
                lower = sum(costs[e] for e in extra)
                results.append((lower, lower+k, extra, plane(graph)))
    for planar, expected in [(False, (1, 25)), (True, (1, 2, 35))]:
        pool = [v for v in results if not planar or v[-1]]
        _, high, chosen, _ = min(pool)
        check(chosen == expected and all(e == chosen or cost > high for cost, _, e, _ in pool))
    check([edges[i] for i in (1, 25, 2, 35)] == [628, 1885, 685, 346])
    print("六点的三十个有向需求已核对，允许交叉与平面情形的最短方案均唯一。")


def matchings():
    for n in range(1, 9):
        def count(unmatched):
            if not unmatched:
                return 1
            u = min(unmatched)
            choices = {u ^ 1, u-2, u+2} & unmatched
            return sum(count(unmatched - {u, v}) for v in choices)

        check(count(set(range(2*n))) == [1, 2, 3, 5, 8, 13, 21, 34][n-1])
    print("一至八列梯图的完美匹配数符合斐波那契递推。")


if __name__ == "__main__":
    dyadic()
    sections()
    empty_pairs()
    depths()
    seven_groups()
    six_sites()
    matchings()
