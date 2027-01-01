"""两步下链、横纵不同的截断量及两次截面计数的核对。"""

from collections import Counter
from fractions import Fraction
from itertools import combinations, permutations, product
from math import comb
from random import Random

from boxes import possible
from paired_boxes import paths, random_grid
from triangle import small, cells
from verify_shortcuts import require


def short_chain():
    """逐项列出两条候选下链所需的全部秩，检查两边都失败时的排列矛盾。"""
    count = Counter()
    for b in range(5, 14):
        for s2, s1 in combinations(range(1, b - 1), 2):
            for t2, t1 in combinations(range(1, b), 2):
                if s2 > t1:
                    continue
                for j in [1, 2]:
                    if (t1, t2)[j - 1] > (s1, s2)[j - 1] + 1:
                        continue
                    p = (s1, s2, 0)
                    q = (b, t1, t2)
                    for x in range(s1 + 1, b):
                        e = (x, s2, 0)
                        first = possible(p, e)
                        right = possible(e, q)
                        require(all(k == 0 for k, v in first))
                        require(all(v <= c or h < j for k, c in first for h, v in right))
                    for z in range(t2):
                        f = (b, t1, z)
                        last = possible(f, q)
                        left = possible(p, f)
                        require(all(k == 2 for k, v in last))
                        require(all(c >= v or h >= j for h, c in left for k, v in last))
                    count[j] += 1
    # 枚举两条未定边的列号以及四个位置，交叉检查排列允许的组合。
    for j, a, d in product([1, 2], range(1, 4), range(1, 4)):
        seen = False
        for p, e, f, q in permutations(range(4)):
            if (p < e) and (f > q) and (p < f) == (a <= j) and (e < q) == (d <= j):
                require(a <= j or d > j)
                seen = True
        require(seen == (a <= j or d > j))
    print("两步下链按比较位置核验通过", dict(count))


def allowed(s, r, w, t, b):
    if (s - t) * (r - t) < 0:
        return True
    return w < b and (w < b - 1 or s < r - 1)


def flip(W, B, b):
    def rev(p):
        return b - p[1], b - p[0]

    return [rev(p) for p in reversed(W)], {
        (rev(q), rev(p)) for p, q in combinations(W, 2) if (p, q) not in B
    }


def panel(W, B, t, b, count):
    """给定已通过端点限制的三角形，只对中间长方形编码。"""
    left = [p for p in W if p[0] <= t]
    right = [p for p in W if p[1] >= t]
    mid = [p for p in W if p[0] >= t >= p[1]]
    v = b - t
    D = comb(t + 2, 2) - len(left)
    H = comb(v + 2, 2) - len(right)
    C = (v + 1) * (t + 1) - len(mid)
    _, L = paths(left, B)
    _, R = paths(right, B)
    good = {p for p in left if p[0] == t and any(w == t and s[0] >= p[1] for s, w in L[p].items())}
    top = {s for M in R.values() for s, w in M.items() if w == v}
    require(t + 1 - len(good) <= D + 1 and v + 1 - len(top) <= H)
    A, F = {}, {}
    labels = set()
    bad = Counter()
    for i, p in enumerate(mid):
        x, y = p
        A[p] = y == 0
        F[p] = dict(L[p]) if x == t else {}
        for q in mid[:i]:
            if (q, p) in B:
                for s, w in F[q].items():
                    F[p][s] = max(F[p].get(s, -1), w + 1)
            elif A[q] and q[1] + 1 == y:
                A[p] = True
        Y = y - 1 + int(A[p])
        X = max([x - 2] + [w for s, w in F[p].items() if s[0] >= Y])
        require(0 <= Y <= t and x - 2 <= X <= min(x, b - 2) and (X, Y) not in labels)
        labels.add((X, Y))
        if X < t:
            require(x <= t + 1 and (t, y) not in good)
            bad[y] += 1
        if Y == t:
            require(p not in top)
            count["上边"] += 1
    require(len(bad) <= D + 1 and all(k <= 2 for k in bad.values()))
    require(D + C >= 2 * t and H + C >= 2 * v)
    require(2 * D + C + H >= b + t - 1)
    require(D + C + 2 * H >= b + v - 1)
    require(2 * (D + C + H) >= max(4 * t, 4 * v, 2 * b + max(t, v) - 1))
    count["左边一行两点"] += sum(k == 2 for k in bad.values())
    count["左边"] += sum(bad.values())
    count["截面"] += 1


def reduce_panel(W, B, t, b, count):
    _, V = paths(W, B)
    cut = set()
    for q, M in V.items():
        for p, w in M.items():
            if not allowed(p[0], q[1], w, t, b):
                cut.add(p if (p[0] + q[1]) % 2 else q)
    W = [p for p in W if p not in cut]
    _, V = paths(W, B)
    for q, M in V.items():
        for p, w in M.items():
            require(allowed(p[0], q[1], w, t, b))
            if w == b - 1 and p[0] > t > q[1]:
                count["跨过分界的长链"] += 1
    panel(W, B, t, b, count)
    panel(*flip(W, B, b), b - t, b, count)


def verify():
    short_chain()
    count = Counter()
    for W, B in small(1):
        reduce_panel(W, B, 1, 2, count)
    rng = Random(20270106)
    for b in range(3, 14):
        for _ in range(18):
            W, B = random_grid(rng, b)
            for t in range(1, b):
                reduce_panel(W, B, t, b, count)
        W = cells(b)
        B = {(p, q) for p, q in combinations(W, 2) if p[0] < q[0]}
        for t in range(1, b):
            reduce_panel(W, B, t, b, count)
    print("双向截面与边界重复计数核验通过", dict(count))
    require(all(count[k] > 0 for k in ["上边", "左边一行两点", "跨过分界的长链"]))
    lo, mid, hi = Fraction(1, 2), Fraction(2, 3), Fraction(1)

    def f(t):
        return max(2 * t, 1 + t / 2)

    total = (mid - lo) * (f(lo) + f(mid)) + (hi - mid) * (f(mid) + f(hi))
    require(total / 3 == Fraction(37, 72))
    print("分段积分得到的二次项系数", total / 3)


if __name__ == "__main__":
    verify()
