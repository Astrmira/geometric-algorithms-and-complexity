"""用有理数核对面游走的交叉方向、贯穿子串、齐次测试和斜率分块。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, groupby
from random import Random

from verify_face_skeletons import connected_sets, data, walks
from verify_local_cuttings import check


def read_symbols(cycle):
    lap = Counter()
    last = {}
    result = []
    for i, pos, direction in cycle:
        key = i, direction
        if last.get(key, direction * pos) > direction * pos:
            lap[key] += 1
        check(lap[key] <= 1, "同向游走切开次数过多")
        last[key] = direction * pos
        result.append((i, direction, lap[key]))
    return result


def sign(value):
    return (value > 0) - (value < 0)


def changes(seq):
    return sum(x != y for x, y in zip(seq, seq[1:]))


def check_interval(word, start, stop, positions, slopes, offsets, crosses, probes, totals):
    spanning = set(word[:start]) & set(word[stop:])
    indices = [i for i in range(start, stop) if word[i] in spanning]
    groups = [a for a, _ in groupby(word[i] for i in indices)]
    check(len({a[0] for a in groups}) == len(groups), "贯穿组重复使用同一支撑")
    if len(groups) < 2:
        return
    totals["贯穿子串"] += 1
    totals["最长贯穿链"] = max(totals["最长贯穿链"], len(groups))
    for i, j in combinations(indices, 2):
        a, u, _ = word[i]
        b, v, _ = word[j]
        if a == b:
            check((positions[j] - positions[i]) * u > 0, "同一方向的取点没有前进")
            continue
        check((slopes[a] - slopes[b]) * u * v > 0, "方向没有沿开半圆递增")
        y = crosses[tuple(sorted((a, b)))]
        check((y - positions[i]) * u > 0 and (positions[j] - y) * v > 0,
              "交点没有同时落在前者前方和后者后方")
        # 每段的有向切向量是方向乘以斜率和一组成的向量。
        for s, d, t, z in ((a, u, b, positions[j]), (b, v, a, positions[i])):
            side = d * ((slopes[s] - slopes[t]) * z + offsets[s] - offsets[t])
            check(side > 0, "所取点未严格落在另一有向支撑的左侧")
        totals["支撑交点位置"] += 1
    for x, y, z in probes:
        signs = [sign(d * (slopes[s] * y + offsets[s] * z - x)) for s, d, _ in groups]
        check(changes(signs) <= 4, "凸边界的齐次支撑符号变化过多")
        sides = []
        for index in indices:
            s = word[index][0]
            py = positions[index]
            px = slopes[s] * py + offsets[s]
            sides.append(sign(x * px + y * py + z))
        check(changes(sides) <= 4, "凸边界的取点侧别变化过多")
        totals["两类探测"] += 1


def examine_faces(rng, totals):
    for trial in range(90):
        n = 7 + trial % 15
        slopes, bounds, crosses = data(rng, n, trial % 5 == 0)
        graph = {i: set() for i in range(n)}
        for i, j in crosses:
            graph[i].add(j)
            graph[j].add(i)
        for part in connected_sets(graph):
            if len(part) < 2:
                continue
            first = min(part)
            offsets = {first: 0}
            stack = [first]
            ticks = {}
            while stack:
                s = stack.pop()
                ys = []
                for t in sorted(graph[s]):
                    y = crosses[tuple(sorted((s, t)))]
                    ys.append(y)
                    offset = offsets[s] + (slopes[s] - slopes[t]) * y
                    if t in offsets:
                        check(offsets[t] == offset, "交点反求的截距不相容")
                    else:
                        offsets[t] = offset
                        stack.append(t)
                ticks[s] = sorted([F(y) for y in bounds[s]] + ys)
            cycles, _, _ = walks(slopes, {s: bounds[s] for s in sorted(part)}, crosses)
            probes = [(rng.randint(-120000, 120000), rng.randint(-400, 400), 1)
                      for _ in range(4)]
            probes.extend((slopes[s], 1, 0) for s in sorted(part)[:3])
            probes.extend((offsets[s], 0, 1) for s in sorted(part)[:3])
            for cycle in cycles:
                word = read_symbols(cycle)
                totals["实际面游走"] += 1
                for a, b in combinations(sorted(set(word)), 2):
                    proj = [x for x, _ in groupby(c for c in word if c in (a, b))]
                    check(len(proj) <= 4, "有向副本出现五次交替")
                    if len(proj) == 4:
                        (i, u, _), (j, v, _) = proj[:2]
                        check((slopes[i] - slopes[j]) * u * v < 0, "交叉符号错误")
                        totals["有向交替"] += 1
                positions = [(ticks[s][pos] + ticks[s][pos + 1]) / 2 for s, pos, _ in cycle]
                for i in range(1, len(word)):
                    for j in range(i + 2, min(i + 10, len(word))):
                        check_interval(word, i, j, positions, slopes, offsets, crosses, probes, totals)

def examine_lists(rng, totals):
    for n in range(2, 26):
        while True:
            points = [(rng.randrange(10001), rng.randrange(10001)) for _ in range(n)]
            directions = [(1, k) for k in range(-3, 4)]
            slopes = [[a * u + b * v for a, b in points] for u, v in directions]
            if all(len(set(row)) == n for row in slopes):
                break
        orders = [tuple(sorted(range(n), key=lambda j: row[j])) for row in slopes]
        g = len({min(order, order[::-1]) for order in orders})
        for blocks in range(1, n + 1):
            accepted = set()
            thresholds = []
            for row, order in zip(slopes, orders):
                # 先规范方向再切块，余数的分配不依赖最初的朝向。
                direct = order < order[::-1]
                canonical = order if direct else order[::-1]
                oriented = row if direct else [-x for x in row]
                limits = []
                for i in range(blocks):
                    left, right = n * i // blocks, n * (i + 1) // blocks
                    accepted.update(tuple(sorted(pair))
                                    for pair in combinations(canonical[left:right], 2))
                    if right < n:
                        limits.append(oriented[canonical[right - 1]] + oriented[canonical[right]])
                thresholds.append(limits if direct else [-x for x in limits])
            check(2 * blocks * len(accepted) <= g * n * n, "共同名单超过预算")
            for i, j in combinations(range(n), 2):
                if (i, j) in accepted:
                    continue
                for row, cuts in zip(slopes, thresholds):
                    low, high = sorted((2 * row[i], 2 * row[j]))
                    check(any(low < x < high for x in cuts), "名单外的标签对没有分开")
                    totals["名单外探测"] += 1


def main():
    totals = Counter()
    rng = Random(413416)
    examine_faces(rng, totals)
    examine_lists(rng, totals)
    check(totals["最长贯穿链"] >= 3, "缺少多条支撑共同出现的子串")
    for key, value in totals.items():
        print(key, value)
    print("有限核验通过")


if __name__ == "__main__":
    main()
