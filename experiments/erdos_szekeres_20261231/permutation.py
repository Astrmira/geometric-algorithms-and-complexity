"""核对末边秩的传递闭包、排列层及谷形路径的交换不等式。"""
from collections import Counter
from itertools import combinations, product
from random import Random
from shadow import as_signs, ranks
from verify_shortcuts import POINTS, area, require


def levels(n, signs, initial=None, cost=None):
    if initial is None:
        initial = [0]*n
    if cost is None:
        cost = [1]*n
    U = {}
    for i, j in combinations(range(n), 2):
        U[i, j] = cost[i]+max([initial[i]]+[U[h, i] for h in range(i) if signs[h, i, j]])
    V = {(i, j): max([w]+[U[h, j] for h in range(i) if signs[h, i, j]])
         for (i, j), w in U.items()}
    R = V.copy()
    for length in range(2, n):
        for i in range(n-length):
            j = i+length
            R[i, j] = max([R[i, j]]+[min(R[i, p], R[p, j]) for p in range(i+1, j)])
    return U, V, R


def order(n, R, s):
    # 每个点的最终位置等于排在它之前的点数。
    pos = [0]*n
    for (i, j), h in R.items():
        pos[i if h > s else j] += 1
    require(sorted(pos) == list(range(n)))
    require(all((pos[i] < pos[j]) == (r <= s) for (i, j), r in R.items()))
    return pos


def longest(n, R, low=1, high=None, weights=None):
    """只允许所选层，秩随前进不增。路径权重包括两个端点。"""
    if weights is None:
        weights = [1]*n
    if high is None:
        high = max(R.values(), default=low)
    M = [[-1]*n for _ in range(n)]
    for i in range(n):
        M[i][i] = weights[i]
        for h in range(high, low-1, -1):
            for j in range(i, n):
                if M[i][j] < 0:
                    continue
                for k in range(j+1, n):
                    if R[j, k] == h:
                        M[i][k] = max(M[i][k], M[i][j]+weights[k])
    return M


def weighted(n, signs, initial, cost):
    # 直接枚举所有下链作为独立对照。
    upper = [None]*n
    for k in range(2, n+1):
        for P in combinations(range(n), k):
            if all(signs[t] for t in zip(P, P[1:], P[2:])):
                t = initial[P[0]]+sum(cost[i] for i in P[:-1])
                if upper[P[-1]] is None or upper[P[-1]] < t:
                    upper[P[-1]] = t
    U, V, R = levels(n, signs, initial, cost)
    for j in range(1, n):
        require(upper[j] == max(R[i, j] for i in range(j)))
    require(all(initial[i]+cost[i] <= w <= upper[j] for (i, j), w in R.items()))
    for i, j, k in combinations(range(n), 3):
        require(min(R[i, j], R[j, k]) <= R[i, k] <= max(R[i, j], R[j, k]))
        if signs[i, j, k]:
            require(R[i, j]+cost[j] <= U[j, k])


def audit(n, signs, weights, prepared=None):
    U, V, R = prepared or levels(n, signs)
    require(U == {e: r[0] for e, r in ranks(n, signs)[0].items()})
    a = max(U.values(), default=0)
    for i, j, k in combinations(range(n), 3):
        x, y, z = R[i, j], R[i, k], R[j, k]
        require(min(x, z) <= y <= max(x, z))
        require(V[i, k] <= max(V[i, j], V[j, k]))
        if signs[i, j, k]:
            require(x < U[j, k] <= z)
            require(V[i, j] <= V[i, k] <= V[j, k])
    for h in range(a+1):
        order(n, R, h)
    count = 0
    for h in range(1, a):
        M = longest(n, R, h, h+1, weights)
        for i, j, l in combinations(range(n), 3):
            if R[i, j] != h:
                continue
            for k in range(j, l):
                if R[k, l] != h+1:
                    continue
                # 引理要求两条路径经过的全部点合起来也只用这两层。
                if not all(R[x, y] in (h, h+1) for x, y in combinations(range(i, l+1), 2)):
                    continue
                require(M[i][k]+M[j][l] >= M[i][l]+M[j][k])
                count += 1
    return count


def signotopes(max_n):
    data = [{}]
    for n in range(3, max_n+1):
        old = data
        data = []
        edges = list(combinations(range(n-1), 2))
        for S in old:
            T = S.copy()
            def insert(h):
                if h == len(edges):
                    data.append(T.copy())
                    return
                i, j = edges[h]
                for bit in (0, 1):
                    T[i, j, n-1] = bit
                    for k in range(i):
                        a = T[k, i, j]
                        b, c = T[k, i, n-1], T[k, j, n-1]
                        if (a != b)+(b != c)+(c != bit) > 1:
                            break
                    else:
                        insert(h+1)
            insert(0)
        yield n, data


def verify():
    rng = Random(20261231)
    C = Counter()
    for n, D in signotopes(7):
        print("点数", n, "四点条件符号表", len(D))
        for signs in D:
            U, V, R = levels(n, signs)
            C["第一步提高"] += U != V
            C["第二步提高"] += V != R
            w = [rng.randrange(10) for _ in range(n)]
            C["带权交换"] += audit(n, signs, w, (U, V, R))
            weighted(n, signs, [x-5 for x in w], [1+rng.randrange(8) for _ in range(n)])
    require(len(D) == 24698)
    for n in range(5, 21):
        for _ in range(5):
            P = sorted((i, rng.randrange(10**8)) for i in range(n))
            require(all(area(*T) for T in combinations(P, 3)))
            C["带权交换"] += audit(n, as_signs(P), [rng.randrange(100) for _ in P])
    P = sorted((1000*x+y, y) for x, y in POINTS)
    C["带权交换"] += audit(len(P), as_signs(P), [1]*len(P))
    P = [(0, 0), (1, -6), (2, -5), (3, -6), (4, 0)]
    require(all(area(*T) for T in combinations(P, 3)))
    R = levels(5, as_signs(P))[-1]
    M = longest(5, R)
    require((R[0, 1], R[3, 4]) == (1, 3))
    require([M[0][3], M[1][4], M[0][4], M[1][3]] == [2, 2, 2, 3])
    print("闭包与交换统计", dict(C))
    require(min(C.values()) > 0)


if __name__ == "__main__":
    verify()
