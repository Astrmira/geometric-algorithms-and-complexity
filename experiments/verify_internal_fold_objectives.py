"""笔记 722–727。折线斜率的相对质量、边缘耦合、移动反端与精确体积。"""

from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import pairwise, product
from random import Random

from verify_clipped_extremal_sweeps import tree
from verify_histogram_cuttings import measure, ordered
from verify_local_cuttings import check
from verify_marked_columns_and_old_sides import (
    LENGTH, area, at, cap, common_part, make_roof
)
from verify_transversal_scan_balance import envelope, hits


def cuts(m, n):
    """斜率轴用一个非线性严格递增的累积分布，整体倍数无关。"""
    return (n**3+n)-(m**3+m) if m < n else 0


def slopes(planes, seq):
    return [(planes[j][0], planes[i][0]) for i, j in pairwise(seq)]


def pilot_weights(bands, marks, stats):
    """不使用真实链的两端配对，只按小表已经标记的斜率切开。"""
    edges = sorted({x for i in marks for x in bands[i]})
    cells = list(pairwise(edges))
    weights = [sum((Q(cuts(max(a, l), min(b, r)), cuts(l, r)) for l, r in cells), Q(0))
               for a, b in bands]
    check(sum(weights) <= 1+2*len(marks), "按两端表分割后总质量过大")
    stats["斜率小表"] += 1
    return weights


def check_pilots(planes, fixed, pool, stats):
    """每个附加平面独立处于保留、补回、未补回三态，逐项核算弦侧号。"""
    for flags in product(range(3), repeat=len(pool)):
        retained = fixed | {j for j, flag in zip(pool, flags) if flag == 2}
        observed = {j for j, flag in zip(pool, flags) if flag == 1}
        real = retained | observed
        small, fp = envelope(planes, retained, 0)
        true, ft = envelope(planes, real, 0)
        pilot = slopes(planes, small)
        actual = slopes(planes, true)
        old = {pair: k for k, pair in enumerate(pairwise(small))}
        keep = {i: old[pair] for i, pair in enumerate(pairwise(true)) if pair in old}
        check(all(fp[j][0]*ft[i][1] == ft[i][0]*fp[j][1] and pilot[j] == actual[i]
                  for i, j in keep.items()), "折点保留后位置或目标区间改变")
        marks = set(range(0, len(pilot), 2)) | {len(pilot)-1}
        weights = pilot_weights(pilot, marks, stats)
        signs = {}
        for g in set(range(len(planes)))-retained:
            signs[g] = [p[3] for p in hits(planes, g, small, fp, fp)]
        if any(0 in row for row in signs.values()):
            stats["略过额外入射"] += 1
            continue
        for a, l in keep.items():
            for b, r in keep.items():
                if l not in marks or r not in marks or b <= a+1:
                    continue
                span = cuts(actual[b][1], actual[a][0])
                check(span == cuts(pilot[r][1], pilot[l][0]) > 0,
                      "首末支撑的斜率跨度未保留")
                check(sum(cuts(*actual[i]) for i in range(a+1, b)) == span,
                      "真实链的总质量没有归一")
                for q, j in keep.items():
                    if not a < q < b:
                        continue
                    check(l < j < r, "小表上顶点的次序错误")
                    check(Q(cuts(*actual[q]), span) <= weights[j],
                          "相对质量没有被小表费用控制")
                    separated = {g for g, row in signs.items() if row[l]*row[j] < 0}
                    check(not separated & observed, "保留两端的弦横穿已恢复平面")
                    stats["非空弦名单"] += bool(separated)
                    stats["保留三点"] += 1
                    stats["内部链变化"] += small[l:r+2] != true[a:b+2]


def chains(stats, rng):
    base = [-20, 0, 30, 60, 90, 120, 140]
    for sample in range(15):
        planes = [(-2*t*1000, 1000*t*t, 0) for t in base]
        for j in range(6):
            l = rng.randrange(-18, 110)
            r = rng.randrange(l+3, min(148, l+65))
            a = -(l+r)*1000-17*j-1
            planes.append((a, l*r*1000+13*j+sample+7, 0))
        check_pilots(planes, set(range(len(base))), range(len(base), len(planes)), stats)


def assignments(path, up, rng, stats):
    """生成全部整数指派。另以一次前缀极小递推求每个可能分界的最优值。"""
    sign = 1 if up else -1
    lo = max(a if up else -b for a, b in path)
    hi = min(b if up else -a for a, b in path)
    nodes = list(tree(path, sign*(lo+1), up))
    price, children, domain, edges = [], [], [], []
    where = {(l, r): k for k, (l, r, *rest) in enumerate(nodes)}
    for k, (l, r, d, prior, s, t, i, j, hits0) in enumerate(nodes):
        domain.append(range(s, hi))
        price.append({q: rng.randrange(30)**3 for q in domain[-1]})
        children.append([where[z] for z in ((l, i), (i+1, r)) if z in where])
        edges.extend((h, k) for h in children[k])
    best = [{} for _ in nodes]
    for k in reversed(range(len(nodes))):
        for q in domain[k]:
            val = price[k][q]+sum(best[h][q] for h in children[k])
            best[k][q] = min(val, best[k].get(q-1, val))
    all_feasible = []
    for row in product(*domain):
        if any(row[h] > row[k] for h, k in edges):
            continue
        cost = sum(p[x] for p, x in zip(price, row))
        all_feasible.append((row, cost))
    result = {}
    for f in range(lo+1, hi):
        feasible = [(row, c) for row, c in all_feasible if row[0] <= f]
        check(best[0][f] == min(c for row, c in feasible), "递推值与穷举最优值不同")
        result[f*sign] = [tuple(sign*x for x in row) for row, c in feasible]
        stats["递推校验"] += 1
    return result


def coupling(path, rng, stats):
    """取含重数的整数解，拆成各变量的边缘计数，再用共同分位数恢复。"""
    top, bottom = (assignments(path, up, rng, stats) for up in (True, False))
    check(top.keys() == bottom.keys(), "两树分界的取值范围不一致")
    rows = []
    for _ in range(17):
        f = rng.choice(list(top))
        rows.append((f,)+rng.choice(top[f])+rng.choice(bottom[f]))
    merged = list(zip(*(sorted(col) for col in zip(*rows))))
    check(Counter((i, x) for row in rows for i, x in enumerate(row)) ==
          Counter((i, x) for row in merged for i, x in enumerate(row)),
          "分位数耦合没有保留边缘计数")
    for f, *z in merged:
        check(tuple(z[:len(path)]) in top[f] and tuple(z[len(path):]) in bottom[f],
              "分位数耦合违反树上次序")
        stats["分位数耦合"] += 1


def check_geometry(path, rng, stats):
    """沿两树独立移动反端，在有理屋面上验证降面、裁剪和剖分体积。"""
    slopes, supports = make_roof(rng)
    size = len(path)
    grid = [Q(i, size) for i in range(size+1)]
    f = (max(a for a, b in path)+min(b for a, b in path))//2

    @lru_cache(None)
    def full(l, r, a, b):
        return cap(a, b, grid[l], grid[r], slopes, supports)

    @lru_cache(None)
    def part(l, r, start, end, up):
        """先取完整四角上壳，再裁剪到所用半区。"""
        a, b = (start, end) if up else (-end, -start)
        graph = full(l, r, a, b)
        p, q = (max(a, f), b) if up else (a, min(f, b))
        check(p < q, "裁剪区域没有宽度")
        border = tuple(at(k, grid[i], slopes) for k, i in ((p, l), (q, l), (q, r), (p, r)))
        pieces = []
        for h, poly in graph[1]:
            v = common_part(poly, border)
            if len(v) >= 3 and area(v):
                pieces.append((h, v))
        check(sum(area(v) for h, v in pieces) == area(border), "裁剪后没有覆盖原半区")
        return None, pieces

    def lower(high, low):
        ordered(high, low, stats)
        stats["比较图"] += 1

    def turn(l, r, s, t, up):
        return part(l, r, s, t, up)

    def mass(l, r, s, t, up):
        return measure(turn(l, r, s, t, up))

    expected = sum(measure(full(i, i+1, y, y+1)) for i, (a, b) in enumerate(path)
                   for y in range(a, b))
    expected -= sum(measure(full(i, i+1, a, b)) for i, (a, b) in enumerate(path))
    removed = Q(0)
    for up in (False, True):
        limits = {(0, size): f if up else -f}
        for l, r, d, prior, s, t, i, j, hits0 in tree(path, f, up):
            bound = limits[l, r]
            u = rng.randint(s, bound)
            stats["移动到内部"] += s < u
            stats["严格移动"] += u < bound and prior is not None
            new = turn(l, r, u, t, up)
            lower(new, turn(l, r, s, t, up))
            old = Q(0)
            if prior is not None:
                incoming = turn(l, r, bound, d, up)
                lower(incoming, new)
                old += measure(incoming)
            if d < t:
                batch = full(l, r, d, t) if up else full(l, r, -t, -d)
                lower(batch, new)
                total = Q(0)
                for y in range(d, t):
                    one = full(l, r, y, y+1) if up else full(l, r, -y-1, -y)
                    lower(one, batch)
                    lower(one, new)
                    total += measure(one)
                check(total >= measure(batch), "新批的有向体积为负")
                old += total
            check(old >= measure(new), "新图越过原图")
            removed += old-measure(new)
            split = measure(new)
            for a, b in pairwise(sorted({l, i, i+1, r})):
                limits[a, b] = u
                child = turn(a, b, u, t, up)
                lower(new, child)
                split -= measure(child)
            check(split >= 0, "红拆减少了累计体积")
            removed += split
            final = path[i][0] if up else -path[i][1]
            lower(turn(i, i+1, u, t, up), turn(i, i+1, final, t, up))
            removed += mass(i, i+1, u, t, up)-mass(i, i+1, final, t, up)
    check(removed == expected > 0, "各半层体积和与整层积分不同")
    stats["有理屋面"] += 1


def main():
    stats = Counter()
    rng = Random(727)
    chains(stats, rng)
    kinds = [(0, 5), (1, 5), (0, 4), (1, 4)]
    for i in range(1, 5):
        for path in product(kinds, repeat=i):
            coupling(path, rng, stats)
    for k in range(22):
        path = [(rng.randint(0, 5), rng.randint(8, LENGTH)) for j in range(4+k%4)]
        check_geometry(path, rng, stats)
    for item in ("严格移动", "非空弦名单", "内部链变化", "移动到内部"):
        check(stats[item] > 0, f"{item}没有有效实例")
    for item, n in sorted(stats.items()):
        print(f"{item}核对通过，共 {n} 项")


if __name__ == "__main__":
    main()
