"""对照 222–228，用有理数检验真实面、阻挡弦、撤线与两种冲突口径。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb
from random import Random

from verify_interval_caps import intervals
from verify_local_cuttings import check, subsets
from verify_nested_roofs import red_rays, split
from verify_roof_thinning import val, vertex
from verify_stable_wall_blocks import prepared, proof


def affine(f, v):
    return f[0]*v[0]+f[1]*v[1]+f[2]


def vertices(inequalities):
    out = set()
    for triple in combinations(inequalities, 3):
        p = vertex(triple)
        if p is not None and all(val(r, p) >= 0 for r in inequalities):
            out.add(p)
    return out


def piercing(counts):
    # 每份例子在同一批底面顶点上给下地形，检查上方点对的联合可行性。
    points = tuple(product(range(3), repeat=2))
    rng = Random(224)
    for k in range(6):
        upper = [15-x*x-y*y for x, y in points]
        lower = [h if k == 0 else h-rng.randrange(1+k*3) for h in upper]
        rows = [(x, y, 1, -z) for (x, y), z in zip(points, lower)]
        funcs = sorted(vertices(rows))
        check(funcs, "下地形没有上支撑面")
        for i, j in combinations(range(len(points)), 2):
            x, y = points[i], points[j]
            u, v = upper[i], upper[j]
            constraints = [(-x[0], -x[1], -1, u), (-y[0], -y[1], -1, v)]
            feasible = bool(vertices(rows+constraints))
            # 沿弦考察所有仿射限制的交点，由此独立计算最小凹上界与弦的最大高差。
            lines = [(affine(f, x)-u, affine(f, y)-v) for f in funcs]
            events = {F(0), F(1)}
            for (a, b), (c, d) in combinations(lines, 2):
                if a-c != b-d:
                    t = (a-c)/(a-c-b+d)
                    if 0 < t < 1:
                        events.add(t)
            gap = max(min(a*(1-t)+b*t for a, b in lines) for t in events)
            check(feasible == (gap <= 0), "仿射可行性与阻挡弦不一致")
            counts["平面分隔对"] += 1
            counts["弦受阻挡"] += int(not feasible)

        # 把上方抽样点按其对底面支撑顶点的命中模式分组，检查二元浅迹界。
        traces = [{i for i, x in enumerate(points) if affine(f, x) <= upper[i]} for f in funcs]
        check(set.union(*traces) == set(range(9)), "上支撑面未覆盖全部要求")
        for sub in subsets(tuple(range(9))):
            pairs = {frozenset(r & set(sub)) for r in traces if len(r & set(sub)) == 2}
            check(len(pairs) <= 4*len(sub), "二元浅迹数超界")
            counts["二元浅迹子表"] += 1


def barriers(counts):
    # 223 的支撑平面安全距离，以及 228 的整条主带内反复穿过真实片。
    B = 64
    for s in (2, 3, 4, 8):
        Y = B**(2*s+2)
        M = 1000*Y
        e = F(1, 100*s*s)
        check(8*s*s*e < F(4, 3) and M**3 > 4*M*M, "安全距离或主带间隔不足")
        for a, b in intervals(s):
            y, z = B**(a+b), F(B**a, 2)
            check(z-1 > F(B**a, 8)+F(y+1, 8*B**b), "顶点见证不耐单位偏移")
            for t in range(a, b+1):
                g = min(F(y, B**t), F(B**t*(Y-y), Y-B**(2*t)))
                check(g-z > 2*(1+F(4*Y, M)), "主带中间竖截面没有足够的阻挡余量")
                for k in (1, 2, 4, 9):
                    n = (8*s+2)*(k+1)
                    r = F(n, k)
                    check(n//r == k and 8*s <= r <= 18*s, "实际冲突预算或规模有误")
                    for j in range(1, s+1):
                        x = M**(3*j)
                        left = F(3*x, 4*M)
                        right = 3*M*x
                        # 移到内部前的极端误差只使用横向权重，与线段倾角无关。
                        for d in range(k+1):
                            lo = x+F(x*d, k+1)
                            mid = lo+F(x, 2*(k+1))
                            for site in (lo, mid):
                                w = (site-left)/(right-left)
                                check(0 < w < F(1, M), "转移线段在半条带处超出权重界")
                            check(z-F(4*Y, M) > 0 and z+F(8*Y, M) < g, "未能强制一次真实横穿")
                            counts["下方独立穿越"] += 1
                        counts["整组主带"] += 1


def clip(poly, row):
    # 闭半平面精确裁剪。相邻片的公共顶点不重复计。
    out = []
    for v, w in zip(poly, poly[1:]+poly[:1]):
        a, b = affine(row, v), affine(row, w)
        if a >= 0:
            out.append(v)
        if a*b < 0:
            out.append(tuple(F(a*l-b*h, a-b) for h, l in zip(v, w)))
    return out


def turn(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])


def edge_counts(poly, other):
    total = 0
    for a, b in zip(poly, poly[1:]+poly[:1]):
        for x, y in zip(other, other[1:]+other[:1]):
            if turn(a, b, x)*turn(a, b, y) < 0 and turn(x, y, a)*turn(x, y, b) < 0:
                total += 1
    return total


def trimmed(counts):
    # 取若干上支撑面，将任意下方三角形的高度分别同它们比较。
    rng = Random(227)
    roof = [(2*a, 2*b, 70-a*a-b*b) for a, b in product((-5, 0, 5), repeat=2)]
    polygons = []
    violations = 0
    for _ in range(80):
        raw = [tuple(rng.randrange(-10, 11) for _ in range(2)) for _ in range(3)]
        if not turn(*raw):
            continue
        h = (rng.randrange(-8, 9), rng.randrange(-8, 9), F(rng.randrange(-80, 65)*37+1, 37))
        poly = raw[:]
        violated = 0
        for f in roof:
            r = tuple(a-b for a, b in zip(f, h))
            violated += int(any(affine(r, p) < 0 for p in raw))
            poly = clip(poly, r)
        check(len(poly) <= 3+violated, "剪裁新增边未能分给违规标签")
        for v in poly:
            check(affine(h, v) <= min(affine(f, v) for f in roof), "裁后仍有顶点越出屋面")
        if len(poly) < 3:
            continue
        violations += violated
        polygons.append(poly)
        counts["裁后多边形"] += 1
    check(sum(map(len, polygons)) <= 3*len(polygons)+violations, "多边形总边数超界")
    for a, b in combinations(polygons, 2):
        total = edge_counts(a, b)
        check(total <= 14, "两条闭多边形周界横穿超过十四次")
        counts["周界比较"] += 1
        counts["普通交点"] += total


def sweeps(counts):
    # 固定所有蓝行的撤除顺序。每次只移除一行，逐一保留新旧块的共同证书。
    rng = Random(226)
    w, h = 10, 10
    labels = tuple(range(2, w-1))
    masks = tuple(frozenset(t) for t in subsets(labels))
    for _ in range(3):
        marks = {(rng.randint(1, w-1), rng.randint(1, h-1)):
                 frozenset(rng.sample(labels, rng.randrange(3))) for _ in range(8)}
        data = {m: prepared(m, w, h, marks) for m in masks}
        order = list(range(1, h))
        rng.shuffle(order)
        before = {}
        for step in range(h):
            selected = set(order[step:])
            after = {}
            events = {}
            for m, (xs, holes, layout) in data.items():
                owner = split(layout, red_rays(layout, selected), selected)
                parents = {}
                certs = {}
                for q in set(owner.values()):
                    a, b, c, d = q
                    box = xs[a], xs[b], c, d
                    parents[q] = box
                    certs[box] = proof(q, data[m], m, selected, h, counts)
                pieces = {p: parents[q] for p, q in owner.items()}
                after[m] = pieces, certs
                events[m] = {}
                if not step:
                    continue
                old_map, old_cert = before[m]
                old_rows = {}
                for point, box in pieces.items():
                    old_rows.setdefault(box, set()).add(old_map[point])
                for box, rows in old_rows.items():
                    if box in old_cert:
                        continue
                    check(len(rows) in (1, 2), "一次撤线效果超出两只旧块")
                    need = certs[box]
                    for old in rows:
                        check(old[0] <= box[0] < box[1] <= old[1], "新块越过原有红切口")
                        need |= old_cert[old]
                    events[m][box, frozenset(rows)] = need
                    counts["只变窄的块" if len(rows) == 1 else "合并的块"] += 1
            for m, changes in events.items():
                for key, need in changes.items():
                    for extra in subsets(tuple(m-need)):
                        check(key in events[need | frozenset(extra)], "删去未指定标签后分层发生改变")
                        counts["新旧块删样"] += 1
            before = after

    # 对一个缺口后的直链，遍历排列和截停位置。第 d 次见证概率须为 (1-1/q)^d/d。
    for s in range(1, 7):
        visits = Counter()
        total = 0
        for p in permutations(range(s)):
            total += 1
            for d in range(1, s+1):
                if p[d-1] == max(p[:d]):
                    visits[d, p[d-1]+1] += 1
        for q in (1, 2, 5):
            z = 1-F(1, q)
            prob = [F(0)]*(s+1)
            for j in range(s+1):
                prob[j] = comb(s, j)*z**j*(1-z)**(s-j)
            for d in range(1, s+1):
                mass = sum(F(visits[d, k], total)*sum(prob[k:]) for k in range(d, s+1))
                check(mass == z**d/d, "随机截停的首次阻挡概率不对")
                counts["撤线概率"] += 1


def main():
    counts = Counter()
    piercing(counts)
    barriers(counts)
    trimmed(counts)
    sweeps(counts)
    print("地形分隔、主带障碍、裁边与撤线核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
