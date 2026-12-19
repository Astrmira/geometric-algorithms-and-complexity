"""精确核对笔记 681–684 的数位、速度、外推和凸组合恒等式。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def fine_positions(m, digits):
    """四个斜率数位的相同步幅与曲率的不同步幅。"""
    length = m**4
    u, x, y, z = digits
    alpha = tuple(-2 * length * j - m**3 * a for j, a in enumerate(digits))
    f = u * m**3 + x * m**2 + y * m + z
    return alpha, f


def check_positions():
    cases = Counter()
    for m in range(4, 10):
        length = m**4
        d = (length**4 - 1).bit_length()
        blocks = m**3 // d
        h = 1 << length
        count = h**4 * blocks * length
        p = (count - 1).bit_length() - d
        assert blocks >= 2 and 1 <= p <= 5 * length
        for r in range(1, blocks + 1):
            all_offsets = set()
            seen = set()
            for digits in product(range(m), repeat=4):
                u, x, y, z = digits
                alpha, f = fine_positions(m, digits)
                assert f not in seen
                seen.add(f)
                offsets = {r, x * m**2, y * m, z, 2 * x * m**2 - r, 2 * y * m - r}
                offsets.update(alpha)
                offsets.update(a + b - r for a, b in product(alpha, repeat=2))
                all_offsets.update(offsets)
                cases["细编号"] += 1
            assert seen == set(range(length))
            assert len(all_offsets) <= 42 * m
            for theta in all_offsets:
                ls = 16 * length + theta
                hs = 128 * r * length + theta - d
                assert -15 * length <= theta <= 2 * length
                assert 0 <= ls < ls + 2 * p <= 32 * length < hs
                # 同时取两段的最高值，核对整段移位和保留区间。
                lo = (1 << p) - 1
                hi = (1 << d) - 1
                value = (hi << (128 * r * length - 16 * length - d)) + lo
                assert value << ls == (hi << hs) + (lo << ls)
                cases["成对保留段"] += 1
        assert 32 * length + 42 * m * blocks * 2 * d <= 116 * length
    return cases


def check_clocks():
    cases = Counter()
    for d, p in product(range(1, 5), repeat=2):
        gap = d + p + 3
        clocks = [(a << (gap - d)) + b for a, b in product(range(1 << d), range(1 << p))]
        q = 1 << (d + p)
        assert len(set(clocks)) == q and max(clocks) < 1 << gap
        for i, left in enumerate(clocks):
            for j in range(i, q):
                assert (j - i + 1) * (1 << gap) <= q * (clocks[j] - left) + (1 << (p + gap))
                cases["闭区间"] += 1
    for size in range(1, 7):
        bound = 1 << size
        offsets = range(bound**2 - bound + 1)
        assert len(offsets) * 2 >= bound**2
        for v in range(bound):
            encoded = {v + c for c in offsets}
            assert len(encoded) == len(offsets) and max(encoded) < bound**2
            assert {z - v for z in encoded} == set(offsets)
            cases["段内还原"] += len(offsets)
    return cases


def check_prefixes():
    cases = Counter()
    for m in range(3, 9):
        length = m**4
        sections = {}
        # 实际斜率减去微扰并除以公共的粗因子。通分后只用整数。
        for digits in product(range(m), repeat=4):
            alpha, f = fine_positions(m, digits)
            numerator = sum(1 << (7 * length + a) for a in alpha)
            assert numerator > 0
            for depth, digit in enumerate(digits):
                node = sections.setdefault(digits[:depth], {})
                node.setdefault(digit, []).append((numerator, f))
        for prefix, node in sections.items():
            spans = {v: (min(a), max(a), min(b), max(b)) for v, seq in node.items()
                     for a, b in [list(zip(*seq))]}
            for i, j, k in combinations(range(m), 3):
                a, b, c = (spans[x] for x in (i, j, k))
                assert a[0] > b[1] and b[0] > c[1] and a[3] < b[2] and b[3] < c[2]
                w = 1 << (7 * length - 2 * length * len(prefix) - i * m**3)
                assert 2 * (a[0] - b[1]) >= w and a[1] - c[0] <= 2 * w
                cases["子组三元组"] += 1
        # 若不按共同前缀分组，最初的两项无法外推。
        def scaled(f):
            ds = tuple(f // m**j % m for j in (3, 2, 1, 0))
            return sum(1 << (7 * length + a) for a in fine_positions(m, ds)[0])

        assert scaled(0) - scaled(m**3) > 8 * (scaled(0) - scaled(1))
        cases["错误外推反例"] += 1
    return cases


def check_linear_forms():
    cases = Counter()
    m = 2
    h = 2
    # 缩小基数和指标区间，用有理数直接展开等式。公因子 2^P 另取小值。
    base = 1 << 14
    catalog = {}
    for ell, i, j, k in product(range(h), repeat=4):
        lam = (4 * h + ell, i, h + j, 2 * h + k)
        big = sum(base**s for s in lam)
        e = i + h * j + h**2 * k
        for r in range(1, 4):
            for digits in product(range(m), repeat=4):
                u, x, y, z = digits
                alpha, f = fine_positions(m, digits)
                power = 3 * r
                entries = list(product(lam, alpha))
                a = sum(base**n * F(2)**(power + v) for n, v in entries)
                aa = sum(base**(n + s) * F(2)**(power + v + w - r)
                         for (n, v), (s, w) in product(entries, repeat=2))
                t = 2**(power + r)
                assert len(entries)**2 == 256 and aa * t == a**2
                assert a == big * sum(F(2)**(power + v) for v in alpha)
                b = F(2)**(power + x * m**2) / base**(16 * h * (i + 1))
                c = F(2)**(power + y * m) / base**(16 * h**2 * (j + 1))
                zz = F(2)**(power + z) / base**(16 * h**3 * (k + 1))
                bb = F(2)**(power + 2 * x * m**2 - r) / base**(32 * h * (i + 1))
                cc = F(2)**(power + 2 * y * m - r) / base**(32 * h**2 * (j + 1))
                assert bb * t == b**2 and cc * t == c**2
                s, w = a + b + c, aa - bb - cc
                q1, q2 = -t * zz, -(a - b - c) * zz
                assert s * q2 - w * q1 == 2 * b * c * zz
                omega = 16 * h * (1 + h + h**2 + e) + 4 * h + ell
                expected = F(2)**(2 * power + f) / base**omega
                assert expected / 2 < q2 - w / s * q1 < 4 * expected
                assert abs(w / s - a / t) < F(1, base**2)
                catalog[ell, e, r, f] = w / s
                cases["方向展开"] += 1
    for ell in range(h):
        for x, y in combinations(range(h**3), 2):
            for r in range(1, 4):
                for f in range(m**4):
                    assert abs(catalog[ell, x, r, f] - catalog[ell, y, r, f]) >= F(1, base)
                    cases["粗指标斜率"] += 1
    return cases


def check_moments():
    cases = Counter()
    rng = Random(684)
    for _ in range(1800):
        s, w = rng.randint(1, 100), rng.randint(-30, 40)
        q1, q2 = rng.randint(-20, 0), rng.randint(40, 100)
        if s * q2 == w * q1:
            continue
        rho = F(1, rng.randint(2, 50))
        center = F(rng.randint(1, 19), 20)
        ts = [F(rng.randrange(32), 32) - center for _ in range(6)]
        ws = [rng.randint(1, 15) for _ in ts]
        mean = sum(a * t for a, t in zip(ws, ts)) / sum(ws)
        square = sum(a * t**2 for a, t in zip(ws, ts)) / sum(ws)
        u = s * mean / rho + q1 * square
        v = w * mean / rho + q2 * square
        assert (s * v - w * u) / (s * q2 - w * q1) == square
        assert min(t**2 for t in ts) <= square <= 1
        cases["凸组合"] += 1
    return cases


if __name__ == "__main__":
    total = Counter()
    for check in (check_positions, check_clocks, check_prefixes, check_linear_forms, check_moments):
        total.update(check())
    print("整数与有理数复算通过")
    for field, count in total.items():
        print(f"{field}共 {count:,} 项")
