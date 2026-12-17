"""用整数和有理数核验笔记 311–312 的合并、重接、中位数与真实端点。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check


def pair(i, j):
    return (i, j) if i < j else (j, i)


def alternate(ab, cd):
    a, b = ab
    c, d = cd
    return a < c < b < d or c < a < d < b


def energy(graph):
    return sum(w * z for (e, w), (g, z) in combinations(graph.items(), 2)
               if alternate(e, g))


def degree(graph, k):
    load = [0] * k
    for (i, j), w in graph.items():
        load[i] += w
        load[j] += w
    return load


def binary(nodes):
    if len(nodes) == 1:
        return nodes[0]
    mid = len(nodes) // 2
    return binary(nodes[:mid]), binary(nodes[mid:])


def fold_chain(node, stats):
    if isinstance(node, int):
        return node
    if node[0] != "大端":
        return fold_chain(node[0], stats), fold_chain(node[1], stats)
    chain = []
    while not isinstance(node, int) and node[0] == "大端":
        _, node, side, left, big, small = node
        chain.append((side, left, big, small))
    root = fold_chain(node, stats)
    stats["最长链"] = max(stats["最长链"], len(chain))
    while chain:
        start = chain[-1][2]
        total = 0
        left_nodes, right_nodes = [], []
        while chain and 4 * total < start:
            side, left, big, small = chain.pop()
            check(start <= 2 * big <= 4 * start, "链段内的度数超出两倍范围")
            (left_nodes if left else right_nodes).append(fold_chain(side, stats))
            total += small
        check(3 * total <= start, "链段小端度数和超额")
        stats["链段"] += 1
        pieces = [root]
        if left_nodes:
            pieces.insert(0, binary(left_nodes[::-1]))
        if right_nodes:
            pieces.append(binary(right_nodes))
        root = binary(pieces)
    return root


def choose(load, graph, stats):
    k = len(load)
    for i in range(k):
        j = (i + 1) % k
        if max(load[i], load[j]) <= 1:
            return i, 2, "轻"
    keep = list(range(k))
    while len(keep) > 3:
        t = next((t for t, v in enumerate(keep)
                  if 10000 * load[v] <= min(load[keep[t - 1]],
                                            load[keep[(t + 1) % len(keep)]])), None)
        if t is None:
            break
        keep.pop(t)
        stats["临时划去"] += 1
    for t, i in enumerate(keep):
        j = keep[(t + 1) % len(keep)]
        gap = [load[x % k] for x in range(i + 1, i + (j - i) % k)]
        check(5000 * sum(gap) <= min(load[i], load[j]), "间隙质量超额")
        check(len(gap) <= 2 * sum(gap) + 1, "间隙项数超额")
    if len(keep) == 3:
        return keep, None, "结束"

    marks = []
    for t, i in enumerate(keep):
        ht = 10000 * load[i]
        q = 5000 + 6 * ((load[keep[(t + 1) % len(keep)]] > ht)
                        - (load[keep[t - 1]] > ht))
        total = 0
        for x in range(i + 1, i + k):
            total += graph.get(pair(i, x % k), 0)
            if total * 10000 >= q * load[i]:
                marks.append((x, q))
                break
    check(len(marks) == len(keep), "缺少分位点")
    marks.append((marks[0][0] + k, marks[0][1]))
    t = next(t for t in range(len(keep)) if marks[t][0] < marks[t + 1][0])
    i, j = keep[t], keep[(t + 1) % len(keep)]
    w = graph.get(pair(i, j), 0)
    if (10000 * w < (marks[t][1] - 3) * load[i]
            and 10000 * w < (9997 - marks[t + 1][1]) * load[j]):
        kind = "横穿"
    else:
        kind = "互连"
    return i, 1 + (j - i) % k, kind


def tree_for(graph, k, stats):
    roots = list(range(k))
    while len(roots) > 3:
        k = len(roots)
        load = degree(graph, k)
        pos, num, kind = choose(load, graph, stats)
        stats[kind] += 1
        if kind == "结束":
            terms = []
            for a, b in zip(pos, pos[1:] + [pos[0] + k]):
                terms.append(roots[a])
                if b > a + 1:
                    terms.append(binary([roots[x % k] for x in range(a + 1, b)]))
            roots = terms
            break
        order = [(pos + x) % k for x in range(k)]
        quotient = {v: max(0, t - num + 1) for t, v in enumerate(order)}
        new = Counter()
        for (a, b), w in graph.items():
            if quotient[a] != quotient[b]:
                new[pair(quotient[a], quotient[b])] += w
        drop = energy(graph) - energy(new)
        big, small = max(load[pos], load[order[num - 1]]), min(load[pos], load[order[num - 1]])
        final = degree(new, k - num + 1)[0]
        check(drop >= 0, "新交替未被旧交替覆盖")
        if kind == "横穿":
            check(10 ** 8 * drop >= small * big, "交替费用下降不足")
        if kind == "互连":
            if big > 10000 * small:
                check(10000 * (big - final) >= 4 * small, "悬殊度数下大端未降低")
            else:
                check(10000 * (final - big) <= 20 * small, "接近度数下的度增量过大")
        block = [roots[x] for x in order[:num]]
        if big > 10000 * small and kind != "轻":
            left = load[pos] == small
            node = ("大端", block[-1] if left else block[0],
                    binary(block[:-1] if left else block[1:]), left, big, small)
        else:
            node = binary(block)
        roots = [node] + [roots[x] for x in order[num:]]
        graph = new
    return fold_chain(binary(roots), stats)


def audit_tree(graph, k, stats):
    tree = tree_for(graph, k, stats)
    cuts, paths = [], {}

    def visit(node, word):
        if isinstance(node, int):
            paths[node] = word
            leaves = [node]
        else:
            leaves = visit(node[0], word + "左") + visit(node[1], word + "右")
        if word:
            cuts.append(set(leaves))
        return leaves

    order = visit(tree, "")
    check(len(order) == k and all(v == (order[0] + i) % k for i, v in enumerate(order)),
          "重接改变了叶的循环序")
    flux = sum(w for subset in cuts for (a, b), w in graph.items()
               if (a in subset) != (b in subset))
    cost = 0
    for (a, b), w in graph.items():
        x, y = paths[a], paths[b]
        h = next(t for t in range(min(len(x), len(y))) if x[t] != y[t])
        cost += w * (len(x) + len(y) - 2 * h)
    check(cost == flux, "按边和按路计算的总流量不一致")
    stats["树"] += 1


def median(items):
    mass = sum(w for _, w in items)
    prefix = 0
    for x, w in sorted(items):
        prefix += w
        if 2 * prefix >= mass:
            return x
    raise ArithmeticError("空列表不能取中位数")


def ends(points, weights, sides, stats):
    # 所有权共用分母，输入权直接使用有理数。
    k = max(sides) + 1
    groups = defaultdict(list)
    labels = {}
    mass, cross = Counter(), Counter()
    xp = F(0)
    for c, (x, y) in enumerate(points):
        g = pair(sides[x], sides[y])
        check(g[0] != g[1], "同一原边上没有完整弦")
        groups[g].append(c)
        labels[x] = labels[y] = c
        mass[g] += weights[c]
    gs = [pair(sides[x], sides[y]) for x, y in points]
    for a, b in combinations(range(len(points)), 2):
        if alternate(points[a], points[b]):
            z = weights[a] * weights[b]
            xp += z
            cross[gs[a]] += z
            cross[gs[b]] += z
    score = {g: mass[g] / (1 + mass[g] + cross[g] / mass[g]) for g in groups}
    special = {}
    sites = {}
    inv_sum = F(0)
    for side in range(k):
        seq = [x for x in labels if sides[x] == side]
        seq.sort()
        wt = {x: weights[labels[x]] for x in seq}
        if sum(wt.values()) < 1:
            for x in seq:
                sites[x] = (side, 0)
            continue
        med = {g: median([(x, wt[x]) for x in seq if gs[labels[x]] == g])
               for g in groups if side in g}
        blocks, buf, total = [], [], F(0)
        for g in sorted(med, key=med.get):
            if 2 * score[g] >= 1:
                if buf:
                    blocks.append(buf)
                blocks.append([g])
                buf, total = [], F(0)
            else:
                total += score[g]
                buf.append(g)
                if total >= 1:
                    blocks.append(buf)
                    buf, total = [], F(0)
        if buf:
            blocks.append(buf)
        owner = {g: i for i, block in enumerate(blocks) for g in block}
        bpos = {x: owner[gs[labels[x]]] for x in seq}
        iv = Counter()
        for x, y in combinations(seq, 2):
            if bpos[x] > bpos[y]:
                iv[bpos[x]] += wt[x] * wt[y]
                iv[bpos[y]] += wt[x] * wt[y]
        inv_sum += sum(iv.values())
        centers, cores, cuts = [], {}, set()
        for i, block in enumerate(blocks):
            z = median([(med[g], mass[g]) for g in block])
            centers.append(z)
            sub = [x for x in seq if bpos[x] == i]
            m = sum(wt[x] for x in sub)
            if 64 * iv[i] >= m * m:
                stats["无核心块"] += 1
                continue
            # 累计质量的平方与逆序权积比较，避免求近似平方根。
            def stop(coords):
                acc = F(0)
                for x in coords:
                    acc += wt[x]
                    if acc * acc > iv[i]:
                        return x
                raise ArithmeticError("扫描没有到达严格门槛")

            l, h = stop(sub), stop(reversed(sub))
            check(l <= z <= h and all(r < l for _, r in cores.values()), "核心相交或未含中心")
            cores[i] = (l, h)
            cuts.update((l, h + 1))
            leak = sum(wt[x] for x in sub if not l <= x <= h)
            intrude = sum(wt[x] for x in seq if l <= x <= h and bpos[x] != i)
            stats["混入端点"] += sum(l <= x <= h and bpos[x] != i for x in seq)
            check(leak ** 2 <= 4 * iv[i] and intrude ** 2 <= 4 * iv[i], "混入或外漏质量过大")
            if len(block) == 1 and 2 * score[block[0]] >= 1:
                special[(side, block[0])] = (l, h)
        for z in centers:
            if not any(l <= z <= h for l, h in cores.values()):
                cuts.add(z + 1)
        pieces = defaultdict(list)
        for x in seq:
            sites[x] = (side, sum(c <= x for c in cuts))
            pieces[sites[x]].append(x)
        gap = sum(sum(wt[x] for x in xs) ** 2 for xs in pieces.values()
                  if not any(l <= xs[0] <= h for l, h in cores.values()))
        check(gap <= 144 * sum(iv.values()), "间隙负载平方未被逆序支付")
        stats["核心"] += len(cores)
        for a, b in combinations(range(len(seq)+1), 2):
            sub = seq[a:b]
            value = sum(score[g] for g in med if med[g] in sub)
            inner = sum(sub[0] < c <= sub[-1] for c in cuts)
            check(inner <= 20 * (1 + value), "局部切口未被分数控制")
            thin = [g for g in med if med[g] in sub
                    and 4 * sum(wt[x] for x in sub if gs[labels[x]] == g) < mass[g]]
            check(sum(score[g] for g in thin) <= 16, "窗口内稀薄组分数过大")
            stats["边界区间"] += 1
    check(inv_sum <= 8 * xp, "逆序权积超过总横穿的八倍")
    leaves = {s: i for i, s in enumerate(sorted(set(sites.values())))}
    demand, large = Counter(), Counter()
    for c, (x, y) in enumerate(points):
        e = pair(leaves[sites[x]], leaves[sites[y]])
        demand[e] += weights[c]
        if all((sides[p], gs[c]) in special and
               special[(sides[p], gs[c])][0] <= p <= special[(sides[p], gs[c])][1]
               for p in (x, y)):
            large[e] += weights[c]
    check(energy(demand) <= xp, "端点缩并产生新交替")
    check(len({u for e in large for u in e}) == 2 * len(large), "特殊需求未形成匹配")
    regular = demand.copy()
    saved = []
    total_t2 = F(0)
    for e, h in large.items():
        t = sum(w for f, w in demand.items() if alternate(e, f))
        if t < h:
            saved.append(e)
            regular[e] -= h
            total_t2 += t * t
    check(all(not alternate(e, f) for e, f in combinations(saved, 2)), "剩余匹配有交替")
    check(total_t2 <= 2 * xp, "端口平方费用过高")
    check(sum(x*x for x in degree(regular, len(leaves))) <= 20000 * (sum(weights) + xp),
          "普通需求负载未被同组质量与横穿支付")
    stats["匹配"] += len(saved)
    stats["表"] += 1


def run():
    rng = Random(314159)
    stats = Counter()
    for k in range(3, 7):
        keys = list(combinations(range(k), 2))
        for bits in product((0, 1), repeat=len(keys)):
            graph = {e: 3 for e, on in zip(keys, bits) if on}
            audit_tree(graph, k, stats)
    for _ in range(380):
        k = rng.randint(4, 24)
        graph = {e: rng.choice((1, 2, 7, 55, 24000, 10**12))
                 for e in combinations(range(k), 2) if rng.randrange(k) < 4}
        audit_tree(graph, k, stats)
    for k in range(7, 49):
        graph = {(0, k-1): 10**12}
        graph.update({(0, i): i+1 for i in range(1, k-1)})
        audit_tree(graph, k, stats)
    for _ in range(320):
        k = rng.randint(3, 10)
        slots = [[] for _ in range(k)]
        q = rng.randint(5, 38)
        weights = []
        for i in range(q):
            a, b = rng.sample(range(k), 2)
            slots[a].append(i)
            slots[b].append(i)
            weights.append(F(rng.choice((1, 1, 3, 20, 220, 21000)), rng.choice((1, 5, 13))))
        sides, pos = [], defaultdict(list)
        for a, group in enumerate(slots):
            rng.shuffle(group)
            for c in group:
                pos[c].append(len(sides))
                sides.append(a)
        ends([tuple(pos[c]) for c in range(q)], weights, sides, stats)
    print(f"有序树 {stats['树']} 份，横穿合并 {stats['横穿']} 次，"
          f"互连合并 {stats['互连']} 次，临时划去 {stats['临时划去']} 项，"
          f"重接 {stats['链段']} 段，最长链 {stats['最长链']} 步。")
    print(f"有理弦表 {stats['表']} 份，边界区间 {stats['边界区间']} 个，"
          f"核心 {stats['核心']} 个，无核心块 {stats['无核心块']} 个，"
          f"混入端点 {stats['混入端点']} 枚，保留匹配 {stats['匹配']} 条。")


if __name__ == "__main__":
    run()
