"""核对两侧切分的费用、编号传播、双次数代表和有限展开的共同核。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import comb, factorial


def check_cut():
    count = 0
    for r, s, u, v, a, b in product((1, 2, 5, 7), (1, 3, 4, 6), (7, 16), (9, 31),
                                    (1, 3, 20), (2, 4, 17)):
        j = min(r * s**2, r**2 * s)
        assert j * max(r, s) == r**2 * s**2
        left, right = Q(u, r), Q(v, s)
        for level in (1, 2):
            value = min(left * a, right * b) / (left * right) ** level
            cap = Q(u * a + v * b, (u * v) ** level)
            assert value / j <= cap / (r * s) ** (2 - level)
        count += 1
    return count


def check_labels():
    # 在小图上枚举保留的编号，检验每号重复出现时的重数上界。
    graph = ({0, 1, 3}, {0, 1, 2, 4}, {1, 2, 5}, {0, 2, 3, 5}, {2, 3, 4}, {0, 3, 4, 5})
    adj = [set(6 + x for x in row) for row in graph]
    adj += [{i for i, row in enumerate(graph) if x in row} for x in range(6)]
    groups = ({0, 6, 8}, {1, 2, 11}, {3, 4, 7}, {5, 9, 10})
    count = 0
    for k, l in product(range(1, 5), repeat=2):
        thresholds = [k] * 6 + [l] * 6

        def arrive(known):
            return known | {p for p in range(12) if len(adj[p] & known) >= thresholds[p]}

        def reach(known, time):
            for _ in range(time):
                known = arrive(known)
            return known

        for time in range(5):
            known = [reach(seed, time) for seed in groups]
            for v in range(12):
                missing = [j for j in range(len(groups)) if v not in known[j]]
                if any(v in arrive(known[j]) for j in missing):
                    continue
                carried = {}
                for z in sorted(adj[v]):
                    possible = [j for j in missing if z in known[j]]
                    if possible:
                        j = possible[-1]
                        carried[j] = carried.get(j, 0) + 1
                assert all(t < thresholds[v] for t in carried.values())
                for num in range(5):
                    for kept in combinations(range(4), num):
                        seed = set().union(*(groups[j] for j in kept))
                        assert len(adj[v] & reach(seed, time)) >= sum(carried.get(j, 0) for j in kept)
                        count += 1
    return count


def rank(rows):
    pivots = {}
    for row in rows:
        row = list(map(Q, row))
        for i in range(len(row)):
            a = row[i]
            if not a:
                continue
            if i not in pivots:
                pivots[i] = [x / a for x in row]
                break
            row = [x - a * y for x, y in zip(row, pivots[i])]
    return len(pivots)


def check_jets():
    cases = 0
    for d, e in product(range(6), repeat=2):
        total = 0
        for p, q in product(range(d + e + 4), repeat=2):
            h, a, b = min(p, q), max(q - e, 0), max(p - d, 0)
            rows = []
            for i in range(h + 1):
                if q - i > e:
                    weight = factorial(q - i) // factorial(q - i - e - 1)
                    rows.append([weight * int(j == i) for j in range(h + 1)])
                if p - i > d:
                    weight = factorial(p - i) // factorial(p - i - d - 1)
                    rows.append([weight * comb(j, i) for j in range(h + 1)])
            dim = h + 1 - rank(rows)
            assert dim == max(0, h + 1 - a - b)
            assert p + q <= 2 * (d + e) or dim == 0
            for j in range(dim):
                basis = [0] * (h + 1)
                for i in range(b + 1):
                    basis[a + j + i] = (-1) ** (b - i) * comb(b, i)
                assert all(sum(x * y for x, y in zip(basis, z)) == 0 for z in rows)
                assert min(p - a - b - j, q - a - b - j) >= 0
            total += dim
            cases += 1
        assert 2 * total == (d + 1) * (e + 1) * (d + e + 2)
        reps = sum((d + 1) * (e + 1 - j) for j in range(1, e + 1))
        assert total == reps + comb(d + 2, 2) * (e + 1)
    return cases


def check_sizes():
    count = 0
    for d, e, mult in product(range(20), range(20), (1, 2, 5)):
        t = min(d + 1, e + 1) * mult
        a, b = 2 * (d + 1) * t, 2 * (e + 1) * t
        terms = (a + 1) * (b + 1) * (a + b + 2) * (t + 1) ** 2 // 2
        assert 4 * terms >= mult * a**2 * b**2
        count += 1
    return count


def check_implicit():
    # 直接在有理多项式环里递推。代入预给的简单根后与逐阶导数比较。
    def add(*polys):
        z = {}
        for f in polys:
            for key, x in f.items():
                z[key] = z.get(key, 0) + x
        return {k: v for k, v in z.items() if v}

    def mul(*polys):
        result = {(0, 0): 1}
        for f in polys:
            nxt = {}
            for (i, j), x in result.items():
                for (k, l), y in f.items():
                    key = (i + k, j + l)
                    nxt[key] = nxt.get(key, 0) + x * y
            result = {k: v for k, v in nxt.items() if v}
        return result

    def scale(f, a):
        return {key: x * a for key, x in f.items()}

    def deriv(f, slot=0):
        z = {}
        for (i, j), x in f.items():
            if slot == 0 and i:
                z[i - 1, j] = x * i
            if slot == 1 and j:
                z[i, j - 1] = x * j
        return z

    def at(f, t, z=0):
        return sum(x * t**i * z**j for (i, j), x in f.items())

    cases = 0
    for gap in (1, Q(1, 10**60)):
        root = {(0, 0): 3, (1, 0): -1, (3, 0): 2, (6, 0): 5}
        other = add(root, {(0, 0): gap, (1, 0): gap})
        variable = {(0, 1): 1}
        h = mul(add(variable, scale(root, -1)), add(variable, scale(other, -1)))
        a, dh = deriv(h, 1), deriv(h)
        f, b, g = scale(dh, -1), 1, deriv(root)
        for order in range(1, 6):
            for t in (0, 1, 2):
                z = at(root, t)
                assert at(a, t, z) and at(f, t, z) == at(g, t) * at(a, t, z)**b
                cases += 1
            f = add(mul(a, a, deriv(f)), scale(mul(a, dh, deriv(f, 1)), -1),
                    scale(mul(f, a, deriv(a)), -b), scale(mul(f, dh, deriv(a, 1)), b))
            g, b = deriv(g), b + 2
    return cases


if __name__ == "__main__":
    cuts, labels = check_cut(), check_labels()
    jets, sizes = check_jets(), check_sizes()
    print(f"双侧费用 {cuts} 组，编号与传播 {labels} 组，有限展开 {jets} 块，双读数项数 {sizes} 组，隐函数导数 {check_implicit()} 组，全部通过。")
