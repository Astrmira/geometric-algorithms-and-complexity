"""手册第 2 问第 1652–1659 篇的有限复核。检查离散计数与齐次代数，不代替渐近论证。"""
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations
from random import Random


def run_counts():
    """遍历六个邻居上的三个连续划分及全部删旗集。"""
    n = 6
    codes = [[(mask & ((1 << i) - 1)).bit_count() for i in range(n)]
             for mask in range(1 << (n-1))]
    checks = tight = 0
    for a, b, c in combinations(range(len(codes)), 3):
        rows = [codes[t] for t in (a, b, c)]
        tuples = list(zip(*rows))
        for mask in range(1 << n):
            keep = [i for i in range(n) if mask >> i & 1]
            actual = len({tuples[i] for i in keep})
            cap = int(bool(keep)) + sum(max(0, len({x[i] for i in keep})-1) for x in rows)
            assert actual <= cap
            tight += actual == cap and actual >= 3
            checks += 1
    # 两个交错二分可以达到四个元组，因此此处的连续性不能省略。
    assert len(set(zip([0, 0, 1, 1], [0, 1, 0, 1]))) == 4 > 1+1+1
    return checks, tight


def dual_cut(points, edges, samples, cap, step):
    """用固定参数和样本直线生成开梯形，按横坐标再切分。"""
    groups = defaultdict(list)
    # 对测试直线的截距加不同微量，避免整横坐标处的交点和边界平局。
    samples = [(a, b*1009+i+1) for i, (a, b) in enumerate(samples)]
    samples = [(1009*a, b) for a, b in samples]
    used = {e[step] for e in edges}
    for label in sorted(used, key=lambda k: points[k]):
        x, y = points[label]
        y *= 1009
        below, above = [], []
        for i, (a, b) in enumerate(samples):
            height = a*x+b
            if height == y:
                break
            (below if height < y else above).append((height, i))
        else:
            lo = max(below, default=(0, -1))[1]
            hi = min(above, default=(0, -1))[1]
            # 两条固定边界之间的间隙可以被其他直线截断，需标出对应的连通段。
            gaps = 0
            for a, b in samples:
                for wall in {lo, hi} - {-1}:
                    c, d = samples[wall]
                    if (b-d-(c-a)*x)*(c-a) < 0:
                        gaps += 1
            groups[lo, hi, gaps].append(label)
    return {v: (cell, j//cap) for cell, vs in groups.items() for j, v in enumerate(vs)}


def grid_table(rng, wide):
    """整点与整斜率的精确关联，在星内保持双侧参数互异。"""
    rows = [(a, b) for a in range(9) for b in range(30)]
    edges = [((x, a*x+b), i) for i, (a, b) in enumerate(rows) for x in range(12)]
    points = sorted({p for p, _ in edges})
    point_id = {p: i for i, p in enumerate(points)}
    edges = [(point_id[p], i) for p, i in edges]
    # 同侧按字典序打破参数平局，沿任一对偶线这些参数原已互异。
    parts = []
    for level in range(4):
        samples = rng.sample(rows, 1 if wide else 4+level*3)
        first = dual_cut(points, edges, samples, (250 if wide else 7)*(level+1), 0)
        blocks = defaultdict(list)
        for e in edges:
            if e[0] in first:
                blocks[first[e[0]]].append(e)
        layer = {}
        for key, es in blocks.items():
            sites = sorted({p for p, _ in es})
            tests = [(-points[p][0], points[p][1])
                     for p in rng.sample(sites, min(len(sites), 1 if wide else 2+level))]
            second = dual_cut(rows, es, tests, (92 if wide else 5)+level, 1)
            for p, i in es:
                if i in second and rng.randrange(16) != 0:
                    layer[p, i] = (key, second[i])
        parts.append(layer)
    common = sorted(set.intersection(*(set(part) for part in parts)))
    assert common
    stars = defaultdict(list)
    for e in common:
        for side in (0, 1):
            stars[side, e[side]].append(e)
    n = 0
    for es in stars.values():
        for part in parts:
            word = [part[e] for e in es]
            assert len(set(word)) == 1 + sum(a != b for a, b in zip(word, word[1:]))
        n += 1
    # 每个元组在更粗一级只有唯一的父元组。
    names = {e: tuple(p[e] for p in parts) for e in common}
    copies = defaultdict(set)
    for e in common:
        for lev in range(len(parts)+1):
            for side in (0, 1):
                copies[lev, names[e][lev:], side, e[side]].add(e)
    def limit(lev, side):
        return (1, 1, 1, 1, 3)[lev] + (side if lev == 3 else 0)

    initial = set(common)
    charged = set()
    budget = 0
    while True:
        removed = False
        for key, ids in copies.items():
            lev, _, side, _ = key
            threshold = limit(lev, side)
            live = ids & initial
            if live and len(live) < threshold:
                assert key not in charged
                charged.add(key)
                budget += threshold-1
                removed = True
                initial.difference_update(live)
        if not removed:
            break
    assert len(common)-len(initial) <= budget
    # 与各轮同时删除的结果独立比较。
    other = set(common)
    while True:
        bad = set()
        for (lev, _, side, _), ids in copies.items():
            if len(other & ids) < limit(lev, side):
                bad.update(ids & other)
        if not bad:
            break
        other.difference_update(bad)
    assert initial == other
    return len(common), n, len(charged), len(initial)


def determinant(u, v, w):
    return sum(u[i] * (v[(i+1)%3]*w[(i+2)%3]-v[(i+2)%3]*w[(i+1)%3]) for i in range(3))


def invariant(frame, targets):
    """用行列式比计算标架坐标，允许与标架共享标号。"""
    def read(p):
        return tuple(determinant(p, frame[(i+1)%3], frame[(i+2)%3]) for i in range(3))

    col = read(frame[3])
    result = []
    for u in targets:
        t = [F(x, y) for x, y in zip(read(u), col)]
        peak = max(map(abs, t))
        result.append([x / peak for x in t])
    return abs(determinant(*result))


def arithmetic(rng):
    count = 0
    vectors = [(i, i*i, 1) for i in range(-3, 5)]
    for _ in range(300):
        matrix = [rng.sample(range(-19, 20), 3) for _ in range(3)]
        if not determinant(*matrix):
            continue
        frame = rng.sample(vectors, 4)
        triple = rng.sample(vectors, 3)
        before = invariant(frame, triple)

        def change(p):
            factor = rng.choice([-17, -2, 1, 3, 10])
            return tuple(factor*sum(x*y for x, y in zip(row, p)) for row in matrix)

        assert before == invariant(list(map(change, frame)), list(map(change, triple)))
        count += 1

    for j in range(1, 129):
        h = F(1, 2**j)
        triple = [(1, 0, 1), (0, 1, 1), (1, h, 1)]
        frame = [(1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1)]
        assert invariant(frame, triple) == h
    return count


def exponents():
    """保留两次返回时的指数余量，所有比较均用有理数。"""
    x = F(27, 10) * F(4, 5)
    assert x + F(99, 100) > F(302, 100)
    for _ in range(2):
        x = x/2+F(3, 2)*F(99, 100)
    assert x == F(1107, 400) > F(27, 10)
    y = F(1, 5)+F(1, 4)
    for _ in range(2):
        y = y/2+F(15, 1000)
    assert y == F(27, 200) < F(1, 5)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    rng = Random(16521659)
    exponents()
    print("有序星上删除后的元组检验、至少三段的取等情形", *run_counts())
    totals = tuple(map(sum, zip(*(grid_table(rng, i%2) for i in range(18)))))
    assert 0 < totals[3] < totals[0], totals
    print("双向分块共同旗数、星数、低度副本付费次数、保留旗数", *totals)
    print("七点检验的非退化整矩阵变化次数、已核对的二进尺度", arithmetic(rng), 128)


if __name__ == "__main__":
    main()
