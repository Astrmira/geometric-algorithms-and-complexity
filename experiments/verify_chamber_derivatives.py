"""笔记 177–178 的整数核验。枚举全部样本及逐张插入，不用抽样估计期望。"""

from collections import Counter, defaultdict
from itertools import combinations, product
from math import comb
from random import Random

from verify_local_cuttings import check, det, flood, substitute


def submasks(mask):
    # 始终与原集合相交，避免只走到每次少一个最低位的单条链。
    sub = mask
    while sub:
        yield sub
        sub = (sub - 1) & mask


def bitset(indices):
    return sum(1 << i for i in indices)


def centered(d, size, seed):
    # 将支撑集中在标准单形的重心附近，使低维例子也有大量不碰外壁的腔室。
    rng = Random(seed)
    box = tuple(tuple(int(i == j) for i in range(d + 1)) for j in range(d + 1))
    unit = (1,) * (d + 1)
    planes = []
    while len(planes) < size:
        v = [rng.randrange(-40, 41) for _ in unit]
        b = rng.randrange(-16, 17)
        h = tuple(((d + 1) * x - sum(v)) * 4096 + b for x in v)
        old = tuple(planes) + box
        if (all(det((*t, h)) for t in combinations(old, d))
                and all(det((*t, h, unit)) for t in combinations(old, d - 1))):
            planes.append(h)
    planes.extend(box)
    signs, cells = {}, defaultdict(set)
    for v in combinations(range(len(planes)), d):
        rows = [planes[i] for i in v]
        x = [(-1)**i * det(tuple(a[:i] + a[i+1:] for a in rows)) for i in range(d+1)]
        if sum(x) < 0:
            x = [-a for a in x]
        if min(x) < 0:
            continue
        z = [sum(t * u for t, u in zip(x, a, strict=True)) for a in planes]
        check(tuple(i for i, c in enumerate(z) if not c) == v, "支撑不满足一般位置")
        sig = tuple((t > 0) - (t < 0) for t in z[:size])
        signs[v] = sig
        free = [j for j in v if j < size]
        for bits in product((-1, 1), repeat=len(free)):
            t = list(sig)
            for i, y in zip(free, bits, strict=True):
                t[i] = y
            cells[tuple(t)].add(v)
    return signs, cells


def regions(d, n, seed, cut, totals):
    # 末两道支撑只标记截断位置。其余单形在窗内覆盖整张支撑或其中的闭半面。
    size = n + 2
    signs, cells = centered(d, size, seed)
    tails = {j: (n + j % 2, (-1)**(j // 2)) for j in range(cut)}

    def side(j, sig):
        if j not in tails:
            return 1
        h, direction = tails[j]
        return sig[h] * direction

    real = set()
    data = {}
    for v, sig in signs.items():
        labels = [i for i in v if i < n]
        present = bitset(i for i in labels if side(i, sig) > 0)
        if present.bit_count() == d:
            real.add(present)
        data[v] = (bitset(labels), present,
                   bitset(i for i in labels if side(i, sig) == 0),
                   bitset(i for i in labels if side(i, sig) < 0))
    totals["真实交点"] += len(real)
    check(real, "没有真实交点")
    chamber_list = defaultdict(list)
    for r in range(1 << n):
        def blocked(j, sig):
            return (r >> j) & 1 and side(j, sig) > 0

        pending = set(cells)
        while pending:
            group = flood(cells, [min(pending)], blocked)
            pending -= group
            vertices = set().union(*(cells[sig] for sig in group))
            # 接触窗边的分支全部排除。对闭包中的顶点判等，避免漏掉只触及角点的边界。
            if any(v[-1] >= size for v in vertices):
                continue
            border = short = 0
            for v in vertices:
                border |= data[v][2]
                short |= data[v][3]
            if border & r:
                continue
            # 满维格侧面的真实邻接独立于后面的降维计数。合并后不得有内缝。
            for sig in group:
                for i, a in enumerate(sig):
                    if substitute(sig, i, -a) in group:
                        check(not blocked(i, sig), "好腔室内出现已选墙")
            # 一般位置保证在顶点处可将未指定的紧不等式同时改严。
            active = defaultdict(int)
            candidates = set()
            for v in vertices:
                inc, present, _, _ = data[v]
                jmask = inc & ~r & ~short
                for j in [0, *submasks(jmask)]:
                    active[j] |= present & r
                # 已选标签也可能只在支撑延长线上经过此点，须先确认它在那里真有侧面。
                if (inc.bit_count() == d and not (inc & r & ~present)
                        and not (inc & ~r & (short | border))):
                    check(inc in real, "补切顶点不是真交点")
                    candidates.add(inc)
            chamber_list[r].append((border, active, candidates))
        totals["样本"] += 1
    return real, chamber_list


def verify_levels(d, n, seed, cut, totals):
    real, chamber_list = regions(d, n, seed, cut, totals)
    masks = range(1 << n)
    js = [j for j in masks if j.bit_count() <= d]
    for limit in range(min(2, cut) + 1):
        counts, facets, losses, candidates, found = (Counter() for _ in range(5))
        for r in masks:
            for border, active, vertices in chamber_list[r]:
                if border.bit_count() > limit:
                    continue
                for j, sides in active.items():
                    k = d - j.bit_count()
                    check(not (r & j) and (not k or sides.bit_count() >= k+1),
                          "截面侧面数不足或混入已选标签")
                    counts[r, j] += 1
                    if not k:
                        check(j in real and counts[r, j] == 1, "真顶点不在唯一开腔室内")
                        found[r] += 1
                    for i in range(n):
                        if (sides >> i) & 1:
                            facets[r, j, i] += 1
                        if (border >> i) & 1:
                            losses[r, j, i] += 1
                for v in vertices:
                    candidates[r, (v & ~r).bit_count()] += 1
            for s in range(d + 1):
                eligible = sum((v & ~r).bit_count() == s for v in real)
                check(candidates[r, s] <= 2**d * eligible, "补切重数超过局部扇区数")
        for r in masks:
            for j in js:
                if r & j or j.bit_count() == d:
                    continue
                for i in range(n):
                    bit = 1 << i
                    if bit & (j | r):
                        continue
                    lhs = counts[r | bit, j] - counts[r, j]
                    before = facets[r | bit, j, i] - counts[r, j | bit]
                    loss = losses[r, j, i]
                    check(lhs >= before - loss, "逐个实现的插入下界失败")
                    totals["插入"] += 1
                    totals["边界扣费"] += loss
                    totals["必要扣费"] += int(lhs < before)
        # 全部概率共用分母 b^n。直接对伯努利权重求导，与插入差分分开计算。
        for a, b in ((1, 5), (1, 2), (3, 4)):
            f, qdf = Counter(), Counter()
            for (r, j), count in counts.items():
                h, t = r.bit_count(), j.bit_count()
                w = count * a**h * (b-a)**(n-t-h) * b**t
                f[d-t] += w
                qdf[d-t] += (h*b - (n-t)*a) * w
            x = sum(a**r.bit_count() * (b-a)**(n-r.bit_count()) * found[r] for r in masks)
            check(x * b**d == (b-a)**d * f[0], "排除名单恢复因子错误")
            totals["覆盖"] += int(x > 0)
            for k in range(d + 1):
                check(f[k] <= comb(d, k) * len(real) * a**k * b**(n-k),
                      "逐维归一化上界失败")
                if k:
                    rhs = ((k+1) * (b-a) - a*limit) * f[k] * b
                    rhs -= (b-a) * a * (d-k+1) * f[k-1]
                    check(b * qdf[k] >= rhs, "导数不等式失败")
                    totals["导数"] += 1
                weight = sum(a**r.bit_count() * (b-a)**(n-r.bit_count())
                             * candidates[r, k] for r in masks)
                check(weight <= 2**d * comb(d, k) * len(real) * a**(d-k) * b**(n-d+k),
                      "补切顶点的期望界失败")


def degenerate(d, totals):
    # 轴向单形由一条坐标等式、其余坐标下界和坐标和上界给出。允许重合。
    rng = Random(820 + d)
    family = []
    for j in range(d):
        for h in (0, 0, 1, 2, 3, 4):
            lo = [rng.randrange(-2, 2) for _ in range(d)]
            lo[j] = h
            family.append((j, h, lo, sum(lo) + rng.randrange(1, 7)))
        family.append(family[-1])
        # 保证每一维数都有降秩、可取不同支撑基的公共交，包括原点紧接触。
        for h in (-1, 0):
            family.append((j, 0, [0 if i == j else h for i in range(d)], 1))

    def contains(label, x):
        j, h, lo, b = family[label]
        return x[j] == h and sum(x) <= b and all(u >= v for u, v in zip(x, lo, strict=True))

    groups = Counter()
    for edge in combinations(range(len(family)), d):
        support = {family[i][0]: i for i in edge}
        if len(support) == d:
            continue
        witness = [support[j] if j in support else max(edge, key=lambda i: family[i][2][j])
                   for j in range(d)]
        x = tuple(family[i][2][j] for j, i in enumerate(witness))
        if not all(contains(i, x) for i in edge):
            continue
        # 为一道紧下界换用同一标签的支撑。重选前后极点须相同。
        first = next(witness[j] for j in range(d) if j not in support)
        witness[family[first][0]] = first
        check(x == tuple(family[i][2][j] for j, i in enumerate(witness)),
              "更换支撑基后极点改变")
        check(set(witness) <= set(edge) and len(set(witness)) < d, "退化证书标签过多")
        groups[tuple(witness)] += 1
        totals["秩不足"] += 1
    check(groups, "退化输入没有相交元组")
    for cert, count in groups.items():
        x = tuple(family[i][2][j] for j, i in enumerate(cert))
        u = sum(contains(i, x) for i in range(len(family)))
        used = len(set(cert))
        check(count <= comb(u-used, d-used), "退化证书的补全数超界")


def grid(d, n, t, totals):
    # 直接枚举互不相交的等大标签组，再按所有横截的交点检验完全性。
    if n < d*t:
        labels = [0] * n
    else:
        labels = [i % (d-1) for i in range(n-t+1)] + [d-1] * (t-1)

    def edge(e):
        return n < d*t or len({labels[i] for i in e}) == d

    def complete(parts, remaining, k):
        if len(parts) == d:
            return all(edge(e) for e in product(*parts))
        for group in combinations(sorted(remaining), k):
            if parts and parts[-1] >= group:
                continue
            if complete(parts + [group], remaining.difference(group), k):
                return True
        return False

    m = sum(edge(e) for e in combinations(range(n), d))
    target = comb(n, d)
    if n >= d*t:
        target = 1
        for i in range(d):
            target *= labels.count(i)
    check(m == target and not complete([], set(range(n)), t), "网格下界或禁形错误")
    check(complete([], set(range(n)), min(n // d, t-1)), "网格完全子图未达预定规模")
    totals["网格"] += 1


def main():
    # 再用不同算法核对子集生成器，逐张插入与停止域试验共用它。
    for mask in range(1 << 9):
        expected = [j for j in range(mask, 0, -1) if j & mask == j]
        check(list(submasks(mask)) == expected, "非空子集枚举有遗漏或重复")
    totals = Counter()
    for d, n in ((2, 7), (3, 8), (4, 9)):
        for seed, cut in ((92, 0), (175, 2), (307, 3)):
            verify_levels(d, n, seed, cut, totals)
        degenerate(d, totals)
        for t in (2, 3):
            for n in (d*t-1, d*t):
                grid(d, n, t, totals)
    check(totals["必要扣费"] and totals["覆盖"], "未触发边界损失或真实覆盖")
    print("逐维计数和相交超图的整数核验通过")
    for name, number in totals.items():
        print(f"{name} {number}")


if __name__ == "__main__":
    main()
