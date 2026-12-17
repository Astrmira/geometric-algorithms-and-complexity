"""笔记 406–412 的有限核验。检查原面计数、向后团矩及共同标签的抽取。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, groupby
from math import comb
from random import Random

from verify_face_skeletons import connected_sets, data, walks
from verify_local_cuttings import check, subsets


def compressed(word):
    return tuple(a for a, _ in groupby(word))


def induced(word, part):
    return compressed(a for a in word if a in part)


def examine_words(counts):
    # 只枚举按首次出现命名的串，延长时只需排除以新末字结尾的五次交替。
    def extend(word, n):
        if not word:
            yield from extend((0,), 1)
            return
        yield word, n
        if len(word) == 12:
            return
        for a in range(min(n + 1, 4)):
            if a == word[-1]:
                continue
            candidate = word + (a,)
            if all(len(induced(candidate, {a, b})) <= 4 for b in range(n) if b != a):
                yield from extend(candidate, max(n, a + 1))

    for word, n in extend((), 0):
        counts["三阶序列"] += 1
        alphabet = set(range(n))
        graph = {a: set() for a in alphabet}
        for a, b in combinations(range(n), 2):
            if len(induced(word, {a, b})) == 4:
                graph[a].add(b)
                graph[b].add(a)
        for i in range(1, len(word)):
            left = set(word[:i])
            for j in range(i + 1, len(word)):
                internal = left & set(word[i:j]) & set(word[j:])
                check(all(b in graph[a] for a, b in combinations(internal, 2)),
                      "跨越整个区间的字母没有形成团")
                counts["跨区间团"] += bool(len(internal) >= 2)
        for selection in subsets(range(n)):
            part = set(selection)
            other = alphabet - part
            raw = sum(a in part for a in word)
            projection = len(induced(word, part))
            check(raw <= projection + 2 * len(other), "压缩投影的端点费用不符")
            check(len(word) <= len(induced(word, other)) + 2 * projection + 4 * len(other),
                  "保留部分的系数一不成立")
            counts["字母二分"] += 1


def examine_faces(rng, counts):
    for trial in range(60):
        n = 5 + trial % 6
        slopes, bounds, crosses = data(rng, n, trial % 3 == 0)
        graph = {i: set() for i in range(n)}
        for i, j in crosses:
            graph[i].add(j)
            graph[j].add(i)
        for part in connected_sets(graph):
            intervals = {i: bounds[i] for i in sorted(part)}
            cycles, _, _ = walks(slopes, intervals, crosses)
            for cycle in cycles:
                counts["有理面游走"] += 1
                word = []
                lap, last = Counter(), {}
                for i, k, way in cycle:
                    if last.get((i, way), k * way) > k * way:
                        lap[i, way] += 1
                    last[i, way] = k * way
                    check(lap[i, way] <= 1, "循环切开次数异常")
                    word.append((i, way, lap[i, way]))
                for a, b in combinations(set(word), 2):
                    length = len(induced(word, {a, b}))
                    check(length < 5, "面游走出现五次交替")
                    if length == 4 and a[0] != b[0]:
                        check(a[0] in graph[b[0]], "四次交替没有实际相交")
                        counts["真交替"] += 1
                samples = [set(rng.sample(sorted(part), rng.randrange(1, len(part) + 1)))
                           for _ in range(9)]
                for keep in samples:
                    # 记录各原子边在子排列中的开边号，同一子边的两侧暂用同一字母。
                    new_key = {}
                    for i in keep:
                        index = 0
                        new_key[i, 0] = 0
                        neighbors = sorted((crosses[tuple(sorted((i, j)))], j)
                                           for j in graph[i])
                        for pos, (_, j) in enumerate(neighbors, 1):
                            index += j in keep
                            new_key[i, pos] = index
                    projected = compressed((i, new_key[i, k]) for i, k, _ in cycle if i in keep)
                    if projected:
                        check(len(projected) < 2 * len(set(projected)), "二阶开边界失效")
                    for a, b in combinations(set(projected), 2):
                        check(len(induced(projected, {a, b})) <= 3, "不交开边四次交替")
                    raw = sum(x[0] in keep for x in word)
                    projected_copies = compressed(x for x in word if x[0] in keep)
                    check(raw <= len(projected_copies) + 2 * len({x for x in word if x[0] not in keep}),
                          "面上的原始次数与投影不符")
                    counts["子排列投影"] += 1
                # 以小整数阈值检验邻域贪心，避开对渐近常数的假定。
                uses = Counter(i for i, _, _ in cycle)
                for budget in (1, 3, 6, 12):
                    removed, centers = set(), set()
                    for v in sorted(part):
                        rest = (graph[v] | {v}) - removed
                        if sum(uses[u] for u in rest) > budget:
                            centers.add(v)
                            removed.update(rest)
                    check(not centers or sum(uses[u] for u in removed) > budget * len(centers),
                          "中心选取没有得到所需的严格增量")
                    check(all(sum(uses[u] for u in (graph[v] | {v}) - removed) <= budget
                              for v in part), "仍有闭邻域超出预算")
                    counts["邻域筛选"] += 1

def examine_cliques(rng, counts):
    # 故意让同一标签的两半占不相邻的位置，并将团矩逐项与全枚举比较。
    owners = (0, 1, 2, 3, 4, 1, 0)
    labels = set(owners)
    vertices = set(range(len(owners)))
    families = [frozenset(a) for a in subsets(sorted(vertices))]
    for trial in range(18):
        p = (F(1, 3), F(2, 3), F(1))[trial % 3]
        graph = {u: set() for u in vertices}
        for u, v in combinations(sorted(vertices), 2):
            if owners[u] != owners[v] and rng.randrange(6) <= 2 + trial // 6:
                graph[u].add(v)
                graph[v].add(u)
        cliques = [a for a in families if a and all(v in graph[u] for u, v in combinations(a, 2))]
        q = {}
        weight = {}
        for family in families:
            for u in family:
                hist = Counter(len(c) for c in cliques if u in c and c <= family)
                q[u, family] = hist
                # 用向上取整本身作单调费用，幂比较避免浮点开方。
                cost = max(hist)
                for h in range(2, cost + 1):
                    for a in range(h, cost):
                        if (F(a, h) - 1) ** (h - 1) >= p ** (h - 1) * hist[h]:
                            cost = a
                            break
                weight[u, family] = cost
        for family in families:
            for v in family:
                for u in family - {v}:
                    check(weight[u, family - {v}] <= weight[u, family], "删段后费用增大")
        remaining = frozenset(vertices)
        peak = 0
        rank = {}
        while remaining:
            u = min(remaining, key=lambda v: (weight[v, remaining], v))
            peak = max(peak, weight[u, remaining])
            rank[u] = peak
            moments = Counter()
            mean = F(0)
            for sample in subsets(sorted(labels - {owners[u]})):
                chosen = set(sample) | {owners[u]}
                prob = p ** len(sample) * (1 - p) ** (len(labels) - 1 - len(sample))
                active = frozenset(v for v in remaining if owners[v] in chosen)
                hist = q[u, active]
                y = max(hist)
                mean += y * prob
                for h in range(1, 1 + len(labels)):
                    moments[h] += prob * hist[h]
                    check(comb(y - 1, h - 1) <= hist[h], "最大团的下影计数有误")
                counts["条件子样本"] += 1
            for h in range(1, 1 + len(labels)):
                check(moments[h] == q[u, remaining][h] * p ** (h - 1), "标签共同保留的团矩有误")
                counts["团矩"] += 1
            check(mean <= weight[u, remaining], "局部团数的条件均值超过费用")
            remaining = remaining - {u}
        for j in range(1, 2 + len(labels)):
            admissible = [f for f in families if all(weight[u, f] >= j for u in f)]
            kernel = set().union(*admissible)
            check(kernel == {u for u in vertices if rank[u] >= j}, "逐层枚举与同一删序不一致")
            counts["逐层团核"] += 1


def main():
    counts = Counter()
    rng = Random(406412)
    examine_words(counts)
    examine_faces(rng, counts)
    examine_cliques(rng, counts)
    for label, value in counts.items():
        print(label, value)
    print("有限核验通过")


if __name__ == "__main__":
    main()
