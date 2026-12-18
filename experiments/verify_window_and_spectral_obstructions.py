"""以整数及有理数检查笔记 571 至 574 的有限步骤。"""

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


if __name__ == "__main__":
    print("三窗和四窗的有理数换算通过，组数", check_windows())
    print("同层互异分配与穷举一致，组数", check_matching())
    print("密度、前缀选择及补集传播通过，子集数", check_prefix())
    print("三点外推界通过，组数", check_propagation())
