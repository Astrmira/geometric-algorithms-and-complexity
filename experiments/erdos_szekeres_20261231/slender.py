"""实点薄簇的同端点公式。局部横坐标严格递增，所有缩放都是整数。"""

from itertools import combinations
from math import comb
from random import Random

from periodic import endpoints, events
from cube import build
from verify_shortcuts import require, area, hull


def profile(P):
    U, C = endpoints(len(P), events(P))
    H = {(i, j): U[i][j] + C[i][j] for i, j in combinations(range(len(P)), 2)}
    return max(H.values(), default=1), max(map(max, U)), max(map(max, C)), H


def predicted(P, Q):
    require(len(P) == len(Q) > 0 and P == sorted(P))
    H = profile(P)[-1]
    A = [profile(B) for B in Q]
    return max([t[0] for t in A] + [v + A[i][1] + A[j][2] for (i, j), v in H.items()])


def assemble(P, Q):
    """用 T 的各次系数上界确定缩放，不用浮点扰动。"""
    require(len(P) == len(Q) > 0 and P == sorted(P))
    L = max(abs(v) for p in P for v in p)
    M = max(abs(v) for A in Q for p in A for v in p)
    T = 64 * (L + M + 1) ** 2
    return [[(x * T * T + t, y * T * T + s * T) for s, t in sorted(B)] for (x, y), B in zip(P, Q)]


def test():
    rng = Random(971137)

    def points(n):
        while True:
            Q = [(i, rng.randrange(-24, 25)) for i in range(n)]
            if all(area(*T) for T in combinations(Q, 3)):
                return Q

    order = 0
    for n in range(1, 8):
        for rep in range(20):
            P = points(n)
            Q = [points(rng.randrange(1, 7)) for _ in P]
            groups = assemble(P, Q)
            A = sum(groups, [])
            v = predicted(P, Q)
            shift = 1 + 2 * max(abs(y) for x, y in A)
            require(profile([(shift * x + y, y) for x, y in A])[0] == v)
            for i, j in combinations(range(n), 2):
                for x, y in combinations(groups[i], 2):
                    require(all(area(x, y, z) < 0 for z in groups[j]))
                for x, y in combinations(groups[j], 2):
                    require(all(area(x, y, z) > 0 for z in groups[i]))
            if len(A) <= 11:
                require(
                    max(
                        len(T)
                        for k in range(3, len(A) + 1)
                        for T in combinations(A, k)
                        if hull(T) == k
                    )
                    == v
                    if len(A) >= 3
                    else v == len(A)
                )
            order += 1
    print("同端点公式的整数点簇", order)
    for K in range(2, 9):
        for a in range(K):
            for b in range(K):
                m = 1 + sum(
                    comb(i + j - 2, i - 1)
                    for i in range(1, a + 1)
                    for j in range(1, b + 1)
                    if i + j <= K
                )
                Q = build(K, a, b, 0)
                r, x, y, _ = profile(Q)
                require(len(Q) == m and r <= K and x <= a and y <= b)
    print("每簇的双方向容量核对通过")


if __name__ == "__main__":
    test()
