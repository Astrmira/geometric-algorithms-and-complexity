"""带重量门槛的三元奇偶系统。运行本文件会做小规模精确枚举，不作渐近速度声明。"""

from fractions import Fraction as Q
from itertools import combinations
from math import comb
from functools import lru_cache


def core(v, graph):
    """返回原图构造出的核心超图，先给每个顶点配两个私有位，再给每条边配一个。"""
    rows = [(i, v + 2*i, v + 2*i + 1) for i in range(v)]
    for j, (u, w) in enumerate(graph):
        rows.append((u, w, 3*v + j))
    return 3*v + len(graph), rows


def padding(n, m):
    """每个七点块用 28+r 条边，将边数减四倍点数的差恰好增加 r。"""
    deficit = 4*n - m
    assert deficit >= 0
    full, rest = divmod(deficit, 7)
    return [35] * full + ([28 + rest] if rest else [])


def attach_padding(n, rows):
    """显式输出恰有四倍点数条边的超图，保留核心的重量门槛。"""
    out = list(rows)
    for size in padding(n, len(rows)):
        out.extend(list(combinations(range(n, n+7), 3))[:size])
        n += 7
    assert len(out) == 4*n
    return n, out


def maxcut(v, graph):
    """小图对照值。枚举割，只用于验证。"""
    return max(sum(((s >> a) ^ (s >> b)) & 1 for a, b in graph) for s in range(1 << v))


def by_weight(n, rows):
    """枚举所有向量，用格雷码逐位更新残差，返回每个精确重量的最小残差。"""
    cols = [0] * n
    for i, row in enumerate(rows):
        for v in row:
            cols[v] |= 1 << i
    best = [0] + [len(rows)+1] * n
    syndrome = 0
    for step in range(1, 1 << n):
        syndrome ^= cols[(step & -step).bit_length()-1]
        w = (step ^ (step >> 1)).bit_count()
        best[w] = min(best[w], syndrome.bit_count())
    return best


@lru_cache(None)
def pad_profile(size):
    rows = list(combinations(range(7), 3))[:size]
    return by_weight(7, rows)


def disjoint_join(a, b):
    """两个不交分量的精确重量表做最小加法卷积。"""
    out = [10**10] * (len(a) + len(b) - 1)
    for x, left in enumerate(a):
        for y, right in enumerate(b):
            out[x+y] = min(out[x+y], left+right)
    return out


def thresholds(profile):
    out = profile[:]
    for j in range(len(out)-2, -1, -1):
        out[j] = min(out[j], out[j+1])
    return out


def verify_reduction():
    for size in range(29, 36):
        assert all(r >= w for w, r in enumerate(pad_profile(size)))
    graphs = labels = tested = 0
    for v in range(1, 5):
        possible = list(combinations(range(v), 2))
        for mask in range(1 << len(possible)):
            graph = [e for j, e in enumerate(possible) if (mask >> j) & 1]
            e, cut = len(graph), maxcut(v, graph)
            n, rows = core(v, graph)
            exact_core = by_weight(n, rows)
            expanded = exact_core
            for size in padding(n, len(rows)):
                expanded = disjoint_join(expanded, pad_profile(size))
            n2, rows2 = attach_padding(n, rows)
            assert len(expanded) == n2+1 and len(rows2) == 4*n2
            t0, t1 = thresholds(exact_core), thresholds(expanded)
            for b in range(2*v + e + v//2 + 1):
                assert t0[b] == t1[b] == max(0, b - 2*v - cut)
                tested += 1
            if v == 4 and e == 6:
                assert (n2, len(rows2), cut, t1[16]) == (81, 324, 4, 4)
            labels += 1 << n
            graphs += 1
    print(f"原图 {graphs} 个，核心枚举向量 {labels} 个，核对重量门槛 {tested} 个。")
    print("七点填充块逐一穷举，混合分量以精确卷积核对。四点完全图给出 81 点、324 边、门槛 16、最小残差 4。")


def verify_projection():
    """在两次独立抽边的小模型上，直接计算密度比平方，并独立用两份标签计算投影。"""
    n, p = 5, Q(13, 25)
    tri = list(combinations(range(n), 3))
    width = len(tri)
    a = (1-p)/p
    def row(mask):
        z = [(mask >> i) & 1 for i in range(n)]
        def ratio(edge):
            k = sum(z[i] for i in edge)
            return 1 + (-1)**(3-k) * a**k
        scores = [ratio(edge) for edge in tri]
        normal = sum(scores) / width
        return [s/normal for s in scores]
    draws = []
    for mask in range(1 << n):
        w = mask.bit_count()
        if p*n/2 <= w <= (1+p)*n/2:
            draws.append((p**w*(1-p)**(n-w), row(mask)))
    mass = sum(prob for prob, _ in draws)
    draws = [(prob/mass, r) for prob, r in draws]
    assert all(sum(prob*r[i] for prob, r in draws) == 1 for i in range(width))
    direct = sum((sum(prob*r[i]*r[j] for prob, r in draws) - 1)**2
                 for i in range(width) for j in range(width)) / width**2
    replica = Q(0)
    for prob, r in draws:
        for prob2, s in draws:
            kernel = sum((x-1)*(y-1) for x, y in zip(r, s)) / width
            replica += prob*prob2*kernel**2
    assert direct == replica and direct > 0
    singleton = row(1)
    assert sum((x-1)**2 for x in singleton)/width == Q(n, 3)-1
    print(f"五点两次抽边，直接展开与两份标签计算得到相同的二次投影平方范数 {direct}。")


def verify_unlabelled():
    """打乱顶点、边和行内顺序，检查纠错的线性与保距上界，以及返回的近似见证。"""
    from random import Random
    from repair import cubic_witness, make_repair, syndrome
    rng = Random(61729)
    cases = [
        (4, list(combinations(range(4), 2))),
        (6, [(i, j) for i in range(3) for j in range(3, 6)]),
        (6, [(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3), (0, 3), (1, 4), (2, 5)]),
        (8, [(i, i ^ (1 << k)) for i in range(8) for k in range(3) if i < (i ^ (1 << k))]),
    ]
    for v, graph in cases:
        n, rows = attach_padding(*core(v, graph))
        perm = list(range(n))
        rng.shuffle(perm)
        rows = [tuple(rng.sample([perm[i] for i in r], 3)) for r in rows]
        rng.shuffle(rows)
        solve = make_repair(rows)
        for _ in range(64):
            a, b = (syndrome(rows, rng.getrandbits(n)) for _ in range(2))
            x, y = solve(a), solve(b)
            assert syndrome(rows, x) == a and x.bit_count() <= a.bit_count()
            assert solve(a ^ b) == x ^ y
        word = cubic_witness(rows)
        assert word.bit_count() == 4*v and syndrome(rows, word).bit_count() <= 2*(2*v - maxcut(v, graph))
    print("四张打乱编号的三正则源图，纠错线性与代价界通过 256 组检查，近似见证全部独立复核。")



if __name__ == "__main__":
    verify_reduction()
    verify_projection()
    verify_unlabelled()

