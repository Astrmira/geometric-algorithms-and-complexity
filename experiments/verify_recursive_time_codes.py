"""精确核对递归编号、保留段、覆盖、时钟修正项和三种刺点估计。"""

from collections import Counter
from fractions import Fraction as F
from itertools import product
from random import Random


def extend(child, g, m, r, digits):
    """在已有记录外再放一层。"""
    a, b, c, z, t = child
    u, x, y, v = digits
    p = r * m**4 * g
    return (p + a - 2 * g * u * m**3, p + b + 2 * g * x * m**2,
            p + c + 2 * g * y * m, p + z + 2 * g * v, p + t)


def indices(entry):
    a, b, c, z, t = entry
    return b + c + z - a, a - t


def ordered_exponents(entry):
    a, b, c, z, t = entry
    return (a, b, c, z, t, 2 * a - t, 2 * b - t, 2 * c - t)


def check_residues(total):
    """缩小每层进制，逐条检查两种编号的满剩余系。"""
    for schedule in (((3, 2), (3, 2)), ((5, 1), (3, 1)), ((3, 1), (1, 2), (3, 3))):
        current = [(0,) * 5]
        for m, k in schedule:
            count = len(current)
            n = k * m**4 * count
            rows = []
            covered = [set(), set()]
            for r in range(1, k + 1):
                for digits in product(range(m), repeat=4):
                    for child in current:
                        rec = extend(child, count, m, r, digits)
                        rows.append(rec)
                        f, j = indices(rec)
                        assert f % 2 == j % 2 == 0 and j <= 0
                        for i in range(2):
                            covered[i].add(((f - i * j) // 2) % n)
                        assert max(map(abs, rec)) <= 4 * n
            assert all(len(s) == n for s in covered)
            total["递归记录"] += n
            current = rows
    for m in (2, 4, 6):
        seen = set()
        for digits in product(range(m), repeat=4):
            f, j = indices(extend((0,) * 5, 1, m, 1, digits))
            seen.add((f - j) // 2 % m**4)
        assert len(seen) * 2 == m**4
        total["偶进制反例"] += 1


def ceil_root(n, d):
    # 牛顿迭代只算整数根，避免大指数下逐比特试探。
    value = 1 << ((n.bit_length() + d - 1) // d)
    while True:
        nxt = ((d - 1) * value + n // value**(d - 1)) // d
        if nxt >= value:
            return value + (value**d < n)
        value = nxt


def check_placements(total, rng):
    """取大参数，只用指数表示位置和长度，不分配指数级数组。"""
    for initial in (1 << 48, 1 << 64, (1 << 256) + 37, (1 << (1 << 18)) + 3):
        levels = []
        n = initial
        while n >= 1 << 16:
            levels.append(n)
            n = (n - 1).bit_length()
        # 本组刻意下调停止阈值，单独检查各段分离。
        for _ in range(5):
            rec = (0,) * 5
            g = 1
            digits = [(-6 * n, 6 * n)]
            for size in reversed(levels):
                d = (size - 1).bit_length()
                m = ceil_root((128 * size + g - 1) // g, 4)
                if m % 2 == 0:
                    m += 1
                width = m**4 * g
                k = size // (64 * m * d)
                assert k >= 1
                r = rng.randint(1, k)
                old, g_old = rec, g
                rec = extend(rec, g, m, r, tuple(rng.randrange(m) for _ in range(4)))
                g = k * width
                assert 128 * size <= width <= 256 * size
                assert 128 * size <= g <= size**2
                assert max(map(abs, rec)) <= 4 * g
                outer = r * width
                digits.append((-outer - 16 * size, 6 * (size - d)))
                assert sum(b for _, b in digits) == 6 * size
                transitions = set(zip(ordered_exponents(rec), ordered_exponents(old)))
                w = ceil_root(g, 16)
                for i in (0, 1, 16 * w, 32 * w):
                    transitions.add((rec[-1] - i, old[-1]))
                for e, prev in transitions:
                    intervals = sorted((l + e, l + e + 2 * b) for l, b in digits)
                    assert -2048 * size <= intervals[0][0] < intervals[0][1] < 2048 * size
                    assert all(v <= y for (_, v), (y, _) in zip(intervals, intervals[1:]))
                    assert abs(e - outer - prev) <= 4 * width + 32 * w
                    assert all(abs(q - (e - prev)) <= 8192 * (d + g_old)
                               for pair in intervals[1:] for q in pair)
                    total["多层保留段"] += len(intervals)


def check_times(total):
    """短表穷举所有可能的最密闭区间，核对固定低段和逐段还原。"""
    def best(seq, radius):
        j, ans = 0, 0
        for i, x in enumerate(seq):
            while j < len(seq) and seq[j] <= x + 2 * radius:
                j += 1
            ans = max(ans, j - i)
        return F(ans, len(seq))

    for length in range(1, 5):
        seq = [F(0)]
        coverage = F(1)
        for i in range(1, length + 1):
            b, l = i, -3 * i**2
            old = seq
            seq = sorted(t + u * F(2)**l for t in old for u in range(1 << b))
            assert len(seq) == len(set(seq)) and 0 <= min(seq) <= max(seq) < 1
            for j in range(4 * length**2 + 1):
                radius = F(1, 2**j)
                assert best(seq, radius) <= best(old, radius)
                if all(y - x > 2 * radius for x, y in zip(old, old[1:])):
                    assert best(seq, radius) <= F(1, len(old))
                total["短区间最大值"] += 1
            coverage *= F(2**(2 * b) - 2**b + 1, 2**(2 * b))
            assert coverage >= F(1, 4)
            total["覆盖乘积"] += 1


def check_corrections(total, rng):
    """以小参数核对十六位斜率修正、交叉项及三个残差分支。"""
    for w in (2, 3, 5, 7):
        def theta(ds):
            return sum(F(2)**(-2 * i * w - v) for i, v in enumerate(ds))

        for _ in range(210):
            ds = [rng.randrange(w) for _ in range(16)]
            alpha = theta(ds)
            assert F(1, 2**(32 * w)) <= alpha <= 2
            a, t = sorted(rng.sample(range(-10, 15), 2))
            exps = [rng.randrange(10) for _ in range(4)]
            h = 17
            big = sum(h**e for e in exps)
            av = big * F(2)**a + F(1, h) * F(2)**(2 * t - a) * alpha
            expanded = sum(h**(x + y) * F(2)**(2 * a - t)
                           for x, y in product(exps, repeat=2))
            expanded += sum(2 * F(h)**(x - 1) * F(2)**(t - 2 * i * w - v)
                            for x in exps for i, v in enumerate(ds))
            expanded += F(2)**(3 * t - 2 * a) * alpha**2 / h**2
            assert av**2 == expanded * F(2)**t
            total["线性形式展开"] += 1
            if w >= 3:
                pos = rng.randrange(16)
                digits = sorted(rng.sample(range(w), 3))
                values = [theta(ds[:pos] + [u] + [rng.randrange(w) for _ in range(15 - pos)])
                          for u in digits]
                top, mid, end = values
                assert top > mid > end and top - end <= 8 * (top - mid)
                total["前缀斜率比"] += 1

    for u in (0, -5, 1, 4):
        for v in (0, -3, 1, 9, 64):
            if u == v == 0:
                continue
            parts = [[], [], []]
            for j in range(-15, 1):
                mu = F(2)**j * 128
                slope = mu * F(rng.randint(2, 6), 4)
                if abs(v) >= 4 * abs(u) * mu:
                    branch = 0
                elif mu * abs(u) >= 4 * abs(v):
                    branch = 1
                else:
                    branch = 2
                parts[branch].append((j, mu, abs(v - slope * u)))
            assert len(parts[2]) <= 5
            for branch, group in enumerate(parts[:2]):
                for j1, mu1, val1 in group:
                    for j2, mu2, val2 in group:
                        assert val1 * F(2)**(branch * (j2 - j1)) <= 12 * val2
                        total["主项比较"] += 1
            total["近抵消分组"] += len(parts[2])


if __name__ == "__main__":
    counts = Counter()
    random_source = Random(688)
    check_residues(counts)
    check_placements(counts, random_source)
    check_times(counts)
    check_corrections(counts, random_source)
    print("递归构造的整数与有理数复算通过")
    for item, count in counts.items():
        print(f"{item}共 {count:,} 项")
