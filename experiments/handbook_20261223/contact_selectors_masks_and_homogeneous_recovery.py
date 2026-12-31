"""有限核验：高阶接触、选择多项式的秩、不平衡恢复树和齐次读数。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import comb, factorial


def rank(rows):
    pivots = {}
    for row in rows:
        row = list(map(F, row))
        for i in range(len(row)):
            value = row[i]
            if not value:
                continue
            if i not in pivots:
                pivots[i] = [v / value for v in row]
                break
            row = [a - value * b for a, b in zip(row, pivots[i])]
    return len(pivots)


def contact():
    # 在矩曲线上，前 d 阶连同零阶给满秩。高次参数曲线的特殊点要单独处理。
    count = 0
    for d in range(1, 6):
        for x in range(-4, 5):
            mat = [[comb(i, j) * factorial(j) * x**(i - j) if i >= j else 0
                    for i in range(d + 1)] for j in range(d + 1)]
            assert rank(mat) == d + 1 and rank(mat[:-1]) == d
            count += 1
    for power in range(3, 9):
        for x in range(-4, 5):
            mat = [[1, x, x**power], [0, 1, power * x**(power - 1)],
                   [0, 0, power * (power - 1) * x**(power - 2)]]
            assert rank(mat) == (2 if x == 0 else 3)
            count += 1
    return count


def choose_rank():
    # 矩形点阵在每个点上有两个方向，仿射列张成三维。
    checks = []
    for t in range(1, 4):
        size = 2 * (2 * t + 2) + 1
        # 先取低次的三角格点，不依赖求值秩的组合数公式。
        nodes = [(x, y) for x, y in product(range(size), repeat=2) if x + y <= 2 * t + 1]
        def matrix(d):
            return [[x**i * y**j for i in range(d + 1) for j in range(d + 1 - i)]
                    for x, y in nodes]
        r, s = rank(matrix(t)), rank(matrix(2 * t + 1))
        assert 3 * r <= s
        checks.append((r, s))
    return checks


def masks(den, b, j, v):
    # 指数单位为 1/(4*den)，使 b/4 与全部半步取值均为整数。
    d = 4 * den
    ell = min(d, max(0, (v + 2 * d + b - j) // 2))
    goal = v - d + b // 4
    full_leaf = b + ell
    solo = 2 * d - j + v
    assert ell > 0 and goal >= 0
    assert min(d, (j - 2 * d + 2 * d + b - j) // 2) == b // 2
    # 每一层按指定叶数取所有掩码的最小节省。高度一的孤叶另存均值差。
    lower = [0, solo, 2 * full_leaf + ell]
    counts = [1, 2, 1]
    length = 2
    while length * b < 4 * d or length < 4:
        after = [None] * (2 * length + 1)
        freq = [0] * len(after)
        for i, u in enumerate(lower):
            for k, w in enumerate(lower):
                if i == k == length:
                    value = u + w + ell
                elif max(i, k) == length:
                    value = u + w - ell + solo
                else:
                    value = u + w + (b // 2 if length == 2 and i + k else 0)
                if after[i + k] is None or value < after[i + k]:
                    after[i + k] = value
                freq[i + k] += counts[i] * counts[k]
        length *= 2
        assert all(after[l] >= l * goal for l in range(length))
        assert all(freq[l] == comb(length, l) for l in range(length + 1))
        lower, counts = after, freq
    assert lower[-1] >= length * goal
    return length


def check_trees():
    total = largest = 0
    for den in range(1, 14):
        for b in range(1, den + 1):
            for j in range(2 * den + b, 3 * den + 1):
                # 同时检验最低组数端点与内部格点。
                for v in [4 * den - b] + list(range(4 * den, 4 * j + 1, 4)):
                    # 半步取整只在最低端点可能出现，改用双倍单位。
                    largest = max(largest, masks(den * 2, 8 * b, 8 * j, 2 * v))
                    total += 1
    return total, largest


def homogeneous():
    total = 0
    for c, d, a, b in product(range(-2, 3), repeat=4):
        # 基准齐次列为 (a*r+b, c*(a*r+b)+d, 1)。
        if not a:
            continue
        matrix = [(a, b), (c * a, c * b + d), (0, 1)]
        pairs = [(F(k, 7) * scale, F(scale)) for k, scale in enumerate((2, -1, 3, 5))]
        values = [[l * x + r * y for l, r in matrix] for x, y in pairs]
        for i, j in combinations(range(len(pairs)), 2):
            x, y = pairs[i]
            u, v = pairs[j]
            det = x * v - y * u
            assert det
            restored = [((a0 * v - a1 * y) / det, (x * a1 - u * a0) / det)
                        for a0, a1 in zip(values[i], values[j])]
            assert restored == matrix
            total += 1
    # 三个误差行只有两个独立方向，改动两个主元后全部误差同时消失。
    for k in range(1, 15):
        z = [F(3) + F(1, 2**k), F(2) - F(1, 3**k), F(1)]
        rows = [[1, -1, -1], [1, 1, -5], [3, 1, -11]]
        def values_at():
            return [sum(a * b for a, b in zip(row, z)) for row in rows]
        h, t, w = values_at()
        assert w == h + 2 * t
        z[0] -= (h + t) / 2
        z[1] -= (t - h) / 2
        assert values_at() == [0, 0, 0]
    return total, k


if __name__ == "__main__":
    print("高阶接触与特殊点的核对数", contact())
    print("各次选择前后的求值秩", choose_rank())
    print("全掩码递推参数组数、最大叶数", check_trees())
    print("齐次两点恢复组数、只改主元核对数", homogeneous())
