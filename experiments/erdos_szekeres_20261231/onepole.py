"""核实含指定点的半平面引理和单点下界。"""

from itertools import combinations
from math import comb, prod, lcm

from cube import build
from periodic import endpoints, events
from twopoles import tables
from verify_shortcuts import area, require, hull


def halfplane(P, p):
    # 以一条现有射线为边界。将它稍转到另一侧，开半平面内的点集不变。
    for i in range(len(P)):
        if i == p:
            continue
        for side in (-1, 1):
            A = [j for j in range(len(P)) if j != p and side * area(P[p], P[i], P[j]) > 0]
            if all(hull([P[p]] + [P[j] for j in T]) < 4 for T in combinations(A, 3)):
                return i, side, A
    return None


def abstract():
    n = 7
    tests = 0
    for S in tables(n):

        def sign(i, j, k):
            return S[tuple(sorted((i, j, k)))] * (-1) ** ((i > j) + (j > k) + (i > k))

        C = {T for T in combinations(range(n), 4) if prod(S[t] for t in combinations(T, 3)) == 1}
        W = set(range(n))
        for F in combinations(range(n), 5):
            if all(T in C for T in combinations(F, 4)):
                W.difference_update(F)
        for p in W:
            triples = [tuple(i for i in T if i != p) for T in C if p in T]
            require(
                any(
                    not any(i not in T and all(sign(p, i, k) == s for k in T) for T in triples)
                    for i in range(n)
                    if i != p
                    for s in (-1, 1)
                )
            )
            tests += 1
    require(tests == 1883)
    print("七点符号表中经过核对的指定点", tests)


def example(K):
    Q = build(K, 2, K - 1, 0)
    m = 1 - min(y for _, y in Q)
    d = lcm(*(y + m for _, y in Q))
    return [(0, 0)] + [(d // (y + m), x * (d // (y + m))) for x, y in Q]


def test():
    abstract()
    for k in range(4, 11):
        P = example(k)
        require(len(P) == 2 + comb(k, 2))
        d = 2 * max(abs(x) for x, y in P) + 1
        U, C = endpoints(len(P), events([(x + d * y, y) for x, y in P]))
        require(max(U[i][j] + C[i][j] for i, j in combinations(range(len(P)), 2)) == k)
        require(all(hull(((0, 0),) + T) < 5 for T in combinations(P[1:], 4)))
        require(halfplane(P, 0) is not None)
    print("单点下界核对到十层")


if __name__ == "__main__":
    test()
