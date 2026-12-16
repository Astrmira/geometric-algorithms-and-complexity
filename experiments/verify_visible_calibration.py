"""手册第 7 问，按有理数检查可见换面、全秩测量及增补前后的真实三元组。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from math import lcm
from random import Random

from verify_local_cuttings import check
from verify_slice_switch_rank import coeff, rank, rational_rank


def sub(x, y):
    return tuple(a-b for a, b in zip(x, y))


def cross(a, b):
    return a[0]*b[1]-a[1]*b[0]


def evaluate(h, p):
    return h[-1] + sum(a*b for a, b in zip(h, p))


def inside(tri, p, strict=False):
    a, b, c = tri
    area = cross(sub(b, a), sub(c, a))
    v = cross(sub(b, p), sub(c, p))/area
    w = cross(sub(c, p), sub(a, p))/area
    t = min(v, w, 1-v-w)
    return t > 0 if strict else t >= 0


def intersect(u, v):
    z = cross(u, v)
    if not z:
        return None
    return ((u[1]*v[-1]-u[-1]*v[1])/z, (v[0]*u[-1]-u[0]*v[-1])/z)


def triples(docs, counts):
    result = set()
    for a, b, c in combinations(docs, 3):
        t = (a, b, c)
        counts["真实三元组候选"] += 1
        aa, bb, cc = (docs[i][1] for i in t)
        u, v = sub(bb, aa), sub(cc, aa)
        q = intersect(u, v)
        if q is not None:
            if all(inside(docs[i][0], q) for i in t):
                result.add(t)
            continue
        if any(x[0] == x[1] == 0 and x[-1] != 0 for x in (u, v, sub(u, v))):
            continue
        # 支撑依赖时用全部边界线求出可能公共集的极点。
        lines = [u, v]
        for i in t:
            pts = docs[i][0]
            for j, k in combinations(pts, 2):
                lines.append((j[1]-k[1], k[0]-j[0], cross(j, k)))
        for h, g in combinations(lines, 2):
            q = intersect(h, g)
            if q is not None and not evaluate(u, q) and not evaluate(v, q):
                if all(inside(docs[i][0], q) for i in t):
                    result.add(t)
                    break
    return result


def frame(tau):
    # 每张观察面第一个位置为顶点，其后两个点在宽边上。
    docs = {}
    def put(name, corners, h):
        check(all(isinstance(t, (int, F)) for t in (*h, *(x for p in corners for x in p))),
              "校准数据在入表前已经使用了近似数")
        docs[name] = (tuple(tuple(map(F, p)) for p in corners), tuple(map(F, h)))
    deck = [(-100, -100), (100, -100), (0, 100)]
    put("P", deck, (0, 0, 10))
    put("Q", deck, (F(1, 2), 0, 8))
    for name, x, h in (("K", 10, F(29, 10)), ("L", 16, F(59, 10))):
        corners = [(x, 99980), (x-tau, -20), (x+tau, -20)]
        plane = (h/tau, 1, 7-x*h/tau) if name == "K" else (F(1, 2)+h/tau, 1, 15-x*h/tau)
        put(name, corners, plane)
    w10, w16 = 1-F(8, 10**4), 1-F(14, 10**4)
    for i, a, b, c, d in ((1, F(1, 2), F(-2), -w10/12, 16*w10/12),
                           (2, F(1, 3), F(-37, 3), -w16/12, 10*w16/12)):
        corners = [(10002, 10002*a+b), (2, 2*a+b-1), (2, 2*a+b+1)]
        put("Z"+str(i), corners, (1-a/2+c, F(1, 2), -b/2+d))
    return docs, put


def model(n, crossing, size):
    kappa = F(1, 10**size)
    tau = kappa/1000
    eps = tau/20
    delta = eps*kappa**2
    docs, put = frame(tau)
    # 一组保留原有三重交，另一组原三角形彼此分开。
    base = [(0, F(1, 600)), (-eps, F(-1, 600)), (eps, F(-1, 600))]
    first = [(0, 0, 0), (F(1, 20), eps/4, 0), (F(-1, 20), -eps/7, 0)]
    for i in range(n):
        h = first[i] if crossing and i < 3 else (F(1, 80), eps/11, eps*F(i+2, 16))
        put(("T", i), base, h)
        y0 = F(2*i+1, 20000)
        z0 = evaluate(h, (F(0), y0))
        for j in (-1, 0, 1):
            b = F(1, 5) if j else F(1, 100)
            apex = (-100*delta, y0+100*delta*j*kappa)
            ends = [(20, y0-20*j*kappa+s*b*kappa*(20+100*delta)) for s in (-1, 1)]
            put((i, j), [apex, *ends], (1+j*kappa, 1, z0-y0+j*delta))
    return docs


def records(n):
    # 第一种接触给出整条相等直线，第二种只取一个额外点。
    yield ("P", "Q", "Z2", None, None, None)
    yield ("Q", "Z1", "L", "P", "K", 1)
    yield ("P", "Z2", "K", "Q", "L", 2)
    yield ("P", "K", "Z1", "Q", "Z1", 2)
    yield ("Q", "L", "Z2", "P", "Z2", 1)
    for i in range(n):
        for j in (-1, 0, 1):
            yield ("P", (i, j), "K", "Q", "L", 1)
        yield ((i, 1), ("T", i), (i, 0), (i, -1), (i, 0), 1)


def observe(docs, i, j, k, edge, counts):
    tri, h = docs[k]
    d = sub(docs[i][1], docs[j][1])
    a, b = tri[0], tri[edge]
    u, v = evaluate(d, a), evaluate(d, b)
    check(u*v < 0, f"观察边没有在内部横穿 {i}、{j}，观察面 {k}，边 {edge}")
    t = u/(u-v)
    q = tuple(x+t*(y-x) for x, y in zip(a, b))
    check(all(inside(docs[f][0], q, True) for f in (i, j)), "换面点落在指定三角形外")
    z = evaluate(docs[i][1], q)
    z0 = evaluate(h, q)
    check(z != z0 and z == evaluate(docs[j][1], q), "目标或观察面高度不符")
    for f in docs.keys()-{i, j, k}:
        plane = docs[f][1]
        lo, hi = sorted((z, z0))
        if lo <= evaluate(plane, q) <= hi:
            check(not inside(docs[f][0], q), f"目标 {i}、{j} 被 {f} 遮挡")
    counts["真实可见测量"] += 1
    return q, 1-t


def measure(source, n, d, rng, counts):
    # 把第一个投影顶点换成以原顶点为重心的额外维单形。
    # 额外维截面沿坐标正向移动时，原三角形只截去靠近底边的窄条。
    ids = {name: i for i, name in enumerate(source)}
    gradients = {name: tuple(F(rng.randint(-8, 8)) for _ in range(d-3)) for name in source}
    step = F(1, 10**68)
    plain = (F(0),)*(d-3)
    rows = []
    def add(i, j, k, edge, vec):
        projected = {}
        dist = sum(vec)
        for label, (tri, h) in source.items():
            a = tri[0]
            # 额外顶点取一批标准基向量和负的全一向量。
            # 最小顶点组重心权为额外坐标和，等号给新底边。
            base = tuple(tuple(p+dist*(q-p) for p, q in zip(b, a)) for b in tri[1:])
            delta_h = sum(x*y for x, y in zip(vec, gradients[label]))
            projected[label] = ((a, *base), (*h[:2], h[2]+delta_h))
        q, width = observe(projected, i, j, k, edge, counts)
        check(width > 0 and sum(vec) < 1, "投影顶点组的权重不足")
        row = coeff((*q, *vec, F(1)), len(ids), ids[i], ids[j])
        scale = lcm(*(x.denominator for x in row))
        rows.append(tuple(int(x*scale) for x in row))
    for a, b, u, c, v, edge in records(n):
        first = a, b, u, 1
        add(*first, plain)
        add(a, b, u, 2, plain)
        if c is not None:
            add(c, b, v, edge, plain)
        for l in range(d-3):
            add(*first, tuple(step if j == l else F(0) for j in range(d-3)))
    expected = d*len(source)-d-1
    check(rank(rows) == expected == len(rows), "实测事件的联合秩没有饱和")
    check(rational_rank(rows) == expected, "反序有理消元没有复现联合秩")
    counts["满秩表"] += 1
    counts["所需秩合计"] += expected


def main():
    counts = Counter()
    rng = Random(211212)
    for n, crossing, size in ((1, False, 11), (3, True, 12), (4, False, 13), (6, True, 13)):
        source = model(n, crossing, size)
        old = {i: v for i, v in source.items() if i[0] == "T"}
        old_intersections = triples(old, counts)
        check(len(old_intersections) == int(crossing), "原始公共点数不符")
        check(triples(source, counts) == old_intersections, "校准后出现额外公共点")
        counts["无新增三重交"] += 1
        for d in (3, 4, 5):
            measure(source, n, d, rng, counts)
    print("可见校准构造的精确核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
