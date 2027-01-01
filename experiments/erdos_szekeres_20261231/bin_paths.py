"""通过高度分段，在任意列数下直接比较一条长路径的各对首尾高度。"""

from itertools import combinations, combinations_with_replacement
from math import comb
from random import Random
from level_cost import local, paths, random_graph
from strong_lace import match
from verify_shortcuts import require


def lower(p, g):
    return tuple(max(0, x - g) for x in p)


def bins(p, f):
    return tuple(f[x] for x in p)


def drop(z, i):
    return z[:i] + z[i + 1 :]


def above(z, w):
    return all(x >= y for x, y in zip(z, w))


def moving(p, g, f):
    return [i for i, h in enumerate(p) if f[h] != f[max(0, h - g)]]


def keep(p, g, f, same):
    return len(moving(p, g, f)) <= 2 - int(same)


def overlap(H, J, g, f):
    return above(bins(H, f), bins(lower(J, g), f)) and above(bins(J, f), bins(lower(H, g), f))


def valid(h, w, g, f):
    return above(bins(h, f), w) and above(w, bins(lower(h, g), f))


def route(P, E, w, g, f):
    # 核验同段版本时只留下整条路径都能使用同一组段号的边。
    return {
        (i, j): r
        for (i, j), r in E.items()
        if valid(drop(P[i], r), w, g, f) and valid(drop(P[j], r), w, g, f)
    }


def table(P, E, g, f, same):
    if not P:
        return [], set()
    a = len(P[0])
    n = len(P)
    D = [[dict() for i in range(a)] for p in P]
    W = set()
    Z = paths(P, E) if not same else None
    for v in combinations_with_replacement(sorted(set(f)), a - 1):
        w = v[::-1]
        T = paths(P, route(P, E, w, g, f)) if same else Z
        start = [valid(p[:-1], w, g, f) if same else above(bins(p[:-1], f), w) for p in P]
        for j in range(n):
            for i in range(a):
                D[j][i][w] = max((k for s, k in T[j][i].items() if start[s]), default=-1)
            if valid(P[j][1:], w, g, f):
                for s, k in T[j][0].items():
                    if start[s] and k > len(f) - 1 - g:
                        W.add((s, j))
    return D, W


def fixed(p, g, f, same, Q):
    lo = lower(p, g)
    A = moving(p, g, f)
    require(len(A) <= 2 - int(same))

    def reply(i, X):
        w = tuple(sorted(drop(bins(X, f), i), reverse=True))
        return max(lo[i], Q[i][w])

    # 两个可能改变段号的变量，取前一个最大的解。
    Z = list(p)
    if len(A) == 2:
        i, j = A
        while True:
            Z[j] = reply(j, Z)
            y = reply(i, Z)
            if y == Z[i]:
                break
            require(y < Z[i])
            Z[i] = y
    elif A:
        Z[A[0]] = reply(A[0], Z)
    for i in range(len(p)):
        if i not in A:
            Z[i] = reply(i, Z)
    X = tuple(Z)
    require(X == tuple(sorted(X, reverse=True)))
    require(X == tuple(reply(i, X) for i in range(len(X))))
    return X


def check(P, R, b, g, f, same):
    H = [i for i, p in enumerate(P) if keep(p, g, f, same)]
    S = [P[i] for i in H]
    if not S:
        return 0, 0, 0
    E = local(S, {(i, j): R[H[i], H[j]] for i, j in combinations(range(len(S)), 2)}, g)
    D, W = table(S, E, g, f, same)
    X = [fixed(p, g, f, same, q) for p, q in zip(S, D)]
    require(len(set(X)) == len(S))
    require(all(x[0] <= b - g or any(j == i for _, j in W) for i, x in enumerate(X)))
    a = len(S[0])
    need = max(0, len(S) - comb(a + b - g, a))
    require(match(W) >= need)

    # 独立检查合法端点对。逐个起点向前扫描，不在这里枚举段号。
    if same:
        for s, t in W:
            require(overlap(S[s][:-1], S[t][1:], g, f))
    else:
        T = set()
        for s, p in enumerate(S):
            M = [[-1] * a for _ in S]
            M[s] = [0] * a
            for j in range(s + 1, len(S)):
                for i in range(s, j):
                    if (i, j) in E:
                        r = E[i, j]
                        z = max(M[i][r:])
                        if z >= 0:
                            M[j][r] = max(M[j][r], z + 1)
                if max(M[j]) > b - g and above(bins(p[:-1], f), bins(lower(S[j][1:], g), f)):
                    T.add((s, j))
        require(T == W)
    return need, len(P) - len(S), len(W)


def test():
    rng = Random(20270103)
    for same in [True, False]:
        cnt = more = removed = 0
        for a in range(1, 6):
            for b in range(1, 9):
                if comb(a + b, a) > 140:
                    continue
                for g in range(1, min(3, b) + 1):
                    for density in [100, 90, 58]:
                        P, R = random_graph(a, b, density, rng)
                        for w in {1, max(2, b // 2), b + 1}:
                            f = tuple(x // w for x in range(b + 1))
                            d, r, _ = check(P, R, b, g, f, same)
                            cnt += 1
                            more += int(d > 0)
                            removed += r
        print(
            "同段" if same else "逐项比较",
            "分段核验通过",
            cnt,
            "非零匹配下界",
            more,
            "筛去的点次",
            removed,
        )


if __name__ == "__main__":
    test()
