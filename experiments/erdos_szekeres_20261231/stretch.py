"""逐点给出两种链长上限，用分组拼接核对二项式和及多项式。"""

from fractions import Fraction
from itertools import combinations
from math import comb
from random import Random
from periodic import events, endpoints
from sector import block
from verify_shortcuts import area, require


def limits(P):
    require(P and P == sorted(P))
    n = len(P)
    U, V = endpoints(n, events(P))
    H = {(i, j): U[i][j] + V[i][j] for i, j in combinations(range(n), 2)}
    return U, V, H


def stats(P):
    if not P:
        return 0, -1, -1
    U, V, H = limits(P)
    return max(H.values(), default=1), max(map(max, U)), max(map(max, V))


def check(P, D, E, F):
    U, V, H = limits(P)
    require(len(P) == len(E) == len(F) and D >= 0)
    for i in range(len(P)):
        require(E[i] >= max(r[i] for r in U) and F[i] >= max(V[i]))
        require(E[i] + F[i] >= D)
    require(all(E[j] + F[i] >= D + h - 1 for (i, j), h in H.items()))


def cheapest(P, t):
    """固定每个点的代价 t，求出最小的 D。"""
    U, V, H = limits(P)
    E = []
    for j in range(len(P)):
        E.append(max([r[j] for r in U] + [E[i] + H[i, j] - 1 - t[i] for i in range(j)]))
    D = max([0] + [e + max(v) - c for e, v, c in zip(E, V, t)])
    F = [D + c - e for c, e in zip(t, E)]
    check(P, D, E, F)
    return D, E, F


def cell(n, j):
    return comb(n, j) if 0 <= j <= n else 0


def counts(N, D, E, F):
    require(all(N >= e + f - D >= 0 for e, f in zip(E, F)))
    return [
        (
            sum(cell(N + D - e - f, A - e) for e, f in zip(E, F)),
            sum(cell(N, A - j) for j in range(D + 1)),
        )
        for A in range(N + D + 1)
    ]


def glue(P, Q):
    """把后一组接在右上方，所有横跨两组的边都更陡。"""
    if not P or not Q:
        return P + Q
    x = P[-1][0] + 1 - Q[0][0]
    y0 = max(v for u, v in P) - min(v for u, v in Q)
    h = max(max(y for u, y in A) - min(y for u, y in A) for A in (P, Q))
    y = y0 + (Q[-1][0] + x - P[0][0] + 1) * (h + 1)
    return P + [(x + u, y + v) for u, v in Q]


def expand(P, A, B, E, F):
    """中心间全为负斜率，簇内全为正斜率。"""
    g = 1 + max(y for x, y in P) - min(y for x, y in P)
    blocks = [
        (x, y - g * x, block(A - e, B - f)) for (x, y), e, f in zip(P, E, F) if e <= A and f <= B
    ]
    if not blocks:
        return []
    L = max(max(abs(x), abs(y)) for x, y, W in blocks)
    M = max(max(abs(u), abs(v)) for x, y, W in blocks for u, v, _ in W)
    T = 64 * (1 + L + M) ** 2
    return [(x * T + u, y * T + v) for x, y, W in blocks for u, v, _ in W]


def standard(N, D, A):
    Q = []
    for u in range(max(0, A - D), min(N, A) + 1):
        Q = glue(Q, [(x, y) for x, y, _ in block(u, N - u)])
    return Q


def test(P, t, N):
    D, E, F = cheapest(P, t)
    L = N + D
    w = counts(N, D, E, F)
    check(P, D, E, F)
    for p in (Fraction(1, 2), Fraction(1, 3), Fraction(3, 5)):
        q = 1 - p
        require(
            sum(p**A * q ** (L - A) * (x - y) for A, (x, y) in enumerate(w))
            == sum(p**e * q**f for e, f in zip(E, F))
            - sum(p**i * q ** (D - i) for i in range(D + 1))
        )
    sums = [0, 0, 0]
    for r in range(D + 1):
        Z, base, best = [], [], []
        for A in range(r, L + 1, D + 1):
            X = expand(P, A, L - A, E, F)
            Y = standard(N, D, A)
            for W, k in zip((X, Y), w[A]):
                h, a, b = stats(W)
                require(len(W) == k and h <= N + 1 and a <= A and b <= L - A)
            Z = glue(Z, X)
            base = glue(base, Y)
            best = glue(best, X if len(X) > len(Y) else Y)
        require(len(base) == 2**N)
        for j, Q in enumerate((Z, base, best)):
            require(stats(Q)[0] <= N + 1)
            sums[j] += len(Q)
    require(sums[0] == sum(2 ** (N - x) for x in t))
    require(sums[1] == (D + 1) * 2**N)
    require(sums[2] - sums[1] == sum(max(0, x - y) for x, y in w))
    return D + 1


def main():
    rng = Random(81042)
    tests = groups = 0
    for m in range(1, 8):
        for k in range(10):
            while True:
                P = [(i, rng.randint(-25, 25)) for i in range(m)]
                if all(area(*T) for T in combinations(P, 3)):
                    break
            N = rng.randrange(5)
            t = [rng.randrange(N + 1) for i in P]
            groups += test(P, t, N)
            tests += 1
    from divide import FOUR

    for U in (FOUR,):
        check(U, 2, [3] * 14, [3] * 14)
        groups += test(U, [4] * 14, 4)
        tests += 1
    # 任意凸中心按次序分配 D+1 个单点，等号可达。
    for D in range(6):
        P = [(i, i * i) for i in range(D + 1)]
        require(cheapest(P, [0] * len(P))[0] == D)
        groups += test(P, [0] * len(P), 4)
        tests += 1
    print("核对点集与代价", tests, "组，分组余数和拼接", groups, "次。")


if __name__ == "__main__":
    main()
