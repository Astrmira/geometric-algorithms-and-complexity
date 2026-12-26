"""用有理概率核验双带调整的抽取顺序，并精确消去维数门槛中的系数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import fsum, log2


def entropy(law, key=lambda x: x):
    """先按有理权重合并同值项，最后对数取浮点值。"""
    masses = Counter()
    for item, p in law.items():
        masses[key(item)] += p
    assert sum(masses.values()) == 1
    return -fsum(float(p) * log2(float(p)) for p in masses.values())


def condition(law, key):
    groups = defaultdict(Counter)
    for item, p in law.items():
        groups[key(item)][item] += p
    result = {}
    for v, row in groups.items():
        total = sum(row.values())
        result[v] = {i: w / total for i, w in row.items()}
    return result


def bridge(law):
    """给定第二读数后独立重抽，保留两个行号。"""
    at_c = condition(law, lambda e: e[0] + 2 * e[1])
    joint = Counter()
    for (a, y), prob in law.items():
        for (a2, x), weight in at_c[a + 2 * y].items():
            assert a2 - a == 2 * (y - x)
            joint[a, a2, y, x] += prob * weight
    return joint


def chain(law):
    a = entropy(law, lambda e: e[0])
    u = entropy(law, lambda e: e[0] + e[1])
    v = entropy(law, lambda e: e[0] + 2 * e[1])
    d = entropy(law, lambda e: e[1])
    j = entropy(law)
    alpha, beta = u + d - j, v + d - j
    h = entropy(bridge(law), lambda e: e[2] - e[3])
    assert a <= 2 * v - d + 4 * alpha + beta + 1e-10
    assert 3 * a + h <= 4 * u + 13 * (alpha + beta) + 1e-10
    return a, u, v, h, alpha, j


def resample(laws):
    """两起点共享同一个中心核，第二次抽取只给中心。"""
    before = [bridge(law) for law in laws]
    full = Counter()
    for anchor, law in enumerate(before):
        by_rows = condition(law, lambda e: e[:2])
        for (a, a2, y, x), prob in law.items():
            for (_, _, v, w), weight in by_rows[a, a2].items():
                assert v - y == w - x
                full[y + anchor, x + anchor, v - y] += prob * weight / len(laws)
    kernel = condition(full, lambda e: e[0])
    moves = defaultdict(Counter)
    for z, row in kernel.items():
        for (label, _, t), w in row.items():
            assert z == label
            moves[z][t] += w
    chi = entropy(full, lambda e: e[0]) + entropy(full, lambda e: e[2]) - entropy(
        full, lambda e: (e[0], e[2])
    )
    assert chi > -1e-12
    counts = 0
    values = []
    for anchor, (law, joint) in enumerate(zip(laws, before)):
        out, both = Counter(), Counter()
        for (a, y), p in law.items():
            for t, w in moves[y + anchor].items():
                out[a - 2 * t, y + t] += p * w
        for (a, a2, y, x), p in joint.items():
            for t, u in moves[y + anchor].items():
                for t2, v in moves[x + anchor].items():
                    both[a - 2 * t, a2 - 2 * t2, y + t, x + t2] += p * u * v
                    counts += 1
        assert both == bridge(out)
        a, u, v, h, _, j = chain(law)
        aa, uu, vv, hh, alpha, jj = chain(out)
        assert abs(v - vv) < 1e-11
        values.append((a - aa, h - hh, uu - u + j - jj, alpha - u + j))
    avg = [fsum(col) / len(values) for col in zip(*values)]
    assert avg[0] <= chi + 1e-10 and avg[1] <= 2 * chi + 1e-10
    assert avg[2] <= chi + 1e-10 and avg[3] <= chi + log2(len(moves)) + 1e-10
    return counts


def coefficients():
    """逐个坐标检查全部线性式，变量顺序与两篇证明相同。"""
    # 从第一读数侧出发，把第二到第四次递推和第五步端点项相加。
    assert 3 + sum(2 * (j // 2) for j in range(2, 5)) + 2 == 13
    assert sum(2 * ((j + 1) // 2) for j in range(2, 5)) + 3 == 13
    for index in range(10):
        a, u, v, d, j, h, s, l, short, eps = [Q(i == index) for i in range(10)]
        loss = 2 * s - d + 2 * (2 * s - l) + 6 * eps
        upper = -9 * (a - s + short - loss) + 13 * v + 26 * (u + l - j) + 31 * eps
        expanded = 26 * u + 13 * v - 26 * j + 27 * s + 26 * l - 9 * d + 18 * (2 * s - l) + 85 * eps
        assert upper - 3 * a - h == expanded - 12 * a - h - 9 * short
    for index in range(6):
        m, w, s, l, d, r = [Q(i == index) for i in range(6)]
        a, j, c = m + w, m + w + s, l - w - s
        lo = 2 * l - m + 3 * w - 29 * c + 4 * (l - d)
        eps = 12 * s - l - 2 * r - (6 * l - m + 3 * w - 29 * c)
        lhs = 12 * a + 4 * j - 4 * m - 2 * d + 8 * lo
        rhs = 39 * m - 26 * j + 27 * s + 26 * l - 9 * d + 18 * (2 * s - l)
        assert lhs - rhs == 298 * w + 199 * s - 217 * l - 9 * m + 25 * (l - d)
        assert lhs - rhs - 85 * eps == 3018 * w + 170 * r + 1644 * s - 2087 * l - 94 * m + 25 * (l - d)
    assert (3018 + 170, 2087 + 2 * 94 - 1644 // 2) == (3188, 1453)
    assert Q(1, 2) / (2 + Q(1453, 3188)) == Q(1594, 7829)
    assert Q(1594, 7829) - Q(34, 167) == Q(12, 1307443)
    assert 1 - Q(170, 3188) == Q(1509, 1594)
    assert (Q(31, 68) - Q(1453, 3188)) / (Q(1, 17) - Q(170, 3188)) == Q(3, 149)


def main():
    coefficients()
    options = list(combinations(range(3), 2))
    laws = [
        {(2 * i, y): Q(1, 6) for i, ys in enumerate(rows) for y in ys}
        for rows in product(options, repeat=3)
    ]
    total = sum(resample((left, right)) for left, right in product(laws, repeat=2))
    print("两起点配对数、独立再抽的分支数", len(laws) ** 2, total)
    print("有理概率的两种抽取顺序完全相同，浮点熵已核对。")
    print("线性式逐列核对通过，维数指数为 1594/7829，增量为 12/1307443。")


if __name__ == "__main__":
    main()
