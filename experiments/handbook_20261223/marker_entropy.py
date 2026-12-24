"""复算笔记 1447 至 1450 的中间状态、反向输出、条件熵与前缀计数。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import prod
from random import Random


def subsets(pts, start=1):
    for size in range(start, len(pts) + 1):
        yield from combinations(pts, size)


def other(a, i):
    return a[:i] + a[i + 1:]


def cut_edges(edges, prob, tau, delta):
    """分别计算输出重数和两端步号的交，并逐项对照删除代价。"""
    total = Counter()
    starts = {u for u, i, v in edges}
    for u, i, v in edges:
        total[2 * u - v] += prob[i]
    high = {y for y in total if total[y] > tau}
    assert tau * len(high) <= len(starts)
    left = {edge for edge in edges if 2 * edge[0] - edge[2] not in high}
    p, q = {}, {}
    for u, i, v in left:
        p.setdefault(u, set()).add(i)
        q.setdefault(v, set()).add(i)

    def mass(indices):
        return sum(prob[i] for i in indices)

    overlap = sum(prob[i] * mass(p[u] & q[v]) for u, i, v in left)
    assert overlap <= len(starts) * tau
    bad = {(u, i, v) for u, i, v in left if mass(p[u]) + mass(q[v]) > 1 + delta}
    assert delta * sum(prob[i] for u, i, v in bad) <= overlap
    good = left - bad
    for u, i, v in good:
        assert 27 * mass(p[u]) * mass(q[v]) ** 2 <= 4 * (1 + delta) ** 3
    return high, bad, good


def check_single():
    checked = 0
    for shifts in ((0, 1, 3), (1, 1, -1)):
        all_edges = [(u, i, u - x) for u in range(3) for i, x in enumerate(shifts)]
        for edges in subsets(all_edges):
            for weights in ((1, 1, 1), (1, 2, 5)):
                probs = [F(v, sum(weights)) for v in weights]
                for tau, delta in ((F(1, 2), F(1, 3)), (F(3, 4), F(1, 5)), (F(3, 2), F(1, 4))):
                    cut_edges(set(edges), probs, tau, delta)
                    checked += 1
    print("不同标号可共用平移量的加权删除", checked)


def path(x, word, shifts):
    for j, b in enumerate(word):
        y = x - shifts[j][b]
        yield x, b, y
        x = y


def check_paths():
    rng = Random(1447)
    checked = exits = traced = 0
    for shifts in (((0, 2), (1, 1, -2)), ((1, 2), (-1, 0), (0, 3))):
        box = list(product(*(range(len(x)) for x in shifts)))
        for labels in subsets(box):
            n = len(labels)
            starts = {x for x in range(-4, 5) if rng.randrange(3)}
            ends = set(range(-6, 7, 2))
            theta, tau, delta = F(2, 5), F(3, 4), F(1, 4)
            mass = {x: F(1) for x in starts}
            probs = []
            tables = [starts]
            drop = set()
            filters = []
            for j in range(len(shifts)):
                counts = Counter(a[j] for a in labels)
                prob = {i: F(k, n) for i, k in counts.items()}
                probs.append(prob)
                arrival = Counter()
                for x, value in mass.items():
                    for i in counts:
                        arrival[x - shifts[j][i]] += value * prob[i]
                if j + 1 < len(shifts):
                    mass = {x: y for x, y in arrival.items() if y >= theta}
                    assert len(mass) * theta <= len(starts)
                    tables.append(set(mass))
                    exits += len(arrival) - len(mass)
                else:
                    tables.append(ends)
                edges = {(x, i, x - shifts[j][i]) for x in tables[j] for i in counts
                         if x - shifts[j][i] in tables[j + 1]}
                high, bad, good = cut_edges(edges, prob, tau, delta)
                filters.append(edges - good)
                first, second = set(), set()
                for a in labels:
                    arr = [shifts[jj][z] for jj, z in enumerate(a)]
                    extra = 2 * sum(arr[:j]) + sum(arr[j + 1:])
                    first.update(y + extra for y in high)
                    second.update(2 * u - v + extra for u, i, v in bad if i == a[j])
                contexts = len({other(a, j) for a in labels})
                assert len(first) * theta * tau <= len(starts) * contexts
                assert len(second) * theta * delta <= len(starts) * n * tau
                drop.update(first | second)
            for x, a in product(starts, labels):
                edges = list(path(x, a, shifts))
                v = edges[-1][2]
                if v not in ends:
                    continue
                for j, (p, i, t) in enumerate(edges):
                    others = 2 * (x - p) + (t - v)
                    assert 2 * p - t + others == 2 * x - v
                    if (p, i, t) in filters[j]:
                        assert 2 * x - v in drop
                    traced += 1

            # 直接枚举乘积分布。每一个首次离开层同时检查列和与行和。
            col, row = Counter(), Counter()
            for x, a in product(starts, product(*(p.keys() for p in probs))):
                weight = prod(p[i] for p, i in zip(probs, a))
                for j, (_, _, v) in enumerate(path(x, a, shifts)):
                    if v not in tables[j + 1]:
                        if j + 1 < len(tables) - 1:
                            col[j, x] += weight
                            row[j, v] += weight
                        break
            assert all(v <= 1 for v in col.values())
            assert all(v < theta for v in row.values())
            checked += 1
    assert exits > 0
    print("整步样本、离开中间表的状态、反向输出还原", checked, exits, traced)


def entropy_power(labels):
    """用整数和分数表示二的熵次方，指数统一乘元组数。"""
    n = len(labels)
    return F(n ** n, prod(v ** v for v in Counter(labels).values()))


def dependence(labels):
    size = len(labels[0])
    total = entropy_power(labels)
    return prod(entropy_power([other(a, j) for a in labels])
                for j in range(size)) / total ** (size - 1)


def check_entropy():
    cells = splits = bounds = 0
    for dims in ((2, 3), (2, 2, 2), (3, 3)):
        for labels in subsets(list(product(*(range(m) for m in dims)))):
            n = len(labels)
            joint = dependence(labels)
            sizes = [F(n, len({other(a, j) for a in labels})) for j in range(len(dims))]
            assert 1 <= joint <= (n / prod(sizes)) ** n
            assert min(sizes) >= F(n * min(dims), prod(dims))
            cells += 1
            for j, length in enumerate(dims):
                context = [other(a, j) for a in labels]
                sizes0 = Counter(context)
                for group in subsets(range(length)):
                    flags = [int(a[j] in group) for a in labels]
                    s = sum(flags)
                    if s in (0, n):
                        continue
                    children = [[a for a, flag in zip(labels, flags) if flag == side]
                                for side in (0, 1)]
                    for child in children:
                        for t, avg in enumerate(sizes):
                            assert F(len(child), len({other(a, t) for a in child})) >= F(len(child), n) * avg
                    drop = joint / prod(dependence(child) for child in children)
                    info = (entropy_power(flags) * entropy_power(context)
                            / entropy_power(list(zip(flags, context))))
                    assert drop == info and info >= 1
                    splits += 1

                    # 固定单坐标事件后，另一侧取正偏差之和即可达到最大协方差。
                    masses = Counter(z for z, flag in zip(context, flags) if flag)
                    d = sum(max(n * masses[z] - s * count, 0) for z, count in sizes0.items())
                    cov = F(d, n * n)
                    brute = max(abs(F(sum(masses[z] for z in part), n)
                                    - F(s * sum(sizes0[z] for z in part), n * n))
                                for part in subsets(list(sizes0), 0))
                    assert cov == brute
                    power = 2 * n * cov ** 2
                    assert drop ** power.denominator >= 2 ** power.numerator
                    bounds += 1
    print("条件熵表、单坐标分割、协方差平方下界", cells, splits, bounds)


def check_prefix():
    total = 0
    for sizes, width in (((2, 3), 2), ((3, 3, 2), 1), ((5, 2), 2)):
        offset, groups, words = 0, [], []
        for size in sizes:
            for _ in range(width):
                powers = [3 ** (offset + t) for t in range(size)]
                offset += size
                weight = (size - 2) // 3 + 1
                groups.append(powers)
                words.append([(sum(block), a) for block in combinations(powers, weight) for a in block])
        capacity = [set() for _ in range(len(sizes) + 1)]
        outputs = set()
        for record in product(*words):
            z = sum(t for t, a in record)
            capacity[0].add(z)
            acc = 0
            for i in range(len(sizes)):
                acc += sum(a for t, a in record[width * i:width * (i + 1)])
                capacity[i + 1].add(z - acc)
            assert z + acc not in outputs
            outputs.add(z + acc)
            for j in range(len(record)):
                prefix = sum(a for t, a in record[:j])
                step = record[j][1]
                tail = sum(a for t, a in record[j + 1:])
                new = z - prefix + step
                assert new + tail == z + acc - 2 * prefix
                assert new - tail == z - acc + 2 * step
            total += 1
        assert all(len(later) <= len(earlier) for earlier, later in zip(capacity, capacity[1:]))
        ratio = F(len(outputs) ** 3,
                  prod(map(len, groups)) ** 3 * len(capacity[0]) * len(capacity[-1]) ** 2)
        expected = F(1)
        for row in groups:
            size = len(row)
            w = (size - 2) // 3
            expected *= F((w + 1) * (size - w) ** 2, size ** 3)
        assert ratio == expected
    print("三进制前缀、两端容量和首次例外重编码", total)


if __name__ == "__main__":
    check_single()
    check_paths()
    check_entropy()
    check_prefix()
