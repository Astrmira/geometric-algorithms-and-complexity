"""笔记 175 的有限核验。所有闭交用整系数行列式的符号判定。"""

from collections import Counter
from itertools import combinations

if __package__:
    from .verify_local_cuttings import chamber_vertices, check, subsets
    from .verify_window_zones import chambers, restrict, subfaces
else:
    from verify_local_cuttings import chamber_vertices, check, subsets
    from verify_window_zones import chambers, restrict, subfaces


def compute_masks(dim, n, seed):
    # 以两张额外平面的正半空间截取真实部分。只有最后一张平面是参考截面。
    data = chamber_vertices(dim, n+3, seed)
    auxiliary = set(range(n, n+3))
    bare = {v: sig for v, sig in data.items() if not auxiliary.intersection(v)}
    masks = [frozenset(t) for t in subsets(range(n))]
    zones = {m: chambers(bare, tuple(sorted(m))) for m in masks}
    raw = [(frozenset(ids), s) for ids, s in data.items() if n+2 not in ids]
    # 使用不同的真半空间。二者之外另留一组完整支撑。
    keep = {i: n+(i+seed) % 2 for i in range(n) if (i+seed) % 3}
    full = (1 << len(raw))-1
    signs = {(i, side): sum(1 << pos for pos, (_, s) in enumerate(raw)
                             if s[i] in (0, side))
             for i in range(n+2) for side in (-1, 1)}
    tight = {i: sum(1 << pos for pos, (ids, _) in enumerate(raw) if i in ids)
             for i in range(n+dim+4)}
    true = {i: (b & signs[keep[i], 1] if i in keep else b) for i, b in tight.items()}

    def feasible(constraints, table):
        result = full
        for a in constraints:
            result &= table[a]
        return result

    groups = {}
    for mask, cells in zones.items():
        for c, w in cells.items():
            where = feasible(c, signs)
            faces = {q: subfaces(w, dim-q) for q in range(3)}
            marked = {q: {f for f in faces[q] if where & feasible(f, true)}
                      for q in faces}
            groups[c] = where, faces, marked
    return zones, groups, tight, true, feasible


def check_planarity(dim, groups, stats):
    for _, faces, marks in groups.values():
        for q in (0, 1):
            for u in marks[q]:
                check(all(u-{i} in marks[q+1] for i in u), "真实公共点未被包含它的面继承")
                stats["标记向上保留"] += 1
        check(len(marks[0]) <= 2*len(marks[1]), "标记顶点数超出端点计数")
        if dim < 3:
            continue
        for g in subfaces(faces[0], dim-3):
            facets = {f for f in marks[2] if g <= f}
            edges = {u for u in marks[1] if g <= u}
            graph = {frozenset(f for f in facets if f < u) for u in edges}
            check(len(graph) == len(edges) and all(len(e) == 2 for e in graph),
                  "三维面内有自环、重边或缺少邻面")
            check(len(edges) <= max(0, 3*len(facets)-6, len(facets)-1),
                  "标记边数超出简单平面图上界")
            stats["三维面对偶"] += 1
        check(len(marks[1]) <= 3*(dim-2)*len(marks[2]), "未能从标记二维面给棱计费")


def check_marks(dim, n, seed, stats):
    zones, groups, tight, true, feasible = compute_masks(dim, n, seed)
    check_planarity(dim, groups, stats)
    if dim < 3:
        return
    for first, current in zones.items():
        for c in current:
            where = groups[c][0]
            crossing = {g for g in range(n) if g not in first and
                        sum(c <= s for s in zones[first | {g}]) == 2}
            for chosen, cells in zones.items():
                if not first <= chosen:
                    continue
                child_faces = Counter(f for t in cells if c <= t for f in groups[t][2][2])
                for u, copies in child_faces.items():
                    p = where & feasible(u, true)
                    check(p, "有标记的二维面在父格中没有见证")
                    active = sorted((crossing & chosen)-u)
                    lines = [g for g in active if p & tight[g]]
                    pairs = [(g, t) for g, t in combinations(lines, 2)
                             if p & tight[g] & tight[t]]
                    check(copies <= 2**len(u)*(1+len(lines)+len(pairs)),
                          "同一组紧约束的二维面重复次数超过线排列预算")
                    stats["二维面重复预算"] += 1
                    if copies > 2**len(u):
                        stats["需要额外直线的组"] += 1
                    old = zones[first | (u & chosen)]
                    check(any(c <= t and u in groups[t][2][2] for t in old),
                          "提前入样后的区域格没有相应标记二维面")
                    # 在指定的支撑 g 上找一条有真实公共点的棱。多指定 t 时还须找回端点。
                    for g, t in [(s, None) for s in lines]+pairs:
                        forced = (u & chosen) | {g}
                        if t is not None:
                            forced |= {t}
                        reduced = zones[first | forced]
                        target = u | {g}
                        valid = False
                        for low, vertices in reduced.items():
                            if restrict(low, first) != c or (g, 1) not in low:
                                continue
                            high = low - {(g, 1)} | {(g, -1)}
                            if high not in reduced:
                                continue
                            points = {v for v in vertices & reduced[high] if target <= v}
                            if len(points) != 2:
                                continue
                            witness = p & tight[g] & groups[low][0]
                            if t is not None:
                                witness &= tight[t]
                                check(target | {t} in points, "第二条直线未给出相应棱的端点")
                            if witness:
                                valid = True
                                break
                        check(valid, "降维后丢失真实棱或额外交点")
                        stats["降维后的真实棱" if t is None else "附加端点"] += 1


def check_rounds(stats):
    for h in range(1, 11):
        for b in range(2, 12):
            check(sum(j*b**j for j in range(1, h+1)) <= 2*h*b**h,
                  "多虚支撑的几何衰减求和错误")
            for j in range(2, h+1):
                for a in range(2, 9):
                    for size in range(a+1):
                        ratio = b**(h-j+1)
                        base = ratio**a
                        if size < a:
                            check(ratio**size*b**(h-j) <= base, "父格已有虚支撑时的费用失配")
                        if size:
                            check(ratio**(size-1)*b*b**(h-j) <= base,
                                  "指定另一张虚支撑时的费用失配")
                        stats["末轮概率比"] += 1


def main():
    stats = Counter()
    for dim, n in ((2, 5), (3, 5), (4, 5), (5, 4)):
        for seed in (172, 351):
            check_marks(dim, n, seed, stats)
    check_rounds(stats)
    check(stats["需要额外直线的组"] > 0 and stats["附加端点"] > 0, "核验缺少实际重复的面或端点")
    print("标记二维面、低维截棱与末轮概率核验通过")
    for name, count in sorted(stats.items()):
        print(name, count)


if __name__ == "__main__":
    main()
