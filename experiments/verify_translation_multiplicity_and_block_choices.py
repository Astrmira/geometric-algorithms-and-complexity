"""对笔记 353–357 的重数、密度选择、叶位计数和指数做有限精确核验。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import ceil
from random import Random


def check_shifts():
    """核对先前平移的每一份记录，包含零带宽和重复平移。"""
    cases = counts = 0
    for height in (16, 32, 64):
        for width in range(height // 16 + 1):
            old = [1, 2, 4, 8, 8, 12, 16, 16, 20, 32, 48, 64]
            for x, err, slope, sign in product(range(-4, 5), range(-4, 5), range(-2, 3), (-1, 1)):
                baseline = Q(slope * x + 5, 7)
                y = baseline + Q(width * err, 4)
                shifts = [h for j, h in enumerate(old) if h <= height and (j + x) % 4 != 1]
                low, high = baseline - 2 * height, baseline - 2 * width
                assert y - 4 * height <= low <= high <= y
                used = 0
                for h in shifts:
                    if h >= 16 * width:
                        reflected = sign * y - sign * h
                        assert low <= sign * reflected <= high
                        counts += 1
                        used += 1
                ranks = sorted(shifts, reverse=True) + [-1]
                for t, threshold in enumerate(ranks, 1):
                    assert (used >= t) == (threshold >= 16 * width)
                    cases += 1
    return cases, counts


def best_subtable(rows, size, length):
    """取 a=2/5，有限模型中把公共下限系数取一，用整数比较目标的五次方。"""
    best = None
    for support in range(1, 1 << size):
        n = support.bit_count()
        hist = Counter((row & support).bit_count() for row in rows)
        j = 0
        for m in range(length, 0, -1):
            j += hist[m]
            if j and m ** 7 >= n ** 2:
                score = Q(j ** 5 * m ** 12, n ** 7)
                if best is None or score > best[0]:
                    best = (score, support, m, j)
    assert best is not None
    score, support, m, j = best
    assert score >= Q(len(rows) ** 5 * length ** 12, size ** 7)
    selected = []
    for row in rows:
        mask = row & support
        if mask.bit_count() >= m:
            while mask.bit_count() > m:
                mask &= mask - 1
            selected.append(mask)
    assert len(selected) == j
    return selected, support, m


def check_density():
    """在每个最大化结果上穷举再限制的支撑和剪短门槛。"""
    rng = Random(354)
    trials = shorter = sharp = loose = 0
    for n, k in ((8, 4), (9, 5), (10, 6)):
        for _ in range(40):
            common = rng.randrange(0, k)
            rows = []
            for _ in range(rng.randrange(8, 25)):
                indices = list(range(common)) + rng.sample(range(common, n), k - common)
                rows.append(sum(1 << u for u in indices))
            table, support, m = best_subtable(rows, n, k)
            trials += 1
            shorter += m < k
            total = support.bit_count()
            w = support
            while w:
                weight = Q(w.bit_count(), total)
                sizes = [(row & w).bit_count() for row in table]
                for cut in range(1, m + 1):
                    lam = Q(cut, m)
                    part = Q(sum(x >= cut for x in sizes), len(table))
                    if lam ** 7 >= weight ** 2:
                        assert part ** 5 * lam ** 12 <= weight ** 7
                        sharp += 1
                    else:
                        assert part ** 10 * lam ** 49 <= weight ** 14
                        loose += 1
                w = (w - 1) & support
    assert shorter and sharp and loose
    return trials, shorter, sharp, loose


def check_leaf_slots():
    """编码零为未指定，一为只用选块概率，二和三为还要求行相容的两种层。"""
    cases = special = 0
    for leaves in (2, 4, 8):
        for tags in product(range(4), repeat=leaves):
            specified = [i for i, tag in enumerate(tags) if tag >= 2]
            full = [tag >= 2 for tag in tags]
            level = 0
            direct, charges, root_cost = [], 0, 0
            while len(full) > 1:
                parents = []
                for i in range(0, len(full), 2):
                    left, right = full[i:i + 2]
                    parents.append(left and right)
                    if not (left or right):
                        continue
                    if len(full) == 2 and not (left and right):
                        root_cost = 1
                        continue
                    charges += 1
                    if level == 0:
                        children = [j for j in (i, i + 1) if full[j]]
                        direct.append(min(children, key=tags.__getitem__))
                level += 1
                full = parents
            assert len(set(direct)) == len(direct)
            assert set(direct).issubset(specified)
            loss = len(specified) - charges
            assert loss == int(root_cost or full[0])
            if loss:
                assert 2 * len(specified) >= leaves
                special += 1
            cases += 1
    return cases, special


def check_powers():
    """核对三次根的有理夹逼、折线极值和上界所用的固定分割。"""
    def cubic(x):
        return x * (1 + x) ** 2 + x - 1

    assert cubic(Q(3532099641, 10 ** 10)) < 0 < cubic(Q(3532099642, 10 ** 10))
    checked = 0
    for a in (Q(354, 1000), Q(36, 100), Q(2, 5), Q(49, 100)):
        p = 1 + a
        slack = a - (1 - a) / p ** 2
        xi = slack / 32
        rho = a / p - xi
        steps = ceil(1 / xi)
        peak = (1 - rho) * (1 - a) / p
        assert 0 < rho < a / p and peak + 11 * xi < a
        for i in range(steps):
            v, u = Q(i, steps), Q(i + 1, steps)
            cost = -rho * v + min(0, 1 - a - p * v)
            assert v + cost <= peak
            assert u + cost + 10 * xi < a
            checked += 1
    return checked


if __name__ == "__main__":
    print("先前平移的次序比较、落入区域的记录数", check_shifts())
    print("最大化表数、确实剪短的表数、两类再剪门槛", check_density())
    print("叶位填法、根部损失一次的填法", check_leaf_slots())
    print("固定分割相邻区间数", check_powers())
    print("笔记 353–357 的有限精确核验通过")
