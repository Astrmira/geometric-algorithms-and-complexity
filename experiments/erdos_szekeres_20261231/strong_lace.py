"""核对两色边的长路径、三角形余量和长方形两侧的计数。"""

from collections import Counter
from itertools import combinations
from math import comb
from random import Random

from paired_boxes import paths, random_grid
from triangle import cells, small
from verify_shortcuts import require


def lengths(n, B):
    """直接从所有起点求先竖后横的最长路径。"""
    M = [[-1] * n for _ in range(n)]
    for i in range(n):
        a = [-1] * n
        a[i] = M[i][i] = 0
        for j in range(i + 1, n):
            a[j] = max([-1] + [a[p] + 1 for p in range(i, j) if a[p] >= 0 and (p, j) not in B])
            M[i][j] = max(
                [a[j]] + [M[i][p] + 1 for p in range(i, j) if M[i][p] >= 0 and (p, j) in B]
            )
    return M


def strong(M, u):
    left = list(map(max, zip(*M)))
    right = list(map(max, M))
    return [
        (p, q)
        for p, q in combinations(range(len(M)), 2)
        if M[p][q] >= u and left[p] + right[q] >= u
    ]


def match(pairs):
    adj = {}
    for i, j in pairs:
        adj.setdefault(i, []).append(j)
    owners = {}

    def visit(i, seen):
        for j in adj[i]:
            if j not in seen:
                seen.add(j)
                if j not in owners or visit(owners[j], seen):
                    owners[j] = i
                    return True
        return False

    for i in adj:
        visit(i, set())
    return len(owners)


def test_all():
    checked = 0
    for n in range(1, 7):
        E = list(combinations(range(n), 2))
        for z in range(1 << len(E)):
            B = {e for j, e in enumerate(E) if z >> j & 1}
            M = lengths(n, B)
            for u in range(1, n):
                target = n - comb(u + 1, 2) - 1
                if target > 0:
                    require(match(strong(M, u)) >= target)
            checked += 1
    print("六点以内任意边标记的端点匹配通过，组数", checked)
    for u in range(1, 13):
        P = cells(u - 1) + [(u, u)]
        n = len(P)
        B = {(i, j) for i, j in combinations(range(n), 2) if P[i][0] < P[j][0]}
        require(n == comb(u + 1, 2) + 1 and not strong(lengths(n, B), u))
    print("长路径阈值的取等例通过，最大参数", u)


def trim(W, B, m):
    """第 y 行去掉最后 m[y] 点，利用它们能接回的横向步数。"""
    b = len(m) - 1
    _, V = paths(W, B)
    cut = {p for p in W if sum(y == p[1] and x > p[0] for x, y in W) < m[p[1]]}
    Q = [p for p in W if p not in cut]
    _, U = paths(Q, B)
    for p, T in U.items():
        tail = [q for q in cut if q[1] == p[1]]
        require(len(tail) == m[p[1]])
        last = max(tail, default=p)
        for s, w in T.items():
            require(V[last][s] >= w + len(tail))
            require(w <= p[0] - s[1])
    if b >= 2 and len(Q) > comb(b, 2) + 1:
        require(
            any(
                w >= b - 1 + m[p[1]] and s[0] >= p[1] - 1
                for p, T in V.items()
                for s, w in T.items()
            )
        )


def panel(W, B, b, t, C):
    """只排除端点在同一侧且满足参数条件的满长路径。"""
    _, V = paths(W, B)
    remove = {
        p if (p[1] + s[0]) % 2 else s
        for p, D in V.items()
        for s, w in D.items()
        if w == b and s[0] >= p[1] - 1 and (s[0] - t) * (p[1] - t) >= 0
    }
    W = [p for p in W if p not in remove]
    _, V = paths(W, B)
    require(
        not any(
            w == b and s[0] >= p[1] - 1 and (s[0] - t) * (p[1] - t) >= 0
            for p, D in V.items()
            for s, w in D.items()
        )
    )
    L = [p for p in W if p[0] <= t]
    R = [p for p in W if p[1] >= t]
    M = [p for p in W if p[0] >= t >= p[1]]
    dl = comb(t + 2, 2) - len(L)
    dr = comb(b - t + 2, 2) - len(R)
    dm = (b - t + 1) * (t + 1) - len(M)
    _, U = paths(L, B)
    _, Z = paths(R, B)
    left = {p for p in L if p[0] == t and any(w == t and s[0] >= p[1] for s, w in U[p].items())}
    right = {
        s for p, T in Z.items() for s, w in T.items() if s[1] == t and w == b - t and p[1] <= s[0]
    }
    require(sum(x == t for x, y in L) - len(left) <= dl + 1)
    require(sum(y == t for x, y in R) - len(right) <= dr + 1)
    A, F = {}, {}
    codes = {}
    for i, p in enumerate(M):
        x, y = p
        A[p] = {x} if y == 0 else set()
        F[p] = {s[0] for s, w in U[p].items() if w == t} if x == t else set()
        for q in M[:i]:
            if (q, p) in B:
                if q[0] + 1 == x:
                    F[p].update(F[q])
            elif q[1] + 1 == y:
                A[p].update(A[q])
        X = x
        while True:
            Y = y - int(not any(s >= X for s in A[p]))
            T = x - int(not any(s >= Y for s in F[p]))
            if T == X:
                break
            require(T < X)
            X = T
        require(0 <= Y and X < b and (X, Y) not in codes)
        codes[X, Y] = p
        if X < t:
            require(x == t and p not in left)
            C["左侧"] += 1
        if Y == t:
            require(y == t and p not in right)
            C["上侧"] += 1
    require(dm + dl + dr >= b - 1)
    C["截面"] += 1


def check():
    test_all()
    C = Counter()
    rng = Random(20270101)
    for W, B in small(1):
        panel(W, B, 2, 1, C)
        trim(W, B, [rng.randrange(3) for _ in range(3)])
    for b in range(3, 13):
        for _ in range(14):
            W, B = random_grid(rng, b)
            trim(W, B, [rng.randrange(3) for _ in range(b + 1)])
            for t in range(1, b):
                panel(W, B, b, t, C)
    print("外尾段与截面核对通过", dict(C))


if __name__ == "__main__":
    check()
