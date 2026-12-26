"""平面弱网笔记 1660–1667 的有限复核。所有比较均使用整数或有理数。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def partitions(values, blocks):
    """相邻秩块用真实边界值，刻意保留可能的并列。"""
    order = sorted(range(len(values)), key=lambda i: (values[i], i))
    ids = [0] * len(values)
    cuts = []
    for rank, i in enumerate(order):
        ids[i] = rank * blocks // len(values)
        if rank and ids[i] != ids[order[rank-1]]:
            cuts.append(values[i])
    return ids, cuts


def scale_test(rng, stats):
    """核对两秩表的方向、分界值和遗漏旗覆盖。"""
    for _ in range(150):
        n = rng.randrange(4, 23)
        slope = [0]
        intercept = [0]
        x = F(2) ** rng.randrange(-90, 3)
        for _ in range(1, n):
            step = F(2) ** rng.randrange(-90, 90)
            slope.append(slope[-1]+step)
            intercept.append(intercept[-1]-x*step*rng.choice((F(1, 2), 1, 2)))
        for _ in range(rng.randrange(8)):
            slope.append(rng.choice(slope[:n]))
            intercept.append(rng.choice(intercept[:n]))
        for blocks in (2, 3, 5, 7, 11):
            if blocks > len(slope):
                continue
            sa, sc = partitions(slope, blocks)
            ba, bc = partitions(intercept, blocks)
            hit = [any(s != slope[i] and
                       x*abs(s-slope[i]) <= 4*abs(b-intercept[i]) <= 16*x*abs(s-slope[i])
                       for s in sc for b in bc) for i in range(n)]
            for i, j, k in combinations(range(n), 3):
                if sa[i] < sa[j] < sa[k] and ba[i] > ba[j] > ba[k]:
                    p = i if slope[j]-slope[i] >= slope[k]-slope[j] else k
                    assert hit[p]
                    stats["秩分离三元组"] += 1
            left, right = set(), set()
            for i in rng.sample(range(n), n):
                if not hit[i] and sa[i] not in left and ba[i] not in right:
                    left.add(sa[i])
                    right.add(ba[i])
            assert len(left) == len(right) <= 2
            assert all(hit[i] or sa[i] in left or ba[i] in right for i in range(n))
            stats["遗漏旗"] += hit.count(False)
            stats["秩块覆盖"] += 1


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def solve_square(rows):
    """每个等式的末项是右端。退化时留给其他活跃方程组。"""
    a = [list(map(F, row)) for row in rows]
    for i in range(len(a)):
        pivot = next((j for j in range(i, len(a)) if a[j][i]), None)
        if pivot is None:
            return
        a[pivot], a[i] = a[i], a[pivot]
        a[i] = [x/a[i][i] for x in a[i]]
        for j in range(len(a)):
            if j != i and a[j][i]:
                a[j] = [x-a[j][i]*y for x, y in zip(a[j], a[i])]
    return [row[-1] for row in a]


def equilibrium(payoff):
    """三个测试，单记录约束为单位上界，总质量二，每个有两种有限收益迹。"""
    # 以总质量多面体的三个顶点作重心坐标，顶点 j 只缺第 j 项。
    vertices = [[int(i != j) for i in range(3)] for j in range(3)]
    for active in product(range(2), repeat=3):
        # 在当前分片内最大收益关于三个重心权重是线性的。
        gain = [[dot(row[b], v) for v in vertices] for row, b in zip(payoff, active)]
        larger = [[dot(row[b], v)-dot(row[1-b], v) for v in vertices]
                  for row, b in zip(payoff, active)]
        for idx in range(1, 8):
            support = [i for i in range(3) if idx >> i & 1]
            size = len(support)
            first = support[0]
            # 目标顶点 j 的取值等于总收益减去第 j 项收益。
            tests = larger+[[x-y for x, y in zip(gain[first], gain[i])] for i in range(3)]
            tests += [[int(i == j) for j in range(3)] for i in range(3)]
            tests = [[test[i] for i in support] for test in tests]
            equal = [tests[3+i] for i in support[1:]]
            for pairs in combinations(tests, size-1):
                sol = solve_square([[1]*size+[1]]+[r+[0] for r in pairs])
                if sol is None or any(dot(a, sol) < 0 for a in tests):
                    continue
                if any(dot(a, sol) != 0 for a in equal):
                    continue
                weights = [sum(sol[i]*vertices[j][k] for i, j in enumerate(support))
                           for k in range(3)]
                return weights, vertices
    raise AssertionError("有理分片未找到变分不等式的解")


def payoff_test(rng, stats):
    for _ in range(120):
        payoff = [[[rng.randrange(10) for _ in range(3)] for _ in range(2)] for _ in range(3)]
        weights, vertices = equilibrium(payoff)
        assert sum(weights) == 2 and all(0 <= x <= 1 for x in weights)
        scores = [max(dot(row, weights) for row in options) for options in payoff]
        # 分片和活跃约束都不用于最后的独立比较。
        assert dot(weights, scores) == min(dot(v, scores) for v in vertices)
        stats["有理变分解"] += 1
        if any(x.denominator > 1 for x in weights):
            stats["非整数变分解"] += 1


def area(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])


def upper_chain(points):
    hull = []
    for p in sorted(points):
        while len(hull) >= 2 and area(hull[-2], hull[-1], p) >= 0:
            hull.pop()
        hull.append(p)
    return hull


def covers(hull, q):
    return all(area(u, v, q) <= 0 for u, v in zip(hull, hull[1:]))


def sample_test(rng, stats):
    """枚举取样子集，独立比较留一法、抽样恒等式和上链割线。"""
    ends = [(0, 0), (20, 0)]
    for _ in range(30):
        sites = [(x, rng.randrange(1, 2000)) for x in range(1, 9)]
        pi = F(rng.randrange(1, 8), 8)
        lhs = rhs = 0
        for mask in range(1 << len(sites)):
            taken = [p for j, p in enumerate(sites) if mask >> j & 1]
            chance = pi**len(taken)*(1-pi)**(len(sites)-len(taken))
            hull = upper_chain(taken+ends)
            lost = set(taken)-set(hull)
            assert lost == {p for p in taken if covers(upper_chain(
                [q for q in taken if p != q]+ends), p)}
            lhs += chance*len(lost)
            rhs += chance*pi*sum(covers(hull, p) for p in sites)
            for p, q in combinations(hull[1:-1], 2):
                assert area(p, q, ends[0]) <= 0 and area(p, q, ends[1]) <= 0
                assert abs(q[1]-p[1])*p[0] <= p[1]*(q[0]-p[0])
                assert abs(q[1]-p[1])*q[0] <= q[1]*(q[0]-p[0])
                stats["上链割线"] += 1
            stats["留一法样本"] += 1
        assert lhs <= rhs
        stats["有理期望比较"] += 1


def history_test(rng, stats):
    for _ in range(100):
        # 当前基线为零。允许窄带宽度为零和重合端点。
        v = rng.randrange(25)
        a, b = rng.randrange(-5, 7), rng.randrange(250, 410)
        sites = [(x, a*x+b+rng.randint(-v, v)) for x in range(11)]
        for i, j in combinations(range(12), 2):
            lo, hi = sites[i], sites[j-1]
            on_top = 0
            for q in sites[i:j]:
                for h in [8*v, 16*v, F(19, 10)*q[1], rng.randrange(601)]:
                    if 8*v <= h <= F(19, 10)*q[1] and h > 0:
                        z = (q[0], q[1]-F(h, 2))
                        assert z[1] >= 0 and area(lo, hi, z) <= 0
                        if lo == hi:
                            assert z[1] <= lo[1]
                        on_top += 1
            stats["梯形平移"] += on_top


def transfer_test(rng, stats):
    for _ in range(160):
        # 无穷小横距与正纵向剪切，输入和输出都在整数格上表示。
        x = sorted(rng.sample(range(1, 240), 35))
        y, slope = rng.randint(-500, 500), rng.randrange(90)
        points = [(0, y)]
        for t in x:
            slope -= rng.randrange(1, 11)
            y += slope*(t-points[-1][0])
            points.append((t, y))
        scale, shear = rng.randrange(1, 40), rng.randrange(-99, 99)
        points = [(t, scale*y+shear*t) for t, y in points]
        bound = max(abs(y) for _, y in points)
        v = rng.randrange(10, 50)
        w = rng.randrange(1, 7)
        inside = [p for p in points if p[0] > v and p[0]+v < points[-1][0]]
        clusters = Counter(p[0]//w for p in inside)
        pairs = 0
        for p, q in combinations(inside, 2):
            assert abs(q[1]-p[1])*v <= 2*bound*(q[0]-p[0])
            if p[0]//w == q[0]//w:
                assert abs(q[1]-p[1])*v <= 2*bound*w
                pairs += 1
        assert len(inside) <= 2*pairs+sum(a == 1 for a in clusters.values())
        stats["横距传递近点对"] += pairs
        stats["内部插值比较"] += len(inside)*(len(inside)-1)//2

    for _ in range(100):
        p = [rng.randrange(1, 8000) for _ in range(40)]
        l = [rng.randrange(1, 8000) for _ in range(32)]
        direct = 0
        charge = 0
        for a, b in product(p, l):
            direct += min(a, b)
            charge += sum(1 << j for j in range(14) if 1 << j <= a and 1 << j <= b)
        assert direct <= charge < 2*direct
        stats["两侧小权重"] += len(p)*len(l)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    rng, counts = Random(1667), Counter()
    for test in [scale_test, payoff_test, sample_test, history_test, transfer_test]:
        test(rng, counts)
    assert len(counts) == 12 and all(n > 0 for n in counts.values())
    for key, n in sorted(counts.items()):
        print(f"{key}共 {n:,} 项。")
    print("方向秩块、变分条件、抽样计数及横距传递通过有限核验。")


if __name__ == "__main__":
    main()
