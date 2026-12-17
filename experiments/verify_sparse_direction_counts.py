"""以整数和有理数核对 480–487 的混合差分、稀疏数位、终止分支和抽样。"""

from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, product
from random import Random


@lru_cache(None)
def log_pair(n):
    """用正项级数与几何尾和夹住自然对数，再作定点外舍入。"""
    if n < 2:
        return 0, 0
    scale = 10**24
    k = n.bit_length() - 1
    lo = hi = 0
    for mult, x in ((k, Q(1, 3)), (1, Q(n - 2**k, n + 2**k))):
        value = sum(2 * x**j / j for j in range(1, 55, 2))
        tail = 2 * x**55 / (55 * (1 - x**2))
        lo += mult * (value * scale // 1)
        hi += mult * (-(-(value + tail) * scale // 1))
    return lo, hi


def check_differences():
    """逐个小整数矩阵验证双树第二混合差分的条件熵下界。"""
    cases = strict = 0
    for size, cap in ((2, 9), (3, 2)):
        for f in product(range(cap + 1), repeat=size**2):
            m = sum(f)
            if not m:
                continue
            mat = [f[i::size] for i in range(size)]
            rows = list(map(sum, mat))
            cols = list(map(sum, zip(*mat)))
            lower = m * log_pair(m)[0] ** 2
            lower += sum(c * log_pair(c)[0] ** 2 for c in f)
            lower -= sum(c * log_pair(c)[1] ** 2 for c in rows + cols)
            rhs = 0
            for row, r in zip(mat, rows):
                if r:
                    h = sum(c * (log_pair(r)[1] - log_pair(c)[0]) for c in row)
                    rhs += 2 * (log_pair(m)[1] - log_pair(r)[0]) * h
            indep = all(
                c * m == r * s
                for row, r in zip(mat, rows)
                for c, s in zip(row, cols)
            )
            if indep:
                assert lower <= rhs
            else:
                assert lower > rhs, (mat, lower, rhs)
                strict += 1
            cases += 1
    return cases, strict


def check_digits():
    """对成对翻转枚举全部选择，按原始坐标重新判断每条直线。"""
    rng = Random(482)
    cases = passed = 0
    for k in range(2, 11):
        h = 2**k
        t = k * h
        bound = t**2 - k * h**2
        for _ in range(12):
            u = sorted(rng.sample(range(-t, t + 1), k))
            while sum(v**2 for v in u) > bound:
                u = sorted(rng.sample(range(-t, t + 1), k))
            j = rng.randrange(1, h + 1)
            intercept = sum(1 << (v + j + t) for v in u)
            coords = set()
            for bits in product((0, 1), repeat=k):
                a = [v + j * (2 * b - 1) for v, b in zip(u, bits)]
                s = sum(v**2 for v in a)
                other = sum((v - j * (2 * b - 1)) ** 2 for v, b in zip(u, bits))
                assert s + other <= 2 * t**2
                cases += 1
                if s > t**2:
                    continue
                x, y = (
                    1 + sum(1 << (v + t) for v, b in zip(a, bits) if b == bit)
                    for bit in (0, 1)
                )
                assert y - 1 + ((x - 1) << (2 * j)) == intercept
                assert (x, y) not in coords
                coords.add((x, y))
                passed += 1
            assert len(coords) >= h // 2
    return cases, passed


def check_splits():
    """由格长和全跨度直接查两端分组、长区间停止及下一矩形的边界。"""
    values = [0, 1, 5, 81, 2**22 - 11, 2**22 - 2, 2**22]
    intervals = [(x, y) for x in values for y in values if x <= y]
    cases = long = reverse = 0
    for length in range(2, 5):
        for fam in combinations(intervals, length):
            if any(i[1] >= j[0] for i, j in zip(fam, fam[1:])):
                continue
            d = fam[-1][1] - fam[0][0]
            width = Q(d, 2**15)
            for l, r in product(values, repeat=2):
                groups = [[], [], []]
                for i, j in fam:
                    a = l <= i <= l + width
                    b = r - width <= j <= r
                    if not (a or b) or (4096 * (j - i) >= d and not (a and b)):
                        break
                    groups[2 if a and b else int(b)].append((i, j))
                else:
                    assert len(groups[2]) <= 1
                    for child in groups[:2]:
                        if child:
                            assert (child[-1][1] - child[0][0]) * 2048 <= d
                    assert all(max(r - width - j, j - r) * 10 >= 9 * d for _, j in groups[0])
                    assert all(max(i - l - width, l - i) * 10 >= 9 * d for i, _ in groups[1])
                    if groups[0] and groups[1] and groups[0][0] > groups[1][0]:
                        reverse += 1
                    cases += 1
                    long += bool(groups[2])
    assert cases and long and cases > long and reverse
    return cases, long, reverse


def check_sampling():
    """逐对核对闭区间相交的端点计数，包括同一行的独立副本。"""
    intervals = [(a, b) for a in range(6) for b in range(a, 6)]
    rng = Random(485)
    pairs = 0
    for _ in range(100):
        weights = [rng.randrange(1, 30) for _ in intervals]
        max_hit = max(
            sum(w for (a, b), w in zip(intervals, weights) if a <= x <= b)
            for x in range(6)
        )
        total = sum(weights)
        conflict = 0
        for (a, b), u in zip(intervals, weights):
            for (c, d), v in zip(intervals, weights):
                hit = max(a, c) <= min(b, d)
                assert hit == (a <= c <= b or c <= a <= d)
                conflict += hit * u * v
                pairs += 1
        assert conflict <= 2 * max_hit * total
    return pairs


def main():
    n, s = check_differences()
    print(f"联合计数矩阵 {n} 份，其中严格不等式 {s} 份")
    n, s = check_digits()
    print(f"稀疏数位选择 {n} 份，其中球内且精确在线 {s} 份")
    n, s, r = check_splits()
    print(f"区间分组 {n} 份，其中含当场停止项 {s} 份，两群反序 {r} 份")
    print(f"带权抽样区间对 {check_sampling()} 份，端点计数通过")


if __name__ == "__main__":
    main()
