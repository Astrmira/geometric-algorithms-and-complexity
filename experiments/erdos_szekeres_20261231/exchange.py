"""为分段点集构造独立交换组，逐次核对全部选择。"""

from collections import Counter
from itertools import combinations, product
from math import comb
from balanced_split import draw, leaves, order, shapes, sizes
from cube import ball, build
from periodic import endpoints, events
from sector import block
from verify_shortcuts import area, require


def leaf(P, n, i):
    if i == 0 or i == n:
        require(len(P) == 1)
        return {P[0]: (0, 1) if i == 0 else (n - 1, 0)}
    u, _ = endpoints(len(P), events(P))
    return {p: ((i, 1) if max(row[j] for row in u) == i else (i - 1, 0)) for j, p in enumerate(P)}


def label(T, n, l, r):
    P = leaves(T) if len(T) > 2 else (T,)
    k, u, v = sizes(P)
    require(k <= n + 1 and u <= r and v <= n - l and l <= r)
    if u + v <= n:
        return leaf(P, n, max(l, u))
    d, A, B = T
    if d > 0:
        x = max(l, sizes(leaves(A))[1])
        y = min(r, n - sizes(leaves(B))[2])
        require(x < y)
        return label(A, n, l, x) | label(B, n, y, r)
    x = min(r, n - sizes(leaves(A))[2])
    y = max(l, sizes(leaves(B))[1])
    require(y < x)
    return label(A, n, x, r) | label(B, n, l, y)


def verify(P, n, l, r, D, layers=False):
    require(set(D) == set(P))
    count = Counter(D.values())
    for (j, c), t in count.items():
        require(0 <= j < n and l <= j + 1 - c <= r and t <= comb(n - 1, j))
    require(len(P) <= ball(n, r) - ball(n, l - 1))
    for w in product((0, 1), repeat=n):
        S = [p for p in P if w[D[p][0]] == D[p][1]]
        k, u, v = sizes(S)
        require(k <= n and u <= r - 1 + (w + (0,))[r] and v <= n - l - ((1,) + w)[l])
        if layers:
            require(len(S) == 2 ** (n - 1))
            for j in range(n):
                require(
                    sum(w[D[p][0]] == D[p][1] for p in P[: ball(n, j)]) == ball(n - 1, j - 1 + w[j])
                )


def trees():
    count = 0
    for h in range(2, 7):
        for node in shapes(h):
            P = draw(node)
            # 这里使用输入树的形状，保留两点结点上方向的不同取法。
            it = iter(P)

            def rebuild(s):
                if s is None:
                    return next(it)
                return s[0], rebuild(s[1]), rebuild(s[2])

            T = rebuild(node)
            k, u, v = sizes(P)
            n = k - 1
            for l in range(n - v + 1):
                for r in range(u, n + 1):
                    verify(P, n, l, r, label(T, n, l, r))
                    count += 1
    print("递归二叉树及不同上下限", count)


def layers():
    for n in range(1, 7):
        P = tuple(build(n + 1, n, n, 0))
        D = {}
        for i in range(n + 1):
            D.update(leaf(P[ball(n, i - 1) : ball(n, i)], n, i))
        verify(P, n, 0, n, D, True)
        if n <= 4:
            counts = set()
            for S in combinations(P, 2 ** (n - 1)):
                if sizes(S)[0] > n:
                    continue
                ws = []
                for j in range(n):
                    c = len(set(S) & set(P[: ball(n, j)]))
                    require(c in (ball(n - 1, j - 1), ball(n - 1, j)))
                    ws.append(int(c == ball(n - 1, j)))
                counts.add(tuple(ws))
            require(len(counts) == 2**n)
    print("经典构造的独立选择核至 64 点，全部合格半集的前缀核至 16 点")


def centers():
    # 每个中心取一簇。五个中心本身不可能由二叉拼接产生。
    C = ((0, 0), (1, 1), (2, 4), (3, 5), (4, 9))
    require(all(area(*t) for t in combinations(C, 3)))
    try:
        order(C)
    except ArithmeticError:
        pass
    else:
        raise ArithmeticError("中心仍可递归二分")
    n = len(C) - 1
    T = 10**5
    L = [
        tuple((T * T * x + T * a, T * T * y + b) for a, b, _ in block(i, n - i))
        for i, (x, y) in enumerate(C)
    ]
    for A, B in combinations(L, 2):
        require(all(area(p, q, r) > 0 for p, q in combinations(A, 2) for r in B))
        require(all(area(p, q, r) < 0 for p in A for q, r in combinations(B, 2)))
    for i, j, k in combinations(range(n + 1), 3):
        require(all(area(*p) * area(C[i], C[j], C[k]) > 0 for p in product(L[i], L[j], L[k])))
    P = sum(L, ())
    require(sizes(P) == (5, 4, 4))
    D = {p: v for i, A in enumerate(L) for p, v in leaf(A, n, i).items()}
    verify(P, n, 0, n, D, True)
    print("五个不能递归二分的中心扩为十六点，核过全部独立选择")


if __name__ == "__main__":
    trees()
    layers()
    centers()
