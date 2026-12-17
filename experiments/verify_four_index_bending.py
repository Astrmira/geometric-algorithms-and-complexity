"""整数核验笔记 293–294 的四指标方向、投影、二次展开和标记费用。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import prod
from random import Random


def digits(x, base, length):
    result = []
    for _ in range(length):
        x, digit = divmod(x, base)
        result.append(digit)
    assert x == 0
    return result


def direction(h, level, i, j, k, t):
    """按坐标顺序写出全部 11h+1 个整数，不提前合并线性形式。"""
    n = 1 + i + h * j + h * h * k
    coords = [0] * (11 * h + 1)
    coords[0] = 1
    offset = 1 + 6 * level
    coords[offset:offset + 6] = digits(n, h * h, 2) + digits(n * n, h * h, 4)
    offset = 6 * h + 1
    coords[offset + 2 * i:offset + 2 * i + 2] = t, t * t
    offset += 2 * h
    coords[offset + 2 * j:offset + 2 * j + 2] = t, t * t
    coords[offset + 2 * h + k] = t
    return tuple(coords)


def read_digits(row, base):
    return sum(value * base**d for d, value in enumerate(row))


def check_determinants(totals):
    """把所有一次量放到同一二进分母下，以移位完成大数相消。"""
    for h in (4, 5):
        bit = 64 * (h - 1).bit_length()
        common = bit * h**3
        length = h.bit_length()
        count = h**4 * length
        q = 2 * count
        side = 32 * q * h**2
        assert q <= side <= q**2
        assert 768 * h**19 < 1 << bit
        rows = set()
        for level, i, j, k, r in product(range(h), range(h), range(h), range(h), range(length)):
            t = 2**r
            row = direction(h, level, i, j, k, t)
            assert row not in rows and row[0] == 1 and max(row) <= h**2
            rows.add(row)
            starts = prod(side - (q - 1) * x for x in row[1:])
            assert 2 * starts >= side**(11 * h)
            a = a2 = b = b2 = c = c2 = z = 0
            for f in range(h):
                start = 1 + 6 * f
                exponent = common * (f + 2)
                a += read_digits(row[start:start + 2], h**2) << exponent
                a2 += read_digits(row[start + 2:start + 6], h**2) << (2 * exponent)
                u = 1 + 6 * h + 2 * f
                b += row[u] << (common - f * bit)
                b2 += row[u + 1] << (2 * (common - f * bit))
                u += 2 * h
                c += row[u] << (common - h * f * bit)
                c2 += row[u + 1] << (2 * (common - h * f * bit))
                z += row[1 + 10 * h + f] << (common - h * h * f * bit)
            s, w = a + b + c, a2 - b2 - c2
            # 二次项分别乘公共分母的一次、二次幂，行列式乘三次幂。
            q1 = -row[0] * z
            q2 = -(a - b - c) * z
            e = i + h * j + h * h * k
            exact = 2 * t**3 << (3 * common - e * bit)
            assert s * q2 - w * q1 == exact
            assert a == (e + 1) << (common * (level + 2))
            assert a <= s <= 2 * a and 8 * abs(w - a * s) <= s << (common * (level + 2))
            totals["完整方向及行列式"] += 1
        assert len(rows) == count


def check_affine_bounds(totals):
    """对两条参考残差的整个矩形验算极值，三条线允许任意可行的残差。"""
    h = 4
    H = 1 << (64 * (h - 1).bit_length())
    q = 2 * h**4 * h.bit_length()
    # 使用每个指标的速度、斜率误差的最坏区间，穷举相同高度的三种编号。
    for low, mid, high in combinations(range(h**3), 3):
        # 两个插值系数都以真斜率之差的上下端极值相除为界。
        denom = 4 * (high - mid) - 1
        first = F(4 * (high - low) + 1, denom)
        second = F(4 * (mid - low) + 1, denom)
        ratio = F(12 * h**6, H)
        assert max(first, second) <= 8 * h**3
        assert 4 * q**2 * (first + second) * ratio < 1
        totals["同层三编号"] += 1
    for low, mid, high in combinations(range(h), 3):
        # 在最大的高度单位下，另外两项的速度中心至多为 h³/H。
        assert 2 * (h**3 + 1) * 8 <= 7 * H
        assert 4 * q**2 * 4 * F(12 * h**6, H) < 1
        assert high - mid >= 1 and mid - low >= 1
        totals["跨层三编号"] += 1


def check_polynomial(totals):
    """包括缺项、精确根、符号抵消以及非连续的步长子集。"""
    times = [1 << i for i in range(32)]
    for c in product((0, -512, -33, -1, 1, 33, 512), repeat=3):
        if c == (0, 0, 0):
            continue
        bad = set()
        for i, j in combinations(range(3), 2):
            if c[i] and c[j]:
                close = {t for t in times if max(abs(c[i]) * t**i, abs(c[j]) * t**j)
                         <= 4 * min(abs(c[i]) * t**i, abs(c[j]) * t**j)}
                assert len(close) <= 5
                bad.update(close)
        assert len(bad) <= 15
        for first in times:
            if first in bad:
                continue
            value = abs(sum(x * first**d for d, x in enumerate(c)))
            assert sum(abs(x) * first**d for d, x in enumerate(c)) <= 3 * value
            for t in times:
                if t < first or t in bad:
                    continue
                later = abs(sum(x * t**d for d, x in enumerate(c)))
                assert later * first**2 <= 3 * value * t**2
                totals["多项式主项与步长对"] += 1


def check_moments(rng, totals):
    """任取一般线性扰动和齐次二次扰动，用真实凸组合反算二阶矩。"""
    for _ in range(1200):
        p = [rng.randrange(-12, 13) for _ in range(4)]
        v = [rng.randrange(-7, 8) for _ in p]
        linear = [[rng.randrange(-25, 26) for _ in p] for _ in range(2)]
        quadratic = [[[rng.randrange(-9, 10) for _ in p] for _ in p] for _ in range(2)]

        def lin(a, u):
            return sum(x * y for x, y in zip(a, u))

        def bil(matrix, u, z):
            return sum(x * lin(row, z) for x, row in zip(u, matrix))

        def image(d, z):
            return 17 * lin(linear[d], z) + bil(quadratic[d], z, z)

        first = [17 * lin(linear[d], v) + bil(matrix, p, v) + bil(matrix, v, p)
                 for d, matrix in enumerate(quadratic)]
        second = [bil(matrix, v, v) for matrix in quadratic]
        det = first[0] * second[1] - first[1] * second[0]
        if not det:
            continue
        values = [F(i, 3) for i in rng.sample(range(-100, 101), 5)]
        weights = [rng.randrange(1, 50) for _ in values]
        combo = [sum(a * (image(d, [x + t * y for x, y in zip(p, v)]) - image(d, p))
                     for t, a in zip(values, weights)) / sum(weights) for d in range(2)]
        recovered = (first[0] * combo[1] - first[1] * combo[0]) / det
        assert recovered == sum(w * t**2 for w, t in zip(weights, values)) / sum(weights)
        assert any(t**2 <= recovered for t in values)
        totals["凸组合反算"] += 1
    assert totals["凸组合反算"] > 1100


def main():
    totals = Counter()
    check_determinants(totals)
    check_affine_bounds(totals)
    check_polynomial(totals)
    check_moments(Random(293294), totals)
    for key, value in totals.items():
        print(f"{key}通过 {value} 项")


if __name__ == "__main__":
    main()
