"""检验内部紧边的容量、降级后的总数和凸末段的缺口。"""

from collections import Counter, defaultdict, deque
from itertools import combinations, product
from math import comb
from random import Random

from one_extra import tables
from pinned import boundary
from slender import profile
from thin_cut import W
from verify_shortcuts import area, require


def flow(L, R, arcs):
    """两侧点给容量。每次用剩余网络的最短增广路，同时返回最小覆盖。"""
    G = defaultdict(dict)
    p, q = -2, -1
    n = len(L)

    def add(i, j, v):
        G[i][j] = v
        G[j][i] = 0

    for i in range(n):
        add(p, i, L[i])
        add(n + i, q, R[i])
    for i, j in arcs:
        add(i, n + j, 1 + sum(L))
    val = 0
    while True:
        pred = {p: None}
        Q = deque([p])
        while Q and q not in pred:
            x = Q.popleft()
            for y, c in G[x].items():
                if c > 0 and y not in pred:
                    pred[y] = x
                    Q.append(y)
        if q not in pred:
            X = {i for i, j in arcs if i not in pred}
            Y = {j for i, j in arcs if j + n in pred}
            require(all(i in X or j in Y for i, j in arcs))
            require(val == sum(L[i] for i in X) + sum(R[i] for i in Y))
            return val, X, Y
        x = q
        path = []
        while x != p:
            path.append((pred[x], x))
            x = pred[x]
        z = min(G[x][y] for x, y in path)
        val += z
        for x, y in path:
            G[x][y] -= z
            G[y][x] += z


def loss(k, a, b):
    return (W(k - 1, a, b) - W(k - 1, a - 1, b), W(k - 1, a, b) - W(k - 1, a, b - 1))


def check(P, k, rng, res):
    h = profile(P)[-1]
    n = len(P)
    x = [0] * n
    y = [0] * n
    order = list(product(range(n), range(2)))
    rng.shuffle(order)
    for i, t in order:
        if not t:
            x[i] = min([k - 1] + [k - y[j] - h[i, j] for j in range(i + 1, n)])
        else:
            y[i] = min([k - 1] + [k - x[j] - h[j, i] for j in range(i)])
    T = list(zip(x, y))
    L, R = zip(*(loss(k, a, b) for a, b in T))
    for l, r in combinations(range(n), 2):
        E = [(i, j) for i, j in h if l <= i < j <= r and x[i] + h[i, j] + y[j] == k]
        C, X, Y = flow(L, R, E)
        if r - l <= 6:
            require(
                C
                == min(
                    sum(L[i] for i in J) + sum(R[j] for j in {j for i, j in E if i not in J})
                    for bits in product((0, 1), repeat=r - l)
                    for J in [{i for i, b in enumerate(bits, l) if b}]
                )
            )
        U = [(a - (i < l), b - (i > r)) for i, (a, b) in enumerate(T)]
        V = [(a - (i in X), b - (i in Y)) for i, (a, b) in enumerate(U)]
        require(all(V[i][0] + V[j][1] + h[i, j] < k for i, j in h))
        w = sum(W(k - 1, *t) for t in V)
        require(sum(W(k - 1, *t) for t in U) - C <= w <= 2 ** (k - 2))
        res["区间"] += 1
        res["正流"] += C > 0
    for f in range(3, n):
        if len(boundary(P[:f])) == f and len(boundary(P[: f + 1])) < f + 1:
            if h[0, f] == h[1, f]:
                require(len({area(P[0], P[i], P[f]) > 0 for i in range(1, f)}) == 1)
                res["首点同值"] += 1
            break


def filter_case(k, u, T, res):
    A, B = T[0][0], T[-1][1]
    s = B + 4
    f = s - u
    N = k - 1
    R = T[s + 1 : -1]
    D = comb(N - 1, B + 1) - sum(W(k - 1, v - 1, d) for v, d in R)
    Z = sum(W(k - 1, a - (i == 0), b - (i > s)) for i, (a, b) in enumerate(T))
    require(Z == 2 ** (N - 1) + 1 + D and D >= 0)
    res["候选"] += 1
    if min(A, B) == 0:
        return
    res["两端"] += 1
    if T[1][0] != A:
        return
    left = sum(loss(k, a, b)[0] for a, b in T[1:f])
    right = loss(k, *T[f])[1]
    if T[f][1] == u:
        left = loss(k, *T[1])[0]
        right += sum(loss(k, a, b)[1] for a, b in T[f + 1 : s + 1])
    if min(left, right) <= D:
        return
    res["内段"] += 1
    if R[0][1] == R[1][1] and next((a for a, b in reversed(T[:s]) if a <= 1), -1) == 0:
        return
    res["末段"] += 1


def main():
    rng = Random(232710)
    res = Counter()
    for n in range(5, 10):
        count = 0
        while count < 60:
            P = [(i, rng.randint(-70, 70)) for i in range(n)]
            if not all(area(*T) for T in combinations(P, 3)):
                continue
            k = profile(P)[0]
            check(P, k, rng, res)
            count += 1
    print("整点核对", dict(res))
    for k in range(6, 12):
        res = Counter()
        for u, T in tables(k):
            filter_case(k, u, T, res)
        print("层", k, dict(res))


if __name__ == "__main__":
    main()