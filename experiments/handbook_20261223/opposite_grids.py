"""第 1644–1648 篇的有限复算。只检验离散恒等式、计数和逐点不等式。"""

from collections import Counter, defaultdict
from itertools import permutations, product
from math import isqrt
from random import Random


def levels(n, m, rng):
    """独立给每个间隙指定初次分开的层号。"""
    first = [0] + [rng.randrange(1, m + 1) for _ in range(n - 1)]
    return [[max(t for t in range(x + 1) if first[t] <= j)
             for x in range(n)] for j in range(m + 1)]


def separate(parts, a, b):
    return next(j for j, row in enumerate(parts) if row[a] != row[b])


def piece(p, z, xx, yy):
    i, a = p
    x, y = z
    j = separate(xx, i, x)
    h = separate(yy, a, y)
    return (j, h), (next(t for t in range(i + 1, x + 1) if xx[j][i] != xx[j][t]),
                    next(t for t in range(a + 1, y + 1) if yy[h][a] != yy[h][t]))


def depth(family, xy):
    x, y = xy
    return sum(w for (i, a), (u, v), w in family if i <= x <= u and a <= y <= v)


def check_grid(n, m, rng):
    xx = levels(n, m, rng)
    yy = levels(n, m, rng)
    all_points = list(product(range(n), repeat=2))
    targets = rng.sample(all_points, 2 * n)
    weights = {z: rng.randint(1, 25) for z in targets}
    layers = list(product(range(1, m + 1), repeat=2))
    family = {layer: [] for layer in layers}
    original = []
    for z in targets:
        if not min(z):
            continue
        for _ in range(rng.randrange(1, 9)):
            p = tuple(rng.randrange(v) for v in z)
            pos, point = piece(p, z, xx, yy)
            w = rng.randint(1, weights[z])
            family[pos].append((point, z, w))
            original.append((p, z, w))
    old_depth = {p: depth(original, p) for p in all_points}
    raw = {g: {p: depth(family[g], p) for p in all_points} for g in layers}
    for p in all_points:
        assert sum(raw[g][p] for g in layers) <= old_depth[p]

    def running(j, h):
        return {p: sum(raw[g][p] for g in layers if g[0] >= j and g[1] <= h)
                for p in all_points}

    def maximum(values, row, z):
        x, y = z
        return max(values[v, y] for v in range(row[x], x + 1))

    def cell(j, h, z):
        return xx[j][z[0]], yy[h][z[1]]

    counts = {(j, h): Counter() for j, h in product(range(m + 1), repeat=2)}
    for (j, h), tab in counts.items():
        for z in targets:
            tab[cell(j, h, z)] += weights[z]

    def mass(j, h, z):
        return counts[j, h][cell(j, h, z)]

    def bits(num, den):
        # 用整数二倍增长次数向上取整，不做浮点运算。
        return next(k for k in range(num.bit_length() + 1) if den << k >= num)

    increments = {z: {} for z in targets}
    costs = {z: {} for z in targets}
    pair_count = 0
    for j, h in layers:
        row = xx[j - 1]
        before = running(j + 1, h - 1)
        through = running(j, h)
        bridge = {z: maximum(before, row, z) for z in all_points}
        for x, y in all_points:
            if x > row[x]:
                assert bridge[x - 1, y] <= bridge[x, y]
            if y > yy[h - 1][y]:
                assert bridge[x, y - 1] >= bridge[x, y]
        for z in targets:
            old = maximum(before, xx[j], z)
            new = maximum(through, row, z)
            assert old <= bridge[z] <= new
            increments[z][j, h] = new - old
            total = mass(j - 1, h - 1, z)
            denom = max(mass(j, h - 1, z), mass(j - 1, h, z))
            costs[z][j, h] = bits(total, denom)
        for a, b in product(targets, repeat=2):
            if a[0] > b[0] or a[1] < b[1]:
                continue
            if cell(j - 1, h - 1, a) != cell(j - 1, h - 1, b):
                continue
            count = raw[j, h][a[0], b[1]]
            assert count <= maximum(through, row, b) - maximum(before, xx[j], a)
            assert count <= bridge[b] - bridge[a] + increments[a][j, h] + increments[b][j, h]
            pair_count += 1

    for z in targets:
        price = max(old_depth[x, z[1]] for x in range(z[0] + 1))
        right = {}
        for j, h in sorted(layers, key=lambda g: (-g[0], g[1])):
            left = max((t for (i, k), t in right.items() if i > j and k < h), default=0)
            right[j, h] = left + increments[z][j, h]
        assert max(right.values()) <= price
        best = defaultdict(int)
        for j, h in layers:
            best[j, h] = costs[z][j, h] + max(best[j - 1, h], best[j, h - 1])
        # 每步的向上取整另加不到一位，反链至多有 2m-1 项。
        assert best[m, m] <= bits(sum(weights.values()), weights[z]) + 2 * m
        charge = sum(increments[z][g] * costs[z][g] for g in layers)
        assert charge <= price * best[m, m]
    return pair_count, len(targets)


def check_row(perm, rng):
    n = len(perm)
    m = rng.randrange(2, 5)
    xx = levels(n + 1, m, rng)
    yy = levels(n + 1, m, rng)
    rows = defaultdict(dict)
    rank = {}
    for i, v in enumerate(perm, 1):
        z = i, v + 1
        layer, _ = piece((0, 0), z, xx, yy)
        rows[layer][z] = rng.randrange(1, 80)
        rank[z] = rng.randrange(m)
    keys = sorted(rows, key=lambda g: (g[0], -g[1]))
    w = {z: t for tab in rows.values() for z, t in tab.items()}
    comparable = sum(w[a] * w[b] for a, b in product(w, repeat=2)
                     if a[0] < b[0] and a[1] < b[1])
    quota = isqrt(comparable) + 1

    def ordered(a, b):
        return a[0] > b[0] and a[1] < b[1]

    for cur, g in enumerate(keys):
        for u in keys[cur + 1:]:
            a, b = rows[g], rows[u]
            if all(ordered(v, z) for v in a for z in b):
                continue
            order = sorted(a, key=lambda z: -z[1] if g[0] != u[0] else z[0])
            todo = quota
            for z in order:
                t = min(todo, a[z])
                todo -= t
                a[z] -= t
                if not a[z]:
                    del a[z]
                if not todo:
                    break
            conflicts = [z for z in b if any(not ordered(v, z) for v in a)]
            assert sum(b[z] for z in conflicts) * quota <= comparable
            for z in conflicts:
                del b[z]
    used = [g for g in keys if rows[g]]
    assert len(used) <= 2 * m - 1
    for i, g in enumerate(used):
        for u in used[i + 1:]:
            assert g[0] <= u[0] and g[1] >= u[1]
            assert all(ordered(v, z) for v in rows[g] for z in rows[u])
    previous = m - 1
    copies = 0
    for g in used:
        occupied = {rank[z] for z in rows[g]}
        copies += sum(level <= previous + 1 for level in occupied)
        previous = min(previous, min(occupied))
    assert copies <= 5 * m
    return copies


def verify_markers(lengths, spans):
    """缩短各位段后直接枚举外部设置和内部自由位。"""
    n = sum(lengths)
    words = list(product(range(2), repeat=n))
    chunks = []
    for word in words:
        start = 0
        row = []
        for size in lengths:
            row.append(''.join(map(str, word[start:start + size])))
            start += size
        chunks.append(row)

    def ordinate(row, level):
        return ''.join((row[j][::-1] + str(int(level == j))) if j >= level
                       else '0' * (len(row[j]) + 1) for j in reversed(range(len(row))))

    leaves = [ordinate(row, -1) for row in chunks]
    heads = [[ordinate(row, j) for row in chunks] for j in range(len(lengths))]
    total = 0
    offset = 0
    for j, (length, size) in enumerate(zip(lengths, spans)):
        high = [int(''.join(row[:j + 1]), 2) << (n - offset - length) for row in chunks]
        seen = set()
        for low in range(offset, offset + length - size + 1):
            cells = defaultdict(lambda: ([], []))
            for i, v in enumerate(words):
                if v[low] == v[low + size - 1]:
                    cells[v[:low] + v[low + size:]][v[low]].append(i)
            for a, b in cells.values():
                assert len(a) == len(b) == 1 << (size - 2)
                assert max(a) < min(high[z] for z in b)
                assert max(leaves[z] for z in a) < min(heads[j][z] for z in b)
                for i, z in product(a, b):
                    assert (i, z) not in seen
                    seen.add((i, z))
                end = sum(lengths[j + 1:]) + len(lengths) - 1 - j
                for k in range(j + 1, len(lengths)):
                    pos = sum(lengths[k:]) + len(lengths) - k
                    assert pos <= end
                    assert all(leaves[z][:pos] == leaves[a[0]][:pos] for z in a)
                    assert all(heads[j][z][:pos] == leaves[a[0]][:pos] for z in b)
                    assert leaves[a[0]][pos - 1] == '0' and heads[k][0][pos - 1] == '1'
        assert 16 * len(seen) == (length - size + 1) * (1 << (size + n))
        total += len(seen)
        offset += length
    return total


def main():
    rng = Random(1645)
    tests = [check_grid(9, 2 + i % 4, rng) for i in range(180)]
    print("独立网格数量、同格双探针数、逐点乘积检验数", len(tests),
          sum(p for p, _ in tests), sum(t for _, t in tests))
    copies = [check_row(perm, rng) for n in range(1, 8) for perm in permutations(range(n))]
    print("排列行数、普通层档复制量", len(copies), sum(copies))
    triples = [((4, 3, 2), (4, 3, 2)), ((5, 4), (3, 2)), ((3, 3, 3, 2), (3, 3, 2, 2))]
    print("分隔位缩小实例总边数", sum(verify_markers(a, b) for a, b in triples))
    for stages in range(2, 101):
        width = 1 << (60 * stages)
        c = width << (stages + 2)
        for j in range(1, stages + 1):
            d = width << j
            length = stages + 2 - j
            assert d << length == c
            assert d - length + 1 >= d // 2
            assert sum(width << i for i in range(1, j + 1)) + stages + 1 + 2 * width <= 4 * d
    print("大参数整数系数核验完成，档数从 2 到 100。")


if __name__ == "__main__":
    main()
