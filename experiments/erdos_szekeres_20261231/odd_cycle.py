"""逐项阈值的三列例外、整数坐标与只保留局部边时的反例。"""

from itertools import combinations, product
from math import comb
from random import Random
from bin_paths import above, drop
from level_cost import local, paths, random_graph
from permutation import levels
from shadow import as_signs, maximum, ranks, transpose
from verify_shortcuts import area, hull, require

REAL = [
    (-22, 7),
    (-11, -3),
    (-7, -7),
    (-5, -10),
    (8, -8),
    (11, 5),
    (12, 1),
    (17, -12),
    (18, 12),
    (22, -12),
]
BOTH = [
    (2, 1, 0),
    (2, 1, 1),
    (4, 0, 0),
    (2, 2, 2),
    (5, 1, 0),
    (3, 3, 0),
    (3, 3, 2),
    (5, 2, 1),
    (4, 3, 1),
    (5, 4, 1),
    (5, 2, 2),
    (4, 4, 2),
    (5, 4, 2),
    (5, 3, 3),
    (4, 4, 3),
    (5, 5, 3),
]
BOTH_WORD = (
    "313112111121222121121111212223222222222222112111111122232223222223332333"
    "333111111122223223221322322333333222221332332222"
)

NEAR = [
    (0, 0, 0),
    (1, 0, 0),
    (1, 1, 0),
    (1, 1, 1),
    (2, 0, 0),
    (2, 1, 0),
    (2, 2, 0),
    (2, 1, 1),
    (3, 0, 0),
    (4, 1, 0),
    (3, 2, 0),
    (2, 2, 1),
    (3, 1, 1),
    (5, 0, 0),
    (5, 1, 0),
    (5, 2, 0),
    (4, 1, 1),
    (3, 3, 0),
    (3, 2, 1),
    (2, 2, 2),
    (4, 3, 1),
    (3, 2, 2),
    (5, 4, 0),
    (5, 5, 0),
    (5, 3, 2),
    (4, 4, 2),
    (3, 3, 3),
    (5, 4, 2),
    (5, 5, 2),
    (4, 4, 4),
    (5, 3, 3),
    (5, 4, 3),
    (5, 5, 3),
    (5, 4, 4),
    (5, 5, 4),
    (5, 5, 5),
]
NEAR_WORD = (
    "112111111111111111211111111121111122211121112211112222222222222222222311"
    "131112111111231312222223222223111111111111111111111111111111112231122211"
    "122232322223223222223231113311132232322223223222223311133111323323222232"
    "233223231112111111131312222223222223223311132332322223223322323233111323"
    "323223232233223233311132332322323223322323111111131312223223222223111122"
    "323222232232222232232332322323223322323232332322323223322323323323223232"
    "233223232232322223223222223333312333223332333313122232233223231111111111"
    "111111312323223322323111121121122232333333333333333333333333232233223233"
    "123332333113112223233323333333333111113222232323333233"
)


def patterns():
    cases = list(product((0, 1), repeat=2))
    rows = [
        dict(zip(cases, W))
        for W in product((0, 1), repeat=4)
        if all(
            not above(a, b) or W[i] <= W[j]
            for i, a in enumerate(cases)
            for j, b in enumerate(cases)
        )
    ]
    n = 0
    for A in product(rows, repeat=3):
        if any(
            all(w == A[i][drop(B, i)] for i, w in enumerate(B)) for B in product((0, 1), repeat=3)
        ):
            continue
        n += 1
        require(
            any(
                all(
                    A[i][drop(B, i)] == 1 - B[(i + d) % 3]
                    for i in range(3)
                    for B in product((0, 1), repeat=3)
                )
                for d in (1, -1)
            )
        )
    require(len(rows) == 6 and n == 2)
    print("全部布尔系统", len(rows) ** 3, "无解", n)


def starts(P, E):
    D = paths(P, E)
    return [[{s for s, w in row.items() if w == h} for h, row in zip(p, d)] for p, d in zip(P, D)]


def relation(P, S, b):
    return {
        (u, v)
        for v, h in enumerate(P)
        if h[0] == b
        for u in S[v][0]
        if all(x + 1 >= y for x, y in zip(P[u], h[1:]))
    }


def solutions(P, S, v):
    h = P[v]
    result = []
    for X in product(*(range(max(0, x - 1), x + 1) for x in h)):
        if X[0] < X[1] or X[1] < X[2]:
            continue
        if all(
            (X[i] == h[i]) == any(above(P[s][:2], drop(X, i)) for s in S[v][i]) for i in range(3)
        ):
            result.append(X)
    return result


def failures(P, S, b):
    good = relation(P, S, b)
    bad = {}
    codes = set()
    for v, h in enumerate(P):
        V = solutions(P, S, v)
        require(codes.isdisjoint(V))
        codes.update(V)
        if V:
            continue
        require(h[0] > h[1] > h[2] > 0)

        def check(d):
            for i in range(3):
                for J in product((0, 1), repeat=3):
                    y = tuple(g - 1 + z for g, z in zip(h, J))
                    e = any(above(P[s][:2], drop(y, i)) for s in S[v][i])
                    if e == J[(i + d) % 3]:
                        return False
            return True

        allowed = [d for d in [1, -1] if check(d)]
        require(len(allowed) == 1)
        bad[v] = allowed[0]
        if good:
            continue
        gaps = set()
        for i, x in enumerate(h):
            u = drop(h, i)
            for Z in (range(x), range(x + 1, b + 1)):
                H = {tuple(sorted(u + (t,), reverse=True)) for t in Z} - set(P)
                require(H and gaps.isdisjoint(H))
                gaps.update(H)
    if not good:
        require(len(P) - len(bad) <= len(codes) <= comb(b + 2, 3))
        require(all(x[0] < b for x in codes))
    return bad


def frontier(P, D):
    C = {P[i][:2] for i in D}
    return {p for p in C if all(p == q or not above(q, p) for q in C)}


def geometric():
    n = len(REAL)
    require(REAL == sorted(REAL) and len(set(x for x, y in REAL)) == n)
    require(all(area(*T) for T in combinations(REAL, 3)))
    D = as_signs(REAL)
    H, L = ranks(n, D)
    R = levels(n, D)[2]
    C = levels(n, {e: 1 - x for e, x in D.items()})[2]
    require(H == {e: (R[e], C[e]) for e in H} and max(R.values()) == max(C.values()) == 3)
    require(maximum(n, D) == 5 and max(hull(W) for W in combinations(REAL, 6)) == 5)
    P = [transpose(h) + (0,) * (3 - len(transpose(h))) for h in L]
    require(P[-1] == (3, 2, 1))
    A = {e: r - 1 for e, r in R.items()}
    for E in [local(P, A, 1), A]:
        S = starts(P, E)
        require(failures(P, S, 3) == {9: 1})
        expected = [{(1, 1)}, {(3, 0), (1, 1)}, {(2, 2)}]
        require([frontier(P, d) for d in S[-1]] == expected and relation(P, S, 3))
        for i, h in enumerate(P[-1]):
            actual = {
                W[0]
                for W in combinations(range(n), h + 1)
                if W[-1] == 9
                and all(e in E for e in zip(W, W[1:]))
                and E[W[-2:]] >= i
                and not any(D[t] for t in zip(W, W[1:], W[2:]))
            }
            require(S[-1][i] <= actual)
            S[-1][i] = actual
            require(frontier(P, actual) == expected[i])
        require(failures(P, S, 3) == {9: 1})
    print("十点实坐标、两种秩和四种路径核验通过")


def ordered(P, word):
    n = len(P)
    require(len(word) == comb(n, 2))
    R = {e: int(c) - 1 for e, c in zip(combinations(range(n), 2), word)}
    for (i, j), k in R.items():
        require(P[i][k] < P[j][k])
    for i, j, k in combinations(range(n), 3):
        x, y = sorted((R[i, j], R[j, k]))
        require(x <= R[i, k] <= y)
    return R


def abstract(P, word, idx):
    R = ordered(P, word)
    n = len(P)
    for G in [local(P, R, 1), R]:
        D = starts(P, G)
        require(failures(P, D, 5) == {idx: 1})
        good = relation(P, D, 5)
        if n == 36 and G == R:
            require(len(good) == 12)
            continue
        require(not good)
        Q = [tuple(5 - x for x in p[::-1]) for p in P[::-1]]
        E = {(n - 1 - j, n - 1 - i): 2 - r for (i, j), r in G.items()}
        M = starts(Q, E)
        require(not relation(Q, M, 5))
        if n == 16:
            require([{P[j] for j in g} for g in D[idx]] == [{(2, 1, 0)}, {(4, 0, 0)}, {(3, 3, 0)}])
            require(
                [{P[n - 1 - j] for j in g} for g in M[n - 1 - idx][::-1]]
                == [{(5, 4, 1)}, {(5, 4, 2), (5, 5, 3)}, {(5, 5, 3)}]
            )
        require(set(failures(Q, M, 5)) == {n - 1 - idx})
    print("两个方向的端点与固定点核验通过，点数", n)


def test():
    patterns()
    geometric()
    abstract(BOTH, BOTH_WORD, 8)
    abstract(NEAR, NEAR_WORD, 20)
    rng = Random(20270105)
    count = 0
    for b, density in product(range(2, 7), [25, 50, 80, 100]):
        for _ in range(6):
            P, R = random_graph(3, b, density, rng)
            for E in (R, local(P, R, 1)):
                failures(P, starts(P, E), b)
                count += 1
    print("一般有序图的所有解与例外核验通过，图组数", count)


if __name__ == "__main__":
    test()
