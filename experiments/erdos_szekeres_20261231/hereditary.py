"""逐个子集比较内部可走字数、可配端点数和路径矩阵的秩。"""

from collections import Counter
from itertools import combinations, product
from random import Random

from turn_words import MOD, rank
from strong_lace import match
from verify_shortcuts import require, area


def missing(n, paths, weights, allowed, counts):
    """只对指定的标号求列和，再分别核对匹配与内部字数。"""
    terms = [[] for _ in range(1 << n)]
    for path, label in paths:
        if label not in allowed:
            continue
        val = 1
        for x, y in zip(path, path[1:]):
            val = val * weights[x, y] % MOD
        terms[sum(1 << i for i in path)].append((path[-1], label, val))
    worst = [0, 0, 0]
    for subset in range(1, 1 << n):
        cols = {j: Counter() for j in range(n) if subset >> j & 1}
        sizes = set()
        s = subset
        while s:
            for j, w, z in terms[s]:
                cols[j][w] += z
                sizes.add(w)
            s = (s - 1) & subset
        r = rank([[col[w] % MOD for w in sizes] for col in cols.values()])
        m = match([(j, w) for j, col in cols.items() for w in col])
        require(r <= m <= len(sizes))
        for i, x in enumerate([r, m, len(sizes)]):
            worst[i] = max(worst[i], len(cols) - x)
        counts["子集"] += 1
    require(worst[0] == worst[1] == worst[2])
    counts["最大亏数为正"] += int(worst[0] > 0)
    counts["实例"] += 1


def turn_paths(n, D):
    for size in range(1, n + 1):
        for path in combinations(range(n), size):
            w = int(size >= 2)
            for t in zip(path, path[1:], path[2:]):
                w = 2 * w + D[t]
            yield path, w


def example():
    # 只在正中间的三点处转正。列按端点排序。
    D = {t: int(t == (1, 2, 3)) for t in combinations(range(5), 3)}
    P = [(0, 0), (1, 6), (2, 5), (3, 6), (4, 0)]
    require(all(area(P[i], P[j], P[k]) * (2 * w - 1) > 0 for (i, j, k), w in D.items()))
    labels = {0, 1, 2, 3, 5, 6}
    cols = [Counter() for _ in range(5)]
    for path, w in turn_paths(5, D):
        if w in labels:
            cols[path[-1]][w] += 1
    require(rank([[A[w] for w in labels] for A in cols]) == 5)
    require({w for p, w in turn_paths(5, D) if 3 not in p and w in labels} == {0, 1, 2})
    print("五点例的全图秩为五，去掉第四点后秩为三")


def vectors(rng):
    """标号不再对应不同坐标，向量可以重复或线性相关。"""
    counts = Counter()
    for n in range(2, 8):
        for _ in range(15):
            d = rng.randrange(1, n + 3)
            paths = []
            for size in range(1, n + 1):
                for p in combinations(range(n), size):
                    if rng.random() < 0.4:
                        v = [rng.randrange(-1, 2) for _ in range(d)]
                        paths.append((sum(1 << x for x in p), p, v))
            edge = {e: rng.randrange(1, MOD) for e in combinations(range(n), 2)}
            worst = [0, 0]
            for subset in range(1, 1 << n):
                W = []
                A = {i: [0] * d for i in range(n) if subset >> i & 1}
                for bits, p, v in paths:
                    if bits & subset != bits:
                        continue
                    W.append(v)
                    z = 1
                    for i, j in zip(p, p[1:]):
                        z = z * edge[i, j] % MOD
                    H = A[p[-1]]
                    for i, x in enumerate(v):
                        H[i] = (H[i] + z * x) % MOD
                for i, r in enumerate(
                    [rank(list(A.values())), rank([[x % MOD for x in v] for v in W])]
                ):
                    worst[i] = max(worst[i], len(A) - r)
                counts["子集"] += 1
            require(worst[0] == worst[1])
            counts["实例"] += 1
    print("一般向量的秩亏核验通过", dict(counts))


def check():
    rng = Random(20270107)
    counts = Counter()
    for n in range(1, 6):
        for v in product([0, 1], repeat=n * (n - 1) * (n - 2) // 6):
            D = dict(zip(combinations(range(n), 3), v))
            edge = {e: rng.randrange(1, MOD) for e in combinations(range(n), 2)}
            P = list(turn_paths(n, D))
            subset = {w for p, w in P if rng.randrange(3)}
            for rows in [set(range(4)), set(range(8)), {0, 1, 2, 3, 5, 6}, subset]:
                missing(n, P, edge, rows, counts)
    print("五点内全部三元组染色核验通过", dict(counts))
    vectors(rng)
    example()


if __name__ == "__main__":
    check()
