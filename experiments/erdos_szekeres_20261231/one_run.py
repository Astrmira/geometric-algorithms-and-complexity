"""最长下链两侧的转向字。独立计算实际路径、矩形容量和整数坐标。"""

from functools import cache
from itertools import combinations
from math import comb
from fan import diagrams
from periodic import endpoints, events
from shadow import maximum, ranks
from turn_words import indices
from verify_shortcuts import area, require


def count(a, b, k):
    return 1 + sum(comb(min(b, k - x) + x - 1, x) for x in range(1, a + 1))


def bound(a, b, k, s, t):
    return count(a - 1, b, k) + comb(a + s - 1, a) + comb(a + t - 1, a)


@cache
def body(a, b, k, h):
    """前 h 行用正斜率，其余用负斜率。格子按行号递减、列号递增分配斜率。"""
    C = [(x, y) for y in range(b, 0, -1) for x in range(1, min(a, k - y) + 1)]
    m = len(C) + 4
    base = 8 * m
    V = [(x, y, base**j, (j + 3 if y <= h else j - m)) for j, (x, y) in enumerate(C)]
    P = []
    for D in diagrams(k, (a,) * b + (0,) * (k - b - 1)):
        u = v = 0
        for x, y, w, d in V:
            if y <= len(D) and x <= D[y - 1]:
                u += w
                v += w * d
        P.append((u, v))
    require(len(P) == count(a, b, k))
    return tuple(sorted(P))


def example(a, b, k, s, t):
    require(2 <= a < k and 1 <= b < k and k <= a + b and min(s, t) >= 0 and s + t <= k - a - 1)
    X = body(a, s - 1, k, s) if s else ()
    Z = body(a, t - 1, k, 0) if t else ()
    Y = body(a - 1, b, k, s + 1)
    q = 32 * (1 + max(abs(v) for p in X + Y + Z for v in p))
    return list(X) + [(x + q, y + q) for x, y in Y] + [(x + 2 * q, y) for x, y in Z]


def word(s, d, t):
    """首位一表示第一条边，随后每个正转向记一。"""
    return ((1 << (s + d)) + ((1 << d) - 1)) << t


def profile(n, D, k):
    """按末边保存实际能走出的所有字。"""
    E = {}
    H = [{0} for _ in range(n)]
    for i, j in combinations(range(n), 2):
        T = E[i, j] = {1}
        for x in range(i):
            c = D[x, i, j]
            T.update(2 * w + c for w in E[x, i] if w.bit_length() < k - 1)
        H[j].update(T)
    return H


def matching(H, allowed):
    owner = {}

    def visit(i, seen):
        for w in H[i] & allowed:
            if w not in seen:
                seen.add(w)
                if w not in owner or visit(owner[w], seen):
                    owner[w] = i
                    return True
        return False

    for i in range(len(H)):
        require(visit(i, set()))
    require(len(owner) == len(H))


def actual(P, a, b, k, s, t, full):
    n = len(P)
    require(n == bound(a, b, k, s, t))
    U, C = endpoints(n, events(P))
    require(max(map(max, U)) <= a and max(map(max, C)) <= b)
    require(max(U[i][j] + C[i][j] for i, j in combinations(range(n), 2)) <= k)
    if full:
        D = {T: int(area(*(P[i] for i in T)) > 0) for T in combinations(range(n), 3)}
        H = profile(n, D, k)
        require(all(word(s, a - 1, t) not in row for row in H))
        matching(H, set(indices([min(b, k - i) for i in range(1, a + 1)])))
    # 无需枚举全部字，直接从各点的入、出上链及每对端点的最长下链独立复核。
    L = list(map(max, zip(*C)))
    R = list(map(max, C))
    require(not any(U[i][j] == a and L[i] >= s and R[j] >= t for i, j in combinations(range(n), 2)))


def check_table(n, D):
    E, _ = ranks(n, D)
    a = max(x for x, y in E.values())
    b = max(y for x, y in E.values())
    k = maximum(n, D)
    H = profile(n, D, k)
    A = set(indices([min(b, k - i) for i in range(1, a + 1)]))
    require(len(A) == count(a, b, k))
    matching(H, A)
    if a >= 2:
        W = set.union(*H)
        for s in range(k - a):
            for t in range(k - a - s):
                if word(s, a - 1, t) not in W:
                    require(n <= bound(a, b, k, s, t))


def test():
    total = 0
    for n in range(2, 7):
        triples = list(combinations(range(n), 3))
        # 六点只查一类确定性样本，其余点数全部覆盖。
        for i in range(0, 1 << len(triples), 251 if n == 6 else 1):
            D = {T: (i >> j) & 1 for j, T in enumerate(triples)}
            check_table(n, D)
            total += 1
    print("任意三元组二染色的短字匹配和缺字界通过，组数", total)
    small = large = 0
    for k in range(3, 11):
        for a in range(2, k):
            for b in range(k - a, k):
                for s in range(k - a):
                    for t in range(k - a - s):
                        n = bound(a, b, k, s, t)
                        if n > 110:
                            continue
                        P = example(a, b, k, s, t)
                        actual(P, a, b, k, s, t, n <= 30)
                        small += int(n <= 30)
                        large += 1
    print("整数点构造通过，组数", large, "其中实际枚举短字", small)


if __name__ == "__main__":
    test()
