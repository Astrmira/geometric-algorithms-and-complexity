"""周期格路的余量分配。只用整数和分数求两个实例的最优值。"""

from fractions import Fraction
from functools import cache
from itertools import combinations
from math import comb

from binary import example
from periodic import events, endpoints
from verify_shortcuts import POINTS, require


# 三元组依次为点号、横向余量、纵向余量。点号从零起。
EXTRA = {
    5: [
        [(9, 0, 0), (10, 3, 1), (11, 2, 1), (12, 1, 2), (13, 1, 2), (14, 0, 0), (15, 0, 0)],
        [(12, 0, 0), (13, 3, 1), (14, 2, 2), (15, 1, 4)],
        [(12, 4, 1), (13, 2, 1), (14, 1, 2), (15, 1, 4)],
        [(0, 4, 1), (1, 2, 2), (2, 1, 3), (3, 0, 0)],
        [(0, 3, 2), (1, 1, 3), (2, 0, 0)],
    ],
    6: [
        [(25, 5, 1), (26, 3, 2), (27, 0, 0), (28, 1, 1), (29, 1, 2), (30, 1, 3), (31, 1, 5)],
        [(28, 0, 0), (29, 4, 2), (30, 2, 3), (31, 1, 5)],
        [(27, 0, 0), (28, 4, 1), (29, 3, 2), (30, 2, 3), (31, 1, 5)],
        [(22, 0, 0), (25, 0, 0), (26, 3, 1), (27, 3, 3), (28, 1, 5)],
        [
            (22, 5, 1),
            (24, 0, 0),
            (25, 2, 1),
            (26, 2, 2),
            (27, 0, 0),
            (28, 1, 1),
            (29, 1, 2),
            (30, 1, 3),
            (31, 1, 5),
        ],
        [(7, 0, 0), (8, 4, 1), (9, 3, 3), (10, 1, 5)],
        [(2, 5, 1), (3, 3, 2), (4, 2, 4), (5, 0, 0)],
        [(0, 5, 1), (1, 3, 2), (2, 2, 3), (3, 1, 2), (4, 0, 0), (6, 0, 0), (7, 0, 0)],
        [(0, 4, 2), (1, 2, 3), (2, 1, 4), (3, 0, 0)],
    ],
}


def family(K):
    """先放连续的几个位置，再放不规则分配。"""
    if K == 5:
        offsets = ([3, 5, 6, 7, 9, 13], [2, 3, 4, 8, 10])
    else:
        offsets = ([2, 3, 4, 5, 6, *range(9, 24), 26], [2, 22])
    for parity in (0, 1):
        for i in offsets[parity]:
            yield [(i + j, K - r, r) for j, r in enumerate(range(parity, K + 1, 2))]
    yield from EXTRA[K]


def potential(R, K, U, C):
    """在左端势上松弛，返回整数势或判无解。"""
    n = len(R)
    L = [0] * n
    for _ in range(n):
        B = [
            max(L[s] + U[i][j] + d for s, (i, _, _) in enumerate(R[: t + 1]))
            for t, (j, d, e) in enumerate(R)
        ]
        N = [
            max(B[t] + C[i][j] + e - K for t, (j, _, _) in enumerate(R) if t >= s)
            for s, (i, d, e) in enumerate(R)
        ]
        if all(x <= y for x, y in zip(N, L)):
            return L, B
        L = list(map(max, L, N))
    return None


def code(R, K, U, C, E):
    """在原边序中扫过全部点。对补齐的所有路径直接检查偶校验字。"""
    n = len(U)
    L, B = potential(R, K, U, C)
    require(all(i < j for (i, _, _), (j, _, _) in zip(R, R[1:])))
    x = [None] * n
    y = [None] * n
    trace = [[] for _ in range(n)]
    for r, (i, d, e) in enumerate(R):
        x[i], y[i] = L[r], B[r]
    for i, j in E:
        if x[i] is not None and (x[j] is None or x[j] <= x[i]):
            if x[j] is not None:
                trace[j].extend([1] * (x[i] + 1 - x[j]))
            x[j] = x[i] + 1
        if y[j] is not None and (y[i] is None or y[i] <= y[j]):
            if y[i] is not None:
                trace[i].extend([0] * (y[j] + 1 - y[i]))
            y[i] = y[j] + 1
    codes = set()
    m = [0] * n
    for r, (i, d, e) in enumerate(R):
        a, b = L[r], B[r]
        require(x[i] + d <= b and y[i] + e <= a + K)
        first = trace[i] + [1] * (b - x[i] - d) + [0] * (a + K - y[i] - e)
        for pos in combinations(range(d + e), d):
            u = first + [int(k in pos) for k in range(d + e)]
            require(len(u) == K and sum(u) == b - a)
            w = (u + [1 - x for x in u]) * 2
            cut = (-a - b) % (2 * K)
            z = tuple(w[cut : cut + K])
            require(sum(z) % 2 == 0 and z not in codes)
            codes.add(z)
            m[i] += 1
        require(m[i] == comb(d + e, d))
    return m


def mixture(A):
    """用消元求使每个点恰好得到一个单位的非负组合。"""
    n = len(A)
    T = [list(map(Fraction, row)) + [Fraction(1)] for row in zip(*A)]
    require(len(T) == n)
    for i in range(n):
        p = next(j for j in range(i, n) if T[j][i])
        T[p], T[i] = T[i], T[p]
        T[i] = [x / T[i][i] for x in T[i]]
        for j in range(n):
            if j != i and T[j][i]:
                T[j] = [x - T[j][i] * y for x, y in zip(T[j], T[i])]
    weights = [row[-1] for row in T]
    require(min(weights) >= 0)
    for row in zip(*A):
        require(sum(x * y for x, y in zip(row, weights)) == 1)
    return weights


def upper(K, U, C, cost):
    """先对点对不等式作动态规划，只给有机会超出目标的方案检查完整周期势。"""
    n = len(U)
    Q = [(0, 0, 1)] + [(u, v, comb(u + v, u)) for u in range(1, K) for v in range(1, K - u + 1)]

    @cache
    def step(E):
        j = n - len(E)
        return [
            (u, v, m, tuple(min(d, K - U[j][k] - C[j][k] - v) for k, d in enumerate(E[1:], j + 1)))
            for u, v, m in Q
            if u <= E[0]
        ] + [(0, 0, 0, E[1:])]

    @cache
    def value(E):
        if not E:
            return 0
        return max(cost[n - len(E)] * m + value(H) for u, v, m, H in step(E))

    def visit(r, E, R):
        if value(E) <= r:
            return 0
        if not E:
            require(potential(R, K, U, C) is None)
            return 1
        i = n - len(E)
        return sum(visit(r - cost[i] * m, H, R + [(i, u, v)] if m else R) for u, v, m, H in step(E))

    cnt = visit(n * cost[-1], (K,) * n, [])
    print("点数", n, "点对状态数", value.cache_info().currsize, "被周期势排除的方案", cnt)
    return Fraction(n * cost[-1], sum(cost))


def other_cut(P, E, K):
    """沿斜率转过若干条边，用相邻两条斜率的中点确定第二套投影。"""
    cut, start, parity = (65, 0, 0) if K == 5 else (321, 4, 1)

    def slope(edge):
        i, j = edge
        return Fraction(P[j][1] - P[i][1], P[j][0] - P[i][0])

    t1, t2 = map(slope, E[cut - 1 : cut + 1])
    require(t1 < t2)
    t = (t1 + t2) / 2
    Z = [(y * t.denominator - t.numerator * x, -x) for x, y in P]
    require(len(set(x for x, y in Z)) == len(P))
    order = sorted(range(len(P)), key=Z.__getitem__)
    H = events(Z)
    U, C = endpoints(len(P), H)
    R = [(start + j, K - k, k) for j, k in enumerate(range(parity, K + 1, 2))]
    values = code(R, K, U, C, H)
    W = [0] * len(P)
    for i, j in enumerate(order):
        W[j] = values[i]
    print("第二个投影中的分配", [(i, v) for i, v in enumerate(W) if v])
    return W


def windows():
    """核对移动一行二项式系数时，端点外侧的窗口可折算为端点上的附加系数。"""
    count = 0
    for K in range(1, 32):
        total = 2 ** (K - 1)
        h = K // 2
        seq = {j: comb(K, h + 2 * j) for j in range(-K, K + 1) if 0 <= h + 2 * j <= K}
        central = seq[0]
        require(sum(seq.values()) == total)
        # 在左侧被省去的中心按正下标尾部折算，右侧相反。
        left = sum(c for j, c in seq.items() if j > 0)
        right = total - central - left
        for n in range(1, 50):
            W = [central] * n
            W[0] += left
            W[-1] += right
            require(sum(W) == (n - 1) * central + total)
            for i in range(n):
                require(sum(t * seq.get(i - j, 0) for j, t in enumerate(W)) >= total * central)
            count += 1
    print("连续位置的平均覆盖下界通过，组数", count)


def test(P, c):
    P = sorted((x * 1000000 + y, y) for x, y in P)
    n = len(P)
    E = events(P)
    U, C = endpoints(n, E)
    K = max(U[i][j] + C[i][j] for i, j in combinations(range(n), 2))
    require(n == 2 ** (K - 1))
    weights = [*c[:2]] + [c[2]] * (n - 2)
    A = [code(R, K, U, C, E) for R in family(K)]
    require(all(sum(x * y for x, y in zip(w, weights)) == n * c[2] for w in A))
    val = 1 / sum(mixture(A))
    require(val == upper(K, U, C, weights))
    print("最优平均覆盖量", val)
    A[-1] = other_cut(P, E, K)
    require(sum(mixture(A)) == 1)
    print("两种投影的平均覆盖量恰好为一")


if __name__ == "__main__":
    windows()
    test(POINTS, [46, 35, 40])
    test(example(), [50, 42, 45])
