"""递归拼接的二色分法与上下两簇的链长限制。"""

from itertools import combinations, product
from random import Random
from cube import build, ball
from slender import profile
from verify_shortcuts import area, require


def shapes(n):
    if n == 1:
        yield None
        return
    for i in range(1, n):
        for a, b, d in product(shapes(i), shapes(n - i), (-1, 1)):
            yield d, a, b


def draw(node):
    if node is None:
        return ((0, 0),)
    d, L, R = node
    A, B = draw(L), draw(R)
    m = max(abs(y) for x, y in A + B) + 1
    return A + tuple((len(A) + x, y + d * (len(A) + len(B) + 2) * 4 * m) for x, y in B)


def order(P):
    # 恢复一棵可用的分解树，叶子直接记坐标。
    if len(P) == 1:
        return P[0]
    for i in range(1, len(P)):
        A, B = P[:i], P[i:]
        for d in (-1, 1):
            if any(d * area(p, q, r) <= 0 for p, q in combinations(A, 2) for r in B):
                continue
            if any(d * area(p, q, r) >= 0 for p in A for q, r in combinations(B, 2)):
                continue
            return d, order(A), order(B)
    raise ArithmeticError("点集无法递归拼接")


def leaves(tree):
    if len(tree) == 2:
        return (tree,)
    return leaves(tree[1]) + leaves(tree[2])


def sizes(P):
    if not P:
        return 0, -1, -1
    return profile(P)[:3]


def split(T, k, a, b):
    if len(T) == 2:
        require(a >= 0 and b >= 0 and a + b > 0)
        return ((T,), ()) if a else ((), (T,))
    d, L, R = T
    if d == 1:
        s = sizes(leaves(L))[1]
        t = sizes(leaves(R))[2]
        A, B = split(L, k, s, b)
        C, D = split(R, k, a, t)
    else:
        s = sizes(leaves(L))[2]
        t = sizes(leaves(R))[1]
        A, B = split(L, k, a, s)
        C, D = split(R, k, t, b)
    require(s + t + 2 <= k)
    return A + C, B + D


def encode(P, k, a, b):
    if not P:
        return {}
    h, u, v = sizes(P)
    require(h <= k and u <= a and v <= b)
    if k == 1:
        require(len(P) == 1)
        return {P[0]: ""}
    require(a + b >= k - 1)
    A, B = split(order(P), k, a, b)
    require(set(A) | set(B) == set(P) and not set(A) & set(B))
    C = {p: "1" + w for p, w in encode(A, k - 1, a - 1, b).items()}
    C.update({p: "0" + w for p, w in encode(B, k - 1, a, b - 1).items()})
    return C


def verify_words(P, k, a, b):
    require(a + b >= k - 1)
    M = encode(tuple(P), k, a, b)
    require(len(M) == len(set(M.values())) == len(P))
    require(all(len(s) == k - 1 and s.count("1") <= a and s.count("0") <= b for s in M.values()))


def check_trees():
    count = 0
    for n in range(2, 7):
        for node in shapes(n):
            P = draw(node)
            k, a, b = sizes(P)
            verify_words(P, k, a, b)
            count += 1
    print("严格分组核过的带符号二叉树", count)
    for K in range(3, 8):
        for j in range(K):
            Q = build(K, j, K - 1, 0)
            require(len(Q) == ball(K - 1, j))
            verify_words(Q, K, j, K - 1)


def pad(P, k, a, b):
    # 为了让每个混合三元组的最高次项都非零，把上簇和下簇放在原点集的右方。
    require(P and k >= 3 and 1 <= a <= k - 1 and 1 <= b <= k - 1 and a + b >= k)
    h, u, v = sizes(P)
    require(h <= k and u <= a and v <= b)
    n = k - 1
    A = build(k, n, n - a - 1, 0) if n > a else []
    B = build(k, n - b - 1, n, 0) if n > b else []
    x = max(i for i, j in P) + 1
    A = [(s + x, t) for s, t in A]
    B = [(s + x + len(A), t) for s, t in B]
    m = 1 + max(abs(c) for p in list(P) + A + B for c in p)
    height = 10 * m * m
    return [(s, t + height) for s, t in A], [(s, t - height) for s, t in B]


def checks():
    rng = Random(59)
    count = 0
    for k in range(3, 7):
        n = k - 1
        for a, b in product(range(1, k), repeat=2):
            if a + b < k:
                continue
            for row in range(3):
                P = build(k, a, b, 0)
                if row:
                    P = sorted(rng.sample(P, min(len(P), 3 + row)))
                A, B = pad(P, k, a, b)
                require(sizes(P + A + B)[0] <= k)
                for W, j, d in [(A, n - a, -1), (B, n - b, 1)]:
                    if not j:
                        require(not W)
                        continue
                    require(len(W) == ball(n, j - 1))
                    require(ball(n, j - 1) == ball(n - 1, j - 1) + ball(n - 1, j - 2))
                    for i, l in combinations(P, 2):
                        require(all(d * area(i, l, p) < 0 for p in W))
                    for i, l in combinations(W, 2):
                        require(all(d * area(i, l, p) > 0 for p in P))
                    if len(W) <= 10:
                        for z in range(1 << len(W)):
                            H = [p for i, p in enumerate(W) if z >> i & 1]
                            c, u, v = sizes(H)
                            if c >= k:
                                continue
                            t = v if d == -1 else u
                            require(t <= j - 1 and len(H) <= ball(n - 1, min(t, j - 1)))
                count += 1
    print("上下两簇实际坐标核验", count)


if __name__ == "__main__":
    check_trees()
    checks()
