"""笔记 251。重建正负两类坐标的墙片，枚举保留指定标签后的全部删样。"""

from collections import Counter
from fractions import Fraction as F

from verify_edge_clearance import diagram, level, power, value
from verify_local_cuttings import check, subsets


def partition(lines, start, a, b, reciprocal, steps):
    # 反向坐标使用 1/t，但从左端到右端的归一化坐标仍然递增。
    pieces, choices = {}, {}
    if not lines:
        return (), {}, {}, set()
    if reciprocal and not a:
        j = min(lines, key=lambda i: (lines[i][0], i))
        return (), {}, {j: lines[j]}, {j}

    def scaled(x):
        return 1/x if reciprocal else x

    def back(u):
        z = scaled(a)+(scaled(b)-scaled(a))*u
        return 1/z if reciprocal else z

    for i, v in lines.items():
        left = value(v, start+a)/(a if reciprocal else 1)
        right = value(v, start+b)/(b if reciprocal else 1)
        check(0 < max(left, right) <= 2*min(left, right), "墙片归一化比例不正确")
        pieces[i] = (right-left, left)
        choices.setdefault(pieces[i], i)
    c, key = min((min(value(g, F(0)), value(g, F(1))), i) for i, g in pieces.items())
    hull = diagram(pieces.values(), F(0), F(1))
    cuts = {back(F(i, steps)) for i in range(steps+1)}
    old = None
    for lo, _, g in hull:
        label = (steps*(g[0]+2*c))//(4*c)
        if old is not None and old != label:
            cuts.add(back(lo))
        old = label
    return tuple(cuts), {(back(l), back(r)): choices[g] for l, r, g in hull}, lines, {key}


def panels(sample, outer, family, eps, stats):
    picked = {-1: outer, **{i: family[i] for i in sorted(sample)}}
    cuts = {}
    for i, (l, r, _) in picked.items():
        cuts.setdefault(l, i)
        cuts.setdefault(r, i)
    results = {}
    q = 1
    while q*q*eps < 16:
        q += 1
    ends = sorted(cuts)
    for l, r in zip(ends, ends[1:]):
        valid = {i: v for i, (u, w, v) in picked.items() if u <= l < r <= w}
        first = {cuts[l], cuts[r]}
        for sign, start in ((1, l), (-1, -r)):
            active = {i: (sign*m, c) for i, (m, c) in valid.items()}
            h = (r-l)/2
            bins = {F(0): -1, h: -1}
            roots = {i: value(v, start)/v[0] for i, v in active.items() if v[0] > 0}
            for i, d in roots.items():
                if 0 < d < h:
                    k = level(d)
                    for a in (power(k), min(h, power(k+1))):
                        bins.setdefault(a, i)
            xs = sorted(bins)
            envelope = diagram(active.values(), start, start+h)
            for a, b in zip(xs, xs[1:]):
                use_near = not (a and b <= 2*a)
                near = {i: active[i] for i, d in roots.items() if use_near and d <= a}
                far = {i: v for i, v in active.items() if i not in near}
                groups = [partition(g, start, a, b, reverse, q) for g, reverse in
                          ((near, True), (far, False)) if g]
                grid = sorted({a, b}.union(*(set(v[0]) for v in groups)))
                if len(groups) == 2:
                    stats["双组叠加"] += 1
                for x, y in zip(grid, grid[1:]):
                    keep = first | {bins[a], bins[b]}
                    top = []
                    for _, hull, group, cert in groups:
                        keep.update(cert)
                        keep.update(j for (lo, hi), j in hull.items() if x <= hi and lo <= y
                                    and (lo <= x <= hi or lo <= y <= hi))
                        u = start+(x+y)/2
                        j = min(group, key=lambda i: (value(group[i], u), i))
                        keep.add(j)
                        top.append(tuple((1-eps/2)*c for c in group[j]))
                    key = sign, tuple(diagram(top, start+x, start+y))
                    check(key not in results, "重复墙片")
                    keep.discard(-1)
                    check(len(keep) <= 16, "指定标签过多")
                    for lo, hi, v in key[1]:
                        for pre, post, w in envelope:
                            if post < lo or hi < pre:
                                continue
                            for u in (max(lo, pre), min(hi, post)):
                                floor = value(w, u)
                                check((1-eps)*floor <= value(v, u) <= (1-eps/4)*floor,
                                      "实际墙顶越界")
                                stats["墙顶端点"] += 1
                    results[key] = frozenset(keep)
    return results


def conflicts(panel, family):
    sign, roof = panel
    hits = set()
    for i, (a, b, v) in enumerate(family):
        left, right = sorted((sign*a, sign*b))
        for u, w, h in roof:
            if max(u, left) <= min(w, right):
                if any(value(v, sign*x) <= value(h, x) for x in (max(u, left), min(w, right))):
                    hits.add(i)
                    break
    return hits


def main():
    stats = Counter()
    outer = (F(0), F(101), (F(0), F(400)))
    data = [(1, 94, 1, 1), (5, 87, 24, 0), (9, 96, 55, 5),
            (7, 97, 0, 160), (2, 99, 68, 19), (11, 98, 3, 80)]
    families = [data, [(101-b, 101-a, v, u) for a, b, u, v in data]]
    for row in families:
        family = [(F(a), F(b), (F(v-u, b-a), u-a*F(v-u, b-a))) for a, b, u, v in row]
        for eps in (F(1, 2), F(1, 4)):
            table = {frozenset(ids): panels(ids, outer, family, eps, stats)
                     for ids in subsets(range(len(family)))}
            weights = Counter()
            for chosen, parts in table.items():
                stats["样本表"] += 1
                for panel, support in parts.items():
                    hits = conflicts(panel, family)
                    check(len(hits & chosen) <= 2, "入样后墙片的闭接触过多")
                    weights[len(hits)] += 1
                    stats["实际凸片"] += 1
                    stats["外部冲突"] += len(hits-chosen)
                    for more in subsets(sorted(chosen-support)):
                        small = support | set(more)
                        check(panel in table[small], "删去非指定标号后墙片改变")
                        if small != chosen:
                            stats["严格删样保留"] += 1
            # 参数取二分之一，均匀枚举全部样本。以有理数底检查指数矩的一个有限实例。
            mass = sum(F(65, 64)**k*v for k, v in weights.items())
            check(mass <= F(11, 10)*sum(weights.values()), "有理指数权超出本例界")
    check(all(stats[k] > 0 for k in ("双组叠加", "外部冲突", "严格删样保留")),
          "缺少两类交叠或删样案例")
    print("缩短墙的精确保留核验通过")
    for name, count in stats.items():
        print(f"{name} {count:,}")


if __name__ == "__main__":
    main()
