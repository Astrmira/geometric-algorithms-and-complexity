"""笔记 192–193 的有限核验。检查选择直链、补足分隔、四角高度和两侧体积。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check, det, subsets


DIR = ((1, 0), (0, 1), (-1, 0), (0, -1))


def add(u, v):
    return u[0]+v[0], u[1]+v[1]


def edge(u, v):
    return min(u, v), max(u, v)


def crack(width, height, missing, chosen, counts):
    # 允许许多孔、仅在角上相接的两片以及从同一点发出的多个切口。
    tiles = set(product(range(width), range(height)))-missing
    corners = Counter(add(s, d) for s in tiles for d in product(range(2), repeat=2))
    gaps = {v for v, k in corners.items() if k != 4}
    present = {}
    for x, y in tiles:
        around = ((x, y), (x+1, y), (x+1, y+1), (x, y+1))
        for a, b in zip(around, around[1:]+around[:1]):
            present.setdefault(edge(a, b), []).append((x, y))
    cut = set()
    for a, b in present:
        fixed = int(a[0] != b[0])
        if (fixed, a[fixed]) in chosen or len(present[a, b]) == 1:
            cut.add((a, b))
    for v in gaps:
        for d in DIR:
            x = v
            while (k := edge(x, add(x, d))) in present:
                cut.add(k)
                x = add(x, d)
                varying = int(d[0] == 0)
                if x in gaps or (varying, x[varying]) in chosen:
                    break
    seen = set()
    lengths = sum(len(present[k]) for k in cut)
    total = 0
    graph = {s: set() for s in tiles}
    for k in present.keys()-cut:
        a, b = present[k]
        graph[a].add(b)
        graph[b].add(a)
    for t in sorted(tiles):
        if t in seen:
            continue
        comp = {t}
        todo = [t]
        while todo:
            k = todo.pop()
            todo.extend(graph[k]-comp)
            comp.update(graph[k])
        seen.update(comp)
        xx, yy = zip(*comp)
        side = max(xx)-min(xx)+1, max(yy)-min(yy)+1
        check(len(comp) == side[0]*side[1], "补足后的分块不是完整矩形")
        total += 2*sum(side)
        counts["完整块"] += 1
        counts["双向非平凡"] += min(side) > 1
    check(total == lengths, "矩形周长与切开边数不符，可能在块内藏有裂缝")
    counts["网格切割"] += 1


def cuts(rng, counts):
    for missing in subsets(tuple(product(range(1, 3), range(1, 3)))):
        for chosen in subsets(tuple(product((0, 1), range(1, 4)))):
            crack(4, 4, set(missing), set(chosen), counts)
    for _ in range(32):
        w, h = rng.randint(8, 18), rng.randint(8, 15)
        bad = set(rng.sample(list(product(range(w), range(h))), 7))
        pick = {(i, k) for i, d in enumerate((w, h)) for k in range(1, d)
                if rng.randrange(5) == 0}
        crack(w, h, bad, pick, counts)
    # 用独立的整链选择枚举延伸距离，同一横向直链只出现一次。
    for length in range(1, 10):
        for b in range(1, 7):
            q, avg = F(1, b), F(0)
            for chosen in subsets(tuple(range(1, length+1))):
                avg += q**len(chosen)*(1-q)**(length-len(chosen))*min(chosen, default=length)
            check(avg == sum((1-q)**j for j in range(length)) <= b, "延伸长度期望错误")
            counts["直链均值"] += 1


def area2(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])


def affine(a, b, c, za, zb, zc):
    # 由三个投影角点和真高度求仿射面。
    mat = tuple((*v, F(1)) for v in (a, b, c))
    z = za, zb, zc
    dd = det(mat)
    check(dd != 0, "仿射面定点共线")
    return tuple(det(tuple(row[:i]+(w,)+row[i+1:] for row, w in zip(mat, z)))/dd
                 for i in range(3))


def eval_at(f, p):
    return f[0]*p[0]+f[1]*p[1]+f[2]


def surfaces(pts, val, upper):
    # 上壳取所有支撑的最小值，下壳相反。检查四点不共面时正好两片。
    side = 1 if upper else -1
    ans = set()
    for a, b, c in combinations(pts, 3):
        plane = affine(a, b, c, val(a), val(b), val(c))
        if all(side*(eval_at(plane, x)-val(x)) >= 0 for x in pts):
            ans.add(plane)
    check(len(ans) in (1, 2), "四角凸包分片数错误")
    return tuple(sorted(ans))


def meet(u, v):
    # 红线写成 x=a+by，蓝线写成 y=c+dx。
    a, b = u
    c, d = v
    x = (a+b*c)/(1-b*d)
    return x, c+d*x


def clip(poly, val):
    out = []
    for x, y in zip(poly, poly[1:]+poly[:1]):
        a, b = val(x), val(y)
        if a >= 0:
            out.append(x)
        if a*b < 0:
            t = a/(a-b)
            out.append(tuple(s+t*(u-s) for s, u in zip(x, y)))
    return out


def area_and_integral(poly, val):
    # 对凸多边形上的仿射高度作精确积分。
    area = integral = F(0)
    for x, y in zip(poly[1:], poly[2:]):
        t = area2(poly[0], x, y)/2
        check(t >= 0, "多边形方向或裁剪次序错误")
        area += t
        integral += t*(val(poly[0])+val(x)+val(y))/3
    return area, integral


def parts(poly, p1, p2, upper):
    if p1 == p2:
        yield poly, p1
        return
    sign = 1 if upper else -1
    for a, b in ((p1, p2), (p2, p1)):
        cell = clip(poly, lambda x: sign*(eval_at(b, x)-eval_at(a, x)))
        if len(cell) >= 3:
            yield cell, a


def sequence(rng, k, skew):
    # 两条最外线也允许倾斜，给出非仿射矩形的严格四边形。
    return [(F(i, k), F(rng.randint(-5, 5) if skew else 0, 35*k)) for i in range(k+1)]


def grid(rng, nx, ny, skew, counts):
    red = sequence(rng, nx, skew)
    blue = sequence(rng, ny, skew)
    weights = [F(rng.randint(1, 11), 4) for _ in range(ny-1)]
    pts = {(i, j): meet(x, y) for i, x in enumerate(red) for j, y in enumerate(blue)}

    def roof(p):
        x, y = p
        return 4+x/8-y/3-sum(w*max(0, y-c-d*x) for w, (c, d) in zip(weights, blue[1:-1]))

    def rect(i, j, r, s):
        poly = [pts[i, j], pts[r, j], pts[r, s], pts[i, s]]
        check(all(area2(*t) > 0 for t in combinations(poly, 3)), "四边形不严格凸")
        return poly

    big = rect(0, 0, nx, ny)
    upp = surfaces(big, roof, True)
    counts["两片上壳"] += len(upp) == 2
    counts["平上壳"] += len(upp) == 1
    for j in (0, ny):
        for i in range(nx+1):
            v = pts[i, j]
            check(min(eval_at(f, v) for f in upp) == roof(v), "蓝色外边高度发生变化")
            counts["蓝边吻合"] += 1
    # 整个蓝带在改动前后分别积分，和按红蓝共同小格裁剪所得的差值比较。
    outer = F(0)
    for j in range(ny):
        poly = rect(0, j, nx, j+1)
        for sub, g in parts(poly, upp[0], upp[-1], True):
            outer += area_and_integral(sub, lambda x: roof(x)-eval_at(g, x))[1]
    old = new = F(0)
    for i in range(nx):
        line = rect(i, 0, i+1, ny)
        cc = [F(rng.randint(0, 5), 7) for _ in range(4)]
        base = {x: roof(x)-w for x, w in zip(line, cc)}
        floors = surfaces(line, base.__getitem__, False)
        for j in range(ny):
            poly = rect(i, j, i+1, j+1)
            tiled_area = F(0)
            for lowpoly, f in parts(poly, floors[0], floors[-1], False):
                for cell, g in parts(lowpoly, upp[0], upp[-1], True):
                    check(all(eval_at(f, v) <= eval_at(g, v) <= roof(v) for v in cell),
                          "四角替换穿过原格的下界或上界")
                    a, t = area_and_integral(cell, lambda x: eval_at(f, x))
                    tiled_area += a
                    old += area_and_integral(cell, roof)[1]-t
                    new += area_and_integral(cell, lambda x: eval_at(g, x))[1]-t
                    counts["高度裁剪"] += 1
            check(tiled_area == area_and_integral(poly, lambda x: F(0))[0], "上下裁剪丢失面积")
    check(old == new+outer and new >= 0 and outer >= 0, "整块体积与逐片体积不符")
    counts["体积守恒"] += 1


def two_grids(rng, counts):
    # 两个不同的竖向分组作用于上界与翻转后的下界，其水平分块也不相同。
    # 四角高度允许上下相等，内部取严格分离。
    domain = [(F(i), F(j)) for i, j in ((0, 0), (1, 0), (1, 1), (0, 1))]
    border = {p: F(rng.randint(-19, 19), 9) for p in domain}
    ceiling = surfaces(domain, border.__getitem__, True)
    floor = surfaces(domain, lambda p: -border[p], True)

    def build(h, ys, xs):
        # 先指定左右两条边上的严格凹数据，用完整蓝弦连接左右的对应分点。
        # 直接由折线的法向增量构造屋面，再补仿射函数校准三个角。
        skew = F(1, 11)
        vals = [min(eval_at(g, x) for g in h) for x in domain]
        a, b, c, d = vals
        diff = c-b-d+a
        w = abs(diff)/skew
        split = (F(1, 2), skew if diff > 0 else -skew)

        def val(p):
            x, y = p
            z = a+(b-a)*x+(d-a+w/2)*y-w*max(F(0), y-split[0]-split[1]*x)
            return z+sum(min(y*(1-v), v*(1-y)) for v in ys)
        check(all(val(p) == z for p, z in zip(domain, vals)), "屋面校准失败")
        out = []
        for l, r in zip(xs, xs[1:]):
            for j in range(len(ys)+1):
                low = [F(0), *ys][j]
                high = [*ys, F(1)][j]
                rect = [(l, low), (r, low), (r, high), (l, high)]
                cap = surfaces(rect, val, True)
                for poly, plane in parts(rect, cap[0], cap[-1], True):
                    out.append((poly, plane))
        return out

    # 每条蓝色端边在原屋面上仿射，故不在斜折线穿过的高度分块。
    tops = build(ceiling, [F(1, 7), F(5, 7)], [F(0), F(2, 7), F(1)])
    lows = build(floor, [F(1, 5), F(3, 4)], [F(0), F(3, 5), F(1)])
    # 实际红带取两份分块列的共同细分，在红带内分别查凹性。
    total = F(0)
    for l, r in zip([F(0), F(2, 7), F(3, 5)], [F(2, 7), F(3, 5), F(1)]):
        def clipped(items):
            return [(clip(clip(poly, lambda x: x[0]-l), lambda x: r-x[0]), g)
                    for poly, g in items]
        up = clipped(tops)
        down = clipped(lows)
        for layer in (up, down):
            for poly, g in layer:
                if area_and_integral(poly, lambda x: F(0))[0] == 0:
                    continue
                for face, f in layer:
                    if area_and_integral(face, lambda x: F(0))[0] == 0:
                        continue
                    check(all(eval_at(f, x) >= eval_at(g, x) for x in poly), "红带内凹性失效")
                    counts["跨缝凹性"] += 1
        for poly, g in up:
            for poly2, h in down:
                if area_and_integral(poly2, lambda x: F(0))[0] == 0:
                    continue
                inside = poly
                for a, b in zip(poly2, poly2[1:]+poly2[:1]):
                    inside = clip(inside, lambda q: area2(a, b, q))
                check(all(eval_at(g, p)+eval_at(h, p) >= 0 for p in inside), "两次压缩的区间相交")
                total += area_and_integral(inside, lambda x: F(0))[0]
                counts["双侧不交"] += 1
    check(total == 1, "双侧独立划分未保留全域")


def main():
    rng = Random(193194)
    counts = Counter()
    cuts(rng, counts)
    for _ in range(36):
        grid(rng, rng.randint(1, 6), rng.randint(1, 8), rng.randrange(5) != 0, counts)
        two_grids(rng, counts)
    for key in ("两片上壳", "平上壳", "双向非平凡"):
        check(counts[key] > 0, "未检验"+key)
    print("四边形分块及上下屋面的精确核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
