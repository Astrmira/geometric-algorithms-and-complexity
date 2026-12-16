"""笔记 170–174 的精确核验。检查凸窗区域、提前入样、层间费用与网格提升。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product

if __package__:
    from .verify_local_cuttings import chamber_vertices, check, subsets
else:
    from verify_local_cuttings import chamber_vertices, check, subsets


def subfaces(vertices, k):
    return {frozenset(s) for vertex in vertices for s in combinations(vertex, k)}


def chambers(data, chosen):
    # 最后一个非外壁支撑固定作参考平面。各顶点的符号按整系数余子式取得。
    answer = defaultdict(dict)
    for vertex, sign in data.items():
        special = len(sign)-1
        if any(i <= special and i not in chosen for i in vertex):
            continue
        state = {i: sign[i] for i in chosen}
        zeros = [i for i in chosen if not sign[i]]
        for side in product((-1, 1), repeat=len(zeros)):
            state.update(zip(zeros, side))
            answer[frozenset(state.items())][frozenset(vertex)] = sign[special]
    return {s: set(vs) for s, vs in answer.items() if min(vs.values()) < 0 < max(vs.values())}


def restrict(s, labels):
    return frozenset((i, v) for i, v in s if i in labels)


def check_reference_section(dim, vs, cell, first, added, after, inside, candidates,
                            by_mask, all_verts, stats):
    # 在旧格内按对参考截面的作用分类。只用顶点符号和拆分后仍在区域中的格数。
    crossing = set()
    clipping = set()
    for g in added:
        signs = {all_verts[v][g] for v in vs}
        halves = [(s, w) for s, w in by_mask[first | {g}].items() if cell <= s]
        if len(halves) == 2:
            check(len(signs) == 2, "穿过参考截面的支撑没有进入父格")
            crossing.add(g)
        elif len(signs) == 2:
            clipping.add(g)
            if dim == 2:
                check(len(halves) == 1 and sum(g in z for z in halves[0][1]) == 2,
                      "不穿线的候选未在指定旧格留下唯一一条新边")
                stats["单边注入"] += 1
    windows = [(s, w) for s, w in by_mask[first | clipping].items() if cell <= s]
    check(len(windows) == 1, "单侧支撑生成了多于一个参考窗")
    state, win = windows[0]
    check(all(state <= s for s in after), "有区域格落在裁去的半边")
    if dim == 2:
        side_count = 0
        new_count = 0
        for w in after.values():
            for (g,) in subfaces(w, 1):
                side_count += g not in crossing
                new_count += g in clipping
        check(side_count <= len(win)+2*len(crossing), "原有边被过度分割")
        check(new_count <= len(clipping)+2*len(crossing), "裁切新边超出当轮预算")
        stats["二维边递推"] += 1
        return
    rank = dim//2
    names = subfaces(win, rank)
    check(len(win) <= 2*len(names), "窗顶点超过低余维面给出的上界")
    for u in names:
        forced = u & added
        if forced:
            check(any(cell <= s and any(u <= z for z in w)
                      for s, w in by_mask[first | forced].items()),
                  "指定少数紧约束后无法恢复相应的面")
            stats["部分约束提前"] += 1
    for ws in after.values():
        for z in ws:
            if not z & crossing:
                check(z in win, "单侧窗未含未穿线的顶点")
            elif z-crossing:
                check(any(z-{g} in candidates for g in z-crossing),
                      "窗边界新顶点丢失了含穿线支撑的交线")
    # 低维区域格等价于穿面支撑两边的旧格符号同时能在参考截面上达到。
    for u in candidates:
        for g in u & crossing:
            forced = u & added
            adjacent = by_mask[first | forced]
            valid = False
            for s, w in adjacent.items():
                if not cell <= s or (g, 1) not in s:
                    continue
                other = s - {(g, 1)} | {(g, -1)}
                if other in adjacent and any(u <= z for z in w & adjacent[other]):
                    valid = True
                    break
            check(valid, "限制到穿线支撑后无法在低维区域找到相应交线")
            stats["截面降维"] += 1
    stats["单侧凸窗"] += 1


def check_side_probability(first, cell, records, by_mask, all_verts, stats):
    # 逐项枚举二维格中所有入选、未选组合，保留概率比较中的系数一。
    for p in (F(1, 7), F(1, 2), F(5, 7), F(1)):
        remaining = fresh = F(0)
        labels = max(records, key=len)
        for chosen in records:
            added = chosen-first
            prob = p**len(added)*(1-p)**len(labels-chosen)
            for child, w in by_mask[chosen].items():
                if not cell <= child:
                    continue
                fresh += prob*sum(g in added for (g,) in subfaces(w, 1))
                for g in labels-chosen:
                    if len({all_verts[v][g] for v in w}) != 2:
                        continue
                    if sum(child <= s for s in by_mask[chosen | {g}]) == 1:
                        remaining += prob
        check(p*remaining <= (1-p)*fresh, "二维未选候选的概率注入失效")
        stats["单边概率"] += 1


def check_zones(dim, n, seed, stats):
    data = chamber_vertices(dim, n+1, seed)
    labels = frozenset(range(n))
    exterior = frozenset(range(n+1, n+dim+2))
    all_verts = {frozenset(u): v for u, v in data.items() if n not in u}
    cuts = [frozenset(t) for t in subsets(range(n))]
    by_mask = {m: chambers(data, tuple(sorted(m))) for m in cuts}
    for first in cuts:
        # 外层平面固定后，各格分别作为新的凸窗。
        for cell, vs in by_mask[first].items():
            potential = {v for v, signs in all_verts.items()
                         if all(signs[i] in (0, side) for i, side in cell)}
            check(vs == {v for v in potential if v <= first | exterior}, "父格顶点未被完整重建")
            old = first | exterior
            boundary = subfaces(vs, dim-1)
            check(len(boundary)*2 == dim*len(vs), "简单凸窗的棱数错误")
            records = {}
            for chosen in cuts:
                if not first <= chosen:
                    continue
                added = chosen-first
                after = {s: vs1 for s, vs1 in by_mask[chosen].items() if cell <= s}
                check(after, "参考平面在细分后没有相邻格")
                inside = {v for v in potential if v <= old | added}
                candidates = subfaces(inside, dim-1)
                check_reference_section(dim, vs, cell, first, added, after, inside, candidates,
                                        by_mask, all_verts, stats)
                pure = {u for u in candidates if u <= added}
                good = {f for u in pure for f in subfaces([u], dim-2)}
                eligible = set()
                for child, ws in after.items():
                    for z in ws:
                        if z <= added:
                            check(subfaces([z], dim-2) <= good, "内部顶点没有合格二面")
                            stats["窗内顶点"] += 1
                        else:
                            check(any((z-{i}) in candidates for i in z & old), "外壁端点缺少交线")
                            stats["外壁端点"] += 1
                    if dim >= 3:
                        faces = subfaces(ws, dim-2)
                        eligible.update((child, f) for f in faces & good)
                records[chosen] = (pure, eligible)
                # 只将待提升的紧约束加入子窗，其余后续平面的实际启动名单可以任意删减。
                if added:
                    for k in (dim-1, dim):
                        for u in (candidates if k == dim-1 else inside):
                            forced = u & added
                            if not forced:
                                continue
                            forced_cells = by_mask[first | forced]
                            new = [(s, w) for s, w in forced_cells.items() if cell <= s
                                   and sum(u <= z for z in w) >= dim+1-k]
                            check(new, "加入定义支撑后在参考区域丢失了交线或顶点")
                            for s, _ in new:
                                check(restrict(s, first) == cell, "提前后未能恢复原凸格")
                            stats["交线提前" if k < dim else "交点提前"] += 1
                stats["凸窗与子样本"] += 1
            if dim < 3:
                check_side_probability(first, cell, records, by_mask, all_verts, stats)
                continue
            for chosen, (pure, eligible) in records.items():
                added = chosen-first
                if not added:
                    continue
                parents = duplicates = vanished = new_count = 0
                for g in added:
                    prev = chosen-{g}
                    prev_pure, prev_z = records[prev]
                    new_count += len(prev_pure)
                    owners = defaultdict(list)
                    for child, f in eligible:
                        if g not in f:
                            owners[(restrict(child, prev), f)].append(child)
                    for (s, f), preimages in owners.items():
                        check(len(preimages) <= 2, "单次删面超过两个原像")
                        if (s, f) in prev_z:
                            parents += 1
                        else:
                            check((f | {g}) in pure and all(not f <= u for u in prev_pure),
                                  "失去资格的二面没有唯一额外交线")
                            vanished += 1
                        if len(preimages) == 2:
                            # 两侧区域都碰到参考平面。被删平面内应有一条由同一组约束定义的棱。
                            check(all(sum((f | {g}) <= u for u in by_mask[chosen][c]) == 2
                                      for c in preimages), "重复收费没有共同截棱")
                            duplicates += 1
                check((len(added)-dim+2)*len(eligible) == parents+duplicates+vanished,
                      "删面递推项目不守恒")
                check(new_count == (len(added)-dim+1)*len(pure), "交线保留份数错误")
                check(vanished <= 2**(dim-2)*(dim-1)*len(pure), "失去资格的面过多")
                stats["删面等式"] += 1
                stats["共同截棱"] += duplicates
                stats["失去资格二面"] += vanished

def verify_lift(stats):
    # 横截面取一单形和一点的锥。到锥顶的参数不小于 1/5。
    for dim in range(3, 8):
        k = dim-2
        for r in (3, 4, 7):
            for index in product(range(r), repeat=k):
                y = tuple(F(2*j+1, 2*r) for j in index)
                for t in (F(1, 5), F(1, 3), F(4, 5)):
                    # 底面为原点与各坐标轴上 6k 处的点所张单形。
                    coords = [x/(6*k*t) for x in y]
                    check(min(coords) > 0 and sum(coords) < 1, "网格截面超出锥形单形底面")
                    stats["锥形提升"] += 1
                for i in range(k):
                    if index[i]+1 < r:
                        check(y[i] < F(index[i]+1, r) < y[i]+F(1, r), "网格薄层之间缺少隔断")
                        stats["薄层隔断"] += 1


def verify_guards(stats):
    for a, b in product(range(-7, 8), repeat=2):
        if not (a or b):
            continue
        for x, y in product((F(1, 10), F(-1, 10)), repeat=2):
            if abs(a) >= abs(b):
                check(all(abs(y+(u-x)*F(b, a)) < 3 for u in [2, F(21, 10)]),
                      "平面直线未贯穿竖段组")
            else:
                check(all(abs(x+(v-y)*F(a, b)) < 7 for v in [5, F(51, 10)]),
                      "平面直线未贯穿横段组")
            stats["平面横截"] += 1
    # 以下逐个核对三种管的管轴和截面角点，不假设法向量只能沿坐标轴。
    for u in product(range(-3, 4), repeat=3):
        if not any(u):
            continue
        j = max(range(3), key=lambda i: abs(u[i]))
        offsets = ((0, 2, 2), (2, 0, -2), (-2, -2, 0))[j]
        for eps in product((-1, 1), repeat=3):
            y = tuple(v+F(e, 1000) if i != j else F(0)
                      for i, (v, e) in enumerate(zip(offsets, eps)))
            for sign in (-1, 1):
                c = sign*F(sum(map(abs, u)), 10)
                t = (c-sum(v*x for v, x in zip(u, y)))/u[j]
                check(abs(t) < 5, "截面未到达三维管内的交线")
                stats["三维管横截"] += 1
    for h in range(1, 10):
        for b in range(max(h, 8), 40):
            n = b
            for j in range(2, h+1):
                s = (b*n+h-1)//h
                n = b*n+2*s
                check(b**j <= n <= 55*b**j, "二维层间规模失衡")
                for t in range(b+1):
                    check(8*h*(t*s-t*(t-1)//2)+max(b-2*t, 0)*b**j >= b**(j+1),
                          "有一类平面截断数不足以推进归纳")
                    stats["平面轮次归纳"] += 1
    for a in (2**14, 20135, 32000, 110055, 1000000):
        size = (a+499)//500
        s = 13*size
        t = (size+5)//6
        check(12*49*500*(t*s*s-6*s*t*(t-1)//2) >= (7*s)**2*a,
              "外围交线截断不足")
        check(a >= 98*size, "未截小盒的归纳费用不足")
        stats["嵌套立墙归纳"] += 1


def verify_thresholds(stats):
    # 显式枚举半整数门槛及端点，核对隔层数、局部冲突和高维两项的归一化。
    for n in range(1, 41):
        for num in range(2*n+1):
            cap = F(num, 2)
            r = n / max(F(1), cap)
            q = int(cap)+1
            gaps = list(range(0, n+1, q))
            check(len(gaps) >= r/2 and all(j-i > cap for i, j in zip(gaps, gaps[1:])),
                  "切片之间实际隔层不足")
            for k in range(1, 6):
                width = int(cap/(2*k))+1
                cuts = [0, *range(width, n+1, width), n+1]
                fill = max(j-i-1 for i, j in zip(cuts, cuts[1:]))
                check(len(cuts)-1 <= (2*k+1)*r and int(cap/2)+k*fill <= int(cap),
                      "直积分格数或冲突门槛超界")
                for d in (2, 3, 5):
                    big_r = (k+1)*r
                    count = (k+1)*n
                    check(big_r**(d+k-1) == (k+1)**(d+k-1)*r**k*r**(d-1),
                          "提升后的边界项失配")
                    check(n**k*(big_r/count)**(d+k) == r**k*(r/n)**d,
                          "提升后的真实公共交项失配")
                    stats["同时门槛"] += 1
    for d, k, den in product(range(2, 7), range(1, 6), (2, 3, 13, 71)):
        eta = F(1, den)
        for a in (F(0), F(1, 100), F(1, 3), F(1)):
            scale = (1-eta)*a+eta/d
            # 底面取坐标轴长度为 kd/η 的标准单形，检查每个纤维中的全部立方体角点。
            for corner in product((0, 1), repeat=k):
                check(sum(corner)*eta <= k*d*scale, "收缩纤维没有保住立方体")
                stats["收缩后的截面"] += 1


def main():
    stats = Counter()
    for dim, n in ((2, 5), (3, 6), (4, 5), (5, 5)):
        for seed in (172, 351):
            check_zones(dim, n, seed, stats)
    verify_lift(stats)
    verify_guards(stats)
    verify_thresholds(stats)
    print("凸窗区域、分轮抽样和网格提升核验通过")
    for name, count in sorted(stats.items()):
        print(name, count)


if __name__ == "__main__":
    main()
