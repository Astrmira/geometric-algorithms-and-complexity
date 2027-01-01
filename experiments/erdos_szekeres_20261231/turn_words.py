"""转向字的路径矩阵。核对按列拼接、删行后的秩和有限构造。"""

from collections import Counter
from itertools import combinations, product
from math import comb
from random import Random

from binary import example
from periodic import events, endpoints
from rays import build
from shadow import maximum, ranks
from verify_shortcuts import POINTS, area

MOD = 1000003


def row(w):
    # 零代表单个顶点。一代表单边。后续每一步把一个转向位附在最低位。
    return w.bit_count(), w.bit_length() - w.bit_count() + 1


def indices(heights):
    R = [0]
    for a, h in enumerate(heights, 1):
        for b in range(1, h + 1):
            for s in combinations(range(a + b - 2), a - 1):
                R.append((1 << (a + b - 2)) + sum(1 << x for x in s))
    return R


def rank(M):
    V = {}
    for v in M:
        z = list(v)
        for j, t in enumerate(z):
            if not t:
                continue
            if j not in V:
                inv = pow(t, -1, MOD)
                V[j] = [x * inv % MOD for x in z]
                break
            z[:] = [(x - t * y) % MOD for x, y in zip(z, V[j])]
    return len(V)


def literal(vertices, D, edges, weights):
    """按顶点子集直接求和。每一段连续同号转向各乘一次因子，允许重叠。"""
    H = {j: Counter() for j in vertices}
    for l in range(1, len(vertices) + 1):
        for I in combinations(vertices, l):
            bits = [D[t] for t in zip(I, I[1:], I[2:])]
            w = int(l > 1)
            v = 1
            for e in zip(I, I[1:]):
                v = v * edges[e] % MOD
            if not v:
                continue
            for t, c in enumerate(bits):
                w = 2 * w + c
                for r in range(t, -1, -1):
                    if bits[r] != c:
                        break
                    v = v * weights.get((I[r], I[t + 2], c, t - r + 1), 1) % MOD
            H[I[-1]][w] = (H[I[-1]][w] + v) % MOD
    return H


def fast(n, D, k, edges):
    """子段因子全为一时只需记末边及转向字。"""
    H = [Counter({0: 1}) for i in range(n)]
    E = {}
    for i, j in combinations(range(n), 2):
        v = E[i, j] = Counter({1: edges[i, j]})
        for p in range(i):
            c = D[p, i, j]
            for w, x in E[p, i].items():
                if w.bit_length() < k - 1:
                    y = 2 * w + c
                    v[y] = (v[y] + edges[i, j] * x) % MOD
        H[j].update(v)
    return [{w: v % MOD for w, v in A.items()} for A in H]


def coords(P):
    scale = 1 + 2 * max(abs(y) for x, y in P)
    P = sorted((scale * x + y, y) for x, y in P)
    n = len(P)
    U, C = endpoints(n, events(P))
    k = max(U[i][j] + C[i][j] for i, j in combinations(range(n), 2))
    D = {(i, j, h): int(area(P[i], P[j], P[h]) > 0) for i, j, h in combinations(range(n), 3)}
    heights = [min(k - i, max(map(max, C))) for i in range(1, 1 + max(map(max, U)))]
    rows = indices(heights)
    R = Random(381)
    weights = {e: R.randrange(1, MOD) for e in combinations(range(n), 2)}
    H = fast(n, D, k, weights)
    r = rank([[v.get(w, 0) for w in rows] for v in H])
    assert r == n
    print("点数", n, "最大凸子集", k, "保留行", len(rows), "秩", r)


def peel(n, D, a):
    A = []
    B = []
    p = {}
    U = {}
    for j in range(n):
        for i in A:
            U[i, j] = max([1] + [U[h, i] + 1 for h in A if h < i and D[h, i, j]])
        X = [i for i in A if U[i, j] == a]
        if not X:
            A.append(j)
        else:
            p[j] = X[-1]
            B.append(j)
    return A, B, p


def check_transfer(n, D, R):
    """在有限域内把两个极限直接取常数项，和全部路径逐条比较。"""
    U, I = ranks(n, D)
    a = max(s[0] for s in U.values())
    heights = [max(len(W) for W in I if W and W[0] >= r) for r in range(1, a + 1)]
    b = heights[-1]
    A, B, p = peel(n, D, a)
    assert all(not D[p[j], j, h] for j, h in combinations(B, 2))
    E = {e: R.randrange(1, MOD) for e in combinations(range(n), 2)}
    F = fast(n, D, n, E)
    H = literal(list(range(n)), D, E, {})
    assert all(H[j] == F[j] for j in range(n))
    weights = {
        (i, j, c, h): R.randrange(1, MOD)
        for i, j in combinations(range(n), 2)
        for c in (0, 1)
        for h in range(1, j - i)
    }
    HB = literal(B, D, E, weights)
    # 给每个右组终点计算接入之前各长度的纯下链权，含零步。
    T = {}
    W = weights.copy()
    edge = E.copy()
    t = R.randrange(1, MOD)
    for j in B:
        for i in A:
            if j < i:
                edge[j, i] = 0
            else:
                edge[i, j] = t if p[j] == i else 0
        P = p[j]
        for h in range(a):
            f = 0
            for Z in combinations([x for x in A if x < P], h):
                seq = Z + (P, j)
                if not all(D[x] for x in zip(seq, seq[1:], seq[2:])):
                    continue
                V = literal(seq[:-1], D, E, weights)
                f += V[P][(1 << h) - 1]
            T[j, h] = f % MOD
            assert T[j, h] != 0
    for i, j in combinations(range(n), 2):
        if (i in A) == (j in A):
            continue
        for h in range(1, j - i):
            for c in (0, 1):
                W[i, j, c, h] = (
                    T[j, h - 1] * pow(T[j, h], -1, MOD) % MOD if c and j in B and h < a else 1
                )
    # 从左组出发的部分只保留走到跨组边时仍全为正号的路径。
    L = {j: Counter(HB[j]) for j in B}
    for l in range(2, n + 1):
        for S in combinations(range(n), l):
            if S[0] not in A or S[-1] not in B:
                continue
            r = next(i for i, j in enumerate(S) if j in B)
            if any(not D[q] for q in zip(S[: r - 1], S[1:r], S[2 : r + 1])):
                continue
            bits = [D[q] for q in zip(S, S[1:], S[2:])]
            w = 1
            for c in bits:
                w = 2 * w + c
            v = literal(S, D, edge, W)[S[-1]][w]
            L[S[-1]][w] = (L[S[-1]][w] + v) % MOD
    Q = indices([b] * a)
    for y in B:
        for w in Q:
            if row(w)[0] != a:
                continue
            s = bin(w)[3:]
            suffix = 0 if "0" not in s else int("1" + s.split("0", 1)[1], 2)
            assert L[y][w] == (HB[y][w] + t * HB[y][suffix]) % MOD
    return len(B)


def verify():
    R = Random(351)
    for k in range(2, 14):
        Y = indices([k - i for i in range(1, k)])
        assert sorted(Y) == list(range(1 << (k - 1)))
        assert len(Y) == 1 + sum(
            comb(a + b - 2, a - 1) for a in range(1, k) for b in range(1, k - a + 1)
        )
    count = 0
    for n in range(3, 7):
        for _ in range(75):
            D = {p: R.randrange(2) for p in combinations(range(n), 3)}
            count += check_transfer(n, D, R)
    print("逐段拼接核对通过，右组点数合计", count)
    P = [(-7, -6), (-3, 3), (1, 1), (2, 2), (8, 6), (9, 2), (12, -6)]
    for reverse, swap in product(range(2), repeat=2):
        A = P[::-1] if reverse else P
        D = {
            (i, j, k): int(area(A[i], A[j], A[k]) > 0) ^ swap
            for i, j, k in combinations(range(7), 3)
        }
        U, I = ranks(7, D)
        a = max(x for x, y in U.values())
        K = maximum(7, D)
        assert K == 4
        X, Y, _ = peel(7, D, a)
        assert (a == 3 and len(Y) == 2) or (a == 2 and len(Y) == 3 and not D[tuple(Y)])
    for P in (P, POINTS, example()):
        coords(P)
    for k in range(4, 8):
        B, G = build(k)
        coords(B + sum(G, []))


if __name__ == "__main__":
    verify()
