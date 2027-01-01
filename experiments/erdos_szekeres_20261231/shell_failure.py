"""逐次取凸包的最小失效例，以及指定保留集后最少要破例几次。"""

from collections import Counter
from functools import cache
from itertools import combinations
from cut_half import bits, polygon
from shellcost import layers, outside
from verify_shortcuts import require

P = [
    (-383, 56682),
    (-382, -781),
    (-26, -291),
    (-21, -292),
    (10, 205),
    (14, 360),
    (18, 335),
    (29, 251),
    (38, 188),
    (51, 467),
    (55, 316),
    (117, 781),
    (127, -337),
    (158, -692),
    (176, -781),
]


def mask(L):
    return sum(1 << j for j in L)


def exceptions(P, F):
    """分别用逐次选点和同时预删来计算。"""
    n = len(P)
    order = sorted(range(n), key=P.__getitem__)
    X = (1 << n) - 1
    all_edges = (1 << len(F)) - 1
    incident = [mask(j for j, f in enumerate(F) if f >> i & 1) for i in range(n)]

    @cache
    def options(H):
        L = [i for i in order if H & incident[i]]
        extreme = outside(P, L)
        return [(int(not (extreme >> i & 1)), i, H & ~incident[i]) for i in L]

    def steps(S):
        @cache
        def count(H):
            if not H:
                return 0
            return min(cost + count(J) for cost, i, J in options(H) if not S >> i & 1)

        return count(all_edges)

    # 对每个可能的外圈逐个找出它包住的五边形。
    table = {}
    for size in (3, 4, 5):
        for B in combinations(order, size):
            h = mask(B)
            if outside(P, B) != h:
                continue
            inside = h
            for j in order:
                if h >> j & 1:
                    continue
                L = sorted(B + (j,), key=P.__getitem__)
                if outside(P, L) == h:
                    inside |= 1 << j
            fits = mask(j for j, f in enumerate(F) if not f & ~inside)
            blocks = [fits & incident[i] for i in B]
            if all(blocks):
                table[h] = blocks

    def advance(S):
        blocks = [w for h, w in table.items() if not h & ~S]
        A = list(bits(X ^ S))
        for r in range(len(A) + 1):
            for R in combinations(A, r):
                left = all_edges
                for j in R:
                    left &= ~incident[j]
                if all(any(not m & left for m in w) for w in blocks):
                    return r
        raise ArithmeticError("保留集内仍有凸五边形")

    require(Counter(h.bit_count() for h in table) == {3: 24, 4: 129, 5: 174})
    hist = Counter()
    for A in combinations(order, 8):
        S = mask(A)
        if any(not f & ~S for f in F):
            continue
        e = steps(S)
        require(advance(S) == e)
        hist[e, all(f & S for f in F)] += 1
    return hist


def test():
    F = polygon(P)
    cost, path, Z = layers(P, F)
    require(len(F) == 174 and cost == 8 and len(Z) == 328)
    require(Counter(h.bit_count() for h, d, w, i in Z.values()) == {0: 1, 3: 24, 4: 129, 5: 174})
    X = (1 << len(P)) - 1
    require(Z[X][0] == mask([0, 1, 14]))
    free = [i for i in range(len(P)) if layers(P, [f for f in F if not f >> i & 1])[0] <= 6]
    require(free == [6, 8, 10, 11])
    print("凸五边形数", len(F), "最少标记", cost, "取法", path, "第一步可破例取", free)
    hist = exceptions(P, F)
    require(sum(hist.values()) == 555)
    require([hist[r, True] for r in range(1, 7)] == [14, 26, 53, 80, 44, 14])
    require([hist[r, False] for r in range(1, 7)] == [11, 27, 66, 96, 89, 35])
    for r in range(1, 7):
        print(
            "破例次数", r, "保留方案", hist[r, True] + hist[r, False], "补集也合格", hist[r, True]
        )


if __name__ == "__main__":
    test()
