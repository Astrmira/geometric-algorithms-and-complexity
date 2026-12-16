"""核对第七、十四章新增的有限代数步骤。极限、秩和全称结论以正文证明为准。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import ceil, floor, prod


def centered(t, p):
    return (t + p // 2) % p - p // 2


def verify_depth():
    """直接枚举中点表、平移删行和最大行最小值的容量约束。"""
    checked = 0
    for p in (5, 7, 11, 13, 17, 19, 23, 29, 31):
        for b in range(5, p + 1):
            n = (b + 1) // 2
            depth = ceil(Q(n * p, 2 * p + n))
            assert depth >= ceil(Q(n, 3))
            assert b < 9 or depth >= 3
            bound = depth - 1
            assert n - floor(Q(n * bound, p)) > 2 * bound
            for h in range(1, (p + 1) // 2):
                x = p - 1 - 2 * h
                y = (p // 2 + h) % p
                for u, v in product(range(n), repeat=2):
                    slope = 2 * n - 2 - u - v
                    c = (y + 2 * h * u - x * slope) % p
                    assert 0 <= slope < b
                    assert (c + x * slope - y - 2 * h * u) % p == 0
                    assert (c + (x + 2 * h) * slope - y - 2 * h * (2 * n - 2 - v)) % p == 0
                    assert ((c + (x + h) * slope - y - h * (2 * n - 2)) % p == 0) == (u == v)
                    checked += 1
                if p <= 13:
                    for bad in combinations(range(p), bound):
                        losses = [sum((shift + 2 * h * u) % p in bad for u in range(n))
                                  for shift in range(p)]
                        assert sum(losses) == bound * n
                        assert n - min(losses) > 2 * bound
    for size in range(2, 7):
        for row_min in product(range(3), repeat=size):
            level = max(row_min)
            index = row_min.index(level)
            for mask in range(1 << size):
                # 由列最大值是否越过负阈值，计算被强制接触的最少行数和列数。
                cols = {v for v in range(size) if v != index and mask >> v & 1}
                rows = {i for i in range(size) if i not in cols or row_min[i] == level}
                assert index in rows and max(len(rows), len(cols)) >= ceil(Q(size, 2))
    return checked


def verify_heights():
    """固定底投影。每组互不相同的六条边允许任意一一配对。"""
    checked = 0
    for indices in combinations(range(12), 6):
        i, *others = indices
        for j in others:
            remain = [k for k in others if k != j]
            for k in remain[1:]:
                pairs = [(i, j), (remain[0], k), tuple(t for t in remain[1:] if t != k)]
                (a, b), (c, d), (e, f) = sorted(
                    (4**u + 4**v, 16**u + 16**v) for u, v in pairs
                )
                assert (e - c) * (d - b) < (f - d) * (c - a)
                checked += 1
    return checked


def progression(origin, steps, lengths, p):
    out = {}
    for digits in product(*(range(n) for n in lengths)):
        a = (origin + sum(u * v for u, v in zip(steps, digits))) % p
        assert a not in out
        out[a] = digits
    return out


def verify_return():
    """对齐矩形的精确返回分数，覆盖偏移、不同进制、负余数与非连续子集。"""
    checked = 0
    for p, x0, j0, a, d, lengths, widths, alpha in (
        (13, 8, 11, (2, 5), (3, 7), (2, 2), (2, 2), 4),
        (17, 9, 8, (-1, 4), (2,), (3, 2), (4,), 8),
        (23, 2, 20, (2, 7), (-2, -5), (2, 3), (2, 2), 11),
        (31, 26, 19, (7,), (3,), (5,), (6,), 3),
    ):
        x_table = progression(x0, a, lengths, p)
        j_table = progression(j0, d, widths, p)
        factors = [(i, l, centered(alpha * step * other, p))
                   for i, step in enumerate(a) for l, other in enumerate(d)]
        bound = max(1, len(a), len(d), *(ceil(Q(abs(h) * lengths[i] * widths[l], p))
                                         for i, l, h in factors))
        # 逐项三角不等式的界足以验证分数。统一上界可更大。
        window = 1 + sum(ceil(Q(abs(h) * (lengths[i] - 1) * (widths[l] - 1), p))
                         for i, l, h in factors)
        assert window <= 1 + bound ** 3
        mass = true = predicted = hits = 0
        for x, j in product(x_table, j_table):
            u, v = x_table[x], j_table[j]
            cross = sum(h * u[i] * v[l] for i, l, h in factors)
            masks = [int(x % 2 == 0), int(x % 2 == 1 and j % 3 != 0)]
            mass += sum(masks)
            for y, c in product(range(p), repeat=2):
                z = centered(alpha * (y - j0 * x), p) - centered(alpha * (c + x0 * (j - j0)), p) - cross
                assert abs(z) <= window * p and (z - alpha * (y - c - x*j)) % p == 0
                score = 1 - 2 * prod((z - h * p)**2 for h in range(-window, window + 1))
                accept = sum(mask * (score + 1) for mask in masks) - 1 > 0
                target = (y - c - x * j) % p == 0
                assert accept == (target and any(masks))
                true += target
                predicted += accept
                hits += target and accept
                checked += 1
        assert hits == predicted == p * mass and true == p * len(x_table) * len(j_table)
    return checked


def verify_masses():
    """半圆交叠期望和二分图全好方阵的两次凸性下界。"""
    for order in range(2, 200):
        mean = Q(sum(min(k, order-k) for k in range(order)), order ** 2)
        assert mean == Q(order ** 2 // 4, order ** 2) and mean >= Q(2, 9)
    checked = 0
    for mask in range(512):
        cells = [[mask >> (3*i+j) & 1 for j in range(3)] for i in range(3)]
        for n in (2, 3):
            hits = sum(sum(all(cells[i][j] for i in row) for j in range(3)) ** n
                       for row in product(range(3), repeat=n))
            assert Q(hits, 3 ** (2*n)) >= Q(mask.bit_count(), 9) ** (n*n)
            checked += 1
    return checked


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("不能跳过断言。")
    print("中点表单元和深度检查通过", verify_depth())
    print("超单纯形三对高度检查通过", verify_heights())
    print("对齐矩形逐项精确恢复检查通过", verify_return())
    print("半圆交叠和全好方阵检查通过", verify_masses())
