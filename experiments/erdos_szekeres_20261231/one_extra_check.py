"""用直接枚举的凸包和同向链给转向公式赋值，核对每个端点上限。"""

from itertools import combinations as choose
from random import Random
from one_extra_sat import Formula, chain, limit, convex
from verify_shortcuts import require, area, hull


def verify(P):
    m = len(P)
    F = chain(Formula(), m)
    live = {z for z in choose(range(m), 3) if area(*(P[i] for i in z)) > 0}
    H = {(i, j): 2 for i, j in choose(range(m), 2)}
    large = 0
    for h in range(3, m + 1):
        for T in choose(range(m), h):
            i, j, k = T[0], T[-2], T[-1]
            Q = [P[l] for l in T]
            if hull(Q) == h:
                H[i, k] = h
                if h >= 4:
                    convex(F, T, [])
            for q in [1, -1]:
                if all(q * area(*z) > 0 for z in zip(Q, Q[1:], Q[2:])):
                    live.add(("链", i, k, h - 1, q))
                    if h >= 4:
                        live.add(("末边", i, j, k, h - 1, q))

    def ok(c):
        return any((abs(x) in U) == (x > 0) for x in c)

    U = {v for z, v in F.names.items() if z in live}
    require(all(ok(c) for c in F.clauses))
    for (i, j), h in H.items():
        for k in range(2, j - i + 2):
            start = len(F.clauses)
            v = limit(F, i, j, k)
            U.add(v)
            require(all(ok(c) for c in F.clauses[start:]) == (h <= k))
            large += 1
    return large


def test():
    G = Random(3904)
    total = 0
    for m in range(4, 10):
        total += verify([(i, -i * i) for i in range(m)])
        for _ in range(8):
            while True:
                P = [(i, G.randrange(-1000, 1001)) for i in range(m)]
                if all(area(*z) for z in choose(P, 3)):
                    break
            total += verify(P)
    print("转向与实际凸包核对的端点上限", total)


if __name__ == "__main__":
    test()
