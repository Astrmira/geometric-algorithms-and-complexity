"""笔记 591–595。检验时钟方程、无交叉压缩和双重抽样的有限计数。"""

from itertools import combinations, product
from math import comb
from random import Random

from verify_local_cuttings import check


def polynomials():
    """令 q 为单点留存概率，将每个长度的期望直接展开成 q 的整系数多项式。"""
    size = 11
    tests = 0
    for power in (1, 2, 4):
        table = []
        for k in range(size + 1):
            poly = [0] * (size + 1)
            for bits in product((0, 1), repeat=k):
                total = cur = 0
                for bit in (*bits, 0):
                    if bit:
                        cur += 1
                    else:
                        total += cur**power
                        cur = 0
                j = sum(bits)
                for i in range(k - j + 1):
                    poly[j + i] += total * comb(k - j, i) * (-1)**i
            table.append(poly)
            check(sum(poly) == k**power, "零时刻的串长代价不符")
            for i in range(size + 1):
                rhs = sum(table[j][i] + table[k - j - 1][i] - poly[i] for j in range(k))
                check(-i * poly[i] == rhs, "后向方程系数不符")
                tests += 1
        for num in range(1, 11):
            val = [sum(a * num**i * 10**(size-i) for i, a in enumerate(row)) for row in table]
            for k in range(size + 1):
                for j in range(k + 1):
                    check(val[j] + val[k - j] <= val[k], "拼接后不满足超可加性")
                    tests += 1
    return tests


def turn(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])


def hull(points):
    def lower(seq):
        stack = []
        for p in seq:
            while len(stack) >= 2 and turn(stack[-2], stack[-1], p) <= 0:
                stack.pop()
            stack.append(p)
        return stack[:-1]
    seq = sorted(points)
    return lower(seq) + lower(reversed(seq))


def edges(poly):
    return set(zip(poly, poly[1:]+poly[:1]))


def encode(points, box):
    """每个约束形如 ax+by<c。只保存接触顶点、相邻边与所在半平面。"""
    y = {v for v in points if all(a*v[0]+b*v[1] < c for a, b, c in box)}
    if len(y) < 3:
        return y, y, set()
    pol = hull(y)
    cuts = set()
    for a, b, _ in box:
        i = max(range(len(pol)), key=lambda j: a*pol[j][0]+b*pol[j][1])
        u, v, w = pol[i-1], pol[i], pol[(i+1) % len(pol)]
        cuts.update(((u, v), (v, w)))
        check(turn(u, v, w) > 0, "凸包两相邻边没有形成严格左转")
    chosen = {p for pair in cuts for p in pair}
    check(len(chosen) <= 3*len(box), "单元证书超出三倍边数")
    check(cuts <= edges(hull(chosen)), "所存边在压缩后不再相邻")
    return y, chosen, cuts


def recover(points, stored, graph, cuts):
    todo = set(stored)
    out = set()
    while todo:
        root = todo.pop()
        block = {root}
        reach = [root]
        while reach:
            x = reach.pop()
            for a, b in graph:
                if x in (a, b):
                    q = b if x == a else a
                    if q in todo:
                        block.add(q)
                        todo.remove(q)
                        reach.append(q)
        if len(block) >= 3:
            signs = [e for e in cuts if e[0] in block]
            block = {p for p in points if all(turn(a, b, p) >= 0 for a, b in signs)}
        out.add(frozenset(block))
    return out


def compression(rng):
    trials = blocks = comparisons = 0
    for _ in range(230):
        pts = []
        for _ in range(rng.randrange(8, 56)):
            while True:
                p = (rng.randrange(-500, 501), rng.randrange(-500, 501))
                if p not in pts and all(turn(a, b, p) for a, b in combinations(pts, 2)):
                    break
            pts.append(p)
        for count in (1, 3, 7, 13):
            # 用最近点区域产生内部不交、斜率各异的凸多边形。
            sites = rng.sample(pts, min(len(pts), count))
            actual, stored, graph, cuts = set(), set(), set(), set()
            for x, y in sites:
                box = [(1, 0, 600), (-1, 0, 600), (0, 1, 600), (0, -1, 600)]
                box += [(2*(a-x), 2*(b-y), a*a+b*b-x*x-y*y) for a, b in sites if (a, b) != (x, y)]
                if rng.randrange(2):
                    box += [(5, -3, 1600), (-2, 7, 2400)]
                group, support, marks = encode(pts, box)
                if not group:
                    continue
                actual.add(frozenset(group))
                check(not stored.intersection(support), "两块使用同一个内部点")
                stored.update(support)
                if len(support) >= 2:
                    graph.update(edges(hull(support)))
                cuts.update(marks)
                blocks += 1
            for (a, b), (c, d) in combinations(graph, 2):
                check(turn(a, b, c)*turn(a, b, d) >= 0 or turn(c, d, a)*turn(c, d, b) >= 0,
                      "不同分块的边发生横穿")
                comparisons += 1
            check(recover(pts, stored, graph, cuts) == actual, "由无向分支和标记不能恢复开迹")
            trials += 1
    return trials, blocks, comparisons


def ghost():
    """枚举点集上概率各半的两份样本。按对称差重组后比较纯色事件。"""
    pts = [(0, 0), (20, 0), (4, 7), (6, 12), (9, 4), (16, 17), (2, 13), (17, 6)]
    n = len(pts)
    # 采用互不相交的斜向开条带，用大框截断后仍是凸多边形。
    val = [7*x+3*y for x, y in pts]
    check(len(set(val)) == n, "投影次序有并列")
    levels = [2*v-1 for v in sorted(val)] + [2*max(val)+1]
    masks = set()
    for a, b in combinations(levels, 2):
        masks.add(sum(1 << i for i, v in enumerate(val) if a < 2*v < b))
    pairs = {a | b for a, b in combinations(masks, 2) if not a & b and min(a.bit_count(), b.bit_count()) >= 2}
    subsets = range(1 << n)
    count = 0
    for fam, hits in ((masks, 3), (pairs, 2)):
        direct = other = bound = 0
        for u in subsets:
            allowed = {x for x in fam if not (x & u)}
            for v in subsets:
                direct += any((x & v).bit_count() >= hits for x in allowed)
                count += 1
        for pool in subsets:
            traces = {x & pool for x in fam if (x & pool).bit_count() >= hits}
            # 非对称差位置可以同时入样或同时不入样，计入两种。
            never = 1 << (n - pool.bit_count())
            for blue in subsets:
                if blue & ~pool:
                    continue
                other += never * any((x & blue) == x for x in traces)
            bound += sum(1 << (n - x.bit_count()) for x in traces)
        check(direct <= other <= bound, "对称差与纯色并集上界不一致")
    return count


if __name__ == "__main__":
    print("后向方程与超可加性核验数", polynomials())
    print("分割数、非空组数与交叉检查数", *compression(Random(20261218)))
    print("双重抽样有序对数", ghost())
