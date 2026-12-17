"""用整数和有理数复算 497–502 的尺度、退化导数、端点校正和弦高。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import factorial
from random import Random


def coefficient_bins():
    """逐对复根直接比较模长平方。再核查所有中心共同细分的段数。"""
    rng = Random(497)
    checked = 0
    for _ in range(96):
        xs = sorted({Q(rng.randint(-13, 13)) * 2 ** rng.randrange(60)
                     / 2 ** rng.randrange(60) for _ in range(80)})
        roots = [(rng.randint(-9, 9), rng.randrange(5)) for _ in range(7)]

        def label(x, c):
            t = abs(x - c)
            if not t:
                return 0, 0
            j = t.numerator.bit_length() - t.denominator.bit_length()
            j -= t < Q(2) ** j
            assert Q(2) ** j <= t < Q(2) ** (j + 1)
            return (1 if x > c else -1), j

        keys = [tuple(label(x, c) for c, _ in roots) for x in xs]
        changes = sum(a != b for a, b in zip(keys, keys[1:]))
        assert changes + 1 == len(set(keys))
        assert changes <= sum(len(set(t)) - 1 for t in zip(*keys))
        for i, (a, b) in enumerate(zip(keys, keys[1:])):
            if a == b:
                for c, im in roots:
                    v, w = ((x - c) ** 2 + im**2 for x in xs[i:i + 2])
                    assert 0 < v <= 4 * w and w <= 4 * v
                    checked += 1
    return checked


def singular_identities():
    """取多重因子后直接微分。覆盖斜率纤维和整条位置纤维都退化的情形。"""
    checked = 0
    for d, m, x in product(range(2, 9), range(1, 8), map(Q, range(-9, 10))):
        y, s, h = x**d, d * x ** (d - 1), d * (d - 1) * x ** (d - 2)
        if not x:
            continue
        # (xs-dy)^m 对 s 求 m-1 次导数后再对各变量取偏导。
        u = factorial(m) * x ** (m - 1)
        qx = u * s
        if m > 1:
            qx += factorial(m) * (m - 1) * x ** (m - 2) * (x * s - d * y)
        qy, qs = -d * u, x * u
        assert -(qx + s * qy) / qs == h
        # (y²-x^(2d))^m 对 y 求 m-1 次导数，按二项展开逐项计算。
        def partial(dx, dy):
            result = Q(0)
            for j in range(m + 1):
                a, b = 2 * d * (m - j), 2 * j
                if a < dx or b < dy:
                    continue
                c = Q((-1) ** (m - j) * factorial(m), factorial(j) * factorial(m - j))
                c *= factorial(a) // factorial(a - dx)
                c *= factorial(b) // factorial(b - dy)
                result += c * x ** (a - dx) * y ** (b - dy)
            return result

        assert partial(0, m - 1) == 0
        num = partial(2, m - 1) + 2 * s * partial(1, m) + s**2 * partial(0, m + 1)
        assert -num / partial(0, m) == h
        checked += 2
    return checked


def endpoint_cases():
    """在两端分别集中的幂函数上取极不均匀的有理数横坐标。"""
    ts = [Q(0), Q(1, 2**60), Q(1, 3), Q(17, 33), 1 - Q(1, 2**51), Q(1)]
    counts = [0, 0, 0, 0]
    for d, sign, side, height in product((1, 2, 4, 17, 125), (-1, 1), (-1, 1),
                                          (Q(-8), Q(-1, 99), Q(1, 1000), Q(7), Q(25))):
        c = 1 if side == 1 else 0
        for t in ts:
            z = t if side == 1 else 1 - t
            delta = sign * (1 + z**d / 8)
            slope = sign * side * d * z ** (d - 1) / 8
            assert abs((t - c) * slope) <= Q(1, 8)
            correction = delta + (t - c) * slope
            assert Q(1, 2) <= sign * correction <= 2
            counts[0] += 1
            change = height - slope
            if abs(height) / 2 <= abs(change) <= 2 * abs(height):
                counts[1] += 1
                continue
            assert abs(change) <= 2 * abs(slope)
            corrected = delta - (t - c) * change
            assert Q(1, 2) <= sign * corrected <= 2
            counts[2 if abs(change) < abs(height) / 2 else 3] += 1
    assert min(counts) > 0
    return counts


def chord_test():
    """直接插值与给定的二阶导数比较。并验证圆的微分恒等式。"""
    rng = Random(501)
    checked = 0
    for degree in range(2, 12):
        a, b = Q(rng.randint(-5, 5)), Q(rng.randint(-5, 5))
        ts = [Q(0), Q(1, 2**43), Q(1, 3), Q(1, 2), Q(7, 11), 1 - Q(1, 2**62), Q(1)]
        for sign in (-1, 1):
            def f(t):
                return a + b * t + sign * (t**2 / 2 + t**degree / (8 * degree * (degree - 1)))

            for u, x, v in combinations(ts, 3):
                e = (f(u) * (v - x) + f(v) * (x - u)) / (v - u) - f(x)
                assert Q(1, 2) <= sign * e / ((x - u) * (v - x)) <= Q(9, 16)
                checked += 1
    for i in range(-149, 150):
        t = Q(i, 19)
        if abs(t) == 1:
            continue
        x, y = 2 * t / (1 + t**2), (1 - t**2) / (1 + t**2)
        s, h = -x / y, -1 / y**3
        assert x**2 + y**2 == 1
        assert h**2 == (1 + s**2) ** 3
        checked += 1
    return checked


if __name__ == "__main__":
    print("实部距离档与复根模长平方核验通过", coefficient_bins())
    print("两类多重退化恒等式核验通过", singular_identities())
    print("端点校正、直接读数及两侧不等式核验通过", endpoint_cases())
    print("有符号弦高与圆的微分恒等式核验通过", chord_test())
