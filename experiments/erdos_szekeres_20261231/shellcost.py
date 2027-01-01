"""从所有未覆盖多边形的并集凸包上逐次取一个点。"""

from itertools import combinations, product
from collections import Counter
from verify_shortcuts import area, require, POINTS
from cut_half import FIFTEEN, polygon, bits
from halves import P as LARGE, blocks, prepare


def sextuples():
    for t in prepare():
        for G in product(*(combinations(B, d) for B, d in zip(blocks, t))):
            yield sum(1 << j for a in G for j in a)


def outside(P, V):
    def boundary(L):
        H = []
        for k in L:
            while len(H) >= 2 and area(P[H[-2]], P[H[-1]], P[k]) < 0:
                H.pop()
            H.append(k)
        return H[:-1]

    return sum(1 << i for i in boundary(V) + boundary(V[::-1]))


def layers(P, F):
    n = len(P)
    O = sorted(range(n), key=P.__getitem__)
    J = [sum(1 << r for r, f in enumerate(F) if f >> i & 1) for i in range(n)]
    Z = {0: (0, 0, 0, None)}

    def dp(H):
        if not H:
            return 0, 0
        L = [i for i in O if J[i] & H]
        x = sum(1 << k for k in L)
        if x not in Z:
            m = outside(P, L)
            (c, prev), p = min((dp(H & ~J[i]), i) for i in bits(m))
            Z[x] = m, c + 1, prev, p
        return Z[x][1], x

    cost, x = dp((1 << len(F)) - 1)
    path = []
    while x:
        m, c, y, p = Z[x]
        require(m >> p & 1 and not y >> p & 1)
        path.append(p)
        x = y
    H = (1 << len(F)) - 1
    for i in path:
        L = [j for j in O if J[j] & H]
        require(outside(P, L) >> i & 1)
        H &= ~J[i]
    require(H == 0)
    return cost, path, Z


W = (2, 3, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 4)
CERT = [
    (2238, 3),
    (3045, 43),
    (4207, 9),
    (4519, 29),
    (10586, 3),
    (13769, 9),
    (16478, 4),
    (19990, 2),
    (19994, 6),
    (26138, 34),
    (27760, 1),
    (29296, 5),
    (30144, 6),
    (31768, 22),
    (31824, 10),
]


def weighted(Z):
    n = 15
    T = {s for s in range(1 << n) if all(not h or h & ~s for h, r, v, i in Z.values())}
    require(len(T) == 4139 and sum(t.bit_count() == 8 for t in T) == 11)
    require(sum(W) == 31 and max(sum(W[i] for i in bits(s)) for s in T) == 15)
    require(all(t in T and c > 0 for t, c in CERT))
    require(sum(c for t, c in CERT) == 186)
    require(all(sum(c for t, c in CERT if t >> i & 1) == 90 for i in range(n)))
    print("允许作为剩余集合的候选数", len(T), "能保证的最优权重比例为 15/31")


def test():
    for Q, bound, expected in [
        (FIFTEEN, 7, [24, 106, 233]),
        (POINTS, 8, [17, 170, 400]),
        (LARGE, 16, [27, 600, 3423, 12129]),
    ]:
        F = polygon(Q) if Q is not LARGE else list(sextuples())
        d, w, Z = layers(Q, F)
        counts = Counter(h.bit_count() for h, r, v, j in Z.values())
        require(d == bound and len(w) == d)
        require(
            len(Z) == 1 + sum(expected) and all(counts[i] == c for i, c in enumerate(expected, 3))
        )
        print("点数", len(Q), "最少首点", d, "取法", w, "状态数", len(Z))
        if Q is FIFTEEN:
            weighted(Z)


if __name__ == "__main__":
    test()
