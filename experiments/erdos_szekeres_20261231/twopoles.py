"""核对两点都不参加凸五边形时的两侧转向、下界与有限公式。"""

from itertools import combinations
from functools import cmp_to_key
from fractions import Fraction
from math import prod, lcm
from collections import Counter

from local_mass import oriented
from pentagons import build
from periodic import endpoints, events
from sector import construct
from verify_shortcuts import require, area, hull


def example(k):
    Q = construct(k, 2, 2, 1)
    shift = 1 - min(x + y for x, y in Q)
    A = [(0, 0), (1, 0)]
    for x, y in Q:
        s = x + y + shift
        A.append((Fraction(x, s), Fraction(1, s)))
    d = lcm(*(v.denominator for P in A for v in P))
    return [(int(d * x), int(d * y)) for x, y in A]


def assignment(k):
    Q = oriented(example(k))
    n = len(Q)
    require(n == 2 * k and all(area(*T) for T in combinations(Q, 3)))
    D = {T: area(*(Q[i] for i in T)) > 0 for T in combinations(range(n), 3)}
    for t in [4, 5]:
        for T in combinations(range(n), t):
            D[T] = hull(Q[i] for i in T) == t
    for i, p in enumerate(Q):
        D["不参加", i] = p[1] == 0
    F = build(n, 2, k=k)
    truth = {v if D[key] else -v for key, v in F.names.items()}
    require(all(any(z in truth for z in c) for c in F.clauses))
    print("上限", k, "取等实例点数", n, "代入子句数", len(F.clauses))


def check_examples():
    for k in range(4, 15):
        P = example(k)
        D = 1
        while len(set(x * D + y for x, y in P)) != len(P):
            D += 1
        E = events([(x * D + y, y) for x, y in P])
        U, C = endpoints(len(P), E)
        require(max(U[i][j] + C[i][j] for i, j in E) == k)
        require(len(P) == 2 * k)
        require(
            all(
                hull((p,) + T) < 5 for p in P[:2] for T in combinations([x for x in P if x != p], 4)
            )
        )
    print("两点取等构造核对到十四层")


def tables(m):
    # 加入极角序列的下一点，按字典序填写三点符号。
    S = {}

    def visit(n):
        if n == m:
            yield S
            return
        for i in range(1, n):
            S[0, i, n] = 1
        pairs = list(combinations(range(1, n), 2))

        def fill(t):
            if t == len(pairs):
                yield from visit(n + 1)
                return
            j, k = pairs[t]
            for d in [-1, 1]:
                S[j, k, n] = d
                for i in range(j):
                    a, b, c = S[i, j, k], S[i, j, n], S[i, k, n]
                    if (a != b) + (b != c) + (c != d) > 1:
                        break
                else:
                    yield from fill(t + 1)

        yield from fill(0)

    yield from visit(0)


def local(signs, p, q, n, counts):
    def s(a, b, c):
        r = signs[tuple(sorted((a, b, c)))]
        return -r if ((a > b) + (a > c) + (b > c)) % 2 else r

    T = [v for v in range(n) if v not in (p, q)]
    e = {i: s(p, q, i) for i in T}
    x = sorted(T, key=cmp_to_key(lambda i, j: s(p, i, j) * e[i] * e[j]))
    y = sorted(T, key=cmp_to_key(lambda i, j: -s(q, i, j) * e[i] * e[j]))
    X = {v: i for i, v in enumerate(x)}
    Y = {v: i for i, v in enumerate(y)}

    def less(i, j):
        return X[i] < X[j] and Y[i] < Y[j]

    def sig(i, j, k):
        return -s(i, j, k) * e[i] * e[j] * e[k]

    for i, j in combinations(x, 2):
        require(s(p, i, j) == -e[i] * e[j])
    for i, j in combinations(y, 2):
        require(s(q, i, j) == e[i] * e[j])
    U = [v for v in x if e[v] > 0]
    L = [v for v in x if e[v] < 0]
    for V in [U, L]:
        for a, b, c in combinations(V, 3):
            if Y[a] > Y[b] > Y[c]:
                require(s(a, b, c) == 1)
        for a in V:
            W = [v for v in x if e[v] != e[a] and (less(v, a) or less(a, v))]
            require(all(less(i, j) for i, j in combinations(W, 2)))
    for a, z in combinations(U, 2):
        if not less(a, z):
            continue
        for w, y in combinations(L, 2):
            if less(w, y):
                require(less(w, z))
                counts["相交"] += 1
        R = [w for w in L if X[w] > X[z]]
        for w, y in combinations(R, 2):
            require(sig(a, w, y) < 0)
            counts["两负点"] += 1
        for u in U:
            if not X[u] < X[a]:
                continue
            for w in R:
                if less(u, a):
                    require(sig(u, a, z) < 0)
                    counts["三点可比"] += 1
                else:
                    require(sig(u, a, w) > 0)
                    counts["两正点"] += 1


def signs_check():
    n = 7
    C = Counter()
    for S in tables(n):
        C["符号表"] += 1
        absent = set(range(n))
        for T in combinations(range(n), 5):
            if all(prod(S[t] for t in combinations(U, 3)) == 1 for U in combinations(T, 4)):
                absent.difference_update(T)
        for i, j in combinations(sorted(absent), 2):
            C["点对"] += 1
            local(S, i, j, n, C)
            local(S, j, i, n, C)
    require(
        C["符号表"] == 908
        and C["点对"] == 3797
        and all(C[x] for x in ["相交", "两负点", "三点可比", "两正点"])
    )
    print("七点核对", dict(C))


if __name__ == "__main__":
    signs_check()
    check_examples()
    for k in [5, 6, 7, 8]:
        assignment(k)
