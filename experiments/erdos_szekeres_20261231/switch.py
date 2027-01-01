"""移动最左点。两种位置满足同一凸子集上限，且同一批三元组一起改变。"""

from fractions import Fraction
from itertools import combinations
from math import comb

from fan_points import integral, local
from periodic import endpoints, events

# 按横坐标从小到大。小簇的横向半径、内部斜率分别独立控制。
ORDER = "xalrdijt"
CENTERS = {
    "a": (-2000, -200000),
    "l": (0, 0),
    "r": (2000, 2000),
    "d": (7980, 15000),
    "i": (7984, 15520),
    "j": (7985, 15530),
    "t": (8000, 16000),
}
SLOPES = {"l": 0, "r": 0, "d": 90, "t": 3}


def centers(high):
    return CENTERS | {"x": (-20000000, -10000000 if high else -1400000000)}


def bits(high):
    P = centers(high)
    D = {}
    for a, b, c in combinations(ORDER, 3):
        i, j = P[a]
        k, h = P[b]
        r, s = P[c]
        t = (k - i) * (s - j) - (r - i) * (h - j)
        assert t
        D[a + b + c] = int(t > 0)
    for b, d in SLOPES.items():
        u, v = P[b]
        for a in ORDER:
            if a == b:
                continue
            x, y = P[a]
            key = a + b + b if x < u else b + b + a
            t = Fraction(y - v, x - u)
            if b == "t":
                assert t < d or t > d + 1
            else:
                assert abs(t - d) > Fraction(1, 10)
            D[key] = int((x - u) * (t - d) > 0)
    return D


def internal(K):
    return {
        "l": [(i, -i * i) for i in range(K - 2)],
        "r": local(K - 1, [(0, K - 3), (2, 0)], [0, 1]),
        "d": [(i, i * i) for i in range(K - 4)],
        "t": local(K, [(0, K - 3), (K - 4, 0)], [0, 1]),
    }


def points(K, high):
    P = centers(high)
    clusters = internal(K)
    out = []
    labels = []
    for a in ORDER:
        Y = clusters.get(a, [(0, 0)])
        m = 100000 * (1 + max(abs(x) + abs(y) for x, y in Y))
        for x, y in Y:
            u, v = P[a]
            z = Fraction(y if a == "t" else Fraction(y, m), m)
            out.append((u + Fraction(x, m), v + SLOPES.get(a, 0) * Fraction(x, m) + z))
            labels.append(a)
    return integral(out), labels


def skeleton(high):
    # 链长写成在 K=6 时的值，以及 K 每增加一时对应的增量。
    inc = {
        "l": ((3, 1), (1, 0)),
        "r": ((3, 1), (2, 0)),
        "d": ((1, 0), (1, 1)),
        "t": ((3, 1), (2, 1)),
    }
    D = bits(high)
    counts = {}
    for m in range(2, len(ORDER) + 1):
        for S in combinations(ORDER, m):
            if any(
                D[a + b + c] != D[a + b + d] or D[a + c + d] != D[b + c + d]
                for a, b, c, d in combinations(S, 4)
            ):
                continue
            s, t = m, 0
            for a in S:
                if a not in inc:
                    continue
                signs = {
                    D[b + a + a if ORDER.index(b) < ORDER.index(a) else a + a + b]
                    for b in S
                    if a != b
                }
                if len(signs) == 1:
                    h, k = inc[a][signs.pop()]
                    s += h
                    t += k
            assert s <= 6 and t <= 1, (S, s, t)
            counts[s, t] = counts.get((s, t), 0) + 1
    return counts


def verify(K, high):
    P, L = points(K, high)
    n = len(P)
    assert K >= 6 and n == (1 << (K - 1)) - 2 and P == sorted(P)
    assert L.count("t") == 2 ** (K - 1) - comb(K - 1, 2) - 2 * K
    D = bits(high)
    for i, j, k in combinations(range(n), 3):
        if L[i] == L[k]:
            continue
        x, y = P[i]
        u, v = P[j]
        s, t = P[k]
        W = (u - x) * (t - y) - (v - y) * (s - x)
        assert W and int(W > 0) == D[L[i] + L[j] + L[k]], (i, j, k, L[i] + L[j] + L[k])
    U, C = endpoints(n, events(P))
    assert max(U[i][j] + C[i][j] for i, j in combinations(range(n), 2)) == K
    return n, L.count("t")


if __name__ == "__main__":
    for high in (False, True):
        print("上方位置" if high else "下方位置", skeleton(high))
    for K in (6, 7, 8):
        p = verify(K, False)
        assert verify(K, True) == p
        print("上限", K, "点数", p[0], "末簇", p[1], "同时变化的三元组至少", comb(p[1], 2))
