"""合并端点的紧约束，计算两侧的总容量。"""

from math import comb
from functools import cache
from itertools import product, combinations
from collections import Counter
from verify_shortcuts import require, area
from slender import profile, assemble, predicted
from cube import build, volume
from random import Random


@cache
def W(k, a, b):
    if min(a, b) < 0:
        return 0
    if a + b <= k:
        return comb(a + b, a)
    return sum(comb(k - 1, i) for i in range(max(0, k - 1 - b), min(k - 1, a) + 1))


def stats(k, a, b, H):
    n = len(a)
    E = [(i, j) for i, j in H if a[i] + H[i, j] + b[j] == k]
    t = list(range(2 * n))

    def idx(i):
        while t[i] != i:
            i = t[i]
        return i

    for i, j in E:
        t[idx(i)] = idx(j + n)
    x = [idx(i) for i in range(n)]
    y = [idx(i + n) for i in range(n)]
    s = sum(a[i] == b[i] == 0 for i in range(n))
    G = Counter()
    for i in range(n):
        if x[i] == y[i]:
            continue
        r, h = a[i], b[i]
        w = int(r == h == 0)
        if min(r, h) > 0 and r + h < k:
            w = comb(r + h - 2, r - 1)
        if w:
            G[tuple(sorted((x[i], y[i])))] += w
    comp = sorted(set(j for f in G for j in f))
    lut = {v: i for i, v in enumerate(comp)}
    val = max(
        sum(w for (u, v), w in G.items() if ((m >> lut[u]) ^ (m >> lut[v])) & 1)
        for m in range(1 << max(0, len(comp) - 1))
    )
    return E, s, val, sum(W(k, u, v) for u, v in zip(a, b))


def best(k, a, b, E):
    n = len(a)
    prev = [sum(1 << i for i, j in E if j == v) for v in range(n)]
    score = [
        [W(k - 1, u, v - 1), W(k - 1, u - 1, v - 1), W(k - 1, u, v), W(k - 1, u - 1, v)]
        for u, v in zip(a, b)
    ]
    res = (-1,)

    def fill(j, x, y):
        nonlocal res
        if j == n:
            val = sum(s[((x >> i) & 1) + 2 * ((y >> i) & 1)] for i, s in enumerate(score))
            if val > res[0]:
                res = val, x, y
            return
        fill(j + 1, x, y)
        fill(j + 1, x | prev[j], y | (1 << j))

    fill(0, 0, 0)
    return res


def verify(k, a, b, H):
    require(all(a[i] + H[i, j] + b[j] <= k for i, j in H))
    E, s, v, z = stats(k, a, b, H)
    n = len(a)
    require(all(0 <= x < k for x in a + b))
    # 每对紧端点在每次降级中至少降低一端。两次相加正好降低两端。
    if n <= 5:
        masks = range(1 << n)
        both = 0
        single = 0
        N = (1 << n) - 1

        def cost(x, y):
            return sum(W(k - 1, a[i] - (x >> i & 1), b[i] - 1 + (y >> i & 1)) for i in range(n))

        for x, y in product(masks, repeat=2):
            if all((x >> i & 1) >= (y >> j & 1) for i, j in E):
                single = max(single, cost(x, y))
                if all((x >> i & 1) == (y >> j & 1) for i, j in E):
                    both = max(both, cost(x, y) + cost(x ^ N, y ^ N))
        require(both == z - s + v and single == best(k, a, b, E)[0])
    return E, s, v, z


def sample():
    rng = Random(28290)
    count = 0
    for k in range(3, 19):
        for a, b in product(range(k), repeat=2):
            require(W(k, a, b) == volume(k, a, b, 0))
            f = W(k - 1, a - 1, b) + W(k - 1, a, b - 1)
            g = W(k - 1, a, b) + W(k - 1, a - 1, b - 1)
            require(f == W(k, a, b) - int(a == b == 0))
            require(g == W(k, a, b) + (comb(a + b - 2, a - 1) if a * b and a + b < k else 0))
            count += 1
    print("两种帕斯卡分解核过的参数组", count)
    cuts = 0
    for n in range(1, 6):
        for _ in range(12):
            while True:
                P = [(i, rng.randrange(-40, 40)) for i in range(n)]
                if all(area(*T) for T in combinations(P, 3)):
                    break
            H = profile(P)[-1]
            k = max(3, max(H.values(), default=1)) + rng.randrange(3)
            a = tuple(
                rng.randrange(1 + k - max([1] + [H[i, j] for j in range(i + 1, n)]))
                for i in range(n)
            )
            b = tuple(k - max([1] + [a[i] + H[i, j] for i in range(j)]) for j in range(n))
            verify(k, a, b, H)
            cuts += 1
    print("直接对照全部端点缩短方式的点集数", cuts)


def family(L, d):
    k = L + 3
    require(L >= 2 and d in (0, 1))
    if d:
        t = 100 * (L - 1)
        head = [(0, 0), (3 * t * t, 52 * t * t)]
        mid = [(t * (5 * t - z), 43 * t * t + 24 * t * z - z * z) for z in range(L - 2, -1, -1)]
        tail = [(6, 15), (7, 1), (10, 26), (18, 0)]
    else:
        t = L - 1
        head = [(0, 0)]
        mid = [(t * (t + z), 46 * t * t - 16 * t * z - z * z) for z in range(L)]
        tail = [(3, 3), (4, 1), (5, 6), (6, 0)]
    P = head + mid + [(t * t * x, t * t * y) for x, y in tail]
    a = (1,) + (0,) * (L + 1) + (1, 2, k - 1)
    b = (k - 1,) + tuple(range(L, -1, -1)) + (L - 1 - d, L - 2, L - 1)
    return P, a, b


def check_family():
    for k in range(5, 27):
        for d in (0, 1):
            P, a, b = family(k - 3, d)
            H = profile(P)[-1]
            E, s, v, z = verify(k, a, b, H)
            q = len(P) - 1
            require((s, v, z) == (1, 0, 2 ** (k - 1) - d))
            require(set(E) == {(i, j) for i, j in H if not i or j == q})
            require(tuple(H[0, j] for j in range(q - 3, q + 1)) == (k - 1, 3 + d, 4, 3))
            require(
                all(
                    area(P[0], P[i], P[j]) * area(P[i], P[j], P[q]) < 0
                    for i, j in combinations(range(1, q), 2)
                )
            )
            if k <= 11:
                require(best(k, a, b, E)[0] == 2 ** (k - 2) - d)
            if k <= 7:
                Q = [build(k, x, y, 0) for x, y in zip(a, b)]
                Z = sum(assemble(P, Q), [])
                require(len(Z) == z and profile(Z)[0] == predicted(P, Q) == k)
    print("两个构造的中心核至 K=26，单边最优核至 K=11，展开后实际点集核至 K=7")


if __name__ == "__main__":
    sample()
    check_family()
