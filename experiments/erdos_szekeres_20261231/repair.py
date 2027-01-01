"""计算最少同时替换点数。用超过整数势范围的路径给出删除下界。"""

from fractions import Fraction as F

from binary import example
from periodic import check, events
from verify_shortcuts import POINTS


def shear(P):
    return [(10**6 * x + y, y) for x, y in P]


def obstruction(n, edges, K):
    # 所有未删点的初始势可平移到 [0,K]，用零作共同下界。
    # 掩码跟踪达到下界的那条路径用到了哪些点。
    x = [0] * n
    support = [1 << i for i in range(n)]
    while True:
        y = x.copy()
        T = support.copy()
        for i, j in edges:
            if y[j] <= y[i]:
                y[j] = y[i] + 1
                T[j] = T[i] | 1 << j
        for j, i in edges:
            if y[j] <= y[i]:
                y[j] = y[i] + 1
                T[j] = T[i] | 1 << j
        stable = True
        for i, t in enumerate(y):
            if t > 2 * K:
                return T[i]
            if t > x[i] + K:
                x[i] = t - K
                support[i] = T[i]
                stable = False
        if stable:
            return 0


def minimum_sets(P, K, limit):
    n = len(P)
    order = events(shear(P))
    seen = set()
    out = []

    def branch(mask):
        if mask in seen:
            return
        seen.add(mask)
        L = [e for e in order if not mask & (1 << e[0] | 1 << e[1])]
        bad = obstruction(n, L, K)
        if not bad:
            out.append(tuple(i for i in range(n) if mask >> i & 1))
        elif mask.bit_count() < limit:
            while bad:
                v = bad & -bad
                bad -= v
                branch(mask | v)

    branch(0)
    assert out and min(map(len, out)) == limit
    return sorted(out)


def examples():
    for K, P, old, new in [
        (5, sorted(POINTS), (5, 0, 1), [(F(277, 5), F(1591, 20)), (75, 56), (76, F(281, 5))]),
        (
            6,
            sorted(example()),
            (6, 8, 11, 0),
            [
                (F(212923, 4), 21600),
                (22695, 16938),
                (24406, 24152),
                (16531, 23965),
            ],
        ),
    ]:
        n = len(P)
        assert P == sorted(P, key=lambda p: p[0] * 10**6 + p[1])
        k, W = check(shear(P))
        assert k == K and W is None
        S = minimum_sets(P, K, len(old))
        assert tuple(sorted(old)) in S and len(S) == (20 if K == 5 else 11)
        Q = P.copy()
        for i, p in zip(old, new):
            Q[i] = p
            if K == 5 or i != 8:
                assert check(shear(Q))[0] <= K
        k, W = check(shear(Q))
        assert k == K and len(set(W)) == n
        print("点数", n, "最小替换数", len(old), "达到删除下界的点集数", len(S), flush=True)
        if K == 6:
            return S


if __name__ == "__main__":
    examples()
