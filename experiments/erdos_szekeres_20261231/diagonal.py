"""验证两端各走一串单列步后的下链。下标按零开始。"""

from collections import Counter
from itertools import combinations, product
from math import comb
from random import Random

from boxes import cup
from verify_shortcuts import require


def advances(P, radius, reverse=False):
    """对保留的每个点给出一条单列步路径。只在同一个端面工作。"""
    a = len(next(iter(P)))
    D = {p: [p] for p in P}
    coordinates = range(1, a) if reverse else range(a - 2, -1, -1)
    for j in coordinates:
        groups = {}
        for p in D:
            groups.setdefault(p[:j] + p[j + 1 :], []).append(p)
        U = {}
        for group in groups.values():
            group.sort(reverse=reverse)
            for p, q in zip(group, group[1:]):
                if abs(q[j] - p[j]) <= radius:
                    U[p] = [p] + D[q]
        D = U
    if reverse:
        return {p: L[::-1] for p, L in D.items()}
    return D


def bounds(a, b, g, radius):
    # 每个端面固定一个外侧高度。只计算一种方向上的排除数。
    d = a - 1
    lines = comb(b + d - 1, d - 1)
    lost = g * d * (1 + b // (radius + 1)) * lines
    gaps = g * (d + 1) * (g + radius) * lines
    return lost + gaps


def arms(S, T, X, Z, L, top):
    d = len(S)
    E = [X[:i] + S[i:] + (L,) for i in range(d + 1)]
    F = [(top,) + T[:i] + Z[i:] for i in range(d + 1)]
    return E, F


def test_cases():
    n = 0
    for d in range(1, 6):
        S = tuple(range(6 * d, 0, -6))
        # 分别试末点比首点的对应高度高一、相等、低两格。
        for offsets in product([-2, 0, 1], repeat=d):
            T = tuple(x + t for x, t in zip(S, offsets))
            for up, down in product([1, 2], repeat=2):
                X = tuple(x + up for x in S)
                Z = tuple(t - down for t in T)
                E, F = arms(S, T, X, Z, 1, S[0] + 5)
                for j in range(d + 1):
                    cup(E[: j + 1] + F[j:], j, j, d + 1)
                    n += 1
    print("中心秩和两侧所有可能的第二秩通过", n)


def test_turn():
    # 用符号表示次序。若中间某对点暂时反序，仍可在下一套排列中保持所需的比较。
    n = rev = 0
    for a in range(2, 5):
        A = list(range(1, a + 1)) + list(range(-a, 0))

        def after(x, j):
            return (x > 0) == (abs(x) > j)

        for R in product(A, repeat=a):
            if R[0] < 0 or R[-1] < 0:
                continue
            if any(after(R[j - 1], j) and not after(R[j], j) for j in range(1, a)):
                continue
            require(any(r == i for i, r in enumerate(R, 1)))
            n += 1
            rev += int(min(R) < 0)
    require(rev > 0)
    print("排列比较通过", n, "其中中间有逆序", rev)


def test_sieve():
    rng = Random(20270104)
    cnt = Counter()
    for a, b in [(2, 18), (3, 22), (4, 19), (5, 13), (6, 12)]:
        d = a - 1
        for L in [0, 1]:
            for rep in range(7):
                radius = 1 + rep % 3
                eq = rep % 2 == 0
                S = [v[::-1] for v in combinations(range(2, b - 1), d)]
                P = {p + (L,) for p in S if eq or rng.random() < 0.83}
                Q = {(b - L,) + p for p in S if eq or rng.random() < 0.83}
                A = advances(P, radius)
                B = advances(Q, radius, True)
                for H, V, rev in [(P, A, False), (Q, B, True)]:
                    cnt["试验"] += 1
                    require(len(H) - len(V) <= d * (1 + b // (radius + 1)) * comb(b + d - 1, d - 1))
                    for p, G in V.items():
                        require(len(G) == a and (G[-1] if rev else G[0]) == p)
                        require(set(G) <= H)
                        for i, (x, y) in enumerate(zip(G, G[1:]), int(rev)):
                            require(
                                0 < y[i] - x[i] <= radius
                                and x[:i] + x[i + 1 :] == y[:i] + y[i + 1 :]
                            )
                        cnt["路径"] += 1
                for p, E in A.items():
                    s = p[:-1]
                    t = list(s)
                    j = rng.randrange(d)
                    t[j] -= rng.randint(-1, 3)
                    q = (b - L,) + tuple(t)
                    if q not in B:
                        continue
                    if any(x - y <= radius for x, y in zip((b - L,) + s, s + (L,))):
                        continue
                    if any(x - y <= radius for x, y in zip(q, q[1:] + (L,))):
                        continue
                    F = B[q]
                    for x, y in zip(E, F):
                        require(all(v <= w for v, w in zip(x, y)) and x != y)
                    for i in range(a):
                        cup(E[: i + 1] + F[i:], i, i, a)
                    cnt["两端"] += 1
    print("逐层筛选通过", dict(cnt))


if __name__ == "__main__":
    test_cases()
    test_turn()
    test_sieve()
