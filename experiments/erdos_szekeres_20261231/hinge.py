"""独立比较共边、反向扫描、初始重排与各个二项式的系数。"""

from collections import defaultdict
from itertools import combinations
from random import Random
from periodic import events
from stretch import check, cheapest, counts, cell, limits
from verify_shortcuts import require, area


def unroll(P, E, F):
    x = E.copy()
    y = F.copy()
    Q = [[] for p in P]
    exposed = set()
    for i, j in reversed(events(P)):
        if x[i] >= x[j]:
            Q[i] += [1] * (x[i] - x[j] + 1)
            x[i] = x[j] - 1
        if y[j] >= y[i]:
            Q[j] += [0] * (y[j] - y[i] + 1)
            y[j] = y[i] - 1
        if x[i] + y[i] == x[j] + y[j] == 1:
            exposed.add((i, j))
    return x, y, [tuple(t[::-1]) for t in Q], exposed


def active(P, E, F):
    # 只按整数转向逐条找满长链，和扫描独立。
    down = set()
    up = set()
    for k in range(2, len(P) + 1):
        for J in combinations(range(len(P)), k):
            if E[J[-1]] != k - 1 and F[J[0]] != k - 1:
                continue
            signs = [area(P[i], P[j], P[l]) for i, j, l in zip(J, J[1:], J[2:])]
            if E[J[-1]] == k - 1 and all(v > 0 for v in signs):
                down.add(J[:2])
            if F[J[0]] == k - 1 and all(v < 0 for v in signs):
                up.add(J[-2:])
    return down & up


def words(n, m):
    for chosen in combinations(range(n), m):
        yield tuple(int(i in chosen) for i in range(n))


def head(D, w):
    k = sum(w[:D])
    return (1,) * k + (0,) * (D - k) + w[D:]


def test(P, D, E, F, N):
    check(P, D, E, F)
    U, V, H = limits(P)
    n = len(P)
    t = [e + f - D for e, f in zip(E, F)]
    R, S, Q, G = unroll(P, E, F)
    require(R == [min(E[j] - u[j] for j in range(i, n)) for i, u in enumerate(U)])
    require(S == [min(F[j] - V[j][i] for j in range(i + 1)) for i in range(n)])
    require(all(x + y >= min(1, D) for x, y in zip(R, S)))
    if D == 2:
        require(G == active(P, E, F))
        require({i for i, j in G} == {i for i in range(n) if (R[i], S[i]) == (0, 1)})
        require({j for i, j in G} == {i for i in range(n) if (R[i], S[i]) == (1, 0)})
    store = defaultdict(set)
    g = []
    for i, (r, s) in enumerate(zip(R, S)):
        k = r + s
        g.append(sum(cell(k - D, r - j) for j in range(D + 1)) if k >= D else 1)
        for W in words(k, r):
            for j in range(N - t[i] + 1):
                for T in words(N - t[i], j):
                    w = head(D, W + Q[i] + T)
                    require(len(w) == N + D and sum(w) == E[i] + j)
                    store[w].add(i)
            if k < D:
                break
    actual = defaultdict(int)
    collisions = set()
    used = defaultdict(int)
    for W, X in store.items():
        used[sum(W)] += 1
        for i in X:
            actual[i, sum(W)] += 1
        for i, j in combinations(sorted(X), 2):
            require(R[i] + S[i] < D and R[j] + S[j] < D)
            collisions.add((i, j))
    if D == 2:
        require(collisions <= G)
    for A, (z, w) in enumerate(counts(N, D, E, F)):
        m = [cell(N - t[i], A - E[i]) for i in range(n)]
        require(all(actual[i, A] == g[i] * m[i] for i in range(n)))
        require(used[A] <= w)
        if all(x + y >= D for x, y in zip(R, S)):
            require(sum(x * y for x, y in zip(g, m)) <= w)
        if D == 2:
            L = sorted({i for i, j in G})
            # 枚举左侧所选点，其余未覆盖边必须选右端。
            penalty = min(
                sum(m[i] for i in set(K) | {j for i, j in G if i not in K})
                for z0 in range(len(L) + 1)
                for K in combinations(L, z0)
            )
            require(z <= w + penalty - sum((x - 1) * y for x, y in zip(g, m)))
    return len(G) if D == 2 else 0, len(collisions)


def main():
    from divide import FOUR, SIX, SEPARATE

    for P in (FOUR, SIX, SEPARATE):
        print("十四点的共边和重排后相撞点对", test(P, 2, [3] * 14, [3] * 14, 4))
    rng = Random(62080)
    total = covered = 0
    for n in range(1, 8):
        for _ in range(28):
            while True:
                P = [(i, rng.randint(-30, 30)) for i in range(n)]
                if all(area(*T) for T in combinations(P, 3)):
                    break
            t = [rng.randrange(5) for i in P]
            D, E, F = cheapest(P, t)
            test(P, D, E, F, 4)
            total += 1
            if D <= 2:
                F = [v + 2 - D for v in F]
                test(P, 2, E, F, 4)
                covered += 1
    print("随机表", total, "组，另有指定两步的表", covered, "组。")


if __name__ == "__main__":
    main()
