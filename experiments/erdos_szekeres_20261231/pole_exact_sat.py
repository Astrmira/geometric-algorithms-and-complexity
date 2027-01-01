"""用指定点两侧的极角顺序检查短点集。"""

from itertools import combinations as co, product
from math import comb, prod
from sat_trace import exclude
from pathlib import Path
import sys
from shadow_sat import Formula
from verify_shortcuts import require


def base(n, w, cut):
    F = Formula()
    V = F.var
    a = F.clauses.append
    W = tuple(range(w))
    L = tuple(range(w, n))
    Z = tuple(range(n))

    def edge(i, j):
        if j < i:
            return -edge(j, i)
        require(i < w <= j)
        return V(("先", i, j))

    # 两侧射线折叠到同一个半圆后，各自保持原有次序。
    for i, j in co(W, 2):
        for l in L:
            a([edge(i, l), -edge(j, l)])
    for l, r in co(L, 2):
        for i in W:
            a([-edge(i, l), edge(i, r)])
    for T in co(Z, 3):
        z = V(T)
        i, j, k = T
        if i >= w and cut:
            a([-z])
        if i < w <= j:
            a([-edge(j, i), -edge(i, k), z])
        if j < w <= k:
            a([-edge(i, k), -edge(k, j), z])
    for T in co(Z, 4):
        U = tuple(i for i in T if i < w)
        R = tuple(i for i in T if i >= w)
        for order in co(range(4), len(U)):
            x = iter(U)
            y = iter(R)
            P = tuple(next(x) if j in order else next(y) for j in range(4))
            # 相邻异侧比较唯一确定该四元组的交织。条件不满足时子句自动成立。
            cond = [-edge(i, j) for i, j in zip(P, P[1:]) if (i < w) != (j < w)]
            S = []
            for B in co(P, 3):
                f = (-1) ** sum(i > j for i, j in co(B, 2))
                S.append(f * prod(1 if i < w else -1 for i in B) * V(tuple(sorted(B))))
            for i, j, k in co(S, 3):
                a(cond + [i, -j, k])
                a(cond + [-i, j, -k])
            if len(cond) <= 1:
                # 后一段在前，才是两段同处一个开半圆时的实际极角序。
                H = U + R if P[0] >= w else R + U
                i, j, k, l = H
                a(cond + [-V(tuple(sorted((i, j, k)))), -V(tuple(sorted((j, k, l))))])
    return F, W, L


def limits(F, W, L, K):
    V = F.var
    a = F.clauses.append
    Z = W + L
    for T in co(Z, 4):
        h = V(T)
        D = list(map(V, co(T, 3)))
        for s in product((-1, 1), repeat=4):
            if prod(s) > 0:
                a([h] + [x * y for x, y in zip(s, D)])

    for T in co(Z, K + 1):
        a([-V(B) for B in co(T, 4)])


def turns(x, g, s):
    y = x
    w = x + y + g + 1
    F, W, L = base(w + s, w, True)
    V = F.var
    i = x
    j = x + g
    for h in [i, j]:
        F.clauses.append([V(W[h - 1 : h + 2])])
        d = []
        for l in L:
            b = V(("见", h, l))
            F.clauses.append([-b, V(("先", h - 1, l))])
            F.clauses.append([-b, -V(("先", h + 1, l))])
            d.append(b)
        F.clauses.append(d)

    return F


def five(r):
    K = 6
    n = comb(K, 2) + 2
    w = n - 2
    F, W, L = base(n, w, False)
    V = F.var
    a = F.clauses.append
    # 正块依次为单点、大块、长为 r-1 的块和两个单点。
    for j, l in enumerate(L):
        t = (1, w - r + 1)[j]
        for i in W:
            a([(1 if i < t else -1) * V(("先", i, l))])
    a([V(T) for T in co(W[1 : w - r + 1], 3)])
    limits(F, W, L, K)
    return F


CASES = [(1, 2, 4), (1, 3, 4), (2, 2, 2), (2, 3, 2), (2,), (3,)]


def run(path):
    path.mkdir(exist_ok=True, parents=True)
    for i, T in enumerate(CASES):
        F = turns(*T) if len(T) == 3 else five(*T)
        name = path / f"angle_{i}"
        F.save(name.with_suffix(".cnf"))
        out = exclude(F, "cadical300", name.with_suffix(".proof"))
        print(
            "情形",
            i,
            T,
            "变量",
            len(F.names),
            "子句",
            len(F.clauses),
            "排除成功，冲突数",
            out["conflicts"],
            flush=True,
        )


if __name__ == "__main__":
    run(Path(sys.argv[1]))
