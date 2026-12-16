"""笔记 230–233，复算鞍面网格、完整首遇表、精度上限及路径上的单项变化。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import lcm

from verify_local_cuttings import check
from verify_slice_switch_rank import coeff, rank, rational_rank
from verify_visible_calibration import (
    cross, evaluate, frame, inside, intersect, observe, records, sub, triples,
)


def saddle(h, counts):
    d = h+1
    rho = F(1, 8*d)
    eta = F(1, 1000*d**4)
    points = {}
    for i, j in product(range(d), repeat=2):
        u = (i+F(1, 2)+rho*j)/d
        v = (j+F(1, 2)-rho*i)/d
        points[i, j] = u, v, u*v
    for (i, j), (k, l) in combinations(points, 2):
        u, v, w = points[i, j]
        x, y, z = points[k, l]
        sign = (u-x)*(v-y)
        check(sign != 0, "两测试点处在同一条母线上")
        if sign < 0:
            s, t, p, q = i, k, u, x
            check(s != t, "向下的弦未横越任何下方三角形")
        else:
            s, t, p, q = j, l, v, y
            check(s != t, "向上的弦未横越任何上方三角形")
        for a in range(min(s, t)+1, max(s, t)+1):
            lam = (F(a, d)-p)/(q-p)
            x0, y0, z0 = (a0+lam*(b0-a0) for a0, b0 in zip((u, v, w), (x, y, z)))
            diff = z0-x0*y0
            check(0 < lam < 1 and 0 < x0 < 1 and 0 < y0 < 1, "交点脱离测试区")
            check(diff == lam*(1-lam)*sign, "弦与鞍面之差不符")
            check(eta < abs(diff) < 1, "竖向偏差没有落入真实面片")
            counts["真实阻挡"] += 1
        for budget in range(d):
            if (i-k) % (budget+1) == (j-l) % (budget+1) == 0:
                check(abs(s-t) > budget, "同余数对未产生超额阻挡")
                counts["同余阻挡"] += 1
        counts["测试点对"] += 1
    # 只保留行列约束和双向超额约束，独立枚举小网格上的相容子集。
    if h <= 3:
        keys = list(points)
        for k in range(h):
            for mask in range(1, 1 << len(keys)):
                rows = [keys[i] for i in range(len(keys)) if mask & (1 << i)]
                if any((a == c and abs(b-e) > k) or (b == e and abs(a-c) > k)
                       or min(abs(a-c), abs(b-e)) > k for (a, b), (c, e) in combinations(rows, 2)):
                    continue
                check(len(rows) <= (k+1)**2, "通过必要条件的测试点数超界")
                counts["相容子集"] += 1


def label(side, i):
    return "P" if i == "P" else (side, i)


def build(h, bits, raised):
    d = h+1
    eta = F(1, 1000*d**4)
    a = F(1, 10**5)
    shear = F(1, 1000*d**2)
    c = a*shear/100
    kappa = F(1, 10**20*d**6*2**bits)
    tau, eps = kappa/1000, kappa/20000
    delta = eps*kappa**2
    factor = 1-2*eps*c if raised else F(1)
    base, _ = frame(tau)
    docs = {"P": base["P"]}

    def add(side, i, tri, plane):
        # 左半套先把横坐标反射，再以同一公共面为基准缩放高度。
        scale = factor if side == -1 else F(1)
        x, y, z = map(F, plane)
        dom = tuple((side*F(s), F(t)) for s, t in tri)
        docs[label(side, i)] = dom, (side*x*scale, y*scale, 10+(z-10)*scale)

    for side in (1, -1):
        for name, (tri, height) in base.items():
            if name == "P":
                continue
            if name == "Q":
                e = F(1, 10**5)
                tri = [(-1, -90), (-1, 90), (100, 0)] if side == 1 else [
                    (-e, -e), (30, -e-4*(30+e)), (30, -e+4*(30+e))]
            add(side, name, tri, height)

        for i in range(h):
            key = F(i+1, d)
            if side == 1:
                # 右向一套对应下方障碍，原片竖直，投影经剪切后变为窄三角形。
                free = [(-2, -2*key-eta), (6, 6*key-eta), (-2, -2*key-eta-16)]
                v = key+F(1, 3*d)
                center = key, v, key*v-eta-2
                raw = [(key, v, w) for v, w in free]
                plane = (F(1, 100), 0, eps*a*(8-key)/100)
            else:
                free = [(-2, -2*key+eta), (6, 6*key+eta), (-2, -2*key+eta+64)]
                center = F(0), key, F(20)
                raw = [(u, key, w) for u, w in free]
                plane = (0, eps/100, -eps*a*key/100)

            def image(p):
                u, v, w = p
                return side*eps*a*(u+shear*w-8), a*(v+shear*w), eps*c*w

            tri = [image(t)[:2] for t in raw]
            x0, y0, z0 = image(center)
            check(inside(tri, (x0, y0), True), "所取接点不在原片开内部")
            check(evaluate(plane, (x0, y0)) == z0, "原片接点高度错误")
            check(all(evaluate(plane, image(t)[:2]) == image(t)[2] for t in raw), "顶点高度错误")
            add(side, ("T", i), tri, plane)
            for j in (-1, 0, 1):
                b = F(1, 5) if j else F(1, 100)
                apex = (x0-100*delta, y0+100*delta*j*kappa)
                ends = [(20, y0-j*kappa*(20-x0)+s*b*kappa*(20-x0+100*delta)) for s in (-1, 1)]
                add(side, (i, j), [apex, *ends],
                    (1+j*kappa, 1, z0-(1+j*kappa)*x0-y0+j*delta))

    add(1, "C", [(F(-15, 1000), F(5, 10**5)), (20, F(-20010, 10**5)), (20, F(-3998, 10**5))],
        (1, 1, F(8, 100)))
    check(len(docs) == 8*h+12, "两套标签数不对")
    return docs, 10*eps*c


def cross_entry():
    return (1, "Q"), (-1, "Q"), (1, "C"), 2


def basis(docs, h, counts):
    ids = {x: i for i, x in enumerate(docs)}
    rows = []

    def insert(i, j, k, side):
        q, _ = observe(docs, i, j, k, side, counts)
        row = coeff((*q, F(1)), len(ids), ids[i], ids[j])
        scale = lcm(*(x.denominator for x in row))
        rows.append(tuple(int(x*scale) for x in row))

    for side in (1, -1):
        for a, b, u, c, v, edge in records(h):
            for e in (1, 2):
                insert(label(side, a), label(side, b), label(side, u), e)
            if c is not None:
                insert(label(side, c), label(side, b), label(side, v), edge)
    for e in (1, 2):
        insert("P", (1, "C"), (1, "K"), e)
    insert((1, "Q"), (1, "C"), (1, "L"), 1)
    target = 3*len(docs)-4
    check(rank(rows) == len(rows) == target-1, "删去单项后的秩错误")
    insert(*cross_entry())
    check(rank(rows) == rational_rank(rows) == target == len(rows), "全表消元结果有误")
    counts["换面基"] += 1
    return rows


def edge_lines(tri):
    for x, y in combinations(tri, 2):
        yield x[1]-y[1], y[0]-x[0], cross(x, y)


def all_switches(docs, counts):
    # 对每个相交对取真实交线段，随后遍历全部观察边和两个方向。
    pairs = {}
    events = {}
    for i, j in combinations(docs, 2):
        t, f = docs[i]
        u, g = docs[j]
        line = sub(f, g)
        check(any(line), "样本出现重合的支撑面")
        endpoints = set()
        for l in (*edge_lines(t), *edge_lines(u)):
            p = intersect(line, l)
            if p is not None and inside(t, p) and inside(u, p):
                endpoints.add(p)
        if not endpoints:
            continue
        pairs[i, j] = frozenset(endpoints)
        counts["相交对"] += 1
        for k, (tri, h) in docs.items():
            if k in (i, j):
                continue
            for m, n in combinations(range(3), 2):
                a, b = tri[m], tri[n]
                x, y = evaluate(line, a), evaluate(line, b)
                if x*y >= 0:
                    continue
                v = x/(x-y)
                q = tuple(s+v*(r-s) for s, r in zip(a, b))
                if not inside(t, q, True) or not inside(u, q, True):
                    continue
                z, w = evaluate(f, q), evaluate(h, q)
                if w == z:
                    continue
                if any(min(z, w) <= evaluate(hh, q) <= max(z, w) and inside(tt, q)
                       for name, (tt, hh) in docs.items() if name not in (i, j, k)):
                    continue
                events[i, j, k, m, n, w < z, x < 0] = v
                counts["全表可见项"] += 1
    return pairs, events


def recover_positions(first, second, evt, alt, counts):
    # 两个端点的顶点坐标共用一个整数缩放，不能分别改变坐标单位。
    coords = []
    for src in (first, second):
        for tri, height in src.values():
            for p in tri:
                coords.extend((*p, evaluate(height, p)))
    scale = lcm(*(x.denominator for x in coords))
    check(all((x*scale).denominator == 1 for x in coords), "顶点没有整化")
    bound = max(abs(int(x*scale)) for x in coords)
    denom = 1280*bound**5
    power = 1 << (denom**2).bit_length()
    for table in (evt, alt):
        for t in table.values():
            check(t.denominator <= denom, "有理参数分母超出界")
            middle = F(2*int(power*t)+1, 2*power)
            check(middle.limit_denominator(denom) == t, "二进格不能恢复有理参数")
            counts["整坐标参数恢复"] += 1


def motion(first, second, evt, alt, changing, bits, counts):
    # 端点之间在原三角形的仿射高度空间中内插，每次重列全部可见换面。
    last = evt[changing]
    for t in (F(1, 7), F(1, 2), F(5, 6)):
        src = {}
        for name, (tri, old) in first.items():
            new = second[name][1]
            src[name] = tri, tuple(x+t*(y-x) for x, y in zip(old, new))
        sample = Counter()
        _, paths = all_switches(src, sample)
        check(paths.keys() == evt.keys(), "中间参数处有不同的观察项")
        check(all(paths[k] == evt[k] for k in paths if k != changing), "中间参数处有其他位置移动")
        value = paths[changing]
        check(last < value < alt[changing], "活动参数没有严格增加")
        check(int(2**bits*value) == int(2**bits*last), "运动中越过了二进格")
        last = value
        counts["中间表"] += 1
        counts["中间可见项"] += len(paths)


def compare(h, bits, counts):
    first, cutoff = build(h, bits, False)
    second, _ = build(h, bits, True)
    check({x: y[0] for x, y in first.items()} == {x: y[0] for x, y in second.items()}, "投影变化")
    check(not triples(first, counts) and not triples(second, counts), "存在三重交")
    a, b = (basis(src, h, counts) for src in (first, second))
    check(a[:-1] == b[:-1] and a[-1] != b[-1], "基行的变化数不对")
    p, evt = all_switches(first, counts)
    q, alt = all_switches(second, counts)
    bridge = (1, "Q"), (-1, "Q")
    check(p.keys() == q.keys() and [k for k in p if p[k] != q[k]] == [bridge], "交图或投影交段错误")
    check(all("P" in pair or pair == bridge or pair[0][0] == pair[1][0] for pair in p),
          "两套之间有意外的相交对")
    check(evt.keys() == alt.keys(), "观察边、目标对或首遇方向发生变化")
    changed = [k for k in evt if evt[k] != alt[k]]
    check(len(changed) == 1 and changed[0][:5] == (*bridge, (1, "C"), 0, 2), "改变的首遇位置不唯一")
    for k, t in evt.items():
        check(int(2**bits*t) == int(2**bits*alt[k]), "位置落入不同的二进区间")
    for record in (evt, alt):
        check(sum(1 for k in record if k[:2] == bridge) == 1, "两个公共面有多次可见接触")
    recover_positions(first, second, evt, alt, counts)
    motion(first, second, evt, alt, changed[0], bits, counts)
    counts["同表对照"] += 1

    for i in range(h):
        x = 1, ("T", i)
        y = -1, ("T", i)
        bounds = sorted(p[0] for p in second[x][0])
        check(all(evaluate(second[x][1], v) < cutoff for v in second[x][0]), "下方三角形超过隔面")
        check(all(evaluate(second[y][1], v) > cutoff for v in second[y][0]), "上方三角形低于隔面")
        for j in (-1, 0, 1):
            tri, plane = second[1, (i, j)]
            pts = [v for v in tri if evaluate(plane, v) <= cutoff]
            for v, w in combinations(tri, 2):
                t, u = evaluate(plane, v)-cutoff, evaluate(plane, w)-cutoff
                if t*u < 0:
                    pts.append(tuple((t*a-u*b)/(t-u) for a, b in zip(w, v)))
            check(pts and all(bounds[0] < v[0] < bounds[2] for v in pts), "低侧截片离开横坐标带")
            tri, plane = second[-1, (i, j)]
            check(all(evaluate(plane, v) > cutoff for v in tri), "上方延伸片落入隔面下方")
            counts["水平截片"] += 1

    for group in ([[(1, ("T", i))] for i in range(h)],
                  [[(-1, ("T", i))] for i in range(h)],
                  [[(side, (i, j)) for j in (-1, 0, 1)] for side in (1, -1) for i in range(h)]):
        axis = 0 if group[0][0] == (1, ("T", 0)) else 1
        spans = []
        for labels in group:
            vals = [p[axis] for lab in labels for p in first[lab][0]]
            spans.append((min(vals), max(vals)))
        spans.sort()
        check(all(x[1] < y[0] for x, y in zip(spans, spans[1:])), "分组坐标带有重叠")


def main():
    counts = Counter()
    for h in (1, 2, 3, 4, 8, 12):
        saddle(h, counts)
    for h, bits in ((1, 1), (2, 8), (3, 32), (4, 96)):
        compare(h, bits, counts)
    print("鞍面网格、全体首遇及单项变化的精确核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
