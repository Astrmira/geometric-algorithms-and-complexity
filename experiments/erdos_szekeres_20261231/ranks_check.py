"""用实际点集的格路、弦秩和几何最长链检查所有位置子句。"""

from itertools import combinations
from gates import build, encode, size
from gapcycle import chi
from rankgrid import Rank
from verify_shortcuts import area, require


def measures(Q):
    # 用点的横坐标次序和三点转向直接计算，不使用待核公式中的边表。
    n = len(Q)
    A = {}
    C = {}
    for a in range(n):
        for j in range(a + 1, n):
            for d in (1, -1):
                A[a, a, j, d] = 1
                for i in range(a + 1, j):
                    A[a, i, j, d] = 1 + max(
                        (A[a, h, i, d] for h in range(a, i) if d * area(Q[h], Q[i], Q[j]) > 0),
                        default=-n,
                    )
                C[a, j, d] = max(A[a, i, j, d] for i in range(a, j))
    return A, C


def check(T, Q, R):
    P = {T.W.index(R[i]): i for i in range(len(Q))}
    require(len(P) == len(Q) == T.n)
    cap, B = measures(Q)

    def order(i, j):
        return i in P and j in P and P[i] < P[j]

    def bit(t, *args):
        if t == "占":
            return args[0] in P
        if t == "缺":
            i, j, r = args
            return sum(x not in P for x in range(i, j)) >= r
        if t == "边":
            return order(*args)
        if t == "秩":
            i, j, d, r = args
            return r <= 1 or (order(i, j) and R[P[i], P[j]][int(d < 0)] >= r)
        if t == "左":
            i, j, k = args
            return order(i, j) and order(j, k) and area(Q[P[i]], Q[P[j]], Q[P[k]]) > 0
        if t == "链":
            i, j, k, d, r = args
            return order(i, j) and order(j, k) and cap[P[i], P[j], P[k], d] >= r
        if t == "端":
            i, j = args
            return order(i, j) and B[P[i], P[j], 1] >= T.a
        raise ArithmeticError("未识别的变量")

    M = {u if bit(*key) else -u for key, u in T.names.items()}
    require(all(any(v in M for v in c) for c in T.clauses))
    return len(T.clauses)


def plain(a, b, dist=4):
    # 在不附加边界限制的长方形内，去掉首步为横、末步为竖的格路。
    W = []
    for t in combinations(range(a + b), a):
        if t[0] == 0 and t[-1] != a + b - 1:
            continue
        W.append(tuple(sum(i < j for i in t) for j in range(a + b + 1)))
    M = 64 * (a + b) ** 2
    L = [[0, 0] for _ in W]
    mul = 1
    for j in range(1, a + b):
        for r in range(1, a + 1):
            for w, p in zip(W, L):
                if w[j] >= r:
                    p[0] += mul
                    p[1] += mul * ((a + 1) * j + r)
            mul *= M
    Q = sorted(map(tuple, L))
    n = len(Q)
    require(len({x for x, y in Q}) == n and all(area(*t) for t in combinations(Q, 3)))
    require(chi(Q) == a + b - 1)
    R = {}
    for i, j in combinations(range(n), 2):
        R[i, j] = tuple(
            1
            + max(
                (R[h, i][s] for h in range(i) if (1 - 2 * s) * area(Q[h], Q[i], Q[j]) > 0),
                default=0,
            )
            for s in range(2)
        )
        require(R[i, j][0] <= a and R[i, j][1] <= b)
    for i in range(n):
        R[i] = tuple(
            b - max((R[h, i][1] for h in range(i) if R[h, i][0] >= c), default=0)
            for c in range(1, a + 1)
        )
    T = Rank(a, b, n, dist, 0, 0)
    print("矩形实际赋值通过，边数上限", a, b, "点数", n, "子句数", check(T, Q, R), flush=True)


def gates(K, D, dist, flags=0):
    H, Q = build(K, 2, 3, D)
    R = {}
    encode(H, Q, 2, 3, D, R)
    require(chi(H + Q) == K)
    a, b = size(K, 2, 3, D)
    T = Rank(a, b, len(Q), dist, 1, flags)
    c = check(T, Q, R)
    print(
        "实际赋值通过，外点",
        K,
        "第二段起点",
        D,
        "内点",
        len(Q),
        "距离",
        dist,
        "子句数",
        c,
        flush=True,
    )


if __name__ == "__main__":
    for K, D in [(5, 2), (6, 2), (6, 3), (7, 3), (7, 2)]:
        gates(K, D, 4 if (K, D) == (7, 2) else 3)
    plain(3, 4)
