"""用整数权重检查相对的中位数区域、逐列延后和价格门槛的证明。"""

from collections import defaultdict
from itertools import permutations, product
from random import Random


def depth(rows):
    """行中只存非零的闭矩形，返回整格点深度。"""
    result = defaultdict(int)
    for (x, y), (u, v), weight in rows:
        assert x <= u and y <= v
        for i in range(x, u + 1):
            for j in range(y, v + 1):
                result[i, j] += weight
    return result


def horizontal_max(values, z):
    return max(values.get((i, z[1]), 0) for i in range(z[0] + 1))


def median(data, axis):
    acc = 0
    total = sum(w for _, w in data)
    for target, weight in sorted(data, key=lambda a: a[0][axis]):
        acc += weight
        if acc * 2 >= total:
            return target[axis]
    raise AssertionError("目标列表为空")


def minimum(z, v):
    return min(z[0], v[0]), min(z[1], v[1])


def opposite_quadrants():
    rng = Random(1547)
    counts = [0, 0, 0]
    for _ in range(1400):
        atoms = [(rng.randrange(8), rng.randrange(8)) for _ in range(rng.randrange(2, 12))]
        v = [rng.randrange(1, 9) for _ in atoms]
        tests = []
        for _ in range(rng.randrange(1, 14)):
            p = rng.randrange(6), rng.randrange(6)
            r = [rng.randrange(1 + m) if minimum(z, p) == p else 0 for z, m in zip(atoms, v)]
            if sum(r) > 0:
                tests.append((p, rng.randrange(1, 7), r))
        if not tests:
            continue
        rows = [(p, z, m * w) for p, m, r in tests for z, w in zip(atoms, r) if w]
        values = depth(rows)
        # 两倍的对偶价格，逐项压到仍然可行的最小值。
        b = [max(values.values()) for _ in atoms]
        order = list(range(len(atoms)))
        rng.shuffle(order)
        for i in order:
            b[i] = max([values[atoms[i]]] + [
                2 * values[minimum(atoms[i], z)] - b[j]
                for j, z in enumerate(atoms) if i != j])
        for i, z in enumerate(atoms):
            assert all(b[i] + b[j] >= 2 * values[minimum(z, u)] for j, u in enumerate(atoms))
        comp = 0
        pieces = [[], []]
        for p, m, r in tests:
            total = sum(r)
            data = list(zip(atoms, r))
            x, y = (median(data, k) for k in range(2))
            nw = [i for i, (u, w) in enumerate(atoms) if p[0] <= u <= x and w >= y]
            se = [i for i, (u, w) in enumerate(atoms) if p[1] <= w <= y and u >= x]
            comparable = sum(r[i] * r[j] for i, z in enumerate(atoms)
                             for j, u in enumerate(atoms) if minimum(z, u) == z)
            comp += m * comparable
            if min(sum(r[i] for i in region) for region in [nw, se]) * 4 < total:
                assert comparable * 16 >= total ** 2
                counts[2] += 1
                continue
            witness = min(nw + se, key=b.__getitem__)
            side = int(witness not in nw)
            counts[side] += 1
            targets = se if not side else nw
            assert sum(r[i] for i in targets) * 4 >= total
            source = (x, p[1]) if not side else (y, p[0])
            for i in targets:
                if r[i]:
                    target = atoms[i] if not side else atoms[i][::-1]
                    pieces[side].append((source, target, m * r[i]))
        assert comp <= sum(m * values[z] for m, z in zip(v, atoms))
        for side, piece in enumerate(pieces):
            moved = depth(piece)
            for j, z in enumerate(atoms):
                assert horizontal_max(moved, z if not side else z[::-1]) <= b[j]
    assert min(counts) > 0
    return counts


def release():
    number = 0
    for n in range(1, 6):
        for y in permutations(range(n)):
            for coupling in permutations(range(n)):
                q = [[0] * n for _ in range(n)]
                earlier = []
                for i, j in enumerate(coupling):
                    col = i if y[i] <= y[j] else j
                    earlier.append((max(i, j), y[col]))
                    q[max(i, j)][col] += 1
                for j in range(n):
                    assert sum(q[t][j] for t in range(j)) == 0
                    q[j][j] += 2 - sum(q[t][j] for t in range(j, n))
                    assert q[j][j] >= 0 and sum(q[t][j] for t in range(n)) == 2
                got = defaultdict(int)
                for t, j in product(range(n), repeat=2):
                    got[t, y[j]] += q[t][j]
                for v in earlier:
                    got[v] -= 1
                    assert got[v] >= 0
                number += 1
    return number


def price_thresholds():
    rng = Random(1548)
    count = copies = 0
    for _ in range(650):
        n = rng.randrange(2, 17)
        y = rng.sample(range(n), n)
        v = [rng.randrange(1, 15) for _ in y]
        tests = []
        for _ in range(17):
            t, a = rng.randrange(n), rng.randrange(n)
            r = [rng.randrange(1 + v[i]) if i <= t and a <= y[i] else 0 for i in range(n)]
            if sum(r):
                tests.append((t, a, r, rng.randrange(1, 10)))
        if not tests:
            continue
        rows = [((i, a), (t, y[i]), m * r[i]) for t, a, r, m in tests
                for i in range(n) if r[i]]
        depths = depth(rows)
        b = [max(depths[t, y[i]] for t in range(i, n)) for i in range(n)]
        slots = [sorted(set([i] + [rng.randrange(i, n) for _ in range(4)])) for i in range(n)]
        levels = defaultdict(list)
        for t, a, r, m in tests:
            ref = rng.choice([b[i] for i in range(n) if r[i]])
            top = 1 << (ref - 1).bit_length()
            for i, w in enumerate(r):
                if not w or b[i] < ref:
                    continue
                for u in slots[i]:
                    if u > t:
                        break
                    if not any(a <= y[j] <= y[i] and b[j] <= ref for j in range(u + 1)):
                        continue
                    ordinate = max(y[j] for j in range(u + 1) if y[j] <= y[i] and b[j] <= top)
                    assert a <= ordinate <= y[i] and w <= v[i]
                    levels[top].append(((u, a), (t, ordinate), m * w))
                    copies += 1
                    break
        for top, selected in levels.items():
            assert max(depth(selected).values()) <= top
            count += 1
        assert sum(top * sum(v[i] for i in range(n) if b[i] * 2 > top)
                   for top in levels) <= 4 * sum(d * c for d, c in zip(b, v))
        for i in range(n):
            for u in slots[i]:
                weight = sum(m * r[i] * sum(r[j] for j in range(u + 1) if y[j] >= y[i])
                             for t, a, r, m in tests if u <= t)
                assert weight <= v[i] * b[i]
    return count, copies


def main():
    if not __debug__:
        raise RuntimeError("请启用断言")
    print("中位数西北、东南和可比区域的行数", opposite_quadrants())
    print("排列耦合改为逐列延后的完整比对数", release())
    print("价格门槛下的分档数、缩短后的矩形数", price_thresholds())
    print("有限核验不代替一般证明。")


if __name__ == "__main__":
    main()
