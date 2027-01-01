"""固定两条凸链的首尾，将一侧为反链时的剩余情形化为有限排除。"""

from itertools import combinations as co, permutations
from pair_edges_sat import Pair, extend, export
from pathlib import Path
import sys


def partial(E, Z, I, J, L):
    a = E.a
    X = E.X
    Y = E.Y
    E.anti(Z)
    E.anti(I)
    E.anti(L)
    for i in Z:
        for j in I + J:
            a([-X(i, j), -Y(i, j)])
    for i in I:
        for j in J:
            a([-X(i, j), -Y(i, j)])
        for b, c in zip(Z, Z[1:]):
            if len(Z) < 6 or b != Z[2]:
                a([X(i, b), Y(i, c)])
        # 若某个相邻区间外的负侧点在所有可能后继的同一边，就使用跨侧约束。
        for l in L:
            for f, g in ((X, Y), (Y, X)):
                for z in Z:
                    post = [-f(z, l)]
                    if z != (Z[-1] if f == X else Z[0]):
                        h = Z[Z.index(z) + (1 if f == X else -1)]
                        if len(Z) == 6 and min(z, h) == Z[2]:
                            continue
                        post.append(-g(h, i))
                    for v in Z + I + J:
                        if v == i:
                            continue
                        a(post + [-f(v, i), -g(i, v), E.S(v, i, l) if f == X else E.S(i, v, l)])
                    for w in L:
                        if w > l and f == X:
                            a(post + [E.S(i, l, w)])
                        if w < l and f == Y:
                            a(post + [E.S(i, w, l)])
        if len(Z) < 6:
            E.one((i, z) for z in Z)
        a([X(i, Z[-1])])
        a([Y(i, Z[0])])
    for x, y in co(J, 2):
        a([X(x, y)])
    for i in J:
        for v, u in permutations(tuple(j for j in Z + I + J if j != i), 2):
            a([-X(v, i), Y(v, i), -X(i, u), Y(i, u)])
        E.one((i, z) for z in I)
        for v in (I[0], Z[0]):
            for u in (I[-1], Z[-1]):
                a([X(i, v), Y(i, u)])


def single(n, m, j, r):
    E = Pair(n + m + j, r)
    Z = tuple(range(n))
    I = tuple(range(n, n + m))
    J = tuple(range(n + m, n + m + j))
    L = tuple(E.L)
    partial(E, Z, I, J, L)
    E.A = Z
    E.B = I
    return E


def large(n, m, j, u):
    # 第二条凸链保留 u 个正侧点，另留正侧反链末点、负侧反链首点。
    E = Pair(n + u + 1 + j, 1 + m - u)
    Z = tuple(range(n))
    I = tuple(range(n, n + u + 1))
    J = tuple(range(n + u + 1, n + u + 1 + j))
    L = tuple(E.L)
    partial(E, Z, I, J, L)
    E.A = Z
    E.B = I[:-1] + L[1:]
    # 多出的正侧点只能在所有 Z、I 的第二坐标以下。
    for v in J:
        for x in Z + I:
            E.a([E.Y(v, x)])
    for T in co(E.B, 3):
        E.a([E.S(*T)])
    for i in I[:-1]:
        for l in L[1:]:
            E.a([E.X(i, l)])
    return E


def build(n, m, j, r, u):
    F = single(n, m, j, r) if r else large(n, m, j, u)
    h = 1 + j + (r if r else 2)
    W = []
    if r:
        guard = None if m == 6 else ()
    else:
        blocks = F.B[:u], F.B[u:]
        guard = tuple((B[0], B[-1]) for B in blocks if len(B) == 4)
    lower = 0 if n == 6 else 9 - n
    upper = h - (max(0, 9 - m) if guard == () else 0)
    for i in range(lower, upper + 1):
        v = F.var(("上限", i))
        W.append(v)
        F.clauses.extend(extend(F, F.A, i, None if n == 6 else (), (-v,)))
        F.clauses.extend(extend(F, F.B, h - i, guard, (-v,)))
    F.a(W)
    return F


def params():
    for r in (1, 2, 3):
        for j in range(5 if r == 1 else 3):
            h = 1 + j + r
            for n in range(min(6, 9 - h), 7):
                for m in range(min(6, 9 - h), 7):
                    if max(n, m) == 6:
                        yield n, m, j, r, 0
    for j in (0, 1):
        h = 3 + j
        for n in range(9 - h, 7):
            for u in range(5):
                for v in (3, 4):
                    lo = 0 if n == 6 else 9 - n
                    if max(u, v) < 4 and lo + max(0, 9 - u - v) > h:
                        continue
                    yield n, u + v, j, 0, u


def main():
    path = Path(sys.argv[1])
    path.mkdir(exist_ok=True, parents=True)
    start, step = map(int, sys.argv[2:4]) if len(sys.argv) > 2 else (0, 1)
    for k, Q in enumerate(params()):
        if k % step != start:
            continue
        F = build(*Q)
        print("参数", k, Q, flush=True)
        export(F, path / f"side_{k}")
        del F


if __name__ == "__main__":
    main()
