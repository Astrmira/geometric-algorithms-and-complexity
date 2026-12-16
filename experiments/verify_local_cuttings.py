"""笔记 153–154、162–163 的有限对照，使用整数行列式、全部子样本和精确概率。"""

from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from random import Random


def check(ok, reason):
    if not ok:
        raise ArithmeticError(reason)


def subsets(indices):
    for size in range(len(indices)+1):
        yield from combinations(indices, size)


def det(rows):
    if len(rows) == 1:
        return rows[0][0]
    return sum((-1)**i * a * det(tuple(r[:i]+r[i+1:] for r in rows[1:]))
               for i, a in enumerate(rows[0]) if a)


def substitute(sig, index, value):
    return sig[:index]+(value,)+sig[index+1:]


def chamber_vertices(d, n, seed):
    # 用标准单形的重心坐标。每个支撑由在各个角点处取的整数值确定。
    rng = Random(seed)
    hull = tuple(tuple(int(i == j) for i in range(d+1)) for j in range(d+1))
    walls = []
    while len(walls) < n:
        v = tuple(rng.randrange(-67, 68) for _ in range(d+1))
        if min(v) >= 0 or max(v) <= 0:
            continue
        # 仿射横截性要穷举所有含新支撑的 d 元组，包括含上一张支撑的组合。
        old = hull+tuple(walls)
        if (all(det((*t, v)) for t in combinations(old, d))
                and all(det((*t, v, (1,)*(d+1))) for t in combinations(old, d-1))):
            walls.append(v)
    planes = tuple(walls)+hull
    # 在重心片上检验每 d 个法向量的横截性和每 d+1 个支撑不共点。
    check(all(det((*t, (1,)*(d+1))) for t in combinations(planes, d)),
          "支撑在仿射片上未横截")
    check(all(det(t) for t in combinations(planes, d+1)), "支撑交点重合")
    vertices = {}
    for ids in combinations(range(len(planes)), d):
        rows = [planes[i] for i in ids]
        x = tuple((-1)**j * det(tuple(v[:j]+v[j+1:] for v in rows))
                  for j in range(d+1))
        if sum(x) < 0:
            x = tuple(-a for a in x)
        if min(x) < 0:
            continue
        signs = [sum(a*b for a, b in zip(x, row, strict=True)) for row in planes]
        check(tuple(i for i, c in enumerate(signs) if c == 0) == ids,
              "齐次交点的紧约束不一致")
        vertices[ids] = tuple((a > 0)-(a < 0) for a in signs[:n])
    return vertices


def face_signs(vertices, fixed):
    # 每个相对开面在闭包中都有顶点。简单位置允许独立放开其余所有紧约束。
    ans = set()
    for ids, sig in vertices.items():
        if not all(i in ids for i in fixed):
            continue
        varying = [i for i, a in enumerate(sig) if not a and i not in fixed]
        for values in product((-1, 1), repeat=len(varying)):
            point = list(sig)
            for j, value in zip(varying, values, strict=True):
                point[j] = value
            ans.add(tuple(point))
    return frozenset(ans)


def flood(all_faces, start, blocked):
    seen = set(start)
    todo = list(start)
    while todo:
        sig = todo.pop()
        for j, side in enumerate(sig):
            if not side:
                continue
            other = substitute(sig, j, -side)
            if other in seen or other not in all_faces:
                continue
            if not blocked(j, sig):
                seen.add(other)
                todo.append(other)
    return frozenset(seen)


def fixed_sides(group):
    return tuple(next(iter(z)) if len(z) == 1 else 0
                 for z in map(set, zip(*group, strict=True)))


def fits(sig, sides):
    return all(not a or not b or a == b for a, b in zip(sig, sides, strict=True))


def check_convex(group, host, blocked):
    sides = fixed_sides(group)
    check(all((s in group) == fits(s, sides) for s in host), "合并后的符号块不是凸块")
    for s in group:
        for j, side in enumerate(s):
            if side and substitute(s, j, -side) in group:
                check(not blocked(j, s), "凸块内部残留未切开的缝")
    return sides


def inputs(cells, pairs, labels, mode, rng):
    # 取完整截面、单个开面内的微小单形，或切掉不穿过其他截线的一小条带。
    # 第三种可以把分界向所取一侧平移足够小的正量，再以远处平面补成单形。
    result = {}
    for i in labels:
        carrier = cells[i]
        if mode == "全覆盖" or (mode == "混合" and i % 3 == 0):
            result[i] = carrier
            continue
        cuts = []
        for j in labels:
            if i == j or not pairs[i, j]:
                continue
            if any(len({s[j] for s in pairs[i, k]}) > 1
                   for k in labels if k not in (i, j)):
                continue
            for side in (-1, 1):
                part = frozenset(s for s in carrier if s[j] == side)
                if 1 < len(part) < len(carrier):
                    cuts.append(part)
        if mode in ("切片", "混合") and cuts:
            result[i] = rng.choice(cuts)
        else:
            result[i] = frozenset([rng.choice(sorted(carrier))])
    return result


def check_sample(d, vertices, full, cells, real, keys, sample, stats):
    n = len(cells)
    walls, edge_signs = {}, {}
    for i in sample:
        def stop(j, sig):
            if j not in sample or not keys[i][j]:
                return False
            if not keys[j][i]:
                return True
            if j not in walls:
                return False
            # 交线相对内部命中旧墙，当且仅当旧墙至少包含其一侧相邻开面。
            seam = substitute(sig, j, 0)
            return any(substitute(seam, i, sign) in walls[j] for sign in (-1, 1))

        walls[i] = flood(cells[i], real[i], stop)
        edge_signs[i] = check_convex(walls[i], cells[i], stop)
        check(real[i] <= walls[i], "扩张丢失了真实截面")
        stats["凸墙"] += 1

    def barrier(j, sig):
        return j in walls and substitute(sig, j, 0) in walls[j]

    pending = set(full)
    partial_count = Counter()
    while pending:
        seed = min(pending)
        region = flood(full, [seed], barrier)
        pending -= region
        sides = check_convex(region, full, barrier)
        stats["凸单元"] += 1
        active, partial = set(), set()
        for i in range(n):
            if i in walls:
                continue
            inside = [s for s in cells[i] if substitute(s, i, 1) in region
                      and substitute(s, i, -1) in region]
            if any(s in real[i] for s in inside):
                active.add(i)
                # 微小输入或平移过的分界在同一旧开面内也可能只有部分覆盖。
                if real[i] != cells[i]:
                    for s in inside:
                        if s not in real[i] or len(real[i]) == 1:
                            partial.add(i)
                            break
                        if any(side and substitute(s, j, -side) in cells[i]
                               and substitute(s, j, -side) not in real[i]
                               for j, side in enumerate(s)):
                            partial.add(i)
                            break
        partial_count.update(partial)

        for ids, sig in vertices.items():
            if not fits(sig, sides):
                continue
            incident = [i for i in ids if i < n]
            if len(incident) < 2:
                continue
            old = [i for i in incident if i in walls and sides[i]]
            new = [i for i in incident if i in active]
            if len(old)+len(new) != len(incident):
                continue
            actual = {i for i in incident
                      if all(not keys[i][j] for j in incident if j != i)}
            if not new:
                stats["原顶点"] += 1
                if len(actual) == len(incident):
                    continue
                k = next(i for i in reversed(sample) if i in old and i not in actual)
                check(all(edge_signs[k][j] for j in old if j != k),
                      "新增单元顶点没有对应到最后一道虚墙的顶点")
                stats["墙顶点收费"] += 1
                continue
            if len(incident) != d:
                continue
            if not old:
                virtual = [i for i in new if i not in actual]
                if not virtual or not actual:
                    continue
                check(set(virtual) <= partial, "格内虚标签没有计入局部覆盖")
                k = virtual[0]
                stats["格内混合点"] += 1
            elif any(i in partial for i in new):
                continue
            else:
                check(set(new) <= actual, "完全覆盖未保证真实顶点")
                virtual = [i for i in old if i not in actual]
                if not virtual:
                    continue
                k = next(i for i in reversed(sample) if i in virtual)
                if len(old) > 1:
                    check(all(edge_signs[k][j] for j in old if j != k),
                          "限制到新支撑后丢失了墙顶点")
                    stats["限制墙顶点"] += 1
                    continue
                stats["交线区间"] += 1
            for j in sample:
                if keys[k][j] and not keys[j][k]:
                    check(sig[j] in (0, keys[k][j]),
                          "交点没落在选定约束的可行侧")
    check(all(v <= d for v in partial_count.values()),
          "局部覆盖片数超过原始边界面数")
    stats["子样本"] += 1


def check_probabilities(d, vertices, keys, stats):
    # 直接枚举所有可用约束子集。分别算未要求抽中定义约束的点和抽中后的真顶点。
    labels = tuple(keys)
    for h in range(1, d):
        for fixed in combinations(labels, h):
            k = fixed[0]
            pool = tuple(i for i in labels if i not in fixed
                         and keys[k][i] and not keys[i][k])
            if len(pool) < d-h:
                continue
            candidates = [(set(ids)-set(fixed), sig) for ids, sig in vertices.items()
                          if set(fixed) <= set(ids) <= set(fixed+pool)]
            if not candidates:
                continue
            for p in (Fraction(1, 3), Fraction(1, 2), Fraction(1)):
                tagged = visible = Fraction(0)
                for sub in subsets(pool):
                    prob = p**len(sub)*(1-p)**(len(pool)-len(sub))
                    ok = [marks for marks, sig in candidates
                          if all(sig[i] in (0, keys[k][i]) for i in sub)]
                    visible += prob*len(ok)
                    hits = sum(marks <= set(sub) for marks in ok)
                    tagged += prob*hits
                    if h == d-1:
                        check(hits <= 2, "直线上的区间紧端点超过两个")
                check(p**(d-h)*visible == tagged, "独立删样等式不成立")
                stats["精确期望"] += 1


def example(d, n, seed, stats):
    verts = chamber_vertices(d, n, seed)
    labels = tuple(range(n))
    full = face_signs(verts, ())
    cells = {i: face_signs(verts, (i,)) for i in labels}
    pairs = {(i, j): face_signs(verts, (i, j)) for i in labels for j in labels if i != j}
    rng = Random(seed)
    for mode in ("全覆盖", "混合", "切片", "单片"):
        real = inputs(cells, pairs, labels, mode, rng)
        keys = {i: fixed_sides(real[i]) for i in labels}
        for (i, j), seams in pairs.items():
            for sig in seams:
                check((not keys[i][j]) == all(
                    substitute(sig, j, side) in real[i] for side in (-1, 1)
                ), "原始开面选择未保留全截面性质")
        for sub in subsets(labels):
            check_sample(d, verts, full, cells, real, keys, sub, stats)
        for _ in range(5):
            order = list(labels)
            rng.shuffle(order)
            check_sample(d, verts, full, cells, real, keys, tuple(order), stats)
        check_probabilities(d, verts, keys, stats)


def check_false_supports(n, stats):
    # 笔记 162 的反例。圆周点、瘦三角形与仿射提升均取有理数。
    labels = tuple(range(1, n+1))
    vertices = {}
    lines = {}
    delta = Fraction(1, 10**6)
    for i in labels:
        t = Fraction(i, n+2)
        a = (1-t*t)/(1+t*t)
        b = 2*t/(1+t*t)
        e = Fraction(1, 1000+i)
        polygon = ((a+b*e, b-a*e), (a-b*e, b+a*e), (a*(1+e*e), b*(1+e*e)))
        vertices[i] = polygon
        check(det(tuple((*q, 1) for q in polygon)), "投影瘦三角形退化")
        for k, ((x, y), (u, v)) in enumerate(combinations(polygon, 2)):
            lines[i, k] = (y-v, u-x, x*v-y*u)
    check(all(a*v != b*u for (a, b, _), (u, v, _) in combinations(lines.values(), 2)),
          "两条投影直线平行")
    check(all(det(rows) for rows in combinations(lines.values(), 3)), "三条投影直线共点")
    lifts = {}
    for i, j, k in combinations(labels, 3):
        x, y, z = delta*(i*j+i*k+j*k), -delta*(i+j+k), delta*i*j*k
        check(tuple(u for u in labels if z == u*x+u*u*y+delta*u**3) == (i, j, k),
              "三面交点的支撑集合有误")
        lifts[i, j, k] = (x, y)
        stats["虚三重交坐标"] += 1
    # 每道候选切墙支撑都保留其他整张三角形及全部虚交点，且各标签至少被自身一道墙分离。
    cuts = set()
    for (i, _), (a, b, c) in lines.items():
        check(c != 0, "墙通过中心")
        for j in labels:
            signs = [(a*x+b*y+c)*c for x, y in vertices[j]]
            if i == j:
                if max(signs) == 0 and min(signs) < 0:
                    cuts.add(i)
            else:
                check(min(signs) > 0, "未选标签被一条候选竖直墙截去")
        check(all((a*x+b*y+c)*c > 0 for x, y in lifts.values()),
              "虚交点未落入中央公共开侧")
    check(cuts == set(labels), "有标签与中央开侧重叠")
    for p in (Fraction(1, 3), Fraction(1, 2)):
        expected = Fraction(0)
        for chosen in subsets(labels):
            count = sum(set(chosen).isdisjoint(t) for t in lifts)
            expected += p**len(chosen)*(1-p)**(n-len(chosen))*p**3*count
            stats["虚交抽样事件"] += 1
        check(expected == (p*(1-p))**3*len(lifts), "虚交抽样期望不符")
        stats["虚交期望"] += 1


def check_visible_walls(stats):
    # 笔记 163 只检查有限模板上的射线、严格遮挡与三面独立性。
    # 用抛物线的切线形成若干实际换线，不据此推断渐近换线数。
    f = Fraction
    sites = tuple(f(i, 8) for i in range(1, 8))
    planes = tuple((1+f(1, 150)+u*u/500, -u/250) for u in sites)
    rho = f(1, 5000)
    for j in range(len(planes)-1):
        x = (sites[j]+sites[j+1])/2
        height = planes[j][0]+planes[j][1]*x
        check(1 < height < f(101, 100), "截线模板高度越界")
        check([i for i, (c, q) in enumerate(planes) if c+q*x == height] == [j, j+1],
              "模板换线标签错误")
        for s, w, pu, pv in product((-7, 0, 3, 7), ((1, 0), (f(12, 13), f(5, 13)),
                                                     (f(12, 13), -f(5, 13))),
                                    (f(-1, 111), 0, f(1, 111)), (f(1, 199), f(-1, 199))):
            a, b = w
            t = (height-pu)/a
            start = x-rho*s*t
            check(0 < start < 1 and 0 < t < 2, "长边起点或射线长度错误")
            check(abs(pv+t*b) < 30*(1-x), "见证点未落在两张目标三角形相对内部")
            # 射线与每张完整支撑的高度差都是仿射函数，故只须检查首尾。
            for i, (c, q) in enumerate(planes):
                check(pu < c+q*start and height <= c+q*x,
                      "射线在到达见证点前穿入另一张支撑")
                if i not in (j, j+1):
                    check(height < c+q*x, "见证有第三张支撑")
                else:
                    check(a-rho*s*q > f(1, 2), "交点邻域缺少横截性")
            rows = ((-rho*planes[j][1], 1, 0), (-rho*planes[j+1][1], 1, 0),
                    (0, -b, a))
            check(det(rows), "见证点的三张壁面不独立")
            stats["可见换线"] += 1


def main():
    stats = Counter()
    check_visible_walls(stats)
    for n in (6, 8, 9):
        check_false_supports(n, stats)
    for args in [(3, 7, 43), (3, 7, 617), (4, 6, 491), (4, 6, 783)]:
        example(*args, stats)
    for item in ("墙顶点收费", "限制墙顶点", "格内混合点", "交线区间", "精确期望"):
        check(stats[item] > 0, "缺少对应情形 "+item)
    print("局部切割有限核验通过")
    for label, value in sorted(stats.items()):
        print(label, value)


if __name__ == "__main__":
    main()
