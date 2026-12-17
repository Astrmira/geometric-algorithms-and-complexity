"""以有理数核对 488–496 的弦高、秩分组、尺度次序和方向恒等式。"""

from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement, product
from random import Random


def det(a, b):
    return a[0] * b[1] - a[1] * b[0]


def chord(a, u, b):
    """在中间横坐标处直接作弦的线性内插。"""
    return (a[1] * (b[0] - u[0]) + b[1] * (u[0] - a[0])) / (b[0] - a[0]) - u[1]


def chord_cases():
    """对一般二次参数曲线沿非坐标方向求交，包含零分子。"""
    rng = Random(491)
    n = 0
    for _ in range(3000):
        v, w, e = [tuple(Q(rng.randint(-25, 25)) for _ in range(2)) for _ in range(3)]
        a, u, b = sorted(Q(t) for t in rng.sample(range(-90, 91), 3))
        pts = [tuple(x * t + y * t**2 for x, y in zip(v, w)) for t in (a, u, b)]
        sec = tuple(x + (a + b) * y for x, y in zip(v, w))
        if not det(sec, e):
            continue
        shift = det(v, w) * (u - a) * (b - u) / det(sec, e)
        delta = tuple(z + shift * t - x for x, z, t in zip(pts[0], pts[1], e))
        assert det(sec, delta) == 0
        n += 1
    return n


def reciprocal_cases():
    """在正象限与倒数图中分别算两次，核对有符号弦高和调和平均。"""
    n = 0
    vals = [Q(1, 2**60), Q(1, 8), Q(2, 7), Q(1), Q(4), Q(9), Q(2**80)]
    for a, b in product(range(-4, 5), repeat=2):
        if not a * b:
            continue
        for i, p, j in combinations(vals, 3):
            if min(a * i + b, a * j + b) <= 0:
                continue
            xs = [1 / (a * t + b) for t in (i, p, j)]
            ys = [t * x for t, x in zip((i, p, j), xs)]
            img = [(y**2 / x**2, 1 / x**2) for x, y in zip(xs, ys)]
            gap = chord(*img)
            assert gap == -2 * a * b * (p - i) * (j - p) / (i + j)
            h = abs((1 / xs[1] - 1 / xs[0]) * (1 / ys[2] - 1 / ys[1]))
            k = abs((1 / ys[1] - 1 / ys[0]) * (1 / xs[2] - 1 / xs[1]))
            assert abs(gap) == 2 * p * h * k / (h + k)
            n += 1
    return n


def rank_cases():
    """在方向和输入间距均可变时，比较内弦、记录和外弦。"""
    vals = [Q(0), Q(1, 2**35), Q(1, 9), Q(1, 8), Q(1), Q(3), Q(10), Q(2**23)]
    n = 0
    for a, l, x, y, r, b in combinations(vals, 6):
        if 100 * (r - l) > b - a:
            continue
        for p in (x, (x + y) / 2, y):
            for s, t in product((-7, 3, 9), repeat=2):
                point = lambda u: (u, s * t * u**2 + 11 * u + 2)
                inner = abs(chord(point(x), point(p), point(y)))
                outer = abs(chord(point(a), point(p), point(b)))
                # 以各排序键的独立节点极值计算位移。
                for left in (l, (l + x) / 2, x):
                    for right in (r, (r + y) / 2, y):
                        est = 2 * abs(s * (p - left)) * abs(t * (right - p))
                        assert inner <= est <= outer
                        n += 1
    assert n
    return n


def common_and_ordered():
    """极端不等距下核对正负指数相邻抵消以及四指标方向。"""
    n = 0
    values = [Q(2) ** j for j in (-500, -200, -37, -3, 0, 1, 85, 402)]
    for d, c, b, a in combinations_with_replacement(values, 4):
        assert d**2 <= a * c * d / b <= a**2
        n += 1
    for a, b, c, z in product((-5, -1, 2, 7), repeat=4):
        s, w = a + b + c, a**2 - b**2 - c**2
        q1, q2 = -z, -(a - b - c) * z
        assert s * q2 - w * q1 == 2 * b * c * z
        n += 1
    return n


def activity_cases():
    """枚举带环境重数的漏项，核对漏项聚集和另一支的重量下降。"""
    rng = Random(494)
    xi = Q(1, 2**20)
    n = empty = 0
    for _ in range(1000):
        spread = Q(2) ** rng.randrange(-80, 80)
        marks = [spread * t for t in (0, xi / 8, Q(1, 4), Q(1, 2), 1 - xi / 8, 1)]
        mass = [rng.randint(1, 30) for _ in marks]
        mass[rng.randrange(len(marks))] += 300
        marks.extend([spread * t for t in (-16, -7, -3, 4, 9, 12)])
        mass.extend(rng.randint(1, 12) for _ in range(6))

        def count(low, high):
            return sum(w for v, w in zip(marks, mass) if low <= v <= high)

        miss = []
        for p in marks[:6]:
            inside = count(p - xi * spread / 4, p + xi * spread / 4)
            outside = count(p - 4 * spread, p + 4 * spread)
            if 4 * inside > 3 * outside:
                miss.append(p)
                parent = count(-10 * spread, 11 * spread)
                for q in marks[:6]:
                    if 3 * abs(q - p) >= spread:
                        child = count(q - spread / 100, q + spread / 100)
                        assert 4 * child <= parent
                        n += 1
        if miss:
            assert max(miss) - min(miss) <= xi * spread
        else:
            empty += 1
    assert 0 < empty < 1000 and n > 0
    return n


def main():
    print(f"一般二次弦和方向求交 {chord_cases()} 项通过")
    print(f"倒数坐标与调和平均 {reciprocal_cases()} 项通过")
    print(f"内外弦与秩区间位移 {rank_cases()} 项通过")
    print(f"负指数与四指标恒等式 {common_and_ordered()} 项通过")
    print(f"漏项聚集和子表重量收缩 {activity_cases()} 项通过")


if __name__ == "__main__":
    main()
