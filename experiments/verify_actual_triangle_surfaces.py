"""笔记 337。用有理平面裁剪、扇区链环及边界圈独立核对曲面计数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations
from random import Random

from verify_local_cuttings import check


class Coincidence(Exception):
    """重抽有偶然退化的输入。"""


def det(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])


def cyclic(p):
    return zip(p, p[1:]+p[:1])


def height(h, x):
    return h[0]*x[0]+h[1]*x[1]+h[2]


def diff(f, g):
    return tuple(a-b for a, b in zip(f, g))


def inside(t, x):
    return min(det(a, b, x) for a, b in cyclic(t))


def crossing(p, q, a, b):
    return tuple((a*y-b*x)/(a-b) for x, y in zip(p, q))


def bisect(poly, h):
    left, right, ends = [], [], []
    for p, q in cyclic(poly):
        a, b = height(h, p), height(h, q)
        if a == 0:
            raise Coincidence
        (left if a < 0 else right).append(p)
        if a*b < 0:
            x = crossing(p, q, a, b)
            left.append(x)
            right.append(x)
            ends.append(x)
    check(len(ends) in (0, 2), "支撑直线的端点数不对")
    return [p for p in (left, right) if p], ends


def sample(rng, n):
    triangles, planes = [], []
    for _ in range(n):
        d = rng.randrange(15, 89)
        cx, cy = (rng.randrange(-32, 33) for _ in range(2))
        raw = ((-d, -d), (d, -d), (0, d))
        a, b = rng.randrange(1, 17), rng.randrange(-16, 17)
        t = [(Q(cx)+Q(a*x-b*y, 13), Q(cy)+Q(b*x+a*y, 13)) for x, y in raw]
        triangles.append(t)
        planes.append(tuple(rng.randrange(-97, 98) for _ in range(2))+(rng.randrange(-1700, 1701),))
    return triangles, planes


def true_counts(tris, hs):
    # 直接求真交段端点、三张支撑的交点，与后面的曲面计数分开进行。
    ends = defaultdict(list)
    triples = set()
    for i, j in combinations(range(len(tris)), 2):
        for a, b in ((i, j), (j, i)):
            _, pts = bisect(tris[a], diff(hs[a], hs[b]))
            for p in pts:
                u = inside(tris[b], p)
                if u == 0:
                    raise Coincidence
                if u > 0:
                    ends[i, j].append(p)
        if len(ends[i, j]) not in (0, 2):
            raise Coincidence
    for i, j, k in combinations(range(len(tris)), 3):
        a, b, c = diff(hs[i], hs[j])
        d, e, f = diff(hs[i], hs[k])
        if a*e == b*d:
            raise Coincidence
        p = Q(b*f-c*e, a*e-b*d), Q(c*d-a*f, a*e-b*d)
        s = min(inside(tris[u], p) for u in (i, j, k))
        if s == 0:
            raise Coincidence
        if s > 0:
            triples.add((i, j, k))
    return {ij: v for ij, v in ends.items() if v}, triples


class Partition:
    def __init__(self, n):
        self.parents = list(range(n))

    def root(self, a):
        while self.parents[a] != a:
            self.parents[a] = self.parents[self.parents[a]]
            a = self.parents[a]
        return a

    def join(self, a, b):
        self.parents[self.root(b)] = self.root(a)

    def number(self):
        return len({self.root(a) for a in range(len(self.parents))})


def facets(tris, hs, ends):
    # 先用其他整张支撑切分。每条真实交段端点也要在完整一侧切开。
    cells = []
    for i, t in enumerate(tris):
        current = [t]
        for j, plane in enumerate(hs):
            if i != j:
                current = [q for p in current for q in bisect(p, diff(hs[i], plane))[0]]
        extra = [p for ij, pair in ends.items() if i in ij for p in pair if inside(t, p) > 0]
        for face in current:
            path = []
            for x, y in cyclic(face):
                path.append(x)
                add = []
                for p in extra:
                    if det(x, y, p) != 0:
                        continue
                    k = int(x[0] == y[0])
                    t0 = (p[k]-x[k])/(y[k]-x[k])
                    if t0 in (0, 1):
                        raise Coincidence
                    if 0 < t0 < 1:
                        add.append((t0, p))
                path.extend(p for _, p in sorted(add))
            cells.append((i, path))
    return cells


def charts(tris, hs, cells):
    edges = defaultdict(list)
    count = 0
    for q, (i, face) in enumerate(cells):
        for j, (x, y) in enumerate(cyclic(face)):
            low, high = (count+j, count+(j+1) % len(face))
            a, b = x+(height(hs[i], x),), y+(height(hs[i], y),)
            if a > b:
                low, high = high, low
                a, b = b, a
            edges[a, b].append((q, i, low, high))
        count += len(face)
    for e, data in edges.items():
        check(len(data) in (1, 2, 4), "支撑切开后的边侧数不对")
        if len(data) == 4:
            check(sorted(Counter(p[1] for p in data).values()) == [2, 2], "真交段的面侧错误")
    return edges, count


def verify_one(n, pairs, triples, hs, cells, edges, count, sign):
    corners, faces = Partition(count), Partition(len(cells))
    tail = []
    glued = 0
    for (a, b), data in edges.items():
        if len(data) == 1:
            tail.extend(data)
            continue
        if len(data) == 4:
            # 一个支撑低于另一个时才接合。反向计算时同时翻转所有高度。
            selected = []
            for q, i, low, high in data:
                j = next(j for _, j, _, _ in data if j != i)
                z = sum(height(diff(hs[i], hs[j]), p) for p in cells[q][1])
                check(z != 0, "面片内部恰在支撑交线上")
                (selected if z*sign < 0 else tail).append((q, i, low, high))
            data = selected
        check(len(data) == 2, "配对数不对")
        (u, _, p, r), (v, _, t, w) = data
        corners.join(p, t)
        corners.join(r, w)
        faces.join(u, v)
        glued += 1
    vertices = corners.number()
    chi = vertices-glued-len(tail)+len(cells)
    c = faces.number()
    betti = c-chi
    boundary = Partition(count)
    degree = Counter()
    touches = set()
    for q, _, low, high in tail:
        p, t = corners.root(low), corners.root(high)
        degree[p] += 1
        degree[t] += 1
        boundary.join(p, t)
        touches.add(faces.root(q))
    check(len(touches) == c, "出现闭曲面分支")
    check(set(degree.values()) == {2}, "边界链环不是圆周")
    rings = len({boundary.root(p) for p in degree})
    genus2 = 2*c-chi-rings
    check(genus2 >= 0 and genus2 % 2 == 0, "亏格计数错误")
    check(chi == n-pairs+triples, "欧拉示性数与真实事件计数不符")
    check(0 <= betti <= 2*pairs, "第一同调维数超过负转角预算")
    return betti, genus2//2


def run():
    rng = Random(337)
    total = Counter()
    for n in range(1, 10):
        for _ in range(24):
            for attempt in range(100):
                try:
                    t, h = sample(rng, n)
                    ends, triples = true_counts(t, h)
                    cells = facets(t, h, ends)
                    edges, count = charts(t, h, cells)
                except Coincidence:
                    continue
                break
            else:
                raise ArithmeticError("未取得一般位置实例")
            total.update(inputs=1, intersections=len(ends), triples=len(triples))
            for sign in (1, -1):
                b, g = verify_one(n, len(ends), len(triples), h, cells, edges, count, sign)
                total.update(charts=1, betti=b, genus=g, holes=int(b > 0))
    check(min(total[k] for k in ("triples", "holes", "genus")) > 0, "未覆盖真正有把手的样本")
    print("有理三角形输入", total["inputs"], "相交对", total["intersections"], "三重交", total["triples"])
    print("上下曲面", total["charts"], "有回路的曲面", total["holes"],
          "第一同调维数总和", total["betti"], "亏格总和", total["genus"])


if __name__ == "__main__":
    run()
