"""复算笔记 1398 至 1403 中的有限读数、区间和分离比较。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from bisect import bisect_left
from random import Random


def radix(n, h):
    b = 2
    while b ** h < n:
        b += 1
    return b


def pieces(left, right, b):
    size = right - left
    for j in range(b):
        a = left + size * j // b
        c = left + size * (j + 1) // b
        if c > a:
            yield a, c


def line_lists():
    checks = 0
    for n in (2, 3, 7, 17, 51, 79):
        xs = sorted({Q((1 << (i * i + 2)) * (-1) ** i, i + 2)
                     for i in range(n)})
        assert len(xs) == n
        queries = xs + [Q(-1), Q(0), Q(1), xs[0] - 1, xs[-1] + 1]
        queries += [(x + z) / 2 for x, z in zip(xs, xs[1:])]
        for k in range(1, 7):
            b = radix(n, k)
            rows = [{Q(1)} for _ in xs]
            nodes = {(0, n)}
            for _ in range(k - 1):
                nodes = {child for l, r in nodes for child in pieces(l, r, b)}
                for l, r in nodes:
                    for i in range(l, r):
                        d = min(xs[i] - xs[l], xs[r - 1] - xs[i])
                        if d:
                            rows[i].add(d)
            assert max(map(len, rows)) <= k
            for y in queries:
                values = {Q(1)}
                path = (0, n)
                for _ in range(k - 1):
                    if path is None:
                        break
                    node, path = path, None
                    for l, r in pieces(*node, b):
                        a, z = xs[l], xs[r - 1]
                        if a <= y <= z:
                            assert path is None
                            path = l, r
                        else:
                            values.update((min(abs(a - y), abs(z - y)), z - a))
                if path:
                    l, r = path
                    assert r - l <= b
                    values.update(abs(x - y) for x in xs[l:r])
                values.discard(0)
                assert len(values) <= 1 + 2 * (k - 1) * b + b
                vals = sorted(values)
                for x, factors in zip(xs, rows):
                    if x == y:
                        continue
                    gap = abs(x - y)
                    for factor in factors:
                        j = bisect_left(vals, gap / (2 * factor))
                        if j < len(vals) and factor * vals[j] <= 2 * gap:
                            break
                    else:
                        raise AssertionError("二秩读数失败")
                    checks += 1
    return checks


def separated_exponents():
    # 每个候选冲突环各取一次边标号，枚举更大的全部带符号子集。
    checked = 0
    for b in range(2, 12):
        e = 3
        step = 2 * b * e + 5
        weights = [step << j for j in range(b - 1)]
        for signs in product((-1, 0, 1), repeat=b - 1):
            if any(signs):
                assert abs(sum(x * y for x, y in zip(weights, signs))) > 2 * b * e
                checked += 1
    # 直接用整数共同分母检验两层、三层树的全部叶子。
    terms = 0
    for b, depth in ((2, 2), (2, 3), (3, 2)):
        step = 2 * b * 3 + 5
        code = {}
        for j in range(1, depth + 1):
            for p in product(range(b), repeat=j):
                code[p] = step << len(code)
        upper = max(code.values())
        one = 1 << upper
        nums = {}
        for p in product(range(b), repeat=depth):
            nums[p] = one + sum(1 << (upper - code[p[:j]])
                                for j in range(1, depth + 1))
            assert one < nums[p] < 2 * one
        for p, q in combinations(nums, 2):
            j = next(i for i in range(depth) if p[i] != q[i])
            expected = 1 << (upper - code[p[:j + 1]])
            assert expected <= 2 * abs(nums[p] - nums[q]) <= 4 * expected
            terms += 1
    return checked, terms


def interval_family(n, h):
    b = radix(n, h)
    family = {(j, j + 1) for j in range(n)}

    def binary(children):
        for a, c in children:
            family.add((children[0][0], c))
            family.add((a, children[-1][1]))
        if len(children) > 1:
            mid = len(children) // 2
            binary(children[:mid])
            binary(children[mid:])

    def split(left, right, d):
        if right == left + 1:
            return
        assert d < h
        children = list(pieces(left, right, b))
        binary(children)
        for a, c in children:
            split(a, c, d + 1)

    split(0, n, 0)
    usage = Counter(i for left, right in family for i in range(left, right))
    assert max(usage.values()) <= 1 + 8 * b * h
    return family


def cover_intervals():
    checked = 0
    for h in range(1, 7):
        for n in list(range(1, 46)) + [64, 95, 121]:
            family = interval_family(n, h)
            ends = [[] for _ in range(n)]
            for l, r in family:
                ends[l].append(r)
            for start in range(n):
                best = [n + 1] * (n + 1)
                best[start] = 0
                for left in range(start, n):
                    for right in ends[left]:
                        best[right] = min(best[right], best[left] + 1)
                assert max(best[start:]) <= 2 * h + 1
                checked += n - start
    return checked


def ordered_differences():
    # 离散积分生成正权差分，零项和短区间一并处理。
    rng = Random(1402)
    checks = 0
    for r in range(1, 8):
        n = 22
        weights = [[rng.randrange(1, 11) for _ in range(n - j - 1)]
                   for j in range(r - 1)]
        for _ in range(120):
            table = [[rng.randrange(-2, 3)] * (n - r + 1)]
            for j in reversed(range(r - 1)):
                row = [rng.randrange(-5000, 5001) if rng.randrange(3) else 0]
                for w, val in zip(weights[j], table[0]):
                    row.append(row[-1] + w * val)
                table.insert(0, row)
            cuts = {0, n}
            for j, row in enumerate(table):
                nz = [i for i, z in enumerate(row) if z]
                change = [i + 1 for i, k in zip(nz, nz[1:]) if row[i] * row[k] < 0]
                assert len(change) <= r - 1 - j
                cuts.update(change)
            borders = sorted(cuts)
            for a, c in zip(borders, borders[1:]):
                left = rng.randrange(a, c)
                right = rng.randrange(left + 1, c + 1)
                for l, u in ((a, c), (left, right)):
                    levels = min(u - l, r)
                    for j in reversed(range(levels)):
                        row = table[j][l:u - j]
                        assert min(row) >= 0 or max(row) <= 0
                        rev = abs(row[0]) > abs(row[-1])
                        vec = [0] * r
                        vec[j] = abs(row[-1] if rev else row[0])
                        contributions = [vec[:]]
                        if j + 1 < levels:
                            indices = list(range(len(row) - 1))
                            for i in (reversed(indices) if rev else indices):
                                for f in range(j + 1, r):
                                    vec[f] += weights[j][l + i] * previous[i][f]
                                contributions.append(vec[:])
                        else:
                            contributions *= len(row)
                        if rev:
                            contributions.reverse()
                        for v, terms in zip(row, contributions):
                            assert min(terms) >= 0 and sum(terms) == abs(v)
                            assert max(terms) * r >= abs(v)
                            checks += 1
                        previous = contributions
    return checks


def greedy_pivots():
    # 只检查给定活跃行集后的贪心分离，不把它当成逐线排除的证明。
    checks = 0
    for x in (1, 7, 173):
        for y in (-5, 0, 10):
            data = [(h, a, y - a * x - h)
                    for h in (1, 3, 9, 80, 1100) for a in range(-750, 751, 9)]
            chosen = []
            for h, a, b in data:
                if all(x * abs(a - c) > 128 * h for _, c, _ in chosen):
                    chosen.append((h, a, b))
                f, c, d = next(z for z in chosen if x * abs(a - z[1]) <= 128 * h)
                largest = max(f, abs(b - d), x * abs(a - c))
                assert f <= h and h <= 3 * largest <= 3 * 129 * h
                checks += 1
    return checks


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print(f"二秩行列乘积通过，{line_lists()} 个非零项。")
    cycles, pairs = separated_exponents()
    print(f"下界分离通过，{cycles} 个带符号和、{pairs} 对叶子。")
    print(f"区间分解通过，{cover_intervals()} 个区间。")
    print(f"归一差分展开通过，{ordered_differences()} 处端值和最大项比较。")
    print(f"贪心见证通过，{greedy_pivots()} 个正余高。")


if __name__ == "__main__":
    main()
