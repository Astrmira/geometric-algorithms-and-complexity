"""有理数复算笔记 196–197 的联合秩、最大紧集及两张切片的比例恢复。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from math import gcd
from random import Random

from verify_local_cuttings import check


def coeff(rows, n, i, j):
    return tuple(c * (int(l == i) - int(l == j)) for l in range(n) for c in rows)


def rank(data):
    # 原始行全为整数。逐次消元后按最大公因子约分，避免浮点秩阈值。
    basis = {}
    for x in data:
        for i in range(len(x)):
            c = x[i]
            if not c:
                continue
            if i not in basis:
                basis[i] = x
                break
            y = basis[i]
            x = tuple(y[i]*a-c*b for a, b in zip(x, y))
            g = gcd(*x)
            if g > 1:
                x = tuple(a//g for a in x)
    return len(basis)


def rational_rank(data):
    # 独立按列选主元，以有理数行变换复核整数消元。
    rows = [list(map(F, row)) for row in data]
    r = 0
    for k in range(len(rows[0])-1, -1, -1):
        pos = next((j for j in range(r, len(rows)) if rows[j][k]), None)
        if pos is None:
            continue
        rows[r], rows[pos] = rows[pos], rows[r]
        for j in range(r+1, len(rows)):
            if rows[j][k]:
                q = rows[j][k]/rows[r][k]
                rows[j] = [x-q*y for x, y in zip(rows[j], rows[r])]
        r += 1
    return r


def ranks(rng, counts):
    n = 5
    c = [rng.randrange(10**7, 10**12) for _ in range(3*n)]
    lines = [(1, 0, 0), (1, 2, -1), (1, 4, 1), (1, 0, 0)]
    direct = [(0, 1, 0), (0, 1, 3), (0, -1, 2), (0, 0, 1)]
    all_events = [(i, j, a) for i, j in combinations(range(n), 2) for a in range(4)]
    edges = [(0, 1, a) for a in range(3)]
    edges += rng.sample([e for e in all_events if e not in edges], 5)
    blocks, actual = [], []
    for i, j, t in edges:
        a = coeff(lines[t], n, i, j)
        b = coeff(direct[t], n, i, j)
        u = sum(x*y for x, y in zip(c, a))
        v = sum(x*y for x, y in zip(c, b))
        check(v != 0, "交点在参数无穷远处")
        row = tuple(v*x-u*y for x, y in zip(a, b))
        check(sum(x*y for x, y in zip(c, row)) == 0, "实际交点方程未消去系数")
        blocks.append((a, b))
        actual.append(row)
    best = [0]
    for mask in range(1, 1 << len(edges)):
        used = [k for k in range(len(edges)) if mask >> k & 1]
        val = rank(row for k in used for row in blocks[k])-1
        # 枚举非空真子集，直接求子空间截面公式的划分极小值。
        sub = (mask-1) & mask
        while sub:
            val = min(val, best[sub]+best[mask ^ sub])
            sub = (sub-1) & mask
        best.append(val)
        r = rank(actual[k] for k in used)
        if mask % 11 == 0 or mask in (7, 255):
            check(r == rational_rank(actual[k] for k in used), "有理数行秩复算不符")
            counts["逆序有理消元"] += 1
        check(r == val and r <= 3*n-4, "截面秩与直接消元不符")
        counts["联合子表"] += 1
        counts["相关子表"] += r < len(used)


def subsets(n):
    return [frozenset(a for a in range(n) if w >> a & 1)
            for w in range(1, 2**n) if w.bit_count() >= 2]


def groups(counts):
    n = 5
    edges = list(combinations(range(n), 2))
    all_sets = subsets(n)
    supports = [sum(1 << k for k, (x, y) in enumerate(edges) if x in v and y in v)
                for v in all_sets]
    for mask in range(1 << len(edges)):
        chosen = 0
        for k in range(len(edges)):
            if not mask >> k & 1:
                continue
            new = chosen | (1 << k)
            if all((new & s).bit_count() <= 2*len(v)-3 for v, s in zip(all_sets, supports)):
                chosen = new
        tight = [v for v, s in zip(all_sets, supports) if (s & chosen).bit_count() == 2*len(v)-3]
        maximal = sorted([v for v in tight if not any(v < w for w in tight)],
                         key=lambda x: (-len(x), sorted(x)))
        owned, used = set(), set()
        cost, overlap, size, num = 0, 0, 0, 0
        for h, v in enumerate(maximal, 1):
            r = len(owned & v)
            size += len(v)
            cost += r*len(v)
            overlap += r
            check(2*overlap <= 3*(h-1), "紧集前缀交叠过多")
            for k, (i, j) in enumerate(edges):
                if i in v and j in v and mask >> k & 1:
                    check(k not in used, "一条边被两个极大紧集收入")
                    used.add(k)
                    num += i in owned or j in owned
            owned.update(v)
            counts["前缀"] += 1
        check(len(used) == mask.bit_count(), "原图有边不在任何极大紧集")
        check(num <= cost and 2*cost <= 3*size <= 12*n, "单列边预算不符")
        counts["五点简单图"] += 1


def solve(matrix):
    # 每行最后一列是常数。前面有可逆的方阵。
    a = [list(map(F, row)) for row in matrix]
    for i in range(len(a)):
        p = next(j for j in range(i, len(a)) if a[j][i])
        a[p], a[i] = a[i], a[p]
        a[i] = [v/a[i][i] for v in a[i]]
        for j in range(len(a)):
            if j != i and a[j][i]:
                a[j] = [x-a[j][i]*y for x, y in zip(a[j], a[i])]
    return [row[-1] for row in a]


def two_lines(rng, n, counts):
    # 两条相交的直线作为坐标轴，实际高度有三项。两侧各用一组不同的基。
    true = [rng.sample(range(1, 10**8), n) for _ in range(3)]
    parts = []
    for side in (1, 2):
        base = [(0, 1)]
        order = list(range(2, n))
        rng.shuffle(order)
        old = [0, 1]
        for v in order:
            base.extend((u, v) for u in rng.sample(old, 2))
            old.append(v)
        mat = []
        for i, j in base:
            num = true[0][j]-true[0][i]
            den = true[side][i]-true[side][j]
            mat.append(coeff((den, num), n, i, j)+(0,))
        for k, value in ((0, 0), (1, 0), (2, side+1)):
            mat.append(tuple(int(i == k) for i in range(2*n))+(value,))
        parts.append(solve(mat))
    scale = parts[0][2]/parts[1][2]
    for i in range(n):
        check(parts[0][2*i] == scale*parts[1][2*i], "交点处的相对比例不一致")
    for i, j in combinations(range(n), 2):
        a, b, c = (row[i]-row[j] for row in true)
        h, v = parts
        x = h[2*i]-h[2*j]
        y = h[2*i+1]-h[2*j+1]
        z = scale*(v[2*i+1]-v[2*j+1])
        check(x*b == y*a and x*c == z*a, "两条直线未恢复共同仿射差")
        for _ in range(3):
            s, t, u, w = rng.sample(range(1, 60), 4)
            check((x+s*y+t*z)*(u*b+w*c) == (a+s*b+t*c)*(u*y+w*z), "新切片的交点没有恢复")
            counts["另线恢复"] += 1
    counts["两条基线"] += 1


def main():
    counts = Counter()
    rng = Random(196197)
    for _ in range(24):
        ranks(rng, counts)
    check(counts["相关子表"] >= 24*32, "未检出同标签对的三条切线必有关联")
    groups(counts)
    for n in range(3, 11):
        for _ in range(10):
            two_lines(rng, n, counts)
    print("换面点的联合秩和两线恢复核验通过")
    print("，".join(f"{k} {v}" for k, v in sorted(counts.items())))


if __name__ == "__main__":
    main()
