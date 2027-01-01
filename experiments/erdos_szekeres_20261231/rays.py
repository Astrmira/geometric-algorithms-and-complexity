"""从两个凸包顶点观察满长度链。验证每层的计数、角序和同时取等的整数点。"""

from fractions import Fraction
from itertools import combinations
from math import comb

from fan import capacity
from fan_points import local
from periodic import events, endpoints
from verify_shortcuts import area


def cuts(K, h):
    b = K - 2
    return [(0, K - 1 - h)] + [(j - 1, b - j) for j in range(1, b + 1)] + [(h, 0)]


def size(K, h):
    return comb(K - 1, h) - int(0 < h < K - 1)


def separated(K, limits):
    m = K - 1
    t = len(limits)
    assert 2 <= t <= K
    assert all(0 <= min(u, v) <= max(u, v) <= m for u, v in limits)
    assert all(limits[i][0] + limits[j][1] + j - i <= m for i, j in combinations(range(t), 2))
    return True


def block_cuts(K, limits, i):
    b = K - 2
    r = int(i + 1 < len(limits))
    l = int(i > 0)
    u, v = limits[i]
    row = [(0, v)]
    for j in range(1, b + 1):
        row.append((0 if j == 1 else min(u, j - r), 0 if j == b else min(v, b - j + 1 - l)))
    return row + [(u, 0)]


def build(K, limits=None):
    if limits is None:
        limits = [(h, K - 1 - h) for h in range(K)]
    separated(K, limits)
    b = K - 2
    # 第一条链斜率小，第二条链在它的右上方，两簇间的斜率都更大。
    M = 4 * K
    B = [(i, i * i) for i in range(1, b + 1)]
    C = [(M + h, M**3 + h * h) for h in range(len(limits))]
    clusters = []
    w = 1
    for h, (x, y) in enumerate(C):
        angles = [Fraction(y - v, x - u) for u, v in B]
        row = block_cuts(K, limits, h)
        Q = local(K, row, [angles[0] - 1] + angles + [angles[-1] + 1])
        assert len(Q) == capacity(K, row)
        w = max(w, 1 + max(abs(u) + abs(v) for u, v in Q))
        clusters.append(Q)
    # 将每个小簇转半圈再缩小。所有坐标乘同一倍数保留为整数。
    f = 1000 * M**4 * w * w
    return (
        [(f * x, f * y) for x, y in B],
        [[(f * x - u, f * y - v) for u, v in Q] for (x, y), Q in zip(C, clusters)],
    )


def ranks(P, B):
    # 面积归一到两端点为 (0,0),(1,0) 的仿射坐标。
    a, b = B[0], B[-1]
    x = b[0] - a[0]
    if x == 0:
        raise ValueError("请先旋转基线")
    S = []
    for p in P:
        z = area(a, b, p)
        assert z > 0
        S.append((Fraction((p[0] - a[0]) * x, z), Fraction((p[0] - b[0]) * x, z)))
    return S


def verify(K, limits=None):
    B, L = build(K, limits)
    P = sum(L, [])
    Q = sorted(B + P)
    assert len(Q) <= 1 << (K - 1)
    if limits is None:
        assert len(Q) == 1 << (K - 1) and list(map(len, L)) == [size(K, i) for i in range(K)]
    assert all(area(*t) > 0 for t in combinations(B, 3))
    assert all(area(i, j, p) > 0 for i, j in combinations(B, 2) for p in P)
    W = ranks(P, B)
    assert all(area(*t) > 0 for t in combinations([s[0] for s in L], 3))
    h = [i for i, r in enumerate(L) for _ in r]
    for i, j in combinations(range(len(P)), 2):
        s, t = W[i]
        u, v = W[j]
        assert s < u and ((t < v) == (h[i] < h[j]))
        z = [int(area(p, P[i], P[j]) > 0) for p in B]
        if h[i] < h[j]:
            assert not any(z)
        else:
            assert z == sorted(z) and z[0] == 0 and z[-1] == 1
    if limits is not None:
        for Z, (a, b) in zip(L, limits):
            T = ranks(Z, B)
            U, C = endpoints(len(T), events(T))
            assert all(U[i][j] <= a and C[i][j] <= b for i, j in combinations(range(len(T)), 2))
    U, C = endpoints(len(Q), events(Q))
    k = max(U[i][j] + C[i][j] for i, j in combinations(range(len(Q)), 2))
    assert k <= K and (limits is not None or k == K)
    print("上限", K, "总点数", len(Q), "各层点数", list(map(len, L)))


def maximum(K, t):
    # 状态只记前面各组推到当前后所需的最末层，枚举满足组间不等式的所有参数。
    best = {-1: 0}
    limits = [(0, 0)] * t
    for i in range(t):
        nxt = {}
        for p, w in best.items():
            for u in range(K - t + i + 1):
                for v in range(K - 1 - p):
                    limits[i] = (u, v)
                    q = max(p + 1, u)
                    z = w + capacity(K, block_cuts(K, limits, i))
                    nxt[q] = max(nxt.get(q, 0), z)
        best = nxt
    return max(best.values()) + K - 2


if __name__ == "__main__":
    for K in range(4, 13):
        for t in range(2, K + 1):
            lim = maximum(K, t)
            assert lim <= 2 ** (K - 1)
            if t >= K - 1:
                assert lim == 2 ** (K - 1)
    for K in range(4, 36):
        assert all(capacity(K, cuts(K, h)) == size(K, h) for h in range(K))
        assert sum(size(K, h) for h in range(K)) + K - 2 == 2 ** (K - 1)
    for k in range(4, 9):
        verify(k)
    for k in (6, 7, 8):
        verify(k, [(1, k - 2)] + [(h, k - 1 - h) for h in range(2, k)])
    verify(7, [(1, 5), (3, 4), (4, 2), (5, 1)])
    verify(8, [(2, 6), (5, 4), (6, 1)])
