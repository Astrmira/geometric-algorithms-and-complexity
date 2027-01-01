"""从真实点集直接赋值，逐条检查三轴子句。"""

from itertools import permutations

from corona_bound import center, respects, sectors
from cutflow import Network
from gapcycle import chi
from three_axes import Prism
from verify_shortcuts import area, require


def place(P, H):
    n = len(P)
    rank = []
    for E in H[:3]:
        a = [0] * n
        for _ in range(n):
            for x, y in E:
                a[y] = max(a[y], a[x] + 1)
        require(max(a) < n)
        rank.append(a)
    G = list(zip(*rank))
    require(len(set(G)) == n)
    return G


def place_codes(P, H, Z, extra):
    """从非例外点重新计算高低标记及其低到低的两个入边标志。"""
    V = [i for i in range(len(P)) if i not in extra]
    W = list(extra)
    n = len(V)
    require(len(W) == Z.exceptions and set(V + W) == set(range(len(P))))
    W.sort(key=lambda i: sum(y == i for row in H[:3] for x, y in row))
    rows = [[(V.index(i), V.index(j)) for i, j in row if i in V and j in V] for row in H]
    G = Network(n, rows, [1] * 6)
    value, high, _, _ = G.solve()
    require(value == 0)
    p = {26 + j: i for j, i in enumerate(W)}
    for x, i in enumerate(V):
        w = tuple(int(((s + 1) % 6) * n + x in high) for s in range(6))
        bits = {s: int(any(y == x for _, y in rows[s])) for s in range(6) if w[s - 1] == w[s] == 0}
        r = Z.X.index((w, bits))
        require(r not in p)
        p[r] = i
    return p


def assign(P, H, Z, extra=()):
    """每个真假值都用原始方向或最长链计算。"""
    if Z.exceptions:
        p = place_codes(P, H, Z, extra)
    else:
        a = place(P, H)
        p = {Z.X.index(v): x for x, v in enumerate(a)}
    E = {(i, j): s for s, T in enumerate(H) for i, j in T}
    n = len(P)
    require(len(E) == n * (n - 1))
    A = set()
    B = set()
    T = set()
    U = set()
    for i, j, k in permutations(range(n), 3):
        s = E[i, j]
        if E[j, k] == s and area(P[i], P[j], P[k]) > 0:
            A.add((k, s))
            B.add((i, s))
            T.add((i, k, s))
            U.add((j, k, s))

    L = {}
    for s in range(6):
        for i in range(n):
            w = [-n - 1] * n
            w[i] = 0
            for d in range(3):
                for x, y in H[(s + d) % 6]:
                    w[y] = max(w[y], w[x] + 1)
                if d:
                    for j, val in enumerate(w):
                        L[s, i, j, d] = val

    def true(name, i, *args):
        if name == "缺":
            b, k = args
            return sum(j not in p for j in range(i, b)) >= k
        if name == "转":
            return all(j in p for j in i) and area(*(P[p[j]] for j in i)) > 0
        if name == "半圈":
            j, k, r = args
            if j not in p or k not in p:
                return False
            return L[i, p[j], p[k], 1 + (r > 3)] >= r - 3 * (r > 3)
        if i not in p:
            return False
        if name == "有":
            return True
        x = p[i]
        if name == "高":
            return (x, args[0]) in A or (x, (args[0] - 2) % 6) in B
        if name == "来":
            return (x, args[0]) in A
        if name == "去":
            return (x, args[0]) in B
        j, s = args
        if j not in p:
            return False
        y = p[j]
        if name == "向":
            return E[x, y] == s
        if name == "两步":
            return (x, y, s) in T
        require(name == "二")
        return (x, y, s) in U

    val = [False] * (len(Z.Y.names) + 1)
    for t, x in Z.Y.names.items():
        val[x] = true(*t)
    for c in Z.Y.clauses:
        require(any(val[abs(k)] == (k > 0) for k in c))
    return len(Z.Y.clauses)


def standard():
    Q = center((0,) * 6)
    P = sorted((y, -x) for x, y in Q)
    S = sectors(Q, 6, 0)
    n = len(P)
    require(n == 26 and respects(n, 6, 0, S) and chi(P) == 6)
    Z = Prism(n=n)
    for t in (2, 5):
        H = S[t:] + S[:t]
        require(tuple(1 + max(C) for C in zip(*place(P, H))) == (4, 3, 3))
        count = assign(P, H, Z)
        print("切口", t, "标准二十六点逐条赋值通过，子句", count)
    for e in (2, 3):
        Z = Prism(n=n, exceptions=e)
        for t, sample in [(0, [2, 17, 23]), (1, [1, 3, 0]), (3, [0, 25, 7]), (4, [9, 20, 11])]:
            H = S[t:] + S[:t]
            extra = sample[:e]
            count = assign(P, H, Z, extra)
            print("切口", t, "例外点", extra, "逐条赋值通过，子句", count)


if __name__ == "__main__":
    standard()
