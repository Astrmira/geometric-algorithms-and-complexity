"""笔记 240–246。核对凸集夹层、删样、固定边界和交线计数的有限模型。"""

from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product

from verify_box_cutting_witnesses import polygon, area, inside, side
from verify_local_cuttings import check, subsets


def diff(x, y):
    return tuple(a-b for a, b in zip(x, y))


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def sign(h, p):
    return dot(h, p)-h[-1]


def opposite(h):
    return tuple(-a for a in h)


def affine(x, y, t):
    return tuple(a+t*(b-a) for a, b in zip(x, y))


def cutpoints(poly, h):
    for i, p in enumerate(poly):
        q = poly[i-1]
        u, v = sign(h, p), sign(h, q)
        if u <= 0:
            yield p
        if u*v < 0:
            yield affine(p, q, F(u, u-v))


@lru_cache(None)
def clip(poly, h):
    return polygon(cutpoints(poly, h))


def apply(poly, hs):
    for h in hs:
        poly = clip(poly, h)
    return poly


def rect(x, y):
    return ((1, 0, x), (-1, 0, x), (0, 1, y), (0, -1, y))


def halfplanes(poly):
    result = []
    for i, (x, y) in enumerate(poly):
        u, v = poly[i-1]
        result.append((y-v, u-x, u*y-v*x))
    return tuple(result)


def size(poly):
    return area(poly) if len(poly) > 2 else F(0)


@lru_cache(None)
def center(poly, inner):
    small = apply(poly, inner) if inner else ()
    chosen = small or poly
    o = F(1, 7), F(3, 13)
    if inside(chosen, o):
        return bool(small), o
    pts = set(chosen)
    for i, v in enumerate(chosen):
        w = chosen[i-1]
        d = diff(w, v)
        if v != w:
            t = F(dot(diff(o, v), d), dot(d, d))
            if 0 < t < 1:
                pts.add(affine(v, w, t))
    return bool(small), min(pts, key=lambda v: dot(diff(v, o), diff(v, o)))


frame = polygon(product((-18, 18), repeat=2))
outer = rect(7, 6)
labels = ((3, 4, 5), (2, -5, -7), (8, -1, 41), (-7, 3, -33),
          (1, 1, 15), (-3, 1, 29), (2, -3, 37))
planes = 4
check(all(sign(h, p) < 0 for p in apply(frame, outer) for h in labels[planes:]),
      "外壁必须严格包含外层凸体")


@lru_cache(None)
def cell(hs):
    return apply(frame, hs)


def support(v, w, hs, inner):
    # 先固定该顶点的紧约束，另对格和边分别找最小范数点证书。
    tight = {i for i, h in hs.items() if sign(h, v) == 0}
    required = tight.copy()
    h = next(h for h in (*rect(18, 18), *hs.values()) if sign(h, v) == sign(h, w) == 0)
    for extra in ((), (opposite(h),)):
        target = center(cell(tuple(hs.values())+extra), inner)
        for more in subsets(sorted(set(hs)-tight)):
            keep = tight | set(more)
            big = cell(tuple(hs[i] for i in sorted(keep))+extra)
            if big and center(big, inner) == target:
                required.update(more)
                break
        else:
            raise ArithmeticError("找不到面上极小点证书")
    return frozenset(required)


def samples(inner, stats):
    results = {}
    for ids in subsets(range(len(labels))):
        idx = frozenset(ids)
        triangles = {}
        total = F(0)
        for flip in product(*[(1, -1) if i < planes else (1,) for i in ids]):
            hs = {i: labels[i] if s == 1 else opposite(labels[i]) for i, s in zip(ids, flip)}
            poly = cell(tuple(hs.values()))
            if not size(apply(poly, outer)):
                continue
            middle = center(poly, inner)[1]
            part = F(0)
            for j, u in enumerate(poly):
                z = poly[j-1]
                midpoint = center(polygon((u, z)), inner)[1]
                for v, w in ((u, z), (z, u)):
                    tri = polygon((v, midpoint, middle))
                    if not size(tri):
                        continue
                    part += size(tri)
                    if inner and all(sign(h, v) <= 0 for h in inner):
                        check(size(apply(tri, inner)) == size(tri), "内顶点的面链出了内层")
                        stats["省略内旗"] += 1
                        continue
                    check(tri not in triangles, "重复满维单形")
                    cert = support(v, w, hs, inner)
                    triangles[tri] = cert
                    total += size(apply(tri, outer))
                    if inner:
                        total -= size(apply(tri, inner))
                    for i in idx:
                        vals = [sign(labels[i], p) for p in tri]
                        if i < planes:
                            check(max(vals) <= 0 or min(vals) >= 0, "单形穿过入样支撑")
                        else:
                            check(max(vals) <= 0, "单形离开入样半空间")
                    stats["保留面旗"] += 1
            check(part == size(poly), "完整旗三角剖分面积失配")
        target = size(apply(frame, outer)) - (size(apply(frame, inner)) if inner else 0)
        check(total == target, "夹层面积未正确覆盖")
        results[idx] = triangles
        stats["抽样结果"] += 1
    for idx, triangles in results.items():
        for tri, cert in triangles.items():
            for more in subsets(sorted(idx-cert)):
                small = cert | set(more)
                check(tri in results[small], "删样后没有原样保留")
                stats["删样后保留"] += 1
                if small != idx:
                    stats["严格删样"] += 1
        if len(idx) >= 6:
            for u, v in combinations(triangles, 2):
                check(not size(apply(u, halfplanes(v))), "所保留的单形有内点重叠")
                stats["成对内点检查"] += 1


def cross(u, v):
    return tuple(u[i]*v[j]-v[i]*u[j] for i, j in ((1, 2), (2, 0), (0, 1)))


@lru_cache(None)
def vertex(a, b, c):
    col = (cross(b, c), cross(c, a), cross(a, b))
    det = dot(a, col[0])
    if not det:
        return None
    return tuple(F(dot(row, (a[-1], b[-1], c[-1])), det) for row in zip(*col))


@lru_cache(None)
def corners(hs):
    result = set()
    for triple in combinations(hs, 3):
        v = vertex(*triple)
        if v is not None and all(sign(h, v) <= 0 for h in hs):
            result.add(v)
    return tuple(sorted(result))


def face(points, h):
    k = next(i for i, x in enumerate(h[:3]) if x)
    lifted = {v[:k]+v[k+1:]: v for v in points if not sign(h, v)}
    return [lifted[x] for x in polygon(lifted)]


@lru_cache(None)
def volume6(hs):
    # 沿每个实际刻面取锥，允许锥顶本身在边界上。
    vs = corners(hs)
    if len(vs) < 4:
        return F(0)
    total = F(0)
    for h in hs:
        ring = face(vs, h)
        for i in range(2, len(ring)):
            vectors = [diff(ring[k], vs[0]) for k in (0, i-1, i)]
            total += abs(dot(vectors[0], cross(*vectors[1:])))
    return total


def cut_edge(cell3, u, v):
    lo, hi = F(0), F(1)
    for h in cell3:
        a, b = sign(h, u), sign(h, v)
        if a >= 0 and b >= 0:
            return False
        if a < 0 and b >= 0:
            hi = min(hi, F(a, a-b))
        if a >= 0 and b < 0:
            lo = max(lo, F(a, a-b))
    return lo < hi


def body(tet):
    walls = []
    for u in tet:
        a, b, c = [v for v in tet if v != u]
        normal = cross(diff(b, a), diff(c, a))
        h = (*normal, dot(normal, a))
        check(sign(h, u) != 0, "固定多胞体退化")
        walls.append(h if sign(h, u) < 0 else opposite(h))
    return tuple(walls)


def split(cells, h):
    ans = []
    for c in cells:
        v = [sign(h, p) for p in corners(c)]
        if min(v) < 0 < max(v):
            ans.extend([c+(h,), c+(opposite(h),)])
        else:
            ans.append(c)
    return ans


def seal(stats):
    box = tuple((*normal, 12) for normal in
                ((1, 0, 0), (0, 1, 0), (0, 0, 1), (-1, 0, 0), (0, -1, 0), (0, 0, -1)))
    tet = ((-6, -5, -4), (7, -3, 0), (-2, 7, -5), (1, 2, 8))
    solid = body(tet)
    lines = ((1, 3, -2, 5), (-9, 7, 5, -4), (6, 2, 5, -13))
    check(set(corners(solid)) == set(tet), "固定多胞体的支撑不正确")
    edges = tuple(combinations(tet, 2))
    for ids in subsets(range(3)):
        for order in (edges, edges[::-1]):
            cells = [box]
            for i in ids:
                cells = split(cells, lines[i])
            for u, v in order:
                a, b, _ = diff(v, u)
                w = (b, -a, 0, b*u[0]-a*u[1])
                temp = []
                for c in cells:
                    if cut_edge(c, u, v):
                        parts = split([c], w)
                        check(len(parts) == 2, "经过开格的棱没有触发整墙")
                        temp.extend(parts)
                        stats["立墙"] += 1
                    else:
                        temp.append(c)
                cells = temp
            outer = []
            for c in cells:
                check(all(not cut_edge(c, *e) for e in edges), "有棱未被封住")
                core = c+solid
                if not volume6(core):
                    outer.append(c)
                    continue
                # 穿过开格的实际刻面各给一个外帽，不能用所有壁面的支撑取代。
                caps = [c+(opposite(h),) for h in solid if len(face(corners(core), h)) >= 3]
                check(sum(map(volume6, caps))+volume6(core) == volume6(c),
                      "外帽与内体的体积和不对")
                for a, b in combinations(caps, 2):
                    check(not volume6(a+(b[-1],)), "两个外帽有内部重叠")
                    stats["外帽互斥"] += 1
                outer.extend(caps)
            check(sum(map(volume6, outer))+volume6(solid) == volume6(box), "外部分割体积失配")
            stats["外部凸格"] += len(outer)
            # 改用另一份标号表切内部，接缝两侧仍须恰好覆盖。
            inner = [solid]
            for i in set(range(3))-set(ids):
                inner = split(inner, lines[i])
            check(sum(map(volume6, inner)) == volume6(solid), "内部分割体积失配")
            stats["内部凸格"] += len(inner)


def budget(stats):
    for h in (64, 96, 128, 192, 256):
        n = h*h
        for k in range(1, h//32+1):
            w = F(n, 32*(k+1))
            check(k*(6*h+4*w) < F(n, 2), "端点总变差预算不足")
            for mode in range(3):
                # 高度乘以 2n 后全部为整数，比较时再乘以窄带宽度的分母。
                ends = [[n*n, 2*(2*i-n)**2, 2*n*n-2*(2*i-n)**2][mode] for i in range(n)]
                charge = 0
                for start in range(0, n, h):
                    block = ends[start:start+h]
                    span = max(block)-min(block)
                    charge += span
                    count = sum(abs(x-n*(2*h*j+h+1))*w.denominator <= 2*n*w.numerator
                                for j, x in enumerate(block))
                    check(count <= 1+(F(span, 2*n)+2*w)/h, "分块等距计数失配")
                    stats["凸截面端点块"] += 1
                check(charge <= 4*n*n, "截面变差失配")
    for s, q in product(range(2, 18), range(1, 13)):
        # 在每个薄盒中核对网格可装下的最大下标跨度。
        x = sum(1 for _ in product(range(s), range(s), range(q)))
        for k in range(1, 2*s+1):
            tests = q*(s-1)**2
            check(tests*16*k*k >= x*(k+1)**2, "保留薄盒时的交线下界常数失配")
            stats["强制边界预算"] += 1

def run():
    stats = Counter()
    for inner in ((), rect(3, 2)):
        samples(inner, stats)
    seal(stats)
    budget(stats)
    check(stats["严格删样"] > 0 and stats["省略内旗"] > 0, "退化为平凡核验")
    print("凸集切割的有理数核验通过")
    for label, total in stats.items():
        print(f"{label} {total:,}")


if __name__ == "__main__":
    run()
