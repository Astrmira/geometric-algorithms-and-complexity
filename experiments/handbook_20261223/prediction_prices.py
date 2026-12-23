"""逐个条件样本检查单名矩、留一位表、带重数匹配和可变高度的例外。"""
from fractions import Fraction as F
from itertools import product, combinations
from collections import Counter
from math import prod


def bits(mask):
    while mask:
        bit = mask & -mask
        yield bit
        mask -= bit


def mass(mask, weights):
    return sum(weights[b.bit_length()-1] for b in bits(mask))


def samples(probs):
    for t in range(1 << len(probs)):
        yield t, prod(p if t & (1 << j) else 1-p for j, p in enumerate(probs))


def moment_test():
    # 这里只查同表预测的逐样本不等式。用四分之一的伯努利子表和整数倍权，
    # 使所有矩比较均为有理数运算，不通过浮点对数判定。
    rows = (0, 1, 6, 9, 14, 19, 21, 26, 30, 31)
    count = 0
    for r in range(32):
        extra = 31 ^ r
        for ghost in range(32):
            if ghost & r:
                continue
            weights = [1+2*int(bool((r | ghost) & 1 << j)) for j in range(5)]
            probs = [F(1, 4) if r & 1 << j else F(0) for j in range(5)]
            moments = dict.fromkeys(rows, F(0))
            for train, probability in samples(probs):
                if not probability:
                    continue
                assert train & extra == 0
                for f in rows:
                    predicted = next(g for g in rows if (g ^ f) & train == 0)
                    moments[f] += probability * 2**mass(predicted ^ f, weights)
            for f, g in combinations(rows, 2):
                k = ((f ^ g) & r).bit_count()
                assert F(3, 4)**(2*k)*2**mass(f ^ g, weights) <= moments[f]*moments[g]
                count += 1
    print(f"逐样本预测矩不等式 {count} 对通过。")


def graph_test():
    # 二部图两岸分别用 0、1、2 和 3、4、5。边带任意标签集，含平行边。
    edges = [(0, 3, 3), (0, 4, 5), (0, 5, 15), (1, 3, 2), (1, 4, 10),
             (1, 5, 9), (2, 3, 12), (2, 4, 13), (2, 5, 6), (2, 5, 8)]
    capacities = list(product((0, 1, 2), repeat=6))
    tables = {}
    pairs = 0
    for t in range(16):
        tables[t] = [0]*6
        for b in bits(t):
            active = [(u, v) for u, v, c in edges if c & t == b]
            covers = [x for x in range(64)
                      if all(x & ((1 << u) | (1 << v)) for u, v in active)]
            cover = min(covers, key=lambda x: (x.bit_count(), x))
            for j in range(6):
                if cover & (1 << j):
                    tables[t][j] |= b
            # 逐条分配整数流，与枚举所有整点覆盖的最优值独立比较。
            def packing(j, left):
                if j == len(active):
                    return 0
                u, v = active[j]
                return max(take+packing(j+1, [x-take if i in (u, v) else x
                                               for i, x in enumerate(left)])
                           for take in range(min(left[u], left[v])+1))
            for cap in capacities:
                assert packing(0, cap) == min(mass(x, cap) for x in covers)
                pairs += 1
    assert any(len({c & t for _, _, c in edges}) > 2 for t in tables)
    masks = {}
    for t in tables:
        masks[t] = [sum(b for b in bits(15 ^ t) if tables[t | b][v] & b) for v in range(6)]
        for v, w, c in edges:
            if not c & t:
                assert c & ~(masks[t][v] | masks[t][w]) == 0
    checks = 0
    for probs in product((F(1, 4), F(1, 2), F(3, 4)), repeat=4):
        for v in range(6):
            left = sum(p*mass(masks[t][v], probs) for t, p in samples(probs))
            right = sum(p*mass(tables[t][v], [1-a for a in probs]) for t, p in samples(probs))
            assert left == right
            checks += 1
    trials = 0
    for tests in product(range(16), repeat=3):
        union = tests[0] | tests[1] | tests[2]
        used = [sum(b for b in bits(15 ^ union)
                    if 2*sum(bool(masks[t][v] & b) for t in tests) >= len(tests))
                for v in range(6)]
        for u, v, c in edges:
            if not c & union:
                assert c & ~(used[u] | used[v]) == 0
                trials += 1
    print(f"整数匹配与覆盖 {pairs} 对、留一位恒等式 {checks} 条、三批空边 {trials} 次通过。")


def coupling_test():
    # 检查同一对名字在不同异或约束下可以各自重排，不强制一个全局配对。
    count = 0
    for a, b in product((3, 7, 13, 32), repeat=2):
        for c in range(32):
            pairs = [(x, x ^ c) for x in range(a) if x ^ c < b]
            if not pairs:
                continue
            left = Counter(x for x, _ in pairs)
            right = Counter(y for _, y in pairs)
            k = len(pairs)
            assert len(left) == len(right) == k
            # 同时核对几何平均归一化后的两个边缘和亲和量平方。
            assert F(k*k, a*b)*F(a, k)*F(b, k) == 1
            assert all(left[x] == right[y] == 1 for x, y in pairs)
            count += 1
    print(f"边缘配对及亲和量 {count} 项通过。")


def singleton_test():
    count = 0
    for m in (2, 3, 6, 17, 41):
        ts = [F(j, m+1) for j in range(1, m+1)]
        zs = [(t, (1-t)**2, F(0)) for t in ts]
        def values(lam):
            return [sum(x*y for x, y in zip(z, lam)) for z in zs]
        for j, t in enumerate(ts):
            s = 2*(1-t)
            lam = (s/(2*(s+1)), 1/(2*(s+1)), F(1, 2))
            v = values(lam)
            h = (v[j]+min(v[:j]+v[j+1:]))/2
            eps = min(h-v[j], min(lam), F(1, (m+1)**2))/32
            for delta in [(eps, 0, -eps), (0, eps, -eps), (-eps, -eps, 2*eps)]:
                p = tuple(x+y for x, y in zip(lam, delta))
                assert min(p) > 0 and sum(p) == 1
                vs = values(p)
                assert all(x < h if k == j else h < x for k, x in enumerate(vs))
            count += 1
    print(f"可变高度的单标签三角片 {count} 个通过。")


if __name__ == "__main__":
    moment_test()
    graph_test()
    coupling_test()
    singleton_test()
