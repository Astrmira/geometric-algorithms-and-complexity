"""复核笔记 1429 至 1434 中的极值边、位逆序、多批次与参数树计数。"""

from itertools import combinations, permutations
from math import ceil, comb, log2, prod
from random import Random


def cross_checks():
    """用直线段的整数定向判定找出交叉族，再独立复算共同内点与抽样期望。"""
    rng = Random(1434)
    counts = [0] * 5
    for seq in (*permutations(range(6)), *(rng.sample(range(8), 8) for _ in range(128))):
        n = len(seq)
        y = [1024 * v + i * i for i, v in enumerate(seq)]

        def sign(i, j, k):
            det = (j - i) * (y[k] - y[i]) - (y[j] - y[i]) * (k - i)
            assert det != 0
            return det > 0

        def crosses(e, f):
            i, j = e
            a, b = f
            return (len({i, j, a, b}) == 4 and sign(i, j, a) != sign(i, j, b)
                    and sign(a, b, i) != sign(a, b, j))

        edges = list(combinations(range(n), 2))
        boxes = [(i, j, min(y[i], y[j]), max(y[i], y[j])) for i, j in edges]
        after = [{j for j in range(i + 1, len(edges)) if crosses(e, edges[j])}
                 for i, e in enumerate(edges)]
        active = {i for i in range(len(edges)) if rng.randrange(5) != 0}
        families = [[] for _ in range(5)]

        def extend(fam, tail):
            for i in tail:
                new = fam + (i,)
                k = len(new)
                if k >= 2:
                    a = max(new, key=lambda j: boxes[j][0])
                    b = max(new, key=lambda j: boxes[j][2])
                    if a == b:
                        b = next(j for j in new if j != a)
                    x0 = max(boxes[a][0], boxes[b][0])
                    y0 = max(boxes[a][2], boxes[b][2])
                    assert all(4 * boxes[j][0] < 4 * x0 + 1 < 4 * boxes[j][1]
                               and 4 * boxes[j][2] < 4 * y0 + 1 < 4 * boxes[j][3] for j in new)
                    mask = sum(1 << v for j in new for v in edges[j])
                    assert mask.bit_count() == 2 * k
                    families[k].append(mask)
                    counts[k] += 1
                if k < n // 2:
                    extend(new, tail & after[i])

        extend((), active)
        depth = max(sum(boxes[i][0] <= x < boxes[i][1] and boxes[i][2] <= z < boxes[i][3]
                        for i in active) for x in range(n) for z in y)
        for k in range(2, 1 + n // 2):
            masks = families[k]
            # 对所有保留顶点集枚举，概率为二分之一时整体乘二的 n 次方。
            observed = sum(sum(e & v == e for e in masks) for v in range(1 << n))
            assert observed == len(masks) * (1 << (n - 2 * k))
            assert len(masks) <= len(active) ** 2 * comb(depth, k - 2)
    assert all(counts[2:])
    for k in range(32, 4097):
        assert k**4 <= 1 << k and 3 * k * 32 < 256 * (k - 2)
        assert 8 * (16 + k - 5 * (k - 2)) + k < 0
    return counts[2:]


def bit_boxes():
    """按前缀直接枚举边，用二维差分独立统计闭矩形深度。"""
    checks = 0
    for a in range(1, 7):
        n = 1 << a
        rev = [int(f"{i:0{a}b}"[::-1], 2) for i in range(n)]
        for ell in range(1, a + 1):
            g, h = 1 << ell, a - ell + 1
            used = set()
            diff = [[0] * (n + 1) for _ in range(n + 1)]
            for j in range(h):
                before = len(used)
                for u, v in combinations(range(n), 2):
                    if ((u ^ v).bit_length() != a - j
                            or (rev[u] ^ rev[v]).bit_length() > ell + j):
                        continue
                    assert (u, v) not in used
                    used.add((u, v))
                    lo, hi = sorted((rev[u], rev[v]))
                    diff[u][lo] += 1
                    diff[u][hi+1] -= 1
                    diff[v+1][lo] -= 1
                    diff[v+1][hi+1] += 1
                assert len(used) - before == n * g // 4
                prev = [0] * n
                depth = 0
                for row in diff[:n]:
                    val = 0
                    for col in range(n):
                        val += row[col]
                        prev[col] += val
                        depth = max(depth, prev[col])
                assert depth <= (j + 1) * g ** 2 // 4
                checks += 1
        for total in range(n, 2 * n):
            for m in range(1, n * n // 4 + 1):
                ell = next(l for l in range(1, a+1) if (a-l+1)*n*(1 << l) >= 4*m)
                g, h = 1 << ell, a-ell+1
                bound = ceil(2*m/n) if ell == 1 else h*g*g//4
                assert ell == 1 or (h+1)*n*g < 8*m
                assert bound <= 1024 * (1 + m/total + (m/total)**2 / log2(2*total**2/m))
    return checks


def blocks(weights, budget):
    start, mass = 0, 0
    for i, u in enumerate(weights):
        if i > start and mass + u > budget:
            yield start, i - 1
            start, mass = i, 0
        mass += u
    yield start, len(weights) - 1


def batch_checks():
    """只检查压缩前后的覆盖关系，保留锚点所在块内的原问题。"""
    rng = Random(1431)
    total = 0
    for _ in range(240):
        s, b, w = (rng.randint(2, 9) for _ in range(3))
        records = [(i, a, rng.randint(1, 3 * w)) for i in range(b)
                   for a in range(s) if rng.randrange(4) == 0]
        records.append((b-1, 0, 5 * s * w))
        for by_time in (True, False):
            n, m = (b, s) if by_time else (s, b)
            weights = [0]*n
            for i, a, u in records:
                weights[i if by_time else a] += u
            parts = list(blocks(weights, m*w))
            marks = set()
            group = {}
            for l, r in parts:
                assert l == r or sum(weights[l:r+1]) <= m*w
                for j in range(l, r+1):
                    group[j] = l
                if by_time and (r < n-1 or weights[r] > m*w):
                    marks.update((r, t) for t in range(s-1))
                if not by_time and r < n-1:
                    marks.update((j, r) for j in range(b))
            assert len(marks)*w <= 4*sum(weights)
            for t0 in range(b):
                for x in range(s):
                    for i, a, u in records:
                        if i > t0 or a == x:
                            continue
                        lo, hi = (x, a-1) if a > x else (a, x-1)
                        if not any(i <= j <= t0 and lo <= t <= hi for j, t in marks):
                            assert (group[i] == group[t0] if by_time else group[a] == group[x])
                        total += 1
    return total


def chain_checks():
    """随机合并二叉树，对每个叶子核对路径嵌套与望远镜乘积。"""
    rng = Random(1432)
    checked = 0
    for _ in range(480):
        q, s = rng.randint(1, 48), rng.randint(2, 256)
        n = rng.randint(2, 120)
        mass = [rng.randint(1, 4*q) for _ in range(n)]
        live = list(range(n))
        parent, children = {}, {}
        while len(live) > 1:
            u = live.pop(rng.randrange(len(live)))
            v = live.pop(rng.randrange(len(live)))
            t = len(mass)
            mass.append(mass[u]+mass[v])
            children[t] = u, v
            parent[u] = parent[v] = t
            live.append(t)
        level = {i: (m//q).bit_length() for i, m in enumerate(mass) if q <= m < s*q}
        for i in range(n):
            v, drops = i, []
            while True:
                if v in level:
                    same = [u for u in children.get(v, ()) if level.get(u) == level[v]]
                    assert len(same) <= 1
                    batch = mass[v] - sum(mass[u] for u in same)
                    while v in parent and level.get(parent[v]) == level[v]:
                        v = parent[v]
                    assert not drops or drops[-1][1] <= batch
                    drops.append((max(q, batch), mass[v]))
                if v not in parent:
                    break
                v = parent[v]
            assert prod(m for _, m in drops) <= s * prod(b for b, _ in drops)
            checked += 1
    return checked


if __name__ == "__main__":
    print("交叉族、极值边和顶点抽样精确核对，二至四条边各", cross_checks(), "族。")
    print("位逆序逐层闭矩形深度和边数核对", bit_boxes(), "层。")
    print("两向压缩后的任意锚点阻断关系核对", batch_checks(), "项。")
    print("质量分级链的路径嵌套与望远镜乘积核对", chain_checks(), "条。")
