"""固定一部分凸包顶点时，计算能用两点替换一个顶点的弧，并与子集穷举比较。"""

from collections import Counter
from itertools import combinations
from math import pi, cos, sin
from random import Random
from verify_shortcuts import area, require, hull
from slender import profile


def boundary(P):
    """按逆时针返回全部极点，假定一般位置。"""

    def half(L):
        H = []
        for p in L:
            while len(H) > 1 and area(H[-2], H[-1], p) < 0:
                H.pop()
            H.append(p)
        return H

    P = sorted(P)
    if len(P) <= 2:
        return P
    return half(P)[:-1] + half(reversed(P))[:-1]


def improve(P, T):
    """给定一组必取极点，返回可同时进行的一换二方案。"""
    H = boundary(P)
    n = len(H)
    require(n >= 3 and T and set(T) <= set(H))
    X = set(P) - set(H)
    C = set(P) - set(T)
    E = set(boundary(C))
    swap = {}
    for j, z in enumerate(H):
        p, q = H[j - 1], H[(j + 1) % n]
        if z in T or p not in T or q not in T:
            continue
        Y = sorted(x for x in X & E if area(p, q, x) < 0)
        pair = next(((x, y) for x, y in combinations(Y, 2) if hull([p, q, x, y]) == 4), None)
        if pair:
            swap[z] = pair
    R = (set(H) - set(swap)) | {v for pair in swap.values() for v in pair}
    require(T <= R and len(R) == n + len(swap) and hull(R) == len(R))
    return R, C - E


def weighted(P, T, w):
    """只允许取指定极点和余下点集的凸包，返回非负点权的最优值。"""
    H = boundary(P)
    C = set(P) - T
    E = set(boundary(C))
    X = E - set(H)
    h = len(H)
    total = sum(w[t] for t in T)
    starts = [i for i, p in enumerate(H) if p in T]
    for i, j in zip(starts, starts[1:] + [starts[0] + h]):
        A, B = H[i], H[j % h]
        U = (H + H)[i + 1 : j]
        Y = [p for p in X if A == B or area(A, B, p) < 0]
        best = max([0] + [w[p] for p in Y])
        for p, q in combinations(Y, 2):
            if A == B or hull([A, p, q, B]) == 4:
                best = max(best, w[p] + w[q])
        # 维护到当前位置为止，选择首个保留点并补齐其后全部极点的最大权重。
        take = None
        for p in U:
            left = max([0] + [w[t] for t in Y if area(A, p, t) < 0])
            right = max([0] + [w[t] for t in Y if area(p, B, t) < 0])
            take = max(left, take or 0) + w[p]
            best = max(best, take + right)
        total += best
    return total


def compare(P, totals):
    P = sorted(P)
    n = len(P)
    H = boundary(P)
    require(len(set(P)) == n and all(area(*T) for T in combinations(P, 3)))
    b = {p: 1 << i for i, p in enumerate(P)}
    ans = [0] * (1 << n)
    for z in range(1 << n):
        if z.bit_count() <= 3 or hull([p for p in P if b[p] & z]) == z.bit_count():
            ans[z] = z.bit_count()
    convex_size = ans.copy()
    for i in range(n):
        for z in range(1 << n):
            if not (z >> i & 1):
                ans[z] = max(ans[z], ans[z | 1 << i])
    w = {p: (p[0] ** 2 - 11 * p[1]) % 31 for p in P}
    for r in range(1, len(H) + 1):
        for X in combinations(H, r):
            T = set(X)
            R, D = improve(P, T)
            v = ans[sum(b[p] for p in T)]

            totals["上下界"] += 1
            mask = sum(b[p] for p in P if p not in D)
            t = sum(b[p] for p in T)

            def valid(extras):
                q = extras
                while True:
                    if convex_size[q | t]:
                        yield q | t
                    if not q:
                        break
                    q = (q - 1) & extras

            deep = max(z.bit_count() for z in valid(sum(b[p] for p in D)))
            require(len(R) <= v <= len(R) + deep - len(T))
            first = list(valid(mask ^ t))
            require(len(R) == max(z.bit_count() for z in first))
            opt = max(sum(w[p] for p in P if z & b[p]) for z in first)
            require(weighted(P, T, w) == opt)
            if not D:
                totals["精确"] += 1
                totals["改进"] += len(R) > len(H)
    # 单独把每个区间当作点集，按链长计算同端最大凸子集。
    Q = 2 * max(abs(y) for x, y in P) + 1
    M = profile([(Q * x + y, y) for x, y in P])[-1]
    for (i, j), v in M.items():
        if j - i <= 1:
            continue
        W = P[i : j + 1]
        if hull(W[:-1]) == len(W) - 1:
            require(v == hull(W))
            require(all(0 <= M[t, j] - M[t + 1, j] <= 1 for t in range(i, j - 1)))
            totals["前段"] += 1
        if j - i == 2 or hull(W[1:-1]) == len(W) - 2:
            R, D = improve(W, {P[i], P[j]})
            require(not D and len(R) == v and v <= hull(W) + 2)
            totals["两端"] += 1


def ring(t, rng):
    """在同心圆构造附近取整，避免非预期的共线。"""
    a = pi / t
    d = a / 5
    r = (1 - d * d) / cos(a)

    def point(r, u):
        return (
            round(10**8 * r * cos(u)) + rng.randrange(101),
            round(10**8 * r * sin(u)) + rng.randrange(101),
        )

    T = {point(r, 2 * i * a) for i in range(t)}
    C = {point(1, (2 * i + 1) * a + x * d) for i in range(t) for x in (-1, 0, 1)}
    P = T | C
    require(len(P) == 4 * t and all(area(*Q) for Q in combinations(P, 3)))
    require(hull(C) == 3 * t and hull(P) == 2 * t)
    S, D = improve(P, T)
    require(not D and len(S) == 3 * t)
    return P


def main():
    P = [(-25, 0), (-3, -4), (-3, 4), (0, -5), (0, 5), (3, -4), (3, 4), (25, 0)]
    R, D = improve(P, {P[0], P[-1]})
    require(not D and len(R) == 6 and hull(P) == 4)
    rng = Random(940116)
    totals = Counter()
    compare(P, totals)
    for t in range(3, 25):
        Q = ring(t, rng)
        if t <= 3:
            compare(Q, totals)
    for n in range(4, 11):
        count = 0
        while count < 40:
            X = sorted(rng.sample(range(-80, 81), n))
            Q = [(x, rng.randint(-90, 90)) for x in X]
            if all(area(*T) for T in combinations(Q, 3)):
                compare(Q, totals)
                count += 1
    print("固定凸包顶点", dict(totals))
    print("同时达到弧数上限的指定点数范围", 2, 24)


if __name__ == "__main__":
    main()
