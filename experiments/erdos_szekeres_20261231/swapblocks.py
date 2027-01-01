"""复核两种分组交换，区分单次可换和任意合并可换。"""

from collections import Counter
from functools import cache
from itertools import combinations
from halves import B, good, ways, prepare
from verify_shortcuts import POINTS, require
from cut_half import polygon


def complement(x, m):
    return tuple(a - b for a, b in zip(m, x))


def distance(x, y):
    return sum(a - b for a, b in zip(x, y) if a > b)


def candidate(q, m, f, d):
    n = len(m)
    rows = []
    for x in f:
        if x == q or distance(q, x) > d:
            continue
        v = [(i if a > b else i + n, abs(a - b)) for i, (a, b) in enumerate(zip(q, x)) if a != b]
        rows.append(tuple(v))
    # 同一簇中换两个标号没有影响。其它交换中的同簇抵消可以拆成单独一步。
    for i in range(n):
        if 0 < q[i] < m[i]:
            rows.append(((i, 1), (i + n, 1)))
    return rows


def cover(q, m, rows, d):
    z = q + complement(q, m)
    masks = [[] for _ in z]
    for v in rows:
        if sum(x for _, x in v) > 2 * d:
            continue
        for i, _ in v:
            masks[i].append(v)
    if any(a and not x for a, x in zip(z, masks)):
        return None
    idx = sorted(range(len(z)), key=lambda i: len(masks[i]))

    @cache
    def visit(r):
        k = next((i for i in idx if r[i]), None)
        if k is None:
            return ()
        for v in masks[k]:
            if any(r[i] < x for i, x in v):
                continue
            t = list(r)
            for i, x in v:
                t[i] -= x
            w = visit(tuple(t))
            if w is not None:
                return (v,) + w

    return visit(z)


def verify(q, m, f, plan, d):
    n = len(m)
    z = [0] * (2 * n)
    for v in plan:
        x = list(q)
        for i, a in v:
            z[i] += a
            x[i % n] += a if i >= n else -a
        require(0 < sum(a for _, a in v) <= 2 * d and tuple(x) in f)
    require(tuple(z) == q + complement(q, m))


def small():
    h = polygon(POINTS)
    f = set()
    for t in combinations(range(16), 8):
        v = sum(1 << i for i in t)
        if all(v & s != s for s in h):
            f.add(tuple(v >> j & 1 for j in range(16)))
    m = (1,) * 16
    require(len(f) == 599 and not any(complement(q, m) in f for q in f))
    count = 0
    for q in f:
        plan = cover(q, m, candidate(q, m, f, 1), 1)
        if plan:
            count += 1
            verify(q, m, f, plan, 1)
    print("十六点逐组换一点", count, "种")
    require(count == 5)


def large():
    f = set(good(prepare()))
    require(len(f) == 1066 and all(sum(x) == 16 for x in f) and sum(map(ways, f)) == 128302)
    pair = {x for x in f if complement(x, B) in f}
    require(len(pair) == 16 and sum(map(ways, pair)) == 8832)
    # 两个压缩向量的距离可以达到，给每簇使用从最左边开始的连续点即可。
    require(all(any(distance(q, x) == 8 for x in pair) for q in pair))
    for j in (3, 11):
        require(B[j] == 1)
        require(min(distance(q, x) for q in pair for x in pair if q[j] != x[j]) == 8)
    print("三十二点任意合并交换的最小上限", 8)
    counts = Counter()
    for q in sorted(f):
        rows = candidate(q, B, f, 4)
        for d in (3, 4):
            plan = cover(q, B, rows, d)
            if plan:
                verify(q, B, f, plan, d)
                counts[d] += ways(q)
                counts[d, True] += ways(q) * int(q in pair)
                break
    print("三十二点逐组交换至多四点", counts[4], "种，其中补集也合格", counts[4, True], "种")
    require(counts[3] == counts[4, True] == 0 and counts[4] == 852)
    best = Counter()
    for q in sorted(pair):
        rows = candidate(q, B, f, 8)
        for d in range(5, 9):
            plan = cover(q, B, rows, d)
            if plan:
                verify(q, B, f, plan, d)
                best[d] += ways(q)
                break
    print("补集也合格时逐组交换的最小上限及方案数", sorted(best.items()))
    require(best == {7: 96, 8: 8736})


if __name__ == "__main__":
    small()
    large()
