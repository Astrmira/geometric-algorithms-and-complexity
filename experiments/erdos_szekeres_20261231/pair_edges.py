"""用七点符号表和整数点检查两条凸链的压缩、次序条件和补点。"""

from functools import cache, cmp_to_key
from itertools import combinations as co, product
from math import prod, lcm
from collections import Counter

from twopoles import tables
from verify_shortcuts import require, area, hull
from pair_edges_sat import Pair, mixed
from pair_single_sat import single, large


def check(F, S):
    def yes(key):
        if key[0] == "见":
            return all(
                S(F.p, *key[1:]) < 0 if side == 0 else S(F.q, *key[1:]) > 0 for side in (0, 1)
            )
        if len(key) == 3:
            return S(*key) > 0
        return prod(S(*T) for T in co(key, 3)) > 0

    truth = {v if yes(k) else -v for k, v in F.names.items()}
    require(all(any(t in truth for t in c) for c in F.clauses))


@cache
def structure(a, b, d, e):
    if min(d, e) > 0 or d == e == 0:
        return mixed(a, b, d, e)
    return Pair(a + d, b + e)


def basic():
    N = 7
    counts = Counter()
    for B in tables(N):

        def S(i, j, k):
            return B[tuple(sorted((i, j, k)))] * (-1) ** ((i > j) + (i > k) + (j > k))

        free = set(range(N))
        for H in co(range(N), 5):
            if all(prod(B[t] for t in co(U, 3)) > 0 for U in co(H, 4)):
                free.difference_update(H)
        for p, q in co(sorted(free), 2):
            V = tuple(z for z in range(N) if z not in (p, q))
            e = {z: S(p, q, z) for z in V}

            def cmp(i, j):
                return S(p, i, j) * e[i] * e[j] if i != j else 0

            def lt(i, j):
                return cmp(i, j) < 0 and S(q, i, j) * e[i] * e[j] > 0

            V = tuple(sorted(V, key=cmp_to_key(cmp)))
            U = tuple(i for i in V if e[i] > 0)
            L = tuple(i for i in V if e[i] < 0)
            A = tuple(i for i in U if not any(lt(j, i) for j in U))
            D = tuple(i for i in U if i not in A)
            H = tuple(i for i in L if not any(lt(i, j) for j in L))
            E = tuple(i for i in L if i not in H)
            code = A + D + E + H + (p, q)
            key = tuple(map(len, (A, H, D, E)))
            F = structure(*key)
            check(F, lambda i, j, k: S(code[i], code[j], code[k]))
            counts[bool(D) + bool(E)] += 1
    require(sum(counts.values()) == 3797)
    print("七点中按有可比对的侧数分组", sorted(counts.items()))


def sample(n, m, j, r):
    # 正侧为成对的点，末簇可多一个点。负侧放一条反链。
    t = 10000
    Z = [(i * t, (10 * n - 3 * i) * t - 100 * i * i) for i in range(n)]
    I = [(x - 1, y - 1) for x, y in Z[n - m :]]
    x, y = Z[-1]
    J = [(x - 2, y - 4)] if j else []
    M = t * t
    L = [(M + i * t, -M - (r + 3 * i + 1) * t + i * i) for i in range(r)]
    P = Z + I + J + L
    d = lcm(*(x + y for x, y in P))
    return [(x * (d // (x + y)), d // (x + y)) for x, y in P] + [(0, 0), (d, 0)]


def testreal(n, m, j, r):
    P = sample(n, m, j, r)
    require(all(area(*T) for T in co(P, 3)))
    F = single(n, m, j, r) if r <= 3 else large(n, m + r - 2, j, m - 1)
    check(F, lambda i, j, k: area(P[i], P[j], P[k]))
    require(all(hull((p,) + T) < 5 for p in P[-2:] for T in co([q for q in P if q != p], 4)))


def reconnect():
    count = 0
    for r in (2, 7):
        n, m, j = 10, 8, 1
        P = sample(n, m, j, r)
        require(all(area(*T) for T in co(P, 3)))
        Z = tuple(range(n))
        I = tuple(range(n, n + m))
        J = (n + m,)
        L = tuple(range(n + m + 1, n + m + 1 + r))
        cut = Z[:3] + Z[-3:]
        blocks = [(Z, cut, [(cut[1], cut[-2])])]
        if r <= 3:
            D = I[:3] + I[-3:]
            blocks.append((I, D, [(D[1], D[-2])]))
            Q = cut + D + J + L
            F = single(6, 6, 1, r)
        else:
            D = I[:2] + I[-3:-1]
            H = L[1:3] + L[-2:]
            blocks.append((I[:-1] + L[1:], D + H, [(D[0], D[-1]), (H[0], H[-1])]))
            Q = cut + D + I[-1:] + J + L[:1] + H
            F = large(6, 8, 1, 4)
        order = Q + (len(P) - 2, len(P) - 1)
        check(F, lambda i, j, k: area(P[order[i]], P[order[j]], P[order[k]]))
        for full, keep, guard in blocks:
            candidates = [i for i in Q if i not in keep]
            for size in range(len(candidates) + 1):
                for T in co(candidates, size):
                    if any(area(P[a], P[b], P[x]) < 0 for a, b in guard for x in T):
                        continue
                    if hull(P[i] for i in keep + T) != len(keep + T):
                        continue
                    require(hull(P[i] for i in full + T) == len(full + T))
                    count += 1
    require(count > 4)
    print("首尾压缩后接回整段的选法", count)


if __name__ == "__main__":
    reconnect()
    for r, j in product((1, 2, 3, 4, 6), range(2)):
        testreal(6, 5, j, r)
    print("整数点十组已逐个指定点核对")
    basic()
