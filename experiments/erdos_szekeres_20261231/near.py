"""核对缺一步时的分层障碍。骨架计数只用整数，坐标通过整数放大实现。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import comb
from fan_points import integral, local
from periodic import endpoints, events
from rays import cuts, ranks, size
from verify_shortcuts import area

Z = [
    (-9, 262),
    (-8, 157),
    (-4, -252),
    (-3, -256),
    (2, -262),
    (4, -105),
    (5, -126),
    (7, -39),
    (9, -26),
    (19, 222),
    (20, 221),
    (24, 262),
]
SECTORS = {5: (1, 4, 7), 7: (4,), 10: (3,)}


def slope(a, b):
    return F(b[1] - a[1], b[0] - a[0])


def directions(i):
    return sorted((j for j in range(len(Z)) if j != i), key=lambda j: slope(Z[j], Z[i]))


def interval(i, t):
    L = directions(i)
    return tuple(slope(Z[j], Z[i]) for j in L[t - 1 : t + 1])


def side(i, t, S):
    # 方向由局部左端指向右端，在原图中指向左方。
    a, b = interval(i, t)
    assert a < b
    z = [(slope(Z[j], Z[i]) <= a) == (j > i) for j in S if j != i]
    return 1 if all(z) else -1 if not any(z) else 0


def hull_size(S):
    def lower(W):
        H = []
        for i in W:
            while len(H) >= 2 and area(Z[H[-2]], Z[H[-1]], Z[i]) < 0:
                H.pop()
            H.append(i)
        return len(H)

    return lower(S) + lower(reversed(S)) - 2


def bound(K, S):
    # 同时用了至少一个早期簇和另一个中心。把基点与尾部多取的点一起计入。
    n = len(S)
    if 4 in S:
        n += K - 3 - max(i for i in S if i < 4) if min(S) < 4 else K - 5
    elif 3 in S:
        n += K - 6
    for i, L in SECTORS.items():
        if i not in S:
            continue
        z = [side(i, t, S) for t in L]
        n += z.count(1)
        if -1 in z:
            if i == 5:
                A = [x for x, r in enumerate(z, 1) if r == -1]
                n += K - 5 + max(A) - min(A)
            else:
                n += K - 4
    return n


def skeleton_check():
    assert all(area(*q) != 0 for q in combinations(Z, 3))
    assert all(area(Z[i], Z[j], Z[k]) > 0 for i, j, k in combinations(range(12), 3) if j < 4)
    assert max(slope(Z[i], Z[3]) for i in range(3)) < -3
    assert min(slope(Z[i], Z[3]) for i in range(4, 12)) > -2
    assert directions(4)[:4] == [0, 1, 2, 3]
    assert max(slope(p, Z[4]) for p in Z if p != Z[4]) < 80
    for i, T in SECTORS.items():
        for t in T:
            a, b = interval(i, t)
            assert slope(Z[i], Z[0]) <= a < b <= slope(Z[i], Z[3])
    assert all(area(Z[4], Z[i], Z[j]) < 0 for i, j in combinations(range(5, 12), 2))
    assert all(area(Z[i], Z[j], Z[k]) > 0 for i, j, k in combinations([11, 10, 8, 6, 4], 3))
    assert area(Z[11], Z[10], Z[7]) > 0
    C = Counter()
    for n in range(2, 13):
        for S in combinations(range(12), n):
            if S[-1] < 5 or hull_size(S) != n:
                continue
            a = bound(6, S)
            b = bound(7, S) - a
            assert a <= 6 and 0 <= b <= 1, (a, b, S)
            C[b, a] += 1
    assert sum(C.values()) == 717
    print("涉及早期簇的凸骨架按斜率和起始上界分类", sorted(C.items()))
    return C


def ideals(K):
    """只对有变化的格子取向量，保证三列分处指定的三个方向区间。"""
    s = K - 3
    cells = []
    slopes = []
    for x, t in enumerate(SECTORS[5], 1):
        a, b = interval(5, t)
        for j in range(1, s - 1):
            cells.append((x, s + 2 - x - j))
            slopes.append(a + (b - a) * F(j, s - 1))
    E = sorted(set(slopes + [slope(Z[5], p) for p in Z if p != Z[5]]))
    gap = min(v - u for u, v in zip(E, E[1:]))
    base = 4 + int(4 * (E[-1] - E[0]) / gap)
    V = integral([(base**j, base**j * t) for j, t in enumerate(slopes)])
    R = []
    for h in product(range(2, s + 1), range(1, s), range(s - 1)):
        if h[0] >= h[1] >= h[2]:
            W = [p for (x, y), p in zip(cells, V) if h[x - 1] >= y]
            R.append((sum(u for u, v in W), sum(v for u, v in W)))
    assert len(R) == comb(K, 3) - 2 * K
    return sorted(R)


def arc(n, a, b, up):
    assert a < b
    return integral([(j, j * (a + b) / 2 + up * j * j * F(b - a, 4 * n)) for j in range(n)])


def inflate(C, G):
    # 中心和每一簇都给出整数坐标。放大后，每个非零首项保留原有符号。
    w = max(1, max(abs(x) + abs(y) for A in G for x, y in A))
    f = 128 * w * w * (1 + max(abs(x) + abs(y) for x, y in C))
    return [[(x * f + a, y * f + b) for a, b in A] for (x, y), A in zip(C, G)]


def construct(K):
    assert K >= 6
    small = [[(0, 0)] for p in Z]
    small[3] = arc(K - 5, F(-3), F(-2), 1)
    small[4] = [(-u, -v) for u, v in arc(K - 4, F(80), F(82), 1)]
    base = inflate(Z, small)
    B = base[0] + base[1] + base[2] + base[3]
    centers = B + base[4] + sum(base[5:], [])
    G = [[(0, 0)] for p in B]
    for h, c in enumerate(base[4], 4):
        A = [slope(p, c) for p in B]
        L = local(K, cuts(K, h), [A[0] - 1] + A + [A[-1] + 1])
        G.append([(-u, -v) for u, v in L])
    for i in range(5, 12):
        if i == 5:
            L = ideals(K)
        elif i in SECTORS:
            L = arc(K - 3, *interval(i, SECTORS[i][0]), -1)
        else:
            L = [(0, 0)]
        G.append([(-u, -v) for u, v in L])
    W = inflate(centers, G)
    return sum(W[: K - 2], []), W[-7:][::-1] + W[K - 2 : -7]


def verify(K):
    B, G = construct(K)
    m = K - 1
    assert len(B) == K - 2 and len(G) == 7 + K - 4
    assert list(map(len, G[7:])) == [size(K, h) for h in range(4, K)]
    X = sum(G, [])
    P = B + X
    assert len(P) == 2**m - m
    assert all(area(*S) > 0 for S in combinations(B, 3))
    assert all(area(b, c, p) > 0 for b, c in combinations(B, 2) for p in X)
    W = ranks(X, B)
    R = [0, 0, 0, 1, 1, 2, 2] + list(range(3, m))
    g = [i for i, L in enumerate(G) for p in L]
    bad = {(0, 4), (0, 6), (1, 4), (1, 6), (3, 6)}
    for i, j in combinations(range(len(X)), 2):
        a, b = g[i], g[j]
        assert W[i][0] < W[j][0] and W[i][1] != W[j][1]
        assert (W[i][1] < W[j][1]) == (R[a] < R[b] and (a, b) not in bad), (a, b)
    assert all(area(G[0][0], p, q) > 0 for p in G[1] for q in G[4])
    A, D = endpoints(len(G[6]), events(ranks(G[6], B)))
    assert max(map(max, D)) == K - 3
    A, D = endpoints(len(P), events(P))
    assert max(A[i][j] + D[i][j] for i, j in combinations(range(len(P)), 2)) == K
    print("最大凸子集", K, "点数", len(P), "早期各簇", list(map(len, G[:7])))


if __name__ == "__main__":
    skeleton_check()
    for k in range(6, 9):
        verify(k)
