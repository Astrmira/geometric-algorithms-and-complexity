"""核对连续凸段的单段精确容量、第一次达到上限的前缀和双段上界。"""

from collections import Counter
from functools import cache
from itertools import product
from math import comb
from random import Random
from cube import ball, build
from slender import assemble, profile
from thin_cut import W
from verify_shortcuts import area, require
from itertools import combinations


def term(n, u, v, j):
    x, y = min(u, j), min(v, n - j)
    return comb(x + y, x)


def limit(n, u, v):
    if u + v >= n - 1:
        return ball(n, u + 1) - ball(n, n - v - 2)
    return comb(u + v + 2, u + 1) + (n - u - v - 1) * comb(u + v, u)


def optimize(n, u, v):
    # 当前值是已使用的最右层编号。每次引入一个中心并决定它的两个参数。
    @cache
    def more(t):
        if t == n:
            return 0
        return max(
            W(n + 1, x, y) + more(max(x, t + 1))
            for x in range(u + 1)
            for y in range(min(v, n - 1 - t) + 1)
        )

    return more(-1)


def check_prefix(n, a, b):
    z = t = 0
    # t 是下一个可用的层。每次出现新的严格最大值都查一次。
    mx = -1
    for x, y in zip(a, b):
        require(t <= n and y <= n - t)
        t = max(t, x) + 1
        z += W(n + 1, x, y)
        if x > mx:
            mx = x
            require(z <= ball(n, x))
        require(z <= ball(n, mx + 1))
    require(z <= limit(n, max(a), max(b)))
    return z


def check_limits():
    count = 0
    for n in range(1, 17):
        for u, v in product(range(n + 1), repeat=2):
            a = tuple(min(j, u) for j in range(n + 1))
            b = tuple(min(n - j, v) for j in range(n + 1))
            m = limit(n, u, v)
            require(sum(term(n, u, v, j) for j in range(n + 1)) == m)
            require(check_prefix(n, a, b) == m == optimize(n, u, v))
            if n <= 5:
                P = [(i, i * i) for i in range(n + 1)]
                Q = [build(n + 1, x, y, 0) for x, y in zip(a, b)]
                H = sum(assemble(P, Q), [])
                require(len(H) == m and profile(H)[0] <= n + 1)
            count += 1
    print("单段精确公式和不同上限的递推最值", count, "组")


def maximal(n, H, m):
    # 固定一侧后把另一侧取到各自上限。交替两次得到逐项极大的参数表。
    def right(a):
        return tuple(n + 1 - max([1] + [a[i] + H[i, j] for i in range(j)]) for j in range(m))

    def left(b):
        return tuple(n + 1 - max([1] + [b[j] + H[i, j] for j in range(i + 1, m)]) for i in range(m))

    top = left((0,) * m)
    if min(top) < 0:
        return
    start = left(right((0,) * m))
    todo = [start]
    seen = {start}
    while todo:
        a = todo.pop()
        b = right(a)
        require(left(b) == a)
        yield a, b
        for i in range(m):
            if a[i] == top[i]:
                continue
            q = left(right(a[:i] + (a[i] + 1,) + a[i + 1 :]))
            if q not in seen:
                seen.add(q)
                todo.append(q)


def check(n, a, b, H, cut):
    m = len(a)
    left = check_prefix(n, a[:cut], b[:cut])
    right = check_prefix(n, b[cut:][::-1], a[cut:][::-1])
    x = max(a[:cut])
    y = max(b[cut:])
    p = a.index(x)
    q = m - 1 - b[::-1].index(y)
    mass = [W(n + 1, u, v) for u, v in zip(a, b)]
    require(sum(mass[: p + 1]) <= ball(n, x) and sum(mass[q:]) <= ball(n, y))
    require(x + H[p, q] + y <= n + 1)
    if x + y == n - 1:
        require(p + 1 == q)
        case = "相邻"
    elif x + y == n - 2:
        require(sum(mass[p + 1 : q]) <= comb(n, x + 1))
        case = "共用一层"
    else:
        require(x + y < n - 2 and ball(n, x + 1) + ball(n, y + 1) <= 2**n)
        case = "分开"
    require(left + right <= 2**n)
    return case


def samples():
    rng = Random(95531)
    Q = Counter()
    for m in range(2, 9):
        for _ in range(10):
            c = rng.randrange(1, m)
            while True:
                P = [(i, i * i) for i in range(c)]
                u, v, w = (
                    rng.randrange(-21, 22),
                    rng.randrange(-90, 90),
                    rng.choice((-3, -2, -1, 1, 2, 3)),
                )
                P += [(i, w * i * i + u * i + v) for i in range(c, m)]
                if all(area(*t) for t in combinations(P, 3)):
                    break
            k, _, _, H = profile(P)
            for n in range(k - 1, min(k + 1, 8)):
                for a, b in maximal(n, H, m):
                    Q[check(n, a, b, H, c)] += 1
    print("两段凸中心的参数表", dict(Q))
    require(len(Q) == 3)


if __name__ == "__main__":
    check_limits()
    samples()
