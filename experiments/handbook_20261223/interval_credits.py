"""用整数与有理数核验边界路径构造、稀疏子表和带权区间势的障碍。"""

from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement
from random import Random


def tree(lo, hi, rng):
    if hi == lo + 1:
        return (lo, hi)
    mid = rng.randrange(lo + 1, hi)
    return lo, hi, tree(lo, mid, rng), tree(mid, hi, rng)


def nodes(v):
    yield v[:2]
    if len(v) > 2:
        yield from nodes(v[2])
        yield from nodes(v[3])


def boxes(a, b):
    yield a, b
    if b-a > 1:
        yield from boxes(a, (a+b)//2)
        yield from boxes((a+b)//2, b)


def recolor(h, loss, reserve, start):
    """保护区间的两个端点。每种颜色可在两个子树中都出现。"""
    tags = []
    mask = {}
    used = {}
    def build(a, b, active, low, high):
        if b == a+1:
            tags.append(active)
            mask[a, b] = active
            return
        miss = min(active.bit_count()-reserve, loss(a, b))
        free = active & ~(low | high)
        assert miss >= 0 and free.bit_count() >= 2 * miss
        parts = [0, 0]
        for i in range(2):
            for _ in range(miss):
                z = free & (-free)
                parts[i] |= z
                free -= z
        used[a, b] = miss
        left, right = parts
        mid = (a+b)//2
        build(a, mid, active-right, low, left)
        build(mid, b, active-left, right, high)
        mask[a, b] = mask[a, mid] | mask[mid, b]
        assert active == mask[a, b]
        assert left & tags[mid-1] == left and right & tags[mid] == right
    build(0, 1 << h, (1 << start)-1, 0, 0)
    return tags, mask, used


def union(tags, a, b):
    u = 0
    for j in range(a, b):
        u |= tags[j]
    return u


def split_drop(tags, a, b, t):
    x, y = union(tags, a, t), union(tags, t, b)
    return (x | y).bit_count()-max(x.bit_count(), y.bit_count())


def trial(h, rng):
    n = 1 << h
    costs = {i: rng.randrange(0, 11) for i in boxes(0, n)}
    load = max(sum(w for (a, b), w in costs.items() if a <= i < b)
               for i in range(n))
    # 离散损失取整向上，用预留量四倍于每步最大损失的整数模型。
    unit = h+3
    reserve = 8 * unit
    def loss(a, b):
        return (2*unit*load+load+h*costs[a, b]-1)//(load+h*costs[a, b])
    tags, _, used = recolor(h, loss, reserve, reserve+unit*h)
    assert all(t.bit_count() == reserve for t in tags)
    paid = [0] * n
    for (a, b), d in used.items():
        for t in range(a+1, b):
            f = split_drop(tags, a, b, t)
            assert f == (d if t == (a+b)//2 else 0)
            paid[t] += costs[a, b] * f
    assert max(paid) <= F(2*unit*load, h) + load


def sparse_trial(n, branching, h, rng):
    """检查任意重叠的测试区间。核算每条切口上所有非整块迹的总权。"""
    weights = {}
    for _ in range(5*n):
        i, j = sorted(rng.sample(range(n+1), 2))
        weights[i, j] = weights.get((i, j), 0) + rng.randrange(1, 21)
    load = [0] * (n+1)
    for (a, b), w in weights.items():
        load[a] += w
        load[b] -= w
    for j in range(1, n):
        load[j] += load[j-1]
    high = max(load)

    def choose(l, r, depth):
        if depth == 0:
            return [rng.randrange(l, r)]
        m = (l+r)//2
        width = (r-l)//(2*branching)
        assert width
        left = [0] * branching
        right = [0] * branching
        for (a, b), w in weights.items():
            if a < m < b:
                if l <= a < l+branching*width:
                    left[(a-l)//width] += w
                if m <= b-1 < m+branching*width:
                    right[(b-1-m)//width] += w
        j = left.index(min(left))
        k = right.index(min(right))
        assert (left[j]+right[k])*branching <= 2*high
        u, v = l+j*width, m+k*width
        return choose(u, u+width, depth-1) + choose(v, v+width, depth-1)

    kept = choose(0, n, h)
    good = set(boxes(0, len(kept)))
    bad = [0] * len(kept)
    for (a, b), w in weights.items():
        i = sum(x < a for x in kept)
        j = sum(x < b for x in kept)
        if (i, j) not in good:
            for t in range(i+1, j):
                bad[t] += w
    assert max(bad) * branching <= 2*h*high


def profile_check(p, n):
    """以离散二阶差分检查非负流量，直接核对每个区间的流量和。"""
    edges = {(i, j): p[i, j]+p[i+1, j+1]-p[i, j+1]-p[i+1, j]
             for i, j in combinations(range(n), 2)}
    assert all(x >= 0 for x in edges.values())
    for i in range(n):
        assert sum(w for (s, _), w in edges.items() if s == i) <= p[i, i+1]
        assert sum(w for (_, s), w in edges.items() if s == i) <= p[i, i+1]
    for a, b in p:
        check = sum(p[i, i+1] for i in range(a, b))
        check -= sum(w for (i, j), w in edges.items() if a <= i < j < b)
        assert check == p[a, b]


def mark_trial(n, leaf_count, threshold, rng):
    """逐个结点更新容量，另行枚举不被分开的选取，与所有区间的容量对照。"""
    labels = [rng.randrange(n) for _ in range(leaf_count)]
    weights = [rng.randrange(1, 4*threshold) for _ in labels]
    rec = tree(0, leaf_count, rng)
    ordered = tree(0, n, rng)
    all_intervals = list(combinations_with_replacement(range(n+1), 2))
    marks = []

    def run(v):
        a, b = v[:2]
        if len(v) == 2:
            p = {ij: weights[a] * (ij[0] <= labels[a] < ij[1])
                 for ij in all_intervals}
        else:
            x, y = run(v[2]), run(v[3])
            p = {ij: x[ij]+y[ij] for ij in all_intervals}
        for width in range(1, n+1):
            for i in range(n+1-width):
                j = i+width
                if width == 1:
                    p[i, j] = min(threshold, p[i, j])
                else:
                    p[i, j] = min([p[i, j]] + [p[i, k]+p[k, j] for k in range(i+1, j)])
        profile_check(p, n)
        while p[0, n] >= 4*threshold:
            def drop(t):
                return sum(p[i, j]-max(p[i, t], p[t, j])
                           for i, j in nodes(ordered) if i < t < j)
            t = max(range(1, n), key=drop)
            assert (n-1) * drop(t) >= p[0, n]-threshold
            marks.append((a, b, t))
            p = {(i, j): max(p[i, t], p[t, j]) if i < t < j else p[i, j]
                 for i, j in all_intervals}
            profile_check(p, n)
        for mask in range(1, 1 << (b-a)):
            subset = [a+d for d in range(b-a) if mask & (1 << d)]
            if any(a <= l < r <= b and
                   len({labels[j] < t for j in subset if l <= j < r}) == 2
                   for l, r, t in marks):
                continue
            hist = [min(threshold, sum(weights[j] for j in subset if labels[j] == i))
                    for i in range(n)]
            assert all(sum(hist[i:j]) <= p[i, j] for i, j in all_intervals)
            assert sum(hist) < 4*threshold
        return p
    run(rec)
    start = sum(w * sum(i <= l < j for i, j in nodes(ordered))
                for w, l in zip(weights, labels))
    assert 3 * threshold * len(marks) <= (n-1) * start
    return len(marks)


def main():
    count = 0
    for h in range(1, 12):
        n = 2**h
        tags, mask, _ = recolor(h, lambda a, b: 1, 3, h+3)
        assert all(t.bit_count() == 3 for t in tags)
        paid = [0] * n
        for a, b in boxes(0, n):
            if b-a == 1:
                continue
            m = (a+b)//2
            assert split_drop(tags, a, b, m) == 1
            # 每个非中分切口至少有一边仍含有本块全部颜色。
            assert (mask[a, m] | tags[m]) == mask[a, b]
            assert (mask[m, b] | tags[m-1]) == mask[a, b]
            paid[m] += 1
            count += 1
        assert set(paid[1:]) == {1}
    print("高度一至十一的边界复制构造逐块通过，共", count, "个非叶区间。")
    rng = Random(1501)
    for _ in range(360):
        trial(rng.randrange(1, 8), rng)
    print("360 组带权二分区间的整数损失和逐切口直接核算通过。")
    for _ in range(96):
        m, h = rng.choice(((2, 3), (3, 3), (4, 3), (5, 2), (6, 2), (3, 4)))
        sparse_trial((2*m)**h+rng.randrange(9), m, h, rng)
    print("96 组任意重叠区间的端点筛选与非整块迹费用核验通过。")
    total = sum(mark_trial(rng.randrange(4, 10), rng.randrange(5, 11),
                           rng.randrange(1, 15), rng) for _ in range(420))
    assert total
    print("420 棵记录树通过路径流、所有未分开子集与基础总费用核验，实际使用", total, "个记号。")


if __name__ == "__main__":
    main()
