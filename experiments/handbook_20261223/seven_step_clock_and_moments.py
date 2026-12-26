"""精确核验两段时钟、七步消去与同一位置集合上的平移倍数。"""

from fractions import Fraction as Q
from itertools import combinations, product


def clock():
    """将每个时刻直接相乘，另按位置逐位展开。"""
    count = 0
    for delta in range(-6, 0):
        t = Q(4) ** delta
        for late in combinations(range(5), 3):
            times = set()
            for bits in product((0, 1), repeat=6):
                first = sum(u * Q(4) ** (-1 - i) for i, u in enumerate(bits[:3]))
                last = sum(u * Q(4) ** (-6 - v) for v, u in zip(late, bits[3:]))
                tau = first + (1 - t) * last
                assert 0 <= tau <= 1 and (tau * 4**16).denominator == 1
                times.add(tau)
                for j in (0, 2, 4):
                    w = sum(t**e for e in range(j, 7))
                    direct = sum(first * Q(4) ** (delta * e) for e in range(j, 7))
                    for v, bit in zip(late, bits[3:]):
                        direct += bit * (Q(4) ** (j * delta - 6 - v) - Q(4) ** (7 * delta - 6 - v))
                    assert direct == w * tau
                    count += 1
            assert len(times) == 64
    return count


def slopes():
    """核验读数、两列行列式和分式变换的精确差商。"""
    count = 0
    for delta in range(-5, 0):
        t = Q(4) ** delta
        p, q, u = (sum(t**i for i in range(j, 7)) for j in (0, 2, 4))
        m = t**7 * (1 + t) ** 2
        assert q**2 - p * u == m
        for a, b, c, z in product(range(-1, 2), repeat=4):
            for rank in (1, 37):
                A, B, C = 641 * Q(4) ** c, Q(4) ** b / 107, Q(4) ** c / 23
                Z, T = Q(4) ** z / 43, Q(4) ** (2 * c - a)
                S, W = (A**2 - C**2) / T, A + B + C
                s = p * S + q * W
                w = rank * s - q * S - u * W
                x = (p * (A - B - C) + q * T) * Z
                y = rank * x - (q * (A - B - C) + u * T) * Z
                assert s * y - w * x == m * (2 * B * C + B**2) * Z
                h = W / S
                assert abs(w / s - rank) < Q(1, 8)
                for d in (Q(1, 7), Q(2, 3)):
                    assert w / s - rank + (q + u * d) / (p + q * d) == m * (h - d) / ((p + q * h) * (p + q * d))
                    count += 1
    return count


def common():
    """穷举固定槽的共用平移，允许对最后一槽作两种补偿。"""
    scores = set()
    for shift in (0, 1):
        a = set(range(7)) & {j - shift for j in (0, 2, 7)}
        b = set(range(7)) & {j - shift for j in (0, 2, 4, 7)}
        scores.update(y + z - x for x, y, z in product(a, b, b))
    assert scores == {-4, -2, 0, 1, 2, 3, 4, 5, 6, 8, 11}
    return sorted(scores)


def compare():
    """用整数大进制实现自由坐标，对指定输出遍历所有旧分解。"""
    counts = []
    for n in (2, 3, 5, 8, 13):
        a, b, c, z = (64**i for i in range(1, 5))
        shifts = {64 ** (5 + j) for j in range(n)}
        f = b + c + z - a + 7
        early = {x + j for x in (a, b, c) for j in range(7)} | {z}
        late = {a + j for j in (0, 2, 7)} | {x + j for x in (b, c) for j in (0, 2, 4, 7)} | {z, z + 1}
        domain = early | {x - v for v in shifts for x in late}
        assert len(domain) == 22 + 13 * n
        support = {x: {x - y for y in domain} for x in domain | late}
        actual = set.intersection(*(support[x] for x in late))
        assert actual == shifts
        pairs = {}
        for x, y in product(domain, repeat=2):
            pairs.setdefault(x + y, []).append((x, y))
        old, rows = 0, 0
        for x, y in product(domain, repeat=2):
            for r, s in pairs.get(f + x - y, ()):
                assert y + r + s - x == f
                accepted = support[x] & support[y] & support[r] & support[s]
                assert accepted == {0}
                old = max(old, len(accepted))
                rows += 1
        assert old == 1
        counts.append((n, len(domain), rows, old, len(actual)))
    return counts


if __name__ == "__main__":
    print("前后段时刻的直接乘积与有符号展开核验数", clock())
    print("行列式与斜率差商的有理数核验数", slopes())
    print("固定共用位置能给出的全部偏移系数", common())
    print("平移参数、集合大小、旧分解数、旧最大值、新记录平移数", compare())
