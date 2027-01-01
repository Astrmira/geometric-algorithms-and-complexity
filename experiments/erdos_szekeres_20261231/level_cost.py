"""任意列数的联立编码。用精确整数势和直接枚举的固定点分别复核。"""

from itertools import combinations, combinations_with_replacement, product
from math import comb
from random import Random
from strong_lace import match
from verify_shortcuts import require


def lattice(a, b):
    return [z[::-1] for z in combinations_with_replacement(range(b + 1), a)]


def random_graph(a, b, density, rng):
    P = [p for p in lattice(a, b) if rng.randrange(100) < density]
    w = [rng.randint(1, 15) for _ in range(a)]
    P.sort(key=lambda x: sum(c * d for c, d in zip(x, w)))
    R = {}
    for i, j in combinations(range(len(P)), 2):
        R[i, j] = rng.choice([k for k in range(a) if P[i][k] < P[j][k]])
    return P, R


def local(P, R, g):
    return {
        (i, j): r for (i, j), r in R.items() if all(abs(t - h) <= g for t, h in zip(P[i], P[j]))
    }


def paths(P, E):
    """按末边允许的最小列号记录所有起点的最长步数。"""
    done = []
    for j, p in enumerate(P):
        D = [{j: 0} for _ in p]
        for i in range(j):
            if (i, j) not in E:
                continue
            r = E[i, j]
            for s, w in done[i][r].items():
                D[r][s] = max(D[r].get(s, -1), w + 1)
        for k in range(len(p) - 2, -1, -1):
            for s, w in D[k + 1].items():
                D[k][s] = max(D[k].get(s, -1), w)
        for x, M in zip(p, D):
            require(all(w <= x - P[s][-1] for s, w in M.items()))
        done.append(D)
    return done


def values(q, f):
    return sum(f[x] for x in q)


def choose(p, D, start, g, f):
    low = tuple(max(0, x - g) for x in p)
    M = [
        [max([start[s] for s, w in d.items() if w >= k], default=-1) for k in range(x + 1)]
        for x, d in zip(p, D)
    ]
    # 代价乘二，平局偏向较高的那个整数。不可达的价格是负一。
    V = [[0] for _ in p]
    for v, row in zip(V, M):
        for t in range(1, len(row)):
            v.append(v[-1] + (f[t] - f[t - 1]) * (2 * row[t] + 1))

    def cost(X):
        T = [f[x] for x in X]
        return sum(v[x] for v, x in zip(V, X)) - 2 * sum(a * b for a, b in combinations(T, 2))

    Z = list(product(*(range(h, x + 1) for h, x in zip(low, p))))
    X = max(Z, key=lambda z: (cost(z), z))
    require(all(x >= y for x, y in zip(X, X[1:])))

    # 不使用列阈值表，直接从路径的首点及长度求响应。
    def fixed(z):
        return tuple(
            max([h] + [w for s, w in d.items() if start[s] >= values(z, f) - f[x]])
            for x, h, d in zip(z, low, D)
        )

    require(fixed(X) == X)
    return X


def check(P, R, b, g, f):
    if not P:
        return 0
    a = len(P[0])
    E = local(P, R, g)
    D = paths(P, E)
    start = [values(p[:-1], f) for p in P]
    end = [values([max(0, v - g) for v in p[1:]], f) for p in P]
    W = [choose(p, d, start, g, f) for p, d in zip(P, D)]
    require(len(set(W)) == len(P))
    J = {
        (s, j) for j, d in enumerate(D) for s, w in d[0].items() if w > b - g and start[s] >= end[j]
    }
    require(all(x[0] <= b - g or any(y == j for i, y in J) for j, x in enumerate(W)))
    require(len(P) <= comb(a + b - g, a) + match(J))
    return len(J)


def test():
    rng = Random(20270101)
    n = large = full = 0
    for a in range(1, 6):
        for b in range(1, 7):
            if comb(a + b, a) > 162:
                continue
            for g in range(1, min(3, b) + 1):
                for density in [100, 96, 65, 25]:
                    P, R = random_graph(a, b, density, rng)
                    for f in [
                        list(range(b + 1)),
                        [2**j - 1 for j in range(b + 1)],
                        [j * (2 * b - j) for j in range(b + 1)],
                    ]:
                        count = check(P, R, b, g, f)
                        n += 1
                        large += int(len(P) > comb(a + b - g, a))
                        if density == 100:
                            full += 1
                            require(count >= comb(a + b, a) - comb(a + b - g, a))
    print("联立阈值、排序、单射和端点匹配通过，组数", n, "超过截断容量", large, "整格", full)


if __name__ == "__main__":
    test()
