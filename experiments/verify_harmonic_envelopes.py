"""核验笔记 176 的混合换线、分条、概率积分及紧阶构造。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from math import comb
from random import Random


def check(ok, reason):
    if not ok:
        raise ArithmeticError(reason)


def choose(indices):
    for size in range(len(indices)+1):
        for group in combinations(indices, size):
            yield frozenset(group)


def height(s, x):
    return s[2]*x+s[3]


def events(segs, flat=False):
    coordinates = set()
    crossings = {}
    for a, b, _, _ in segs:
        if not flat:
            check(a not in coordinates and b not in coordinates, "端点横坐标重合")
        coordinates.update((a, b))
    for i, j in combinations(range(len(segs)), 2):
        a, b, q, c = segs[i]
        u, v, t, f = segs[j]
        check(q != t, "存在意外平行线段")
        x = F(f-c, q-t)
        if max(a, u) <= x <= min(b, v):
            if not flat:
                check(x not in coordinates, "换线与其他事件重合")
            coordinates.add(x)
            below = frozenset(k for k, line in enumerate(segs)
                              if k not in (i, j) and line[0] < x < line[1]
                              and height(line, x) < height(segs[i], x))
            crossings[i, j] = x, below
    return sorted(coordinates), crossings


def envelope(segs, xs, labels, lo, hi):
    xs = [lo, *(x for x in xs if lo < x < hi), hi]
    pieces = []
    changes = []
    last = None
    for a, b in zip(xs, xs[1:]):
        x = F(a+b, 2)
        top = min((i for i in labels if segs[i][0] < x < segs[i][1]),
                  key=lambda i: height(segs[i], x), default=None)
        if top == last:
            continue
        if top is not None:
            pieces.append((a, top))
            if last is not None and height(segs[top], a) == height(segs[last], a):
                changes.append((a, last, top))
        last = top
    return pieces, changes


def split_check(segs, cuts, group, cache, stats):
    lo, hi = cuts[0], cuts[-1]
    local = [frozenset(i for i in group if a < segs[i][0] < segs[i][1] < b)
             for a, b in zip(cuts, cuts[1:])]
    long = group.difference(*local)
    mixed = 0
    through = 0
    ends = 0
    for a, b, short in zip(cuts, cuts[1:], local):
        full = frozenset(i for i in long if segs[i][0] < a < b < segs[i][1])
        partial = frozenset(i for i in long if (i not in full and
                            max(a, segs[i][0]) < min(b, segs[i][1])))
        ends += len(partial)
        through += len(cache(full, a, b)[0])
        check(len(cache(partial, a, b)[0]) <= 10*len(partial), "左右端段合并后的片数越界")
        for x, i, j in cache(group, a, b)[1]:
            if (i in short) != (j in short):
                mixed += 1
                stats["分条内混合换线"] += 1
                other = full if i in full or j in full else partial
                check((x, i, j) in cache(short | other, a, b)[1], "删去无关段后混合点消失")
    check(ends <= 2*len(long), "原端点重复计入多条")
    check(through <= len(long)+(len(cuts)-1)**3, "整弦分组总片数越界")
    check(mixed <= 4*(len(group)-len(long))+40*len(long), "混合换线数超出线性预算")
    number = len(cache(group, lo, hi)[1])
    inside = sum(len(cache(g, lo, hi)[1]) for g in local)
    check(number <= inside+len(cache(long, lo, hi)[1])+mixed, "两个递归分支合计漏掉换线")
    stats["分条子样本"] += 1


def mixed_check(group, left, cache, lo, hi, stats):
    _, switches = cache(group, lo, hi)
    for side in (left, group-left):
        own = cache(side, lo, hi)[0]
        rows = []
        for x, i, j in switches:
            if i in side and j not in side:
                part = max(a for a, label in own if label == i and a < x)
                rows.append((part, j))
        for idx, (part, j) in enumerate(rows):
            later = rows[idx+1:]
            if any(a == part for a, _ in later):
                check(not any(k == j for _, k in later), "同片后继存在时接入段没有终止")
                stats["同片后继"] += 1
        check(len(rows) <= len(own)+len(group-side), "单向混合换线收费失败")
        stats["有向混合对照"] += 1


def test(seed, stats):
    rng = Random(seed)
    n = 8
    ends = rng.sample(range(1, 120), 2*n)
    slopes = rng.sample(range(-93, 94), n)
    segs = [(*sorted(ends[2*i:2*i+2]), slopes[i], rng.randrange(-3450, 3451))
            for i in range(n)]
    xs, data = events(segs)
    lo, hi = F(0), F(122)
    labels = frozenset(range(n))
    records = {}

    def cache(g, a, b):
        key = g, a, b
        if key not in records:
            records[key] = envelope(segs, xs, g, a, b)
        return records[key]

    counts = Counter()
    boundaries = []
    for width in (2, 4, 8):
        points = sorted(ends)
        lines = [F(points[j-1]+points[j], 2) for j in range(width, len(points), width)]
        while any(x in xs for x in lines):
            lines = [x+F(1, 1000) for x in lines]
        boundaries.append([lo, *lines, hi])
    for group in choose(labels):
        switches = cache(group, lo, hi)[1]
        check({tuple(sorted((i, j))) for _, i, j in switches}
              == {pair for pair, (_, lower) in data.items() if set(pair) <= group
                  and not lower & group}, "包络扫描与交点下方计数不符")
        counts[len(group)] += len(switches)
        for left in choose(group):
            mixed_check(group, left, cache, lo, hi, stats)
        for cuts in boundaries:
            split_check(segs, cuts, group, cache, stats)
    for p in (F(1, 8), F(1, 5), F(1, 2), F(1)):
        exact = sum(total*p**k*(1-p)**(n-k) for k, total in counts.items())
        formula = sum(p**2*(1-p)**len(below) for _, below in data.values())
        check(exact == formula, "换线期望与逐交点概率不等")
        # 由各个子样本直接积分，独立对照交点深度给出的闭式。
        direct = sum(total*comb(n-k, j)*(-1)**j*p**(k+j-1)/(k+j-1)
                     for k, total in counts.items() if k >= 2 for j in range(n-k+1))
        closed = sum((1-(1-p)**(len(s)+1))/(len(s)+1) for _, s in data.values())
        check(direct == closed, "逐子样本积分与调和式不等")
        stats["概率与积分"] += 1


def main():
    stats = Counter()
    for seed in (135, 224, 663, 771, 821, 962, 990, 1032):
        test(seed, stats)
    # 加一组确实在同一长片上连续发生混合换线的构造。
    segs = [(0, 50, 0, 0), (1, 12, -1, 5), (14, 23, -2, 38), (25, 36, -3, 90)]
    xs, _ = events(segs)
    mixed_check(frozenset(range(4)), frozenset([0]),
                lambda s, a, b: envelope(segs, xs, s, a, b), 0, 50, stats)
    check(stats["同片后继"] >= 2, "没有检验到非末次的换线")
    for n in (3, 7, 12, 23, 51):
        _, rows = events([(-1, 3*n, -i, i*i) for i in range(1, n+1)], flat=True)
        for (i, j), (_, below) in rows.items():
            check(len(below) == j-i-1, "紧阶构造的真实深度错误")
            stats["紧阶构造的交点"] += 1
    print("包络混合换线、跨条计数及调和积分核验通过")
    for name, count in sorted(stats.items()):
        print(name, count)


if __name__ == "__main__":
    main()
