"""核验块内重抽的熵差、三个读数的消去、实数项分组和短和抽样。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import lcm, prod
from random import Random


def resample(matrix, blocks):
    n = len(matrix)
    changed = [row.copy() for row in matrix]
    for row in changed:
        for block in blocks:
            v = sum(row[t] for t in block) / len(block)
            for t in block:
                row[t] = v
    assert all(sum(row) == 1 for row in changed)
    assert all(sum(row[t] for row in changed) == 1 for t in range(n))
    return changed


def check_entropy():
    """对数恒等式清分母后逐行核对整数乘积，含互不交换的分划。"""
    patterns = [
        ((0, 1), (2, 3), (4,)),
        ((0,), (1, 2), (3, 4)),
        ((0, 1, 2), (3,), (4,)),
        ((0, 3), (1, 2, 4)),
        ((0,), (1,), (2,), (3,), (4,)),
    ]
    unit = [[Q(x == y) for y in range(5)] for x in range(5)]
    count = strict = 0
    for h in range(4):
        for path in product(patterns, repeat=h):
            matrix = unit
            for step in path:
                matrix = resample(matrix, step)
            for branch in patterns:
                new = resample(matrix, branch)
                for first, second in zip(matrix, new):
                    base = lcm(*(p.denominator for p in first+second))
                    a = [int(p*base) for p in first]
                    b = [int(p*base) for p in second]
                    assert all(sum(a[t] for t in block) == sum(b[t] for t in block)
                               for block in branch)
                    assert all(b[t] for t in range(5) if a[t])
                    before = prod(x**x for x in a)
                    after = prod(y**y for y in b)
                    conditional = prod(y**x for x, y in zip(a, b))
                    assert before >= after == conditional
                    assert (before == after) == (a == b)
                    count += 1
                    strict += before > after
    return count, strict


def add(x, y):
    return tuple(a+b for a, b in zip(x, y))


def minus(x, y):
    return tuple(a-b for a, b in zip(x, y))


def scale(c, x):
    return tuple(c*a for a in x)


def recover():
    """允许待求方向在两条参考线的平面内、平面外或等于参考方向。"""
    rng = Random(1980)
    directions = [(1, 2, 0), (2, 1, 0), (3, 3, 0), (-2, 0, 1), (0, 0, 1)]
    trials = 0
    for j, k in combinations(directions, 2):
        d, e = next((r, s) for r, s in combinations(range(3), 2)
                    if j[r]*k[s] != j[s]*k[r])

        def project(z):
            return scale(Q(z[d]*k[e]-z[e]*k[d], j[d]*k[e]-j[e]*k[d]), j)
        assert project(j) == j and project(k) == (0, 0, 0)
        for i in directions:
            for _ in range(12):
                def vec():
                    return tuple(rng.randrange(-8, 9) for _ in range(3))
                shifts = [vec() for _ in range(3)]
                rows = []
                for _ in range(2):
                    shared = vec()
                    times = vec()
                    entries = [minus(minus(scale(t, v), shared), off)
                               for t, v, off in zip(times, (i, j, k), shifts)]
                    rows.append((times, entries))
                a, b, c = [minus(x, y) for x, y in zip(rows[0][1], rows[1][1])]
                result = minus(minus(a, minus(b, project(b))), project(c))
                assert result == scale(rows[0][0][0]-rows[1][0][0], i)
                trials += 1
    return trials


def check_groups():
    """形式变量按编号分组，同组可有三个相依的实方向。"""
    directions = [(1, 0), (0, 1), (1, 1)]
    atoms = [(t, scale(sign, d)) for sign, t, d in product((-1, 1), range(3), directions)]
    count = canceled = 0
    for n in range(5):
        for word in product(atoms, repeat=n):
            coeff = [(0, 0)]*3
            for t, v in word:
                coeff[t] = add(coeff[t], v)
            allowed = {t for t, v in enumerate(coeff) if v != (0, 0)}
            kept = [(t, v) for t, v in word if t in allowed]
            assert len(allowed) <= n
            verified = [(0, 0)]*3
            for t, v in kept:
                verified[t] = add(verified[t], v)
            assert verified == coeff
            canceled += len(kept) < n
            count += 1
    return count, canceled


def check_sample():
    """在多重表示的整数表上验证抽样要求及按原符号取子字的递归。"""
    atoms = [1, 2, 3, 4, 5, 6, 7, 9, 11]
    letters = [(i, s) for i in range(len(atoms)) for s in (-1, 1)]
    length = 3
    reps = defaultdict(list)
    total = 0
    for r in range(length+1):
        for word in product(letters, repeat=r):
            value = sum(atoms[i]*s for i, s in word)
            for h in range(r, length+1):
                reps[value, h].append(word)
            total += 1

    def support(word):
        return {i for i, _ in word}

    requirements, covers = [], {}
    for key, rows in reps.items():
        if key[0] == 0:
            continue
        family = []
        occupied = set()
        for word in rows:
            current = support(word)
            if current.isdisjoint(occupied):
                family.append(current)
                occupied.update(current)
        if len(family) >= 3:
            requirements.append(family)
        else:
            covers[key] = occupied
            assert all(support(word) & occupied for word in rows)
    sample = next(set(choice) for size in range(len(atoms)+1)
                  for choice in combinations(range(len(atoms)), size)
                  if all(any(row <= set(choice) for row in family)
                         for family in requirements))
    assert 0 < len(sample) < len(atoms)
    short = {key for key, rows in reps.items() if any(support(w) <= sample for w in rows)}
    allowed = {}

    def descend(value, h):
        if (value, h) in short:
            return set()
        here = covers.get((value, h), set())
        return here.union(*(descend(value-s*atoms[i], h-1)
                            for i in here for s in (-1, 1)))
    records = Counter()
    for (value, h), rows in reps.items():
        if h != length:
            continue
        allowed[value] = descend(value, length)
        for word in rows:
            now = value
            rest = list(word)
            used = []
            while (now, length-len(used)) not in short:
                cover = covers[now, length-len(used)]
                chosen = next(x for x in rest if x[0] in cover)
                rest.remove(chosen)
                used.append(chosen)
                i, s = chosen
                now -= s*atoms[i]
            assert support(used) <= allowed[value]
            assert now == sum(s*atoms[i] for i, s in rest)
            records[len(used)] += 1
    assert sum(records.values()) == total and records[0] and records[1] and records[2]
    return len(requirements), len(sample), total


if __name__ == "__main__":
    n, strict = check_entropy()
    print(f"重抽分布的整数乘积恒等式 {n} 组，其中熵严格增加 {strict} 组。")
    print(f"共用读数和三个偏移的消去 {recover()} 组。")
    n, canceled = check_groups()
    print(f"形式扰动的分组 {n} 个字，其中 {canceled} 个字删去整组。")
    families, size, total = check_sample()
    print(f"不交表示抽样 {families} 批，选 {size} 项，逐字验证 {total} 份原符号子字。")
