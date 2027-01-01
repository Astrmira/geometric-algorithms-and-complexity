"""核对扫线的首点和两端限制。只用整数运算。"""

from itertools import combinations
from collections import Counter
from verify_shortcuts import area, hull, require, POINTS

FIFTEEN = [
    (-79, 2160),
    (-78, -190),
    (-40, -49),
    (-21, -28),
    (-11, -62),
    (-2, 46),
    (5, 36),
    (15, 190),
    (23, 145),
    (47, 48),
    (51, -19),
    (55, -42),
    (59, 73),
    (69, -41),
    (192, -190),
]
WEIGHT = (22, 22, 13, 9, 22, 19, 10, 19, 22, 11, 14, 11, 18, 18, 18, 18)
SMALL = (2, 2, 2, 1, 2, 2, 1, 2, 2, 1, 1, 1, 2, 2, 2, 2)
CERT = [
    (735, 12),
    (879, 12),
    (64536, 29),
    (2471, 23),
    (63240, 5),
    (54104, 5),
    (45912, 1),
    (26452, 5),
    (42836, 12),
    (39650, 8),
    (29858, 4),
    (29857, 8),
    (1507, 1),
    (51937, 4),
    (20707, 4),
]


def bits(s):
    while s:
        b = s & -s
        yield b.bit_length() - 1
        s -= b


def polygon(P):
    require(all(area(*T) for T in combinations(P, 3)))
    require(all(hull(T) < 6 for T in combinations(P, 6)))
    return [
        sum(1 << i for i in T) for T in combinations(range(len(P)), 5) if hull(P[i] for i in T) == 5
    ]


def cuts(P):
    X = (1 << len(P)) - 1
    C = {0, X}
    for i, j in combinations(range(len(P)), 2):
        L = sum(1 << k for k, p in enumerate(P) if area(P[i], P[j], p) > 0)
        for z in [L | 1 << i, L | 1 << j]:
            C.update((z, X ^ z))
    require(len(C) == len(P) * (len(P) - 1) + 2)
    return C


def first(P):
    n = len(P)
    X = (1 << n) - 1
    F = polygon(P)
    require(len(F) == 233)
    C = cuts(P)
    graph = {s: [] for s in C}
    best = {0: 0}
    for s in sorted(C):
        for i in bits(X ^ s):
            t = s | 1 << i
            if t not in C:
                continue
            cost = any(f >> i & 1 and not f & s for f in F)
            graph[s].append((t, cost << i))
            graph[t].append((s, 0))
            best[t] = min(best.get(t, n), best[s] + cost)
    require(best[X] == 8)
    free = {x for x in range(X + 1) if all(x & f != f for f in F)}
    require(max(map(int.bit_count, free)) == 8)
    A = [x for x in free if x.bit_count() == 8]
    require(len(A) == 417 and sum((X ^ x) in free for x in A) == 154)
    for u in A:
        # 只允许在 u 外的点触发计费。回退不计费。
        active = {0}
        queue = [0]
        for s in queue:
            for t, m in graph[s]:
                if m & u or t in active:
                    continue
                active.add(t)
                queue.append(t)
        require(X not in active)
    print("十五点的截面数", len(C), "能留八点的方案", len(A), "最少付费点数", best[X])


def orders(C, X, h=()):
    if not X:
        if h[0] < h[-1]:
            yield h
        return
    for i in bits(X):
        if (X ^ (1 << i)) in C:
            yield from orders(C, X ^ (1 << i), h + (i,))


def maximal(n, edges):
    # 用补图的极大团递归。候选点与已访问点都只保留能加入当前团的点。
    X = (1 << n) - 1
    M = [X ^ (1 << i) for i in range(n)]
    for i, j in edges:
        M[i] &= ~(1 << j)
        M[j] &= ~(1 << i)

    def walk(t, A, B):
        if not A:
            if not B:
                yield t
            return
        p = max(bits(A | B), key=lambda j: (M[j] & A).bit_count())
        for i in bits(A & ~M[p]):
            yield from walk(t | 1 << i, A & M[i], B & M[i])
            A ^= 1 << i
            B |= 1 << i

    yield from walk(0, X, 0)


def ends(P):
    n = len(P)
    X = (1 << n) - 1
    F = polygon(P)
    require(len(F) == 400)
    C = cuts(P)
    by_edge = Counter()
    for g in orders(C, X):
        # 对完整的凸五边形算两个端点。顺序倒转不改无向图。
        edges = frozenset(
            (next(i for i in g if f >> i & 1), next(i for i in reversed(g) if f >> i & 1))
            for f in F
        )
        by_edge[edges] += 1
    tally = Counter()
    T = set()
    for edges, m in by_edge.items():
        L = list(maximal(n, edges))
        tally[max(map(int.bit_count, L))] += m
        T.update(L)
    require(tally == {6: 212, 7: 3786, 8: 2939} and len(T) == 1148)
    for total, target, W in [(266, 128, WEIGHT), (27, 13, SMALL)]:
        require(sum(W) == total)
        require(max(sum(W[i] for i in bits(x)) for x in T) == target)
    require(all(m in T and r > 0 for m, r in CERT))
    require(sum(r for m, r in CERT) == 133)
    require(all(sum(r for m, r in CERT if m >> i & 1) == 64 for i in range(n)))
    print(
        "十六点按最大独立数统计的顺序数",
        dict(sorted(tally.items())),
        "极大独立集并集的大小",
        len(T),
    )
    print("端点图能保证的最优权重比例为 64/133")


if __name__ == "__main__":
    first(FIFTEEN)
    ends(sorted(POINTS))
