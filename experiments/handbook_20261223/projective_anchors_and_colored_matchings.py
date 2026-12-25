"""第 1585 至 1588 篇的有限核验。全部运算使用整数或有理数。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import comb, prod


def determinant(columns):
    """按排列展开，便于与四维商上的消元逐项比较。"""
    n = len(columns)
    total = 0
    for perm in permutations(range(n)):
        sign = (-1) ** sum(x > y for x, y in combinations(perm, 2))
        total += sign * prod(c[i] for i, c in zip(perm, columns))
    return total


def quotient(b, c, v):
    """前两行作主元，返回消去两列后的四个坐标，保留共同倍数。"""
    d = b[0] * c[1] - b[1] * c[0]
    a = v[0] * c[1] - v[1] * c[0]
    e = b[0] * v[1] - b[1] * v[0]
    assert d
    return tuple(d * v[i] - a * b[i] - e * c[i] for i in range(2, 6))


def check_charts():
    count = 0
    for u, step in product((1, 3), (12, 17)):
        coords = [2 ** (step * i) for i in range(8)]
        cols = [tuple(a ** j for j in range(6)) for a in coords]
        for ids in combinations(range(8), 7):
            if u == 1:
                x, p, q, y, z, b, c = ids
            else:
                c, x, y, p, q, z, b = ids
            anchors = (x, y, z)
            direct = []
            reduced = []
            for i in (p, q):
                assert sorted([*anchors, b, c, i]).index(i) == u
                raw = [cols[t] for t in (*anchors, b, c, i)]
                value = abs(determinant(raw))
                diagonal = prod(v[j] for j, v in enumerate(sorted(raw)))
                assert diagonal < 2 * value < 3 * diagonal
                direct.append(Q(value, cols[i][u+1]))
                normalized = []
                for t in (*anchors, i):
                    w = quotient(cols[b], cols[c], cols[t])
                    scale = w[0] if t != i else cols[t][u+1]
                    normalized.append(tuple(Q(a, scale) for a in w))
                reduced.append(abs(determinant(normalized)))
            ratio = direct[0] / direct[1]
            assert ratio == reduced[0] / reduced[1]
            truth = Q(coords[q], coords[p])
            assert truth < 2 * ratio < 4 * truth
            count += 1
    return count


def enumerated_samples():
    """三色各有四条不交边。每批有两点公共部分，仅一处需要补点。"""
    n = 4
    groups = range(n)
    colors = range(3)
    # 每批公共点为 i 和 n+i，其余点在第三个四点集合中。
    matchings = [
        [frozenset((i, n+i, 2*n+(i+g) % n)) for i in groups]
        for g in colors
    ]
    assert all(len(set().union(*row)) == 3*n for row in matchings)
    masks = range(1 << n)

    def survives(mask, i, g):
        return (mask >> ((i+g) % n)) & 1

    totals = Counter()
    for absent in colors:
        others = sorted(set(colors) - {absent})
        counts = Counter()
        for m, r in product(masks, repeat=2):
            viable = [
                i for i in groups if survives(m, i, others[0])
                and survives(r, i, others[1])
            ]
            w = len(viable)
            counts[w] += 1
            law = Counter()
            for center, last in product(masks, repeat=2):
                active = [i for i in viable if (center >> i) & 1
                          and survives(last, i, absent)]
                y = len(active)
                law[y] += 1
                # 固定未曝光的两张表，用同一批的实际顶点重算三种颜色。
                if absent == 0:
                    samples = (last, m, r)
                    pool = {n+i for i in groups if (center >> i) & 1}
                    pool.update(2*n+i for i in groups
                                if ((m | r | last) >> i) & 1)
                    assert set(active) == {
                        i for i in groups
                        if all(matchings[g][i] <= pool | {i} for g in colors)
                        and all(survives(samples[g], i, g) for g in colors)
                    }
                    if y:
                        # 每个成功批使用三种相同颜色，独立集最多一批。
                        assert y*y <= len(pool) * 3*y*y
                totals[y] += 1
            for y in range(w+1):
                assert Q(law[y], 4**n) == Q(comb(w, y) * 3**(w-y), 4**w)
        assert sum(counts.values()) == 4**n
    for y in range(n+1):
        assert Q(totals[y], totals.total()) == Q(comb(n, y)*15**(n-y), 16**n)
    return totals.total()


def weighted_variance():
    """在有重叠的独立位集合上精确核对方差不等式。"""
    count = 0
    for width in range(4, 11):
        for length in range(1, width):
            values = [
                [int(sum((r >> ((i+j) % width)) & 1 for j in range(length))
                     >= (length+1)//2) for i in range(width)]
                for r in range(2**width)
            ]
            mean = sum(map(sum, values)) / Q(len(values))
            variance = sum((sum(row)-mean)**2 for row in values) / len(values)
            p = mean / width
            assert variance <= length * width*p*(1-p)
            count += 1
    return count


def powers():
    count = 0
    for h, k in product(range(2, 18), range(3, 23)):
        a = Q(k, h*k-1)
        assert a > Q(1, h)
        assert (1-h*a)*k+a == 0
        assert h*(k-1)-1 >= k
        assert Q(k-1, h*(k-1)-1) > a
        for c in (Q(k-1), k-Q(1, 2), k-Q(1, 100)):
            beta = 1-c/(h*c-1)
            assert beta * (h*c-1) == c*(h-1)-1
            assert beta < 1-a
        count += 1
    assert 4-Q(4, 5*4-1) == Q(72, 19) < Q(19, 5) < Q(27, 7)
    return count


if __name__ == "__main__":
    print("双标记位置、行列式主项与商坐标归一化", check_charts())
    print("共用顶点的条件二项分布核验", enumerated_samples())
    print("有重叠的指标函数方差核验", weighted_variance())
    print("匹配数上界和随机下例幂次恒等式", powers())
