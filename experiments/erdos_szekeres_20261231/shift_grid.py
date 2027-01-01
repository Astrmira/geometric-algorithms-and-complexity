"""从各级薄簇容量重算总缺口，核对逐格增量、两端限制和边界和。"""

from itertools import product
from random import Random
from cube import ball
from thin_cut import W
from verify_shortcuts import require


def grid(k, pairs):
    """先删去越界簇，再把每个越界簇按一个点补计。"""
    n = k - 1
    D = {}
    G = {}
    for i in range(k):
        for j in range(k - i):
            lost = sum(a < i or b < j for a, b in pairs)
            D[i, j] = 2 ** (n - i - j) - sum(W(k - i - j, a - i, b - j) for a, b in pairs)
            G[i, j] = lost - D[i, j]
    return D, G


def edges(k, pairs):
    return [sum(a > i and b >= k - 1 - i for a, b in pairs) for i in range(k - 1)]


def verify(k, pairs):
    n = k - 1
    D, G = grid(k, pairs)
    u = edges(k, pairs)
    v = edges(k, [(b, a) for a, b in pairs])
    require(v == u[::-1])
    require(sum(u) == sum(max(0, a + b - n) for a, b in pairs))
    require(G[0, 0] == len(pairs) - k + sum(u) - sum(d for (i, j), d in D.items() if i * j))
    for i, j in D:
        if i + j == n:
            continue
        require(D[i + 1, j] + D[i, j + 1] == D[i, j] + pairs.count((i, j)))
        require(G[i + 1, j] - G[i, j] == 1 - u[i] + sum(D[i + 1, t] for t in range(j + 1, n - i)))
        require(G[i, j + 1] - G[i, j] == 1 - v[j] + sum(D[t, j + 1] for t in range(i + 1, n - j)))
    if max(u, default=0) <= 1 and all(d >= 0 for (i, j), d in D.items() if i + j):
        require(all(w >= G[0, 0] for w in G.values()))


def side(h, x):
    return sum(ball(t + j + 2, j) for t in range(x) for j in range(h - 3))


def floor_count(h, a, b):
    return 2 ** (h - 1) + 1 + side(h, a) + side(h, b)


def outer(k, a, b):
    n = k - 1
    h = k - a - b
    pairs = [(a, n), (n, b)]
    pairs.extend((a + i, b) for i in range(1, h - 1))
    pairs.extend((a, b + j) for j in range(1, h - 1))
    D, G = grid(k, pairs)
    require(G[a, b] == len(pairs) - 2 ** (h - 1))
    s = 0
    for (i, j), d in D.items():
        if not i * j or (i <= a and j <= b):
            continue
        t = n - i - j
        if i > a and j > b:
            need = 2**t
        elif i > a:
            need = ball(t, h - 3 - i + a)
        else:
            need = ball(t, h - 3 - j + b)
        require(d == need)
        s += d
    require(h + 1 + s == floor_count(h, a, b))
    if h == 4:
        require(h + 1 + s == k + 5)
    if h == 5:
        require(h + 1 + s == 17 + (a * (a + 9) + b * (b + 9)) // 2)


def check():
    singles = count = 0
    rng = Random(48265)
    for k in range(1, 18):
        for a, b in product(range(k), repeat=2):
            verify(k, [(a, b)])
            singles += 1
            if a + b <= k - 3:
                outer(k, a, b)
                count += 1
        for _ in range(10):
            verify(k, [(rng.randrange(k), rng.randrange(k)) for _ in range(2 * k)])
        # 满层表，任意缩短都取等。
        full = [(a, k - 1 - a) for a in range(k)]
        D, G = grid(k, full)
        require(all(not d for d in D.values()) and G[0, 0] == 0)
        verify(k, full)
        for a in range(k):
            high = [(a, k - 1), (k - 1, k - 2 - a)] if a < k - 1 else [(k - 1, k - 1)]
            verify(k, high)
            require(sum(W(k, x, y) for x, y in high) == 2 ** (k - 1))
    print("单簇逐格核对", singles, "组，两端界", count, "组，另核对多簇表与取等表")


if __name__ == "__main__":
    check()
