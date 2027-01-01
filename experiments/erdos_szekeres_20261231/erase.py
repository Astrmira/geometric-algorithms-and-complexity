"""从每个点的格路中只删步。直接核验删步关系和两列构造。"""

from collections import Counter
from functools import cache
from itertools import combinations
from math import comb

from chain_bands import construction, coordinates
from level_cost import lattice, paths, choose
from permutation import levels, signotopes
from shadow import as_signs, ranks, maximum
from verify_shortcuts import require


def word(H, b):
    parts = []
    for h in H:
        require(0 <= h <= b)
        parts.append("0" * (b - h) + "1")
        b = h
    return "".join(parts) + "0" * b


def canonical(H, b, k):
    r = k - 1 - b
    m = sum(h > 0 for h in H)
    if m <= r:
        return word(H[:r], b)
    require(H[0] + m <= k)
    return word([h - 1 for h in H[:m]], k - 1 - m)


@cache
def shorten(w, n):
    if len(w) == n:
        return frozenset([w])
    return frozenset().union(
        *(shorten(w[:i] + w[i + 1 :], n) for i in range(len(w)) if not i or w[i] != w[i - 1])
    )


def check_graph(a, b, k):
    N = k - 1
    F = lattice(a, b)
    C = {H: canonical(H, b, k) for H in F if H[0] + sum(h > 0 for h in H) <= k}
    require(len(C) == sum(comb(N, r) for r in range(N - b, a + 1)))
    V = {v: H for H, v in C.items()}
    require(len(V) == len(C))
    rev = {H: set() for H in C}
    E = {}
    for H in F:
        T = shorten(word(H, b), N)
        require(T and T <= V.keys())
        if H in C:
            require(C[H] in T)
            E[H] = {V[t] for t in T}
            for G in E[H]:
                rev[G].add(H)
    for graph in [E, rev]:
        reached = {(0,) * a}
        todo = list(reached)
        while todo:
            P = todo.pop()
            for Q in graph[P] - reached:
                reached.add(Q)
                todo.append(Q)
        require(reached == C.keys())
    return len(C)


def labels(n, D):
    L = ranks(n, D)[0]
    R = levels(n, D)[2]
    a = max(R.values())
    b = max(c for r, c in L.values())
    P = [
        tuple(max([0] + [L[i, j][1] for i in range(j) if R[i, j] >= r]) for r in range(1, a + 1))
        for j in range(n)
    ]
    require(len(set(P)) == n)
    for (i, j), r in R.items():
        require(P[i][r - 1] < L[i, j][1] <= P[j][r - 1])
    return P, {e: r - 1 for e, r in R.items()}, a, b


def two(P, R, b):
    D = paths(P, R)
    bad = {
        (s, q)
        for q, row in enumerate(D)
        for s, t in row[0].items()
        if t == b and P[s][0] + 1 >= P[q][1]
    }
    remove = None
    if bad:
        remove = next(i for i in min(bad) if all(i in e for e in bad))
    A = [i for i in range(len(P)) if i != remove]
    V = [P[i] for i in A]
    edges = {(i, j): R[A[i], A[j]] for i, j in combinations(range(len(V)), 2)}
    start = [p[0] for p in V]
    used = set()
    result = {}
    for i, p, d in zip(A, V, paths(V, edges)):
        x, y = choose(p, d, start, 1, list(range(b + 1)))
        require(0 <= y <= x < b and (x, y) not in used)
        used.add((x, y))
        result[i] = word([x - 1, y], b - 2) if x > y else word([x], b - 1)
    if remove is not None:
        result[remove] = "0" * b
    require(len(result) == len(set(result.values())) == len(P))
    for i, H in enumerate(P):
        require(result[i] in shorten(word(H, b), b))
    return len(bad)


def matching(P, b, k):
    Q = [sorted(shorten(word(h, b), k - 1)) for h in P]
    used = {}

    def visit(i, seen):
        for v in Q[i]:
            if v not in seen:
                seen.add(v)
                if v not in used or visit(used[v], seen):
                    used[v] = i
                    return True
        return False

    for i in sorted(range(len(P)), key=lambda i: len(Q[i])):
        require(visit(i, set()))
    return {i: v for v, i in used.items()}


def check():
    G = [
        check_graph(a, b, k)
        for a in range(1, 6)
        for b in range(1, 8)
        for k in range(max(a, b) + 1, a + b + 1)
    ]
    print("短图形的有向图与删步集", len(G), "组，顶点合计", sum(G))
    C = Counter()
    for n, signs in signotopes(7):
        for D in signs:
            P, R, a, b = labels(n, D)
            k = maximum(n, D)
            if a + b >= k:
                W = matching(P, b, k)
                require(len(W) == n)
                C["检查符号表"] += 1
                if a == 2 and b + 1 == k:
                    C["两列"] += 1
                    if two(P, R, b):
                        C["存在需覆盖的端点对"] += 1
    print("至七点全部四点条件符号表", dict(C))
    for b in range(2, 13):
        k = b + 1
        _, v = construction(k, [k], [k])
        P, R, a, c = labels(len(v), as_signs(coordinates(v)))
        require((a, c) == (2, b))
        require(len(v) == 1 + comb(k, 2) and two(P, R, b) > 0)
    print("两列取等点集的删步编码通过，上链步数二至十二")


if __name__ == "__main__":
    check()
