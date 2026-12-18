"""以整数及有理数检查笔记 571 至 574、579 至 580 的有限步骤。"""

from bisect import bisect_left
from random import Random
from fractions import Fraction as Q
from itertools import combinations, product
from math import prod


def check_windows():
    """检查三窗换算、四窗相加以及统一横距误差。"""
    delta = Q(1, 100)
    count = 0
    for gaps in product((1, 9, 125), repeat=3):
        centers = [0, gaps[0], sum(gaps[:2]), sum(gaps)]
        radius = [gaps[0], min(gaps[:2]), min(gaps[1:]), gaps[2]]
        for noise in product((-1, 0, 1), repeat=4):
            x = [u + delta * v * b for u, v, b in zip(centers, radius, noise)]
            y = [7 * z - 2 * z**2 + 1 for z in x]
            slope = [(y[i + 1] - y[i]) / (x[i + 1] - x[i]) for i in range(3)]
            estimate = Q(0)
            for j in (0, 1):
                a, b, c = x[j:j + 3]
                residual = y[j + 1] - ((c - b) * y[j] + (b - a) * y[j + 2]) / (c - a)
                assert residual == (slope[j] - slope[j + 1]) * (b - a) * (c - b) / (c - a)
                estimate += residual * Q(sum(gaps[j:j + 2]), prod(gaps[j:j + 2]))
            assert abs((slope[0] - slope[-1]) / estimate - 1) <= 2 * delta / (1 - 2 * delta)
            count += 1
    return count


def check_matching():
    """穷举三行候选集，把邻域界与逐个分配的搜索对照。"""
    def feasible(rows, h, used=0):
        if not rows:
            return True
        choices = [1 << i for i in range(6) if rows[0] & (1 << i) and not used & (1 << i)]
        return any(feasible(rows[1:], h, used | sum(t)) for t in combinations(choices, h))

    count = 0
    for rows in combinations(range(1, 64), 3):
        a, b, c = rows
        h = min(a.bit_count(), b.bit_count(), c.bit_count(),
                (a | b).bit_count() // 2, (b | c).bit_count() // 2,
                (a | c).bit_count() // 2, (a | b | c).bit_count() // 3)
        assert feasible(rows, h) and not feasible(rows, h + 1)
        count += 1
    return count


def masks(n, size):
    return [sum(1 << i for i in row) for row in combinations(range(n), size)]


def check_spread(rows, labels, d, four_p, g):
    """逐个子集检查密度、两点传播及补集估计，用四次方消去分数指数。"""
    n, j = labels.bit_count(), len(rows)
    assert all(row & labels == row and row.bit_count() == d for row in rows)
    w, count = labels, 0
    while True:
        overlap = [(row & w).bit_count() for row in rows]
        for k in range(1, d + 1):
            hit = sum(t >= k for t in overlap)
            assert Q(hit, j)**4 * Q(k, d)**(4 * g) <= Q(w.bit_count(), n)**four_p
        expanded, high = w, 0
        for row, t in zip(rows, overlap):
            if t >= 2:
                expanded |= row
                high += 1
        assert Q(high, j)**4 <= Q(expanded.bit_count(), n)**four_p
        assert Q(j - high, j)**4 * Q(d - 1, d)**(4 * g) <= Q(n - w.bit_count(), n)**four_p
        count += 1
        if not w:
            return count
        w = (w - 1) & labels


def check_prefix():
    """穷举统一剪短的前缀，检查最大值选择后密度仍成立。"""
    n, d = 8, 4
    rows = masks(n, d)
    count = check_spread(rows, (1 << n) - 1, d, 6, 4)
    for end in (7, 19, 31, 53, 65):
        best = max(
            (Q(sum((s & w).bit_count() >= k for s in rows[:end])**4 * k**20,
               w.bit_count()**5), w, k)
            for w in range(1, 1 << n) for k in range(1, d + 1)
        )
        _, w, k = best
        trimmed = []
        for s in rows[:end]:
            z = s & w
            if z.bit_count() < k:
                continue
            while z.bit_count() > k:
                z &= z - 1
            trimmed.append(z)
        assert k >= 2
        count += check_spread(trimmed, w, k, 5, 5)
    return count


def check_propagation():
    """在全部整数三点高度上检查小值向整行传播，含两点外推。"""
    count = 0
    for x in combinations(range(9), 3):
        a, b, c = x
        aspect = Q(c - a, min(b - a, c - b))
        for u, v, w in product(range(-6, 7), repeat=3):
            error = abs(v - Q((c - b) * u + (b - a) * w, c - a))
            _, second, last = sorted((abs(u), abs(v), abs(w)))
            assert last <= 8 * aspect * max(second, error)
            count += 1
    return count


def check_quantile_widths():
    """按全表次序取宽度。允许全表有并列值，行内严格递增。"""
    rng = Random(579)
    count = narrow = lost = 0
    for shift in (0, 12, 100, 1000, 4096):
        for _ in range(80):
            # 将多数位置挤在极短区间，最后一批位置保持普通横距。
            x = [Q(i, 512 << shift) for i in range(192)] + [Q(i, 512) for i in range(256, 384)]
            labels = sorted(x + rng.sample(x, 45))
            for s in (16, 24, 32):
                block = s // 8 - 1
                row = sorted(rng.sample(x[:192], 72) + rng.sample(x[192:], 42))
                idx = [bisect_left(labels, z) // block for z in row]
                first = min(range(len(row) - 2 * s + 1), key=lambda i: row[i + 2 * s - 1] - row[i])
                left = (idx[first] + 1) * block
                right = idx[first + 2 * s - 1] * block - 1
                assert left <= right
                w = labels[right] - labels[left]
                cluster = [a for a in row if labels[left] <= a <= labels[right]]
                assert len(cluster) >= s and 0 < w <= row[first + 2 * s - 1] - row[first]
                # 只在旧行上记窄带。新行可以失去整批用于计费的出现。
                kept = sorted(set(row) - set(cluster[:s]))
                assert all(kept[i + 2 * s - 1] - kept[i] >= w for i in range(len(kept) - 2 * s + 1))
                lost += not set(kept).intersection(cluster[:s])
                p = max(Q(2), 1 / (160 * w))
                assert p * min(160 * w, Q(16, 100)) <= 1
                assert p**12 >= 8 / w
                narrow += p > 2
                count += 1
    return count, narrow, lost


def check_selection_loss():
    """按有理数比较行长、密度选择目标和两次剪短后的参数恒等式。"""
    count = 0
    for j, n, m in product(range(1, 9), repeat=3):
        for x, y, z in product(range(1, j + 1), range(1, n + 1), range(1, m + 1)):
            # 密度指数从二分之三降到四分之五，行长指数从四升到八。
            a, b, d = Q(x, j), Q(y, n), Q(z, m)
            if a**4 * d**16 > b**6:
                continue
            value4 = a**4 * d**32 / b**5
            assert value4 <= b * d**16
            assert Q(x * z, y) / Q(m, z) == Q(j * m, n) * a / b * d**2
            count += 1
    return count


if __name__ == "__main__":
    print("三窗和四窗的有理数换算通过，组数", check_windows())
    print("同层互异分配与穷举一致，组数", check_matching())
    print("密度、前缀选择及补集传播通过，子集数", check_prefix())
    print("三点外推界通过，组数", check_propagation())
    print("横距分位数与高度分档通过，总组数、窄档数、删除全部见证组数", check_quantile_widths())
    print("密度选择的损失界和参数换算通过，组数", check_selection_loss())
