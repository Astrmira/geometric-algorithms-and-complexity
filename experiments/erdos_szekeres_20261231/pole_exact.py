"""复核指定点的极角符号、拼表和计数空位。仅使用标准库。"""

from math import prod, comb
from functools import cmp_to_key, cache
from itertools import combinations as co, permutations
from collections import Counter
from random import Random
from verify_shortcuts import area, require, hull
from periodic import endpoints, events
from twopoles import tables
from pole_exact_sat import base, limits


def check_input(F, D):
    signs = {v if D[t] else -v for t, v in F.names.items()}
    require(all(any(w in signs for w in clause) for clause in F.clauses))


@cache
def formula(n, w, k, cut):
    F, W, L = base(n, w, cut)
    limits(F, W, L, k)
    return F


def feed(P, w, k, sign, p, cut):
    F = formula(len(P), w, k, cut)

    def plus(T):
        return sign(*(P[i] for i in T)) > 0

    D = {}
    for t in F.names:
        if t[0] == "先":
            _, i, j = t
            D[t] = sign(p, P[i], P[j]) < 0
        elif len(t) == 3:
            D[t] = plus(t)
        else:
            D[t] = sum(plus(x) for x in co(t, 3)) % 2 == 0
    check_input(F, D)


def abstract():
    n = 7
    tests = 0
    for S in tables(n):

        def sign(i, j, k):
            return S[tuple(sorted((i, j, k)))] * (-1) ** ((i > j) + (i > k) + (j > k))

        C = {T for T in co(range(n), 4) if prod(S[t] for t in co(T, 3)) == 1}
        good = set(range(n))
        for T in co(range(n), 5):
            if all(t in C for t in co(T, 4)):
                good.difference_update(T)
        for p in good:
            V = tuple(i for i in range(n) if i != p)
            k = max(h for h in range(3, n) if any(all(x in C for x in co(t, 4)) for t in co(V, h)))
            key = cmp_to_key(lambda i, j: -sign(p, i, j) if i != j else 0)
            for z in V:
                W = (z,) + tuple(sorted((i for i in V if i != z and sign(p, z, i) > 0), key=key))
                L = tuple(sorted((i for i in V if i not in W), key=key))
                cut = all(sign(*T) < 0 for T in co(L, 3))
                feed(W + L, len(W), k, sign, p, cut)
                tests += 1
    require(tests == 11298)
    print("七点符号表逐个指定点、逐条射线核验子句", tests)


def sizes(P):
    d = 1
    while len({d * x + y for x, y in P}) < len(P):
        d += 1
    E = events([(d * x + y, y) for x, y in P])
    U, C = endpoints(len(P), E)
    return max(U[i][j] + C[i][j] for i, j in E)


def rank(B, arc):
    M = {}
    for j in B:
        M[j] = 1 + max((M[i] for i in M if arc(i, j)), default=0)
    return M


def path(S, n):
    # 枚举首点，按有序末边分别求最长两色路径。不假设改色后满足四点条件。
    best = 0
    for p in range(n - 1):
        D = {}
        for sign in (True, False):
            T = {}
            for k in range(p + 1, n):
                T[p, k] = 1
                for j in range(p + 1, k):
                    T[j, k] = 1 + max(
                        (T[i, j] for i in range(p, j) if S[i, j, k] == sign), default=-n
                    )
                D[sign, k] = max(T[i, k] for i in range(p, k))
                if sign:
                    require(D[sign, k] <= 2)
                else:
                    best = max(best, D[True, k] + D[False, k])
    return best


def glue(X, A, Y, S, K):
    def D(i, j):
        return any(S[x, i, j] for x in X)

    def R(i, j):
        return any(S[i, j, y] for y in Y)

    M = rank(A, D)
    new = S.copy()
    for T in new:
        if T[0] in X and T[-1] in Y:
            new[T] = False
    cuts = [0, 0]
    for i, j in co(A, 2):
        if D(i, j) and R(i, j):
            if M[j] <= 3:
                cuts[0] += 1
                for y in Y:
                    new[i, j, y] = False
            else:
                cuts[1] += 1
                for x in X:
                    new[x, i, j] = False
    require(path(new, len(X + A + Y)) <= K)
    return cuts


def grid(X, A, Y, S, K):
    c = X[0]
    t = len(Y)
    H = (c,) + A

    def drop(i, j):
        return i != c and S[c, i, j]

    z = A[0]
    for j in A[1:]:
        if not drop(z, j):
            z = j
    B = tuple(v for v in H if v != z)
    M = rank(B, drop)
    U = {}
    for j in B:
        v = 1 + max((U[i] for i in U if not drop(i, j)), default=0)
        U[j] = max(v, M[j])
    require(len({(M[j], U[j]) for j in B}) == len(B))
    require(max(U.values()) <= K - 1)
    centers = {j for i, j, k in co(A, 3) if S[i, j, k]}
    require(t < K)
    high = {j for j in B if M[j] >= K - t}
    require(not centers & high)
    if t == K - 1:
        require(len(A) <= K)
    else:
        require(len(high) <= t and len(B) <= comb(K, 2) - comb(t, 2))


def real(X, A, Y, cases, extra=False):
    O = (0, 0)
    P = X + A + Y
    n = len(P)
    h = len(X) == 2
    require(all(area(*T) for T in co((O,) + P, 3)))
    S = {T: area(*(P[i] for i in T)) > 0 for T in co(range(n), 3)}
    K = sizes((O,) + P)
    if extra:
        require(all(hull((O,) + T) < 5 for T in co(P, 4)))
    XA = tuple(range(len(X) + len(A)))
    AY = tuple(range(len(X), n))
    for I in (XA, AY):
        require(all(area(O, P[i], P[j]) > 0 for i, j in co(I, 2)))
        require(not any(S[i, j, k] and S[j, k, l] for i, j, k, l in co(I, 4)))
    for i in range(len(X)):
        for j in range(len(XA), n):
            require((area(O, P[i], P[j]) > 0) == (i > 0 and j < n - 1))
    x = tuple(range(len(X)))
    a = tuple(range(len(X), len(XA)))
    y = tuple(range(len(XA), n))
    if not any(S[t] for t in co(a, 3)):
        return
    if len(Y) > 1:
        require(all(not S[t] for t in co(y, 3)))
    if h:
        require(all(area(O, P[i], P[j]) > 0 for i, j in co(range(1, n - 1), 2)))
        require(not any(S[i, j, k] and S[j, k, l] for i, j, k, l in co(range(1, n - 1), 4)))
    K = max(K, 7 if h else 6)
    grid(x, a, y, S, K)
    if len(Y) <= (3 if h else 2):
        u, v = glue(x, a, y, S, K)
        cases["改右"] += u
        cases["改左"] += v
    else:
        cases["长段"] += 1
    cases["五块" if h else "三块"] += 1


def sample(perm, s, t, m=0):
    # 各点几乎在同一条射线上，极角依次增加，远近次序用排列指定。
    a = 200 ** (len(perm) + 3)
    d = a * 101 + 1
    c = (0, -10000 * a)
    b = (-10000 * a, 0)
    X = (c,) if s == 1 else (c, (21, -1))
    A = tuple((d * (a + 100**v), d * (a + 100**v) + i + 1) for i, v in enumerate(perm))
    A += tuple((d * (100 - 4 * i), d * (400 + i * i)) for i in range(m))
    if s == 1:
        Y = tuple((-1000 * a * (i + 1), (t - i - 1) ** 2) for i in range(t))
    else:
        Y = tuple((-20 * i - 1, 1000 - 10 * i + i * i) for i in range(t - 1)) + (b,)
    return tuple((x * d, y * d) for x, y in X), A, tuple((x * d, y * d) for x, y in Y)


def examples():
    cases = Counter()
    rng = Random(52499)
    for p in permutations(range(5)):
        for s in (1, 2):
            for t in range(s, 6):
                real(*sample(p, s, t), cases, True)
    for p in permutations(range(3)):
        for s, t in ((1, 1), (1, 2), (2, 2)):
            real(*sample(p, s, t, 5), cases, True)
    for z in range(100):
        n = rng.randrange(6, 18)
        for s in (1, 2):
            real(*sample(rng.sample(range(n), n), s, rng.randrange(s, 7)), cases)
    print("整数点中的两种块数、改色点对数与长段计数", cases)
    require(min(cases[key] for key in ("三块", "五块", "长段", "改左", "改右")) > 0)


if __name__ == "__main__":
    examples()
    abstract()
