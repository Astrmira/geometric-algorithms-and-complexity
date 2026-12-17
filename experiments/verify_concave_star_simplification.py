"""用精确有理数复核 307–309 的删点、重铺、叠层体积和墙端凸包。"""

from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations
from random import Random

from verify_local_cuttings import check


RAYS = (
    (5, 0), (4, 3), (3, 4), (0, 5), (-3, 4), (-4, 3),
    (-5, 0), (-4, -3), (-3, -4), (0, -5), (3, -4), (4, -3),
)


def turn(p, q, x):
    return (q[0] - p[0]) * (x[1] - p[1]) - (q[1] - p[1]) * (x[0] - p[0])


def around(poly):
    return zip(poly, poly[1:] + poly[:1])


def area2(poly):
    return sum(turn((0, 0), p, q) for p, q in around(poly))


def height(tri, pt):
    den = turn(*tri)
    num = sum(tri[i][2] * turn(tri[i - 2], tri[i - 1], pt) for i in range(3))
    return F(num, den)


def clip(poly, p, q):
    out = []
    for a, b in around(poly):
        va, vb = turn(p, q, a), turn(p, q, b)
        if va >= 0:
            out.append(a)
        if va * vb < 0:
            out.append(tuple(F(va * b[j] - vb * a[j], va - vb) for j in range(2)))
    return out


def rebuild(ring):
    # 独立枚举邻点多边形的对角线，只取对全部邻点都有上支撑的面片。
    @lru_cache(None)
    def solve(i, j):
        if j == i + 1:
            return ()
        for k in range(i + 1, j):
            tri = (ring[i], ring[k], ring[j])
            if turn(*tri) <= 0 or any(height(tri, p) < p[2] for p in ring):
                continue
            left = solve(i, k)
            if left is None:
                continue
            right = solve(k, j)
            if right is not None:
                return (*left, *right, tri)
        return None
    return solve(0, len(ring) - 1)


def compare(ring, boundary, counts):
    center = (0, 0, 151)
    sides = list(zip(ring, ring[1:])) if boundary else list(around(ring))
    old = [(center, p, q) for p, q in sides]
    check(all(turn(*t) > 0 and all(height(t, p) >= p[2] for p in ring)
              for t in old), "原锥面缺少上支撑")
    new = rebuild(ring)
    check(new is not None and len(new) == len(old) - (1 if boundary else 2),
          "未找到只使用邻点的凹剖分")
    check(sum(turn(*tri) for tri in new) == area2(ring), "邻点三角形面积和错误")
    for p, q in sides:
        check(any((p, q) in around(tri) for tri in new), "邻域与相邻面没有完整接回")
    h0 = min(height(t, center) for t in new)
    check(h0 <= center[2], "新中心高于旧中心")
    if boundary:
        check(h0 == height((ring[-1], ring[0], ring[1]), center), "新边界不等于弦")
    volume6 = 0
    for t in old:
        size = 0
        for u in new:
            polygon = [p[:2] for p in t]
            for p, q in around(u):
                polygon = clip(polygon, p, q)
            if not area2(polygon):
                continue
            check(area2(polygon) > 0, "叠加多边形的方向不一致")
            size += area2(polygon)
            gap = [height(t, p) - height(u, p) for p in polygon]
            check(min(gap) >= 0, "局部删点抬高了屋面")
            for j in range(1, len(polygon) - 1):
                cross = turn(polygon[0], polygon[j], polygon[j + 1])
                volume6 += cross * (gap[0] + gap[j] + gap[j + 1])
            counts["正面积交块"] += 1
        check(size == turn(*t), "重剖没有恰好覆盖原来的一片")

    def integral6(mesh):
        return sum(turn(*t) * sum(p[2] for p in t) for t in mesh)

    check(volume6 == integral6(old) - integral6(new), "上下体积差不等于取出体积")
    counts["直边半星" if boundary else "内部整星"] += 1
    counts["非凸邻域"] += any(turn(ring[i - 2], ring[i - 1], ring[i]) < 0
                               for i in range(len(ring)))
    counts["正体积替换"] += volume6 > 0


def stars(counts):
    rng = Random(307)
    for boundary in (False, True):
        for i in range(81):
            if boundary:
                idx = [0, *sorted(rng.sample(range(1, 6), 1 + i % 5)), 6]
            else:
                idx = sorted(set((0, 3, 6, 9)) | set(rng.sample(range(12), i % 13)))
            ring = []
            for j in idx:
                a, b = RAYS[j]
                r = rng.choice([1, 2, 6, 9, 14])
                x, y = r * a, r * b
                h = [0, 5 * r, abs(x) + 2 * abs(y), max(x, y, -x - y)][i % 4]
                ring.append((x, y, 151 + 2 * x - 3 * y - h))
            compare(ring, boundary, counts)


def wall_hulls(counts):
    # 检查有轮廓拐角的底格，墙只选一条边时也补成有面积的凸包。
    poly = [(x, x * x) for x in range(-4, 5)]
    pairs = list(around(poly))
    n = len(poly)
    for code in range(1, 1 << n):
        walls = [z for i, z in enumerate(pairs) if code & (1 << i)]
        marked = {p for line in walls for p in line}
        hull = [p for p in poly if p in marked]
        if len(hull) == 2:
            hull = [p for p in poly if p in marked or p == next(q for q in poly if q not in marked)]
            counts["单墙补角"] += 1
        check(area2(hull) > 0, "墙端凸包退化")
        caps = []
        for a, b in around(hull):
            start, end = poly.index(a), poly.index(b)
            if end <= start:
                end += n
            if end > start + 1:
                caps.append((poly + poly)[start:end + 1])
        check(sum(area2(c) for c in caps) + area2(hull) == area2(poly), "截角面积不守恒")
        points = [tuple(F(a[i] + b[i], 2) for i in range(2)) for a, b in walls]
        for x, y in combinations(points, 2):
            check(all(turn(a, b, t) >= 0 for a, b in around(hull) for t in (x, y)),
                  "两端都在墙上的弦离开凸包")
            counts["双墙端弦"] += 1
        counts["墙端凸包"] += 1
        counts["外片"] += len(caps)


if __name__ == "__main__":
    counts = Counter()
    stars(counts)
    wall_hulls(counts)
    print("局部凹屋面精确复核通过", dict(counts))
