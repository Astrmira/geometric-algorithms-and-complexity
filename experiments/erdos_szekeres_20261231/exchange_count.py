"""用两种递推核对最优解个数，另以穷举核对交换图的连通分支数。"""

from functools import cache
from itertools import combinations
from math import comb, prod
from random import Random
from balanced_split import draw, sizes
from verify_shortcuts import require
from sector import block, join


@cache
def choice(i, j, d):
    if not i or not j or comb(i + j - 2, i - 1) <= d:
        return 1
    return 1 + choice(i - 1, j, d) * choice(i, j - 1, d)


def components(n, d):
    frozen = [i for i in range(n) if comb(n - 1, i) > d]
    if not frozen:
        return 1
    return 2 * prod(1 + choice(i, n - i, d) for i in frozen[1:])


def tree(n, rng, standard=False):
    def node(L, R):
        return (1, L, R) if standard or rng.randrange(2) else (-1, R, L)

    def rectangle(i, j):
        if not i or not j:
            return None
        return node(rectangle(i - 1, j), rectangle(i, j - 1))

    def make(l, r):
        if l == r:
            return rectangle(l, n - l)
        s = r if standard else rng.randrange(l + 1, r + 1)
        return node(make(l, s - 1), make(s, r))

    return make(0, n)


def direct(T, n):
    # 固定两种链长，记录没有超过凸位置上限的最大点数及其重数。
    if T is None:
        return {(-1, -1): (0, 1), (0, 0): (1, 1)}
    sign, L, R = T
    if sign < 0:
        L, R = R, L
    X, Y = direct(L, n), direct(R, n)
    D = {}
    for (u, v), (l, f) in X.items():
        for (a, b), (r, g) in Y.items():
            if l * r:
                if u + b + 2 > n:
                    continue
                key = (max(u + 1, a), max(v, b + 1))
            else:
                key = (max(u, a), max(v, b))
            z, w = D.get(key, (-1, 0))
            if l + r > z:
                D[key] = (l + r, f * g)
            elif l + r == z:
                D[key] = (z, w + f * g)
    return D


@cache
def both(T, n):
    # 同时保留两色在子树上的两种链长。空集用负值表示。
    if T is None:
        return {(-1, -1, 0, 0): 1, (0, 0, -1, -1): 1}
    sign, L, R = T
    if sign < 0:
        L, R = R, L
    X, Y = both(L, n), both(R, n)
    D = {}

    def join(u, v, a, b):
        if u < 0 or a < 0:
            return max(u, a), max(v, b)
        return max(u + 1, a), max(v, b + 1)

    for (u, v, c, d), f in X.items():
        for (a, b, p, q), g in Y.items():
            if (u >= 0 and a >= 0 and u + b + 2 > n) or (c >= 0 and p >= 0 and c + q + 2 > n):
                continue
            t = join(u, v, a, b) + join(c, d, p, q)
            D[t] = D.get(t, 0) + f * g
    return D


def brute(P, n):
    F = []
    for t in combinations(range(len(P)), 2 ** (n - 1)):
        if sizes([P[i] for i in t])[0] <= n:
            F.append(sum(1 << i for i in t))
    x = (1 << len(P)) - 1
    f = set(F)
    F = [s for s in F if x ^ s in f]
    require(len(F) == components(n, 0))
    parents = list(range(len(F)))

    def find(i):
        while parents[i] != i:
            parents[i] = parents[parents[i]]
            i = parents[i]
        return i

    m = comb(n - 1, (n - 1) // 2)
    edges = [[] for _ in range(m + 1)]
    for i, j in combinations(range(len(F)), 2):
        d = (F[i] ^ F[j]).bit_count() // 2
        if d <= m:
            edges[d].append((i, j))
    for d, E in enumerate(edges):
        for i, j in E:
            parents[find(i)] = find(j)
        require(len({find(i) for i in range(len(F))}) == components(n, d))


def example():
    a, b, c, d = [block(i, 3 - i) for i in range(4)]
    P = [(x, y) for x, y, _ in join(a, join(join(b, c, 0), d, 0), 0)]
    F = {S for S in combinations(range(8), 4) if sizes([P[i] for i in S])[0] <= 3}
    failed = {S for S in F if tuple(i for i in range(8) if i not in S) not in F}
    require(len(F) == 41 and failed == {(0, i, j, 7) for i in range(1, 4) for j in range(4, 7)})
    print("改变括号后的八点例，单侧合格", len(F), "补集失效", len(failed))


def check():
    example()
    rng = Random(22091)
    for n in range(1, 11):
        for j in range(5):
            T = tree(n, rng, j == 0)
            D = direct(T, n)
            v = max(f[0] for f in D.values())
            require(v == 2 ** (n - 1))
            count = sum(w for z, w in D.values() if z == v)
            require(count >= components(n, 0) and (j or count == components(n, 0)))
            require(sum(both(T, n).values()) == components(n, 0))
            both.cache_clear()
            if n <= 4 and j < 2:
                P = draw(T)
                require(sizes(P) == (n + 1, n, n))
                brute(P, n)
        if n <= 6:
            print(
                "点数",
                2**n,
                "从零起各半径的分支数",
                [components(n, d) for d in range(comb(n - 1, (n - 1) // 2) + 1)],
            )
    print("两种递推均已核至 1024 点，逐点穷举核至 16 点")


if __name__ == "__main__":
    check()
