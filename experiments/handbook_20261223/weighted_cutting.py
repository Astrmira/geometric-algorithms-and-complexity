"""用整数和分数核对三维删角、逐层直线穿越及双量递推中的费用。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd
from random import Random


def diff(a, b):
    return tuple(x-y for x, y in zip(a, b))


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def normal(a, b, c):
    x, y, z = diff(b, a)
    u, v, w = diff(c, a)
    return y*w-z*v, z*u-x*w, x*v-y*u


def vol(a, b, c, d):
    return abs(dot(normal(a, b, c), diff(d, a)))


def projected(face, n):
    """删一个坐标后取二维凸包，按边界顺序输出原顶点。"""
    j = max(range(3), key=lambda i: abs(n[i]))
    pts = sorted(face, key=lambda p: p[:j]+p[j+1:])

    def chain(values):
        ret = []
        for point in values:
            while len(ret) >= 2 and normal(ret[-2], ret[-1], point)[j] <= 0:
                ret.pop()
            ret.append(point)
        return ret[:-1]

    loop = chain(pts)+chain(pts[::-1])
    assert set(loop) == set(face) and len(loop) == len(face)
    return loop


def hull(points):
    """枚举所有支撑面，不对非三角形的面引入对角邻接。"""
    facets = {}
    for a, b, c in combinations(sorted(points), 3):
        n = normal(a, b, c)
        g = gcd(*n)
        if g == 0:
            continue
        n = tuple(v//g for v in n)
        h = dot(n, a)
        if (n, h) in facets or (tuple(-x for x in n), -h) in facets:
            continue
        sense = 0
        face = []
        for p in points:
            t = dot(n, p)-h
            if t == 0:
                face.append(p)
            elif t*sense < 0:
                break
            else:
                sense = t
        else:
            assert sense
            if sense > 0:
                n, h = tuple(-x for x in n), -h
            facets[n, h] = projected(face, n)
    return facets


def fan(a, face):
    return [(a, face[0], p, q) for p, q in zip(face[1:], face[2:])]


def cone(points, facets):
    return [t for face in facets.values() if points[0] not in face
            for t in fan(points[0], face)]


def interior(tet, start, delta):
    """返回直线落在开四面体内的参数区间。"""
    left = right = None
    for a, b, c, d in (tet[k:]+tet[:k] for k in range(4)):
        n = normal(a, b, c)
        sign = dot(n, diff(d, a))
        assert sign
        height = dot(n, diff(start, a))*sign
        slope = dot(n, delta)*sign
        if not slope:
            if height <= 0:
                return None
        elif slope > 0:
            root = Q(-height, slope)
            left = root if left is None else max(left, root)
        else:
            root = Q(-height, slope)
            right = root if right is None else min(right, root)
    assert left is not None and right is not None
    if left < right:
        return left, right
    return None


def check_layers(points, rng):
    stats = Counter()
    original = points[:]
    facets = hull(points)
    full = sum(vol(*t) for t in cone(points, facets))
    fixed = set(next(t for t in combinations(points, 4) if vol(*t)))
    parts = []
    level = 0
    while len(points) >= 16:
        adj = {p: set() for p in points}
        for loop in facets.values():
            for a, b in zip(loop, loop[1:]+loop[:1]):
                adj[a].add(b)
                adj[b].add(a)
        removed = set()
        for v in sorted(points, key=lambda p: (len(adj[p]), p)):
            if len(adj[v]) <= 11 and v not in fixed and not (removed & adj[v]):
                removed.add(v)
        assert len(removed)*48 >= len(points)
        stats["删角数"] += len(removed)
        for a in sorted(removed):
            local = hull([p for p in points if p != a])
            cap = []
            for (n, h), face in local.items():
                if dot(n, a) > h:
                    assert set(face) <= adj[a]
                    cap.extend(fan(a, face))
            assert cap
            parts.extend((level, a, t) for t in cap)
        level += 1
        points = [p for p in points if p not in removed]
        facets = hull(points)
    parts.extend((level, None, t) for t in cone(points, facets))
    assert all(vol(*t) for _, _, t in parts)
    assert sum(vol(*t) for _, _, t in parts) == full
    stats["四面体数"] = len(parts)
    stats["层数"] = level
    lines = [(a, diff(b, a)) for a, b in combinations(original, 2)]
    for _, _, tet in parts:
        center = tuple(Q(sum(c), 4) for c in zip(*tet))
        lines.append((center, tuple(rng.randrange(1, 17) for _ in range(3))))
    for start, delta in lines:
        intervals = []
        hits = [set() for _ in range(level+1)]
        for j, a, tet in parts:
            interval = interior(tet, start, delta)
            if interval:
                intervals.append(interval)
                hits[j].add(a)
        intervals.sort()
        assert all(x[1] <= y[0] for x, y in zip(intervals, intervals[1:]))
        assert all(len(h) <= 2 for h in hits)
        stats["直线数"] += 1
        stats["开段数"] += len(intervals)
    return stats


def check_recurrence():
    """以多种假想绝对常数核对系数次序与扰动后的线性不等式。"""
    count = 0
    for exponent in (128, 256, 512):
        s = 2**exponent
        for large in (1, 100, 10**80):
            # 从满足两条对角估计的最大值起步，分别改变非对角项和权重。
            b = s**3 * large
            weight = max(1, (8*b+s*s-1)//(s*s))
            assert b*8 <= weight*s*s
            for denominator in (36*weight, 100*weight, 10**6*weight):
                p = Q(1, denominator)
                q = p/s
                for f, x, u, m in product((1, 2, 10**7), (0, 1, 10**4),
                                          (1, 10), (0, 7, 10**15)):
                    r = s*u
                    extra = r*r+m*p**3
                    test = x+36*q*f
                    size = Q(s*s, 8)*f+b*(test+extra)
                    edges = Q(s*s, 8)*test+b*r*r
                    rhs = Q(s*s, 2)*(f+weight*x)+(1+weight)*b*extra
                    assert size+weight*edges <= rhs
                    assert s*s*(u*u+m*q**3) <= extra
                    count += 1
    print("双量收缩和三重交换尺度的有理数核对", count)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    rng = Random(11501154)
    total = Counter()
    for radius in (8, 11, 14):
        total.update(check_layers([(t, t*t, t**3) for t in range(-radius, radius+1)], rng))
    for radius in (4, 6):
        total.update(check_layers([(t, t*t, z) for t in range(-radius, radius+1)
                                   for z in (-1, 1)], rng))
    print("三维整点凸包、角体积和逐层直线穿越", dict(total))
    check_recurrence()
    print("通过。有限检查不替代一般证明。")


if __name__ == "__main__":
    main()
